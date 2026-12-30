// Builds decks/<name>/slides.md into decks/<name>/index.html, plus the root index.html,
// a picture of each title slide for it, and the table of decks in README.md.
// The output is committed, because GitHub Pages serves this repository as it is.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';
import { buildCovers } from './covers.mjs';
import { indexPage, STATUS } from './index-page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const decks = readdirSync('decks')
  .filter((name) => existsSync(`decks/${name}/slides.md`))
  .map((name) => {
    const source = `decks/${name}/slides.md`;
    const markdown = readFileSync(source, 'utf8');
    const meta = load(markdown.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '') ?? {};
    if (!meta.title || !meta.description) throw new Error(`${source}: front matter needs a title and a description`);
    // A deck is live unless it says otherwise. The old draft setting would now go out as live, so stop on it.
    const status = meta.status ?? 'live';
    if (!Object.hasOwn(STATUS, status)) throw new Error(`${source}: status is "${status}", and has to be one of ${Object.keys(STATUS).join(', ')}`);
    if ('draft' in meta) throw new Error(`${source}: use "status: draft" instead of "draft: ${meta.draft}"`);
    // The date sits in Marp's header setting, which is how the theme gets it onto the slides.
    const [, month, year] = /^(\w+) (\d{4})$/.exec(meta.header) ?? [];
    if (!MONTHS.includes(month)) throw new Error(`${source}: front matter needs the talk's date, like header: "April 2014"`);
    const date = { text: meta.header, iso: `${year}-${String(MONTHS.indexOf(month) + 1).padStart(2, '0')}` };

    // A missing picture is otherwise only noticed on the day.
    // Code is skipped, because the template shows how to write a picture.
    const prose = markdown.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '');
    const paths = [...prose.matchAll(/!\[[^\]]*\]\(([^)\s]+)|\bsrc="([^"]+)"/g)].map((m) => m[1] ?? m[2]);
    for (const path of paths) {
      if (!/^https?:/.test(path) && !existsSync(join('decks', name, path))) throw new Error(`${source}: ${path} does not exist`);
    }
    return { ...meta, name, source, date, status };
  })
  .sort((a, b) => a.title.localeCompare(b.title, 'en'));

execFileSync('npx', ['marp', '--no-stdin', '--config', 'marp.config.mjs', ...decks.map((d) => d.source)], { stdio: 'inherit' });

const talks = decks.map((deck) => {
  const url = `decks/${deck.name}/index.html`;
  // Marp names its output after the source, so move it to the deck's own address.
  const built = readFileSync(`decks/${deck.name}/slides.html`, 'utf8').replace(/[ \t]+$/gm, '').trimEnd() + '\n';
  writeFileSync(url, built);
  const slides = (built.match(/<svg data-marpit-svg/g) ?? []).length;
  return { ...deck, url, slides, built };
});
execFileSync('rm', ['-f', ...decks.map((d) => `decks/${d.name}/slides.html`)]);

const covers = await buildCovers(talks);
writeFileSync('index.html', indexPage(talks, covers));

const rows = decks.map((d) => `| ${d.title.replaceAll('|', '\\|')}${d.status === 'live' ? '' : ` (${d.status})`} | [markdown](${d.source}) |`);
const table = /(<!-- decks:.*? -->\n)[\s\S]*?(\n<!-- \/decks -->)/;
const readme = readFileSync('README.md', 'utf8');
if (!table.test(readme)) throw new Error('README.md: the decks comments around the table are missing');
writeFileSync('README.md', readme.replace(table, (_, open, close) => `${open}\n| Deck | Slides |\n| --- | --- |\n${rows.join('\n')}\n${close}`));

console.log(`Built ${decks.length} decks, index.html and the README table`);
