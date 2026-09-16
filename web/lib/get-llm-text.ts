import { readFile } from 'node:fs/promises';
import { source } from '@/lib/source';
import { describeGuideVideos } from '@/lib/video-status';

/**
 * Representación Markdown de una guía para consumidores de IA.
 * No se renderiza en la interfaz ni se añade al árbol de navegación.
 */
export async function getLLMText(page: (typeof source)['$inferPage']) {
  const processed = await page.data.getText('processed');
  const description = page.data.description ? `\n\n> ${page.data.description}` : '';
  const videoStatus = await describeGuideVideos(await getGuideSourceText(page, processed));

  return `# ${page.data.title}\n\nFuente: ${page.url}${description}\n\n${processed}${videoStatus ? `\n\n${videoStatus}` : ''}`;
}

async function getGuideSourceText(
  page: (typeof source)['$inferPage'],
  processed: string,
) {
  const filePath = 'file' in page ? (page.file as { absolutePath?: string }).absolutePath : undefined;
  if (filePath) {
    try {
      return await readFile(filePath, 'utf8');
    } catch {
      // Se usa el texto procesado si el archivo original no está disponible.
    }
  }

  try {
    return await page.data.getText('raw');
  } catch {
    return processed;
  }
}

/** Reúne todas las guías actuales en un único documento de contexto. */
export async function getLLMFullText() {
  const pages = await Promise.all(source.getPages().map(getLLMText));
  return pages.join('\n\n---\n\n');
}
