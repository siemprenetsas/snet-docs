// MIGRACIÓN HISTÓRICA: NO VOLVER A EJECUTAR.
// Este script hizo la importación inicial de las guías de Chamilo desde el
// WordPress anterior. Las guías se pulieron después con otros scripts y a mano;
// ejecutarlo de nuevo las sobrescribiría.
// Además descarga las imágenes en JPG/PNG, y el sitio ahora usa solo WebP.

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT = path.join(ROOT, 'content', 'docs', 'chamilo');
const IMAGES = path.join(ROOT, 'public', 'images', 'guides', 'chamilo');
const HERO = path.join(ROOT, 'public', 'images', 'chamilo', 'hero.jpg');

const CATALOG = [
  {
    folder: 'pasos-iniciales',
    title: 'Pasos iniciales',
    icon: 'LogIn',
    description: 'Qué es Chamilo, cómo entrar, crear cursos y usar el editor.',
    pages: [
      ['que-es-chamilo', 'que-es-chamilo'],
      ['como-ingresar-a-chamilo', 'como-ingresar-a-chamilo'],
      ['descripcion-pagina-principal-en-chamilo', 'generalidades'],
      ['creacion-de-cursos', 'creacion-de-cursos'],
      ['administracion-del-curso', 'administracion-del-curso'],
      ['editor-de-contenido-teacher-wysiwyg', 'editor-de-contenido'],
    ],
  },
  {
    folder: 'pagina-principal',
    title: 'Página principal del curso',
    icon: 'LayoutDashboard',
    description: 'Introducción, iconos y herramientas del curso.',
    pages: [
      ['texto-de-introduccion', 'texto-de-introduccion'],
      ['ocultar-y-personalizar-iconos', 'ocultar-y-personalizar-iconos'],
      ['herramientas-de-creacion-de-contenidos', 'herramientas-de-creacion-de-contenidos'],
      ['herramientas-de-creacion-de-contenidos-2', 'herramientas-de-administracion'],
      ['herramientas-de-interaccion', 'herramientas-de-interaccion'],
    ],
  },
  {
    folder: 'descripcion-del-curso',
    title: 'Descripción del curso',
    icon: 'Info',
    description: 'Presente objetivos, temas y metodología del curso.',
    pages: [['descripcion', 'descripcion']],
  },
  {
    folder: 'documentos',
    title: 'Documentos',
    icon: 'FolderOpen',
    description: 'Subir archivos, carpetas, dibujos, audio y presentaciones.',
    pages: [
      ['documentos-2', 'documentos'],
      ['crear-documento', 'crear-documento'],
      ['dibujar%e2%80%8b', 'dibujar'],
      ['grabar-mi-voz%e2%80%8b', 'grabar-mi-voz'],
      ['enviar-documento%e2%80%8b', 'enviar-documento'],
      ['crear-una-carpeta', 'crear-una-carpeta'],
      ['ver-presentacion', 'ver-presentacion'],
      ['cuota-de-espacio-del-curso', 'cuota-de-espacio-del-curso'],
      ['guardando-documentos-zip', 'guardando-documentos-zip'],
    ],
  },
  {
    folder: 'lecciones',
    title: 'Lecciones',
    icon: 'BookOpen',
    description: 'Secuencias de aprendizaje, contenido y prerrequisitos.',
    pages: [
      ['lecciones', 'lecciones'],
      ['como-crear-una-leccion', 'como-crear-una-leccion'],
      ['configuracion-de-las-lecciones', 'configuracion-de-las-lecciones'],
      ['agregar-contenido-a-la-leccion', 'agregar-contenido-a-la-leccion'],
      ['prerrequisitos', 'prerrequisitos'],
    ],
  },
  {
    folder: 'enlaces',
    title: 'Enlaces',
    icon: 'Link2',
    description: 'Sitios web del curso y categorías de enlaces.',
    pages: [
      ['enlaces-2', 'enlaces'],
      ['categorias-de-enlaces', 'categorias-de-enlaces'],
    ],
  },
  {
    folder: 'ejercicios',
    title: 'Ejercicios',
    icon: 'ListChecks',
    description: 'Pruebas, parámetros, calificación y banco de preguntas.',
    pages: [
      ['ejercicio-tests-examenes-pruebas', 'ejercicios'],
      ['crear-ejercicio', 'crear-ejercicio'],
      ['parametros-avanzados', 'parametros-avanzados'],
      ['calificar-ejercicios', 'calificar-ejercicios'],
      ['banco-de-preguntas', 'banco-de-preguntas'],
    ],
    children: [
      {
        folder: 'tipos-de-ejercicios',
        title: 'Tipos de ejercicios',
        icon: 'ListChecks',
        description: 'Preguntas que puede incluir en un ejercicio.',
        pages: [
          ['anadir-preguntas-a-un-ejercicio', 'anadir-preguntas'],
          ['tipos-de-respuesta-respuesta-unica', 'respuesta-unica'],
          ['respuesta-multiple', 'respuesta-multiple'],
          ['rellenar-blancos', 'rellenar-blancos'],
          ['tipos-de-respuesta-expresion-oral', 'expresion-oral'],
          ['hotspot-o-zonas-de-imagen', 'hotspot'],
          ['combinacion-exacta', 'combinacion-exacta'],
          ['relacionar', 'relacionar'],
          ['respuesta-abierta', 'respuesta-abierta'],
          ['respuesta-unica-con-no-se', 'respuesta-unica-con-no-se'],
          ['respuesta-multiple-verdadero-falso-no-se', 'verdadero-falso-multiple'],
          ['combinacion-verdadero-falso-no-se', 'combinacion-verdadero-falso'],
          ['respuesta-global-multiple', 'respuesta-global-multiple'],
          ['pregunta-calculada', 'pregunta-calculada'],
          ['respuesta-de-imagen-unica', 'respuesta-de-imagen-unica'],
          ['arrastrable', 'arrastrable'],
          ['arrastrable-2', 'correspondencia-arrastrable'],
        ],
      },
    ],
  },
  {
    folder: 'foros',
    title: 'Foros',
    icon: 'MessagesSquare',
    description: 'Espacios de conversación del curso.',
    pages: [['foro-2', 'foro']],
  },
  {
    folder: 'usuarios',
    title: 'Usuarios',
    icon: 'Users',
    description: 'Inscripción y seguimiento de participantes.',
    pages: [['usuarios', 'usuarios']],
  },
  {
    folder: 'tareas',
    title: 'Tareas',
    icon: 'ClipboardList',
    description: 'Crear, recibir y calificar trabajos.',
    pages: [
      ['tareas', 'tareas'],
      ['como-crear-una-tarea', 'como-crear-una-tarea'],
      ['calificar-tareas', 'calificar-tareas'],
    ],
  },
];

