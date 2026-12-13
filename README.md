# Agentic Knowledge Base (Kynetiq Resources)

Documentation-first marketing and AI-search knowledge platform built at [Kynetiq Labs](https://www.kynetiqlabs.com) and served at [kynetiqlabs.com/resources](https://www.kynetiqlabs.com/resources).

Designed for two consumers simultaneously: human operators researching marketing and distribution systems, and AI retrieval engines (`ChatGPT`, `Claude`, `Perplexity`, `Google AI Overviews`) parsing structured MDX and machine-readable endpoints.

## System Architecture

- **Framework:** Next.js App Router + Fumadocs MDX (`source.config.ts`)
- **Dual-audience retrieval:**
  - `/llms.txt`: concise index of platform structure and top-level references
  - `/llms-full.txt`: full normalized Markdown corpus for context ingestion
  - `/llms.mdx/*`: raw Markdown/MDX access per route
  - Dynamic Open Graph generation (`/og`), XML sitemap (`/sitemap.xml`), and AI-crawler `robots.ts`
- **Knowledge Graph Taxonomy (`content/`):**
  - `playbooks`, `essays`, `research`, `case-studies`, `reviews`
  - `ai-skills`, `templates`, `directory`, `glossary`, `library`, `book-notes`, `docs`
- **System Specifications (`docs/`):**
  - `PROJECT_CONTEXT.md`, `KNOWLEDGE_MODEL.md`, `KNOWLEDGE_TAXONOMY.md`, `CONTENT_LIFECYCLE.md`, `EDITORIAL_GUIDELINES.md`, `METADATA_STANDARD.md`, `PLATFORM_STRUCTURE.md`, `ARCHITECTURE_ROADMAP.md`

## Local Development

```bash
npm install
npm run dev
```

## Author

Maintained by [Gourab Paul](https://www.linkedin.com/in/gourab-paul/) at [Kynetiq Labs](https://www.kynetiqlabs.com).
