<div align="center">
  <a href="https://www.kynetiqlabs.com">
    <img src="https://www.kynetiqlabs.com/icon-48.png" width="44" height="44" alt="Kynetiq Labs" />
  </a>
  <h1>Agentic Knowledge Base</h1>
  <p>
    <strong>Modular AI-native knowledge and editorial block system built by Kynetiq Labs.</strong>
  </p>
  <p>
    Designed for two co-equal consumers: human practitioners reading on the web and AI answer engines retrieving structured knowledge over Markdown and machine-readable endpoints.
  </p>
  <p>
    <a href="#system-architecture">Architecture</a>
    &nbsp;&middot;&nbsp;
    <a href="#knowledge-model">Knowledge Model</a>
    &nbsp;&middot;&nbsp;
    <a href="#content-taxonomy">Content Blocks</a>
    &nbsp;&middot;&nbsp;
    <a href="#machine-retrieval-surface">AI Retrieval</a>
    &nbsp;&middot;&nbsp;
    <a href="#local-development">Local Setup</a>
  </p>
</div>

---

## Overview

Most content platforms optimize for a single consumer, treating either human typography or machine legibility as an afterthought. This system treats both as first-class constraints across a permanent, cross-linked knowledge graph rather than chronological blog posts that decay over time.

Built on **Next.js App Router**, **Fumadocs MDX**, **Zod**, and **FlexSearch**, the platform compiles structured MDX knowledge blocks once and publishes them simultaneously as an editorial web application and an LLM-ready retrieval corpus.

```mermaid
flowchart TB
  subgraph Source["Structured Knowledge Graph (content/ & source.config.ts)"]
    G1["Playbooks, Essays & Research"]
    G2["Case Studies, Reviews & AI Skills"]
    G3["Templates, Directory, Glossary & Library"]
  end

  Source --> Engine["Fumadocs MDX + Metadata & Taxonomy Validation"]

  Engine --> Human["Human Web Surface (Next.js App Router)"]
  Engine --> Machine["AI Retrieval Surface"]

  Human --> H1["Modular Route Groups (src/app/*)"]
  Human --> H2["Full-Text Search (FlexSearch + /api/search)"]
  Human --> H3["Dynamic Social Previews (/og)"]

  Machine --> M1["/llms.txt (Platform Index)"]
  Machine --> M2["/llms-full.txt (Full Corpus)"]
  Machine --> M3["/llms.mdx/* (Raw Route MDX)"]
  Machine --> M4["/sitemap.xml & /robots.txt"]
```

---

## Knowledge Model

Every entry in the system separates **what a unit of knowledge is** (Genre) from **the job a reader is trying to do** (System), as formalized in [`docs/KNOWLEDGE_MODEL.md`](./docs/KNOWLEDGE_MODEL.md):

- **Genres** define truth-claim structure and canonical format (definitions, playbooks, case studies, research notes, templates, tool reviews).
- **Systems** assemble multiple genres around user intent without duplicating or drifting the underlying canonical source.
- **Continuous Maintenance** replaces publication-date decay with versioned, agent-maintained updates governed by [`docs/CONTENT_LIFECYCLE.md`](./docs/CONTENT_LIFECYCLE.md) and [`docs/EDITORIAL_GUIDELINES.md`](./docs/EDITORIAL_GUIDELINES.md).

---

## Content Blocks

Twelve modular MDX collections live under `content/` and map directly to dedicated App Router routes under `src/app/`:

| Collection | Route | Purpose |
| :--- | :--- | :--- |
| `playbooks` | `/playbooks` | Step-by-step operational execution guides |
| `essays` | `/essays` | Long-form synthesis and strategic arguments |
| `research` | `/research` | Empirical findings, benchmarks, and market studies |
| `case-studies` | `/case-studies` | Applied breakdowns of systems and brand launches |
| `reviews` | `/reviews` | Structured evaluations of tools and platforms |
| `ai-skills` | `/ai-skills` | Reusable agent instruction modules and skill patterns |
| `templates` | `/templates` | Ready-to-adapt frameworks and worksheets |
| `directory` | `/directory` | Curated ecosystem index and reference tools |
| `glossary` | `/glossary` | Canonical definitions for marketing and AI-search concepts |
| `library` | `/library` | Primary external references and reading lists |
| `book-notes` | `/book-notes` | Structured distillations of foundational texts |
| `docs` | `/docs` | Platform documentation and internal references |

---

## Machine Retrieval Surface

Every route is engineered for deterministic extraction by search crawlers and LLM agents:

| Endpoint | Format | Role |
| :--- | :--- | :--- |
| `/llms.txt` | Plain Text / Markdown | Compact top-level index of collections and canonical links |
| `/llms-full.txt` | Plain Text / Markdown | Consolidated corpus export for long-context ingestion |
| `/llms.mdx/*` | Raw MDX | Per-page clean Markdown representation without HTML chrome |
| `/api/search` | JSON | Indexed full-text search backed by FlexSearch |
| `/og` | Image | Dynamic Open Graph card generation |
| `/sitemap.xml` & `/robots.txt` | XML / Text | Crawl discovery and explicit bot directives |

---

## Repository Structure

```text
.
├── LICENSE
├── README.md
├── package.json
├── next.config.mjs
├── source.config.ts                     # Fumadocs MDX collection schemas
├── proxy.ts                             # Base-path / reverse-proxy integration helpers
├── content/                             # 12 modular MDX knowledge collections
├── docs/                                # Architecture & editorial specifications
│   ├── ARCHITECTURE_ROADMAP.md
│   ├── CONTENT_INVENTORY.md
│   ├── CONTENT_LIFECYCLE.md
│   ├── EDITORIAL_GUIDELINES.md
│   ├── KNOWLEDGE_MODEL.md
│   ├── KNOWLEDGE_TAXONOMY.md
│   ├── METADATA_STANDARD.md
│   ├── PLATFORM_STRUCTURE.md
│   └── PROJECT_CONTEXT.md
└── src/
    └── app/
        ├── (home)/                      # Landing surface
        ├── api/                         # Search and platform handlers
        ├── llms.txt/                    # Machine-readable site index
        ├── llms-full.txt/               # Full-corpus export route
        ├── llms.mdx/                    # Per-route raw MDX endpoint
        ├── og/                          # Dynamic OG image route
        └── [collection routes]/         # Playbooks, essays, glossary, ai-skills, etc.
```

---

## Local Development

```bash
# Install dependencies (triggers fumadocs-mdx generation via postinstall)
npm install

# Run local development server
npm run dev

# Validate MDX schemas, Next.js route types, and TypeScript
npm run types:check

# Build production bundle
npm run build
```

---

## License

MIT License. Copyright (c) 2026 [Kynetiq Labs](https://www.kynetiqlabs.com).