const SLUG_TO_PATH = new Map();
for (const section of CATALOG) {
  for (const [, dest] of section.pages) {
    SLUG_TO_PATH.set(dest, `/chamilo/${section.folder}/${dest}`);
  }
  for (const child of section.children ?? []) {
    for (const [, dest] of child.pages) {
      SLUG_TO_PATH.set(dest, `/chamilo/${section.folder}/${child.folder}/${dest}`);
    }
  }
}

function yaml(value) {
  return JSON.stringify(value);
}

function decode(value) {
  return value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(Number.parseInt(n, 16)));
}

function youtubeId(url) {
  const match = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return match?.[1];
}

function rewriteHref(href) {
  try {
    const url = new URL(href, 'https://ayudachamilo.siempre.net.co');
    if (!url.hostname.includes('ayudachamilo.siempre.net.co')) return href;
    const slug = decodeURIComponent(url.pathname.replace(/^\/docs\//, '').replace(/\/$/, ''));
    const clean = slug.replace(/\u200b/g, '');
    return SLUG_TO_PATH.get(clean) ?? `/chamilo/${clean}`;
  } catch {
    return href;
  }
}

function richtext(html) {
  let text = html.replace(/<a class="batterdocs-anchor"[\s\S]*?<\/a>/gi, '');
  text = text.replace(/<li[^>]*>\s*<h([1-3])[^>]*>([\s\S]*?)<\/h\1>\s*<\/li>/gi, (_, _level, inner) => `\n\n### ${strip(inner)}\n\n`);
  text = text.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, (_, inner) => `\n\n### ${strip(inner)}\n\n`);
  text = text.replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, (_, inner) => `\n\n## ${strip(inner)}\n\n`);
  text = text.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => `\n- ${inline(inner)}`);
  text = text.replace(/<\/?(?:ul|ol)[^>]*>/gi, '\n');
  text = text.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, inner) => `\n\n${inline(inner)}\n\n`);
  text = text.replace(/<br\s*\/?>/gi, '\n');
  return cleanup(text);
}

