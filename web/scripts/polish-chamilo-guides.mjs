import fs from 'node:fs';
import path from 'node:path';

const root = path.join(process.cwd(), 'content/docs/chamilo');
const skip = new Set([
  'index.mdx',
  'que-es-chamilo.mdx',
  'como-ingresar-a-chamilo.mdx',
  'generalidades.mdx',
  'creacion-de-cursos.mdx',
  'documentos.mdx',
  'como-crear-una-tarea.mdx',
  'foro.mdx',
  'capacitacion-docente.mdx',
]);

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

function formalize(text) {
  return text
    .replace(/\bpuedes\b/gi, (m) => (m[0] === 'P' ? 'Puede' : 'puede'))
    .replace(/\bdebes\b/gi, (m) => (m[0] === 'D' ? 'Debe' : 'debe'))
    .replace(/\btienes\b/gi, (m) => (m[0] === 'T' ? 'Tiene' : 'tiene'))
    .replace(/\bnecesitas\b/gi, (m) => (m[0] === 'N' ? 'Necesita' : 'necesita'))
    .replace(/\bencontraras\b/gi, (m) => (m[0] === 'E' ? 'Encontrará' : 'encontrará'))
    .replace(/\bencontrarás\b/gi, (m) => (m[0] === 'E' ? 'Encontrará' : 'encontrará'))
    .replace(/\bingresaras\b/gi, (m) => (m[0] === 'I' ? 'Ingresará' : 'ingresará'))
    .replace(/\bHaz clic\b/g, 'Pulse')
    .replace(/\bhaz clic\b/g, 'pulse')
    .replace(/\bHaciendo clic\b/g, 'Al pulsar')
    .replace(/\btus alumnos\b/gi, 'sus estudiantes')
    .replace(/\btu curso\b/gi, 'su curso')
    .replace(/\btus respuestas\b/gi, 'sus respuestas')
    .replace(/\btu biblioteca\b/gi, 'su biblioteca')
    .replace(/\btu pregunta\b/gi, 'su pregunta')
    .replace(/\btu imágen\b/gi, 'su imagen')
    .replace(/\btu imagen\b/gi, 'su imagen')
    .replace(/\bhayas\b/g, 'haya')
    .replace(/\bpodrás\b/gi, (m) => (m[0] === 'P' ? 'Podrá' : 'podrá'))
    .replace(/\bencontrarías\b/g, 'encontraría')
    .replace(/\*\*\s+/g, '**')
    .replace(/\s+\*\*/g, '**')
    .replace(/\*{3,}/g, '**')
    .replace(/\*\s*$/gm, '')
    .replace(/Clic Añadir/g, 'Añadir')
    .replace(/Clic \*\*Nuevo/g, '**Nuevo')
    .replace(/Dale un nombre/g, 'Asigne un nombre');
}

function clipDescription(raw) {
  let d = raw.replace(/\s+/g, ' ').trim();
  d = d.replace(/<Cards[\s\S]*$/i, '').trim();
  d = d.replace(/["]/g, "'");
  if (d.length > 155) {
    const cut = d.slice(0, 155);
    const last = Math.max(cut.lastIndexOf('.'), cut.lastIndexOf(','), cut.lastIndexOf(' '));
    d = cut.slice(0, last > 80 ? last : 155).replace(/[,.]$/, '') + '.';
  }
  return d;
}

function groupImages(body) {
  return body.replace(/(?:<GuideImageTrigger[\s\S]*?\/>\s*){2,}/g, (block) => {
    if (block.includes('GuideImageGroup')) return block;
    const trimmed = block.trim();
    return `<GuideImageGroup>\n${trimmed}\n</GuideImageGroup>\n\n`;
  });
}

function ensurePaso(body) {
  if (/^## Paso a paso/m.test(body)) return body;
  if (!/^### /m.test(body)) return body;
  return body.replace(/^### /m, '## Paso a paso\n\n### ');
}

function polishFile(file) {
  if (skip.has(path.basename(file))) return false;
  const src = fs.readFileSync(file, 'utf8');
  const match = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return false;
  let fm = match[1];
  let body = match[2];

  const desc = fm.match(/^description:\s*"([^"]*)"/m) || fm.match(/^description:\s*(.+)$/m);
  if (desc) {
    const cleaned = clipDescription(desc[1]);
    fm = fm.replace(desc[0], `description: "${cleaned.replace(/"/g, "'")}"`);
  }

  body = formalize(body);
  body = groupImages(body);
  body = ensurePaso(body);
  body = body.replace(/\n{3,}/g, '\n\n');

  const next = `---\n${fm}\n---\n${body.startsWith('\n') ? body : `\n${body}`}`;
  if (next !== src) {
    fs.writeFileSync(file, next);
    return true;
  }
  return false;
}

let n = 0;
for (const file of walk(root)) {
  if (polishFile(file)) {
    n += 1;
    console.log('polished', path.relative(root, file));
  }
}
console.log(`done ${n} files`);
