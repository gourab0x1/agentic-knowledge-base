import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';

// fumadocs-core's default pageSchema strips any frontmatter field it
// doesn't declare (title/description/icon/full only) - status, genre,
// and kind already exist in every content file's frontmatter per
// docs/METADATA_STANDARD.md, but were previously invisible to code.
// This is the single schema extension every collection shares, so
// publication state and schema-type mapping have one source of truth
// across the whole site rather than being redeclared per collection.
const pageSchemaWithSeoFields = pageSchema.extend({
  status: z.enum(['Draft', 'In Review', 'Published', 'Deprecated']).optional(),
  genre: z.string().optional(),
  kind: z.string().optional(),
});

// You can customize Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

// Every other top-level collection (Essays, Playbooks, Templates, ...) is a
// separate defineDocs source with its own folder tree, sidebar, and route -
// see docs/PLATFORM_STRUCTURE.md for why these stay independent collections
// rather than being merged into Knowledge Base or Resource Library.
export const essays = defineDocs({
  dir: 'content/essays',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const playbooks = defineDocs({
  dir: 'content/playbooks',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const templates = defineDocs({
  dir: 'content/templates',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const aiSkills = defineDocs({
  dir: 'content/ai-skills',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const caseStudies = defineDocs({
  dir: 'content/case-studies',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const reviews = defineDocs({
  dir: 'content/reviews',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const bookNotes = defineDocs({
  dir: 'content/book-notes',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const library = defineDocs({
  dir: 'content/library',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const research = defineDocs({
  dir: 'content/research',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const directory = defineDocs({
  dir: 'content/directory',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export const glossary = defineDocs({
  dir: 'content/glossary',
  docs: {
    schema: pageSchemaWithSeoFields,
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export default defineConfig({
  mdxOptions: {
    // MDX options
  },
});
