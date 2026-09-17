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

export default defineConfig();
