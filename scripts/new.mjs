// npm run new -- <folder-name> "<Title>"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const [name, title] = process.argv.slice(2);
if (!/^[\w-]+$/.test(name ?? '') || !title) {
  console.error('Usage: npm run new -- <folder-name> "<Title>"');
  process.exit(1);
}
const dir = `decks/${name}`;
if (existsSync(dir)) {
  console.error(`${dir} already exists`);
  process.exit(1);
}
mkdirSync(`${dir}/_images`, { recursive: true });
const template = readFileSync('templates/slides.md', 'utf8');
writeFileSync(`${dir}/slides.md`, template.replaceAll('TITLE', () => title.replaceAll('"', "'")));
console.log(`Created ${dir}/slides.md`);
