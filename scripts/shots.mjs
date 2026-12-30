// npm run shots -- <folder-name>
// Saves a picture of every slide to tmp/shots/<folder-name>, to check the layout by eye.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';

const name = process.argv[2];
if (!/^[\w-]+$/.test(name ?? '') || !existsSync(`decks/${name}/slides.md`)) {
  console.error('Usage: npm run shots -- <folder-name>, for a folder in decks');
  process.exit(1);
}
const out = `tmp/shots/${name}`;
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// Claude Code's cloud machines keep Chromium somewhere Marp doesn't look.
const cloud = '/opt/pw-browsers/chromium';
const env = { ...process.env };
if (!env.CHROME_PATH && existsSync(cloud)) env.CHROME_PATH = cloud;

execFileSync(
  'npx',
  ['marp', '--no-stdin', '--config', 'marp.config.mjs', '--images', 'png', `decks/${name}/slides.md`, '-o', `${out}/slide.png`],
  { stdio: 'inherit', env },
);
console.log(`Pictures are in ${out}`);
