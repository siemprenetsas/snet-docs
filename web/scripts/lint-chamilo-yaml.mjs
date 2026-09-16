import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'content', 'docs', 'chamilo');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.name.endsWith('.mdx')) files.push(full);
  }
  return files;
}

for (const file of await walk(ROOT)) {
  const source = await readFile(file, 'utf8');
  const match = source.match(/^---\n([\s\S]*?)\n---/);
  const fm = match?.[1] ?? '';
  const desc = fm.split('\n').find((line) => line.startsWith('description:'));
  if (!desc) {
    console.log('NO DESC', file);
    continue;
  }
  const raw = desc.slice('description:'.length).trim();
  try {
    JSON.parse(raw.startsWith('"') ? raw : JSON.stringify(raw));
  } catch {
    console.log('BAD', file);
    console.log(desc);
  }
}
