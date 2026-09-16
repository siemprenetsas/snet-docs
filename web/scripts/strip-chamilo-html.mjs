import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'content', 'docs', 'chamilo');
const KEEP = /<\/?(?:GuideVideos|YouTube|GuideImageTrigger|GuideImageGroup|Cards|Card)\b[^>]*\/?>/;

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
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) continue;
  let body = match[2];
  body = body.replace(/<[^>]+>/g, (tag) => (KEEP.test(tag) ? tag : ''));
  body = body.replace(/\n{3,}/g, '\n\n').trim();
  await writeFile(file, `---\n${match[1]}\n---\n\n${body}\n`, 'utf8');
}
console.log('stripped leftover html');
