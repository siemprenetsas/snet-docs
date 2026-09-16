import { readdir, readFile, writeFile } from 'node:fs/promises';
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

function firstDescription(body) {
  const text = body
    .replace(/<GuideVideos[\s\S]*?<\/GuideVideos>/g, '')
    .replace(/<GuideImage[\s\S]*?\/>/g, '')
    .replace(/<YouTube[\s\S]*?\/>/g, '')
    .replace(/^#+\s+.+$/gm, '')
    .replace(/[*_`>#]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return text.slice(0, 158);
}

const files = await walk(ROOT);
for (const file of files) {
  let source = await readFile(file, 'utf8');
  source = source.replace(/<!--\s*\/?wp:[^>]*-->/g, '').replace(/\n{3,}/g, '\n\n');
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    await writeFile(file, source, 'utf8');
    continue;
  }
  const description = firstDescription(match[2]);
  const frontmatter = match[1].replace(/description: "[\s\S]*?"/, `description: ${JSON.stringify(description)}`);
  await writeFile(file, `---\n${frontmatter}\n---\n${match[2].trim()}\n`, 'utf8');
}
console.log('cleaned', files.length);
