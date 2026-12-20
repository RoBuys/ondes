// Prints the CHANGELOG.md section of a version: node scripts/release-notes.mjs 1.2.2
// Fails when the section is missing or empty, so no release goes out without its "What's new".
import { readFileSync } from 'node:fs';

const version = process.argv[2];
const text = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const section = text.split(/^## /m).slice(1).find((s) => s.split(/\s/, 1)[0] === version);
const notes = section?.slice(section.indexOf('\n') + 1).trim();
if (!notes) {
  console.error(`CHANGELOG.md has no notes for version "${version}"`);
  process.exit(1);
}
console.log(notes);
