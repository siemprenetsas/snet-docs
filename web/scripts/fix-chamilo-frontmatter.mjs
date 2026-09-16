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
  return body
    .replace(/<GuideVideos[\s\S]*?<\/GuideVideos>/g, '')
    .replace(/<GuideImageGroup[\s\S]*?<\/GuideImageGroup>/g, '')
    .replace(/<GuideImageTrigger[\s\S]*?\/>/g, '')
    .replace(/<YouTube[\s\S]*?\/>/g, '')
    .replace(/^#+\s+.+$/gm, '')
    .replace(/[*_`>#]/g, '')
    .replace(/["\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 150);
}

for (const file of await walk(ROOT)) {
  const source = await readFile(file, 'utf8');
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) continue;
  const titleLine = match[1].split('\n').find((line) => line.startsWith('title:')) ?? `title: ${JSON.stringify(path.basename(file, '.mdx'))}`;
  const description = firstDescription(match[2]) || 'Guía de Chamilo.';
  const frontmatter = [
    titleLine,
    `description: ${JSON.stringify(description)}`,
    /(?:^|\n)guide:\s*true/.test(match[1]) ? 'guide: true' : '',
    /(?:^|\n)section:\s*true/.test(match[1]) ? 'section: true' : '',
    match[1].split('\n').find((line) => line.startsWith('legacyUrl:')) ?? '',
  ].filter(Boolean).join('\n');
  await writeFile(file, `---\n${frontmatter}\n---\n\n${match[2].trim()}\n`, 'utf8');
}
console.log('frontmatter repaired');
