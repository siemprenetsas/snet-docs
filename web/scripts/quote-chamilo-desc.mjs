import fs from 'node:fs';
import path from 'node:path';

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : e.name.endsWith('.mdx') ? [full] : [];
  });
}

for (const file of walk('content/docs/chamilo')) {
  let s = fs.readFileSync(file, 'utf8');
  const n = s.replace(/^description:\s+(?!["'])(.+)$/m, (_, v) => `description: "${v.replace(/"/g, "'")}"`);
  if (n !== s) {
    fs.writeFileSync(file, n);
    console.log('quoted', path.relative('content/docs/chamilo', file));
  }
}
