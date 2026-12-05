import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'smol-toml';
import { syncScholarSnapshot } from './lib/google-scholar.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = parse(await readFile(path.join(root, 'content/config.toml'), 'utf8'));
await syncScholarSnapshot({
  profileUrl: config.social.google_scholar,
  outputPath: path.join(root, 'public/data/google-scholar.json'),
});
