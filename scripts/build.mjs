// Builds decks/<name>/slides.md into decks/<name>/index.html, plus the root index.html,
// a picture of each title slide for it, and the table of decks in README.md.
// The output is committed, because GitHub Pages serves this repository as it is.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';
import { buildCovers } from './covers.mjs';
import { indexPage } from './index-page.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);

const decks = readdirSync('decks')
  .filter((name) => existsSync(`decks/${name}/slides.md`))
  .map((name) => {
    const source = `decks/${name}/slides.md`;
    const markdown = readFileSync(source, 'utf8');
    const meta = load(markdown.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '') ?? {};
    if (!meta.title || !meta.description) throw new Error(`${source}: front matter needs a title and a description`);

    // A missing picture is otherwise only noticed on the day.
    // Code is skipped, because the template shows how to write a picture.
    const prose = markdown.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '');
    const paths = [...prose.matchAll(/!\[[^\]]*\]\(([^)\s]+)|\bsrc="([^"]+)"/g)].map((m) => m[1] ?? m[2]);
    for (const path of paths) {
      if (!/^https?:/.test(path) && !existsSync(join('decks', name, path))) throw new Error(`${source}: ${path} does not exist`);
    }
    return { name, source, ...meta };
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

const rows = decks.map((d) => `| ${d.title.replaceAll('|', '\\|')}${d.draft ? ' (draft)' : ''} | [markdown](${d.source}) |`);
const table = /(<!-- decks:.*? -->\n)[\s\S]*?(\n<!-- \/decks -->)/;
const readme = readFileSync('README.md', 'utf8');
if (!table.test(readme)) throw new Error('README.md: the decks comments around the table are missing');
writeFileSync('README.md', readme.replace(table, (_, open, close) => `${open}\n| Deck | Slides |\n| --- | --- |\n${rows.join('\n')}\n${close}`));

console.log(`Built ${decks.length} decks, index.html and the README table`);
