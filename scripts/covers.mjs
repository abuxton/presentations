// Pictures of each deck's title slide, light and dark, for the index page.
// The name carries a hash of what the slide is made from, so a picture is only taken again when
// its slide or the theme changes, and a build with nothing to do needs no browser.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SCHEMES = ['light', 'dark'];

function hashOf({ name, built }) {
  const styles = (built.match(/<style[\s\S]*?<\/style>/g) ?? []).join('');
  const slide = built.split('<svg data-marpit-svg')[1];
  const source = styles + slide;
  const hash = createHash('sha256').update(source);
  // The pictures and fonts themselves count too, in case one is swapped under the same name.
  for (const [, path] of source.matchAll(/(?:url\((?:&quot;|["'])?|src=")([^"'&)]+)/g)) {
    const file = join('decks', name, path);
    if (!/^(https?|data):/.test(path) && existsSync(file)) hash.update(readFileSync(file));
  }
  return hash.digest('hex').slice(0, 8);
}

async function openBrowser() {
  const { default: puppeteer } = await import('puppeteer-core');
  // Claude Code's cloud machines keep Chromium somewhere else.
  const cloud = '/opt/pw-browsers/chromium';
  const executablePath = process.env.CHROME_PATH ?? (existsSync(cloud) ? cloud : undefined);
  const where = executablePath ? { executablePath } : { channel: 'chrome' };
  try {
    return await puppeteer.launch({ ...where, args: ['--no-sandbox', '--hide-scrollbars'] });
  } catch (cause) {
    throw new Error('A title slide changed, and taking its picture needs Chrome. Install it, or set CHROME_PATH.', { cause });
  }
}

export async function buildCovers(decks) {
  const covers = {};
  let browser;
  try {
    for (const deck of decks) {
      const hash = hashOf(deck);
      const dir = `decks/${deck.name}`;
      const files = SCHEMES.map((scheme) => `cover-${scheme}.${hash}.jpg`);
      covers[deck.name] = Object.fromEntries(SCHEMES.map((scheme, i) => [scheme, `${dir}/${files[i]}`]));

      for (const file of readdirSync(dir)) {
        if (/^cover-.*\.jpg$/.test(file) && !files.includes(file)) rmSync(join(dir, file));
      }
      if (files.every((file) => existsSync(join(dir, file)))) continue;

      browser ??= await openBrowser();
      const page = await browser.newPage();
      await page.setViewport({ width: 960, height: 540 });
      // Some slides load a picture from its owner's site. Offline, the slide is drawn without it.
      const missing = new Set();
      page.on('requestfailed', (request) => {
        if (request.resourceType() === 'image') missing.add(request.url());
      });
      for (const scheme of SCHEMES) {
        await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }]);
        await page.goto(pathToFileURL(resolve(dir, 'index.html')).href, { waitUntil: 'networkidle0' });
        // Marp's own page controls would sit across the slide.
        await page.addStyleTag({ content: '.bespoke-marp-osc { display: none !important; }' });
        await page.screenshot({ path: join(dir, covers[deck.name][scheme].split('/').pop()), type: 'jpeg', quality: 82 });
      }
      await page.close();
      console.log(`Took a picture of the title slide in ${dir}`);
      for (const url of missing) console.warn(`  ${url} did not load. If it is on the title slide, delete ${dir}/cover-*.jpg and build again.`);
    }
  } finally {
    await browser?.close();
  }
  return covers;
}
