# Content platform

This directory is the registry for every content type on the site, and the
one boundary that keeps cross-cutting systems decoupled from any particular
content backend.

## The architecture rule

**Every cross-cutting content system - search, llms.txt, llms-full.txt, and
anything built later (sitemap.xml, RSS, JSON feeds, AI feeds, embeddings,
semantic search, related content, a recommendation engine, an entity graph,
internal linking, topic clustering, analytics, content audits, broken-link
detection, future AI systems) - must consume `registry.ts` and nothing else.**

**No file may import from `fumadocs-core`, `fumadocs-ui`, or `fumadocs-mdx`
except:**
- `src/lib/source.ts` (docs rendering)
- `src/lib/content/adapters/docs.adapter.ts` (this directory's one Fumadocs-aware file)
- The docs rendering pages/layouts themselves (`src/app/docs/**`)

This is permanent, not a preference. Fumadocs is one content backend among
many the platform will eventually have (Markdown today; a CMS, a database, a
GraphQL API, or generated content later) - it must never become load-bearing
for anything outside the Docs provider.

## How it works

- **`types.ts`** - `ContentEntry` and `ContentProvider`, the only shapes
  every consumer is allowed to know about.
- **`url-resolver.ts`** - the one module that owns URL-shaping (basePath
  today; canonical/absolute URL generation later, when something needs it).
- **`adapters/`** - one file per content type, each translating that type's
  native representation into `ContentEntry[]`. This is the *only* place
  backend-specific code is allowed to live.
- **`registry.ts`** - `ContentProvider[]`. Nothing more.
- **`llms-format.ts`** - shared formatting helpers used by both llms routes.

## Adding a new content type

1. Define the collection wherever makes sense for it (a new Fumadocs
   collection, a CMS client, a database query, a fetch call - whatever is
   native to that content).
2. Write `<type>.adapter.ts` implementing `ContentProvider`.
3. Add one line to `registry.ts`.

Search and llms.txt need zero changes. Neither will any future consumer that
was built against the registry instead of a specific provider.
