import { defineDocs, defineConfig } from 'fumadocs-mdx/config';
import { pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema.extend({
      guide: z.boolean().optional(),
      section: z.boolean().optional(),
      product: z.boolean().optional(),
    }).passthrough(),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});

type MdNode = { type: string; name?: string | null; children?: MdNode[] };

/**
 * Quita los bloques <GuideImagePending> (capturas que todavía no existen) en
 * todos los entornos: no se muestran, no entran al buscador ni al texto que lee
 * el asistente. El inventario está en docs/capturas-pendientes.xlsx.
 * Para verlos en local, arranque con SHOW_PENDING_CAPTURES=true pnpm dev.
 * Cuando la captura exista, se reemplaza el bloque por <GuideImageTrigger>.
 */
function remarkHidePendingCaptures() {
  const removePending = (node: MdNode) => {
    if (!node.children) return;
    node.children = node.children.filter(
      (child) => !(child.type === 'mdxJsxFlowElement' && child.name === 'GuideImagePending'),
    );
    node.children.forEach(removePending);
  };

  return (tree: MdNode) => {
    if (process.env.SHOW_PENDING_CAPTURES !== 'true') removePending(tree);
  };
}

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkHidePendingCaptures],
  },
});