function strip(html) {
  return decode(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/\s+#\s*$/, '').trim());
}

function inline(html) {
  let text = html.replace(/<(strong|b)>/gi, '**').replace(/<\/(strong|b)>/gi, '**');
  text = text.replace(/<(em|i)>/gi, '*').replace(/<\/(em|i)>/gi, '*');
  text = text.replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, label) => `[${strip(label)}](${rewriteHref(href)})`);
  text = text.replace(/<[^>]+>/g, '');
  return decode(text).replace(/\s+/g, ' ').trim();
}

function cleanup(text) {
  return text
    .replace(/casino|pin-?up|jackpot|kumar|tragamonedas/gi, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function extractContent(html) {
  const start = html.indexOf('id="betterdocs-single-content"');
  if (start < 0) return '';
  const from = html.indexOf('>', start) + 1;
  const ends = ['betterdocs-social-share', 'betterdocs-article-reactions', 'id="betterdocs-sidebar"']
    .map((marker) => html.indexOf(marker, from))
    .filter((index) => index > from);
  const cut = ends.length ? Math.min(...ends) : from + 80_000;
  return html.slice(from, cut);
}

function parseWidgets(html) {
  const blocks = [];
  const marker = 'elementor-widget elementor-widget-';
  let cursor = 0;
  while (cursor < html.length) {
    const idx = html.indexOf(marker, cursor);
    if (idx < 0) break;
    const typeStart = idx + marker.length;
    const type = html.slice(typeStart, typeStart + 40).split(/[\s"']/)[0];
    const chunk = html.slice(idx, idx + 12_000);
    if (type.startsWith('video')) {
      const encoded = chunk.match(/data-settings="([^"]+)"/)?.[1];
      const raw = encoded ? decode(encoded.replace(/\\+/g, '')) : chunk;
      const id = youtubeId(raw) ?? youtubeId(chunk.replace(/\\\//g, '/'));
      if (id) blocks.push({ type: 'video', id });
    } else if (type.startsWith('heading')) {
      const heading = chunk.match(/<h([1-3])[^>]*>([\s\S]*?)<\/h\1>/i);
      if (heading) {
        const text = strip(heading[2]).replace(/\s+#\s*$/, '');
        blocks.push({ type: 'heading', level: Number(heading[1]), text });
      }
    } else if (type.startsWith('text-editor') || type.startsWith('theme')) {
      const inner = chunk.match(/elementor-text-editor[\s\S]*?>([\s\S]*?)<\/div>\s*<\/div>/i)?.[1] ?? '';
      const md = richtext(inner);
      if (md) blocks.push({ type: 'text', text: md });
    } else if (type.startsWith('image')) {
      const src = chunk.match(/https:\/\/ayudachamilo\.siempre\.net\.co\/wp-content\/uploads\/[^"\s]+/i)?.[0];
      const full = src?.replace(/-\d+x\d+(?=\.(?:jpe?g|png|gif|webp))/i, '');
      if (full && !/iso-logo|CHAMILO_|docs-cat/i.test(full)) {
        blocks.push({ type: 'image', src: full, alt: chunk.match(/alt="([^"]*)"/)?.[1] || '' });
      }
    }
    cursor = typeStart + 1;
  }
  return blocks;
}

async function download(url, dest) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, buffer);
}

async function fetchHtml(url) {
  const response = await fetch(url, { headers: { 'user-agent': 'SIEMPRE.NET help importer' } });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

function sectionIndex(section, hrefBase) {
  const cards = section.pages.map(([, dest, title]) => {
    return `  <Card title=${yaml(title)} href="${hrefBase}/${dest}" description=${yaml('Abra la guía para ver el procedimiento.')} />`;
  });
  const childCards = (section.children ?? []).map((child) => (
    `  <Card title=${yaml(child.title)} href="${hrefBase}/${child.folder}/${child.pages[0][1]}" description=${yaml(child.description)} />`
  ));
  return `---
title: ${yaml(section.title)}
description: ${yaml(section.description)}
section: true
---

${section.description}

## Contenido de esta sección

<Cards>
${[...cards, ...childCards].join('\n')}
</Cards>
`;
}

async function importPage(sectionFolder, sourceSlug, destSlug, titleHint) {
  const url = `https://ayudachamilo.siempre.net.co/docs/${sourceSlug}/`;
  const html = await fetchHtml(url);
  const title = strip(html.match(/<title>([^<]+)<\/title>/i)?.[1] ?? titleHint)
    .replace(/\s+–\s+Ayuda de Chamilo$/i, '')
    .replace(/\u200b/g, '')
    .trim();
  const content = extractContent(html);
  const widgets = parseWidgets(content);
  const videos = widgets.filter((block) => block.type === 'video');
  const imageDir = path.join(IMAGES, sectionFolder, destSlug);
  let imageIndex = 0;
  const bodyParts = [];
  let pendingImages = [];

  const flushImages = () => {
    if (pendingImages.length === 0) return;
    const markup = pendingImages
      .map((image) => `<GuideImageTrigger src="${image.src}" alt=${yaml(image.alt)} />`)
      .join('\n');
    bodyParts.push(pendingImages.length > 1 ? `<GuideImageGroup>\n${markup}\n</GuideImageGroup>` : markup);
    pendingImages = [];
  };

  for (const block of widgets) {
    if (block.type === 'video') continue;
    if (block.type === 'image') {
      imageIndex += 1;
      const ext = path.extname(new URL(block.src).pathname) || '.jpg';
      const file = `step-${String(imageIndex).padStart(2, '0')}${ext.toLowerCase()}`;
      const dest = path.join(imageDir, file);
      try {
        await download(block.src, dest);
        pendingImages.push({
          src: `/images/guides/chamilo/${sectionFolder}/${destSlug}/${file}`,
          alt: block.alt || title,
        });
      } catch {
        flushImages();
      }
      continue;
    }
    flushImages();
    if (block.type === 'heading') {
      const hashes = '#'.repeat(Math.min(block.level, 3));
      if (block.level <= 2 && block.text.replace(/[¿?]/g, '').toLowerCase() === title.replace(/[¿?]/g, '').toLowerCase()) {
        continue;
      }
      bodyParts.push(`\n${hashes} ${block.text}\n`);
    }
    if (block.type === 'text') bodyParts.push(block.text);
  }
  flushImages();

  const description = (bodyParts.join(' ').replace(/[#*_`\[\]()]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 158))
    || title;
  const videoBlock = videos[0]
    ? `## Tutorial\n\n<GuideVideos compact>\n  <YouTube id=${yaml(videos[0].id)} title=${yaml(title)} />\n</GuideVideos>\n\n`
    : '';

  return {
    title,
    mdx: `---
title: ${yaml(title)}
description: ${yaml(description)}
guide: true
legacyUrl: ${yaml(url)}
---

${videoBlock}${bodyParts.join('\n\n').trim()}
`,
  };
}

async function writeSection(section, parentDir, hrefBase) {
  const dir = path.join(parentDir, section.folder);
  await mkdir(dir, { recursive: true });
  const pageEntries = [];
  for (const [sourceSlug, destSlug] of section.pages) {
    process.stdout.write(`  ${sourceSlug} -> ${destSlug}\n`);
    const imported = await importPage(section.folder, sourceSlug, destSlug, destSlug);
    await writeFile(path.join(dir, `${destSlug}.mdx`), imported.mdx, 'utf8');
    pageEntries.push([destSlug, imported.title]);
  }

  const metaPages = [
    ...pageEntries.map(([slug]) => slug),
    ...(section.children ?? []).flatMap((child) => [`---${child.title}---`, `...${child.folder}`]),
  ];
  await writeFile(path.join(dir, 'meta.json'), `${JSON.stringify({
    title: section.title,
    icon: section.icon,
    pages: metaPages,
  }, null, 2)}\n`, 'utf8');

  const indexSection = {
    ...section,
    pages: pageEntries.map(([slug, title]) => [slug, slug, title]),
  };
  await writeFile(path.join(dir, 'index.mdx'), sectionIndex(indexSection, hrefBase), 'utf8');

  for (const child of section.children ?? []) {
    await writeSection(child, dir, `${hrefBase}/${child.folder}`);
  }
}

async function main() {
  await mkdir(CONTENT, { recursive: true });
  const rootPages = [];
  for (const section of CATALOG) {
    console.log(section.title);
    await writeSection(section, CONTENT, `/chamilo/${section.folder}`);
    rootPages.push(`---${section.title}---`, `...${section.folder}`);
  }

  await writeFile(path.join(CONTENT, 'meta.json'), `${JSON.stringify({
    title: 'Chamilo',
    description: 'Aula virtual LMS de SIEMPRE.NET',
    icon: 'GraduationCap',
    pages: rootPages,
  }, null, 2)}\n`, 'utf8');

  await mkdir(path.dirname(HERO), { recursive: true });
  await download(
    'https://ayudachamilo.siempre.net.co/wp-content/uploads/2021/09/Ingresar-desde-SINA-1024x482.jpg',
    HERO,
  );
  console.log('done');
}

await main();
