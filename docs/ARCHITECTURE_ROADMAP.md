# Architecture Roadmap

This is the permanent, long-term evolution plan for the Kynetiq Labs content
platform. It is not a sprint backlog and not a task list for one person's
next session - it is the record of what the architecture is, why it's built
that way, and what's intentionally postponed.

**This file should be updated whenever architecture changes, not reconstructed
from conversation history.** If a decision was made, a tradeoff was accepted,
or a gap was found, it belongs here, permanently, not in a chat transcript
that will eventually scroll out of context.

Scope note: this document tracks *architecture and platform capability*, not
content-authoring progress. What's actually written inside the Docs pillars
is tracked separately by the taxonomy table in
`.claude/skills/kynetiq-docs/SKILL.md`.

---

# Completed Foundation

### Cloudflare reverse proxy
- **Goal:** Serve the documentation app transparently under
  `kynetiqlabs.com/resources/*` while Framer continues serving the root
  domain, so the two independently-hosted apps read as one site.
- **Why it exists:** The docs app is hosted on Vercel; the marketing site is
  hosted on Framer. Neither can host the other's routes directly.
- **Priority:** Critical - blocking requirement for launch under the real domain.
- **Current status:** Worker script complete (transparent pass-through,
  redirect rewriting, `X-Forwarded-*` headers, 502 handling, self-scoping
  `/resources` guard). Deployment to the actual Cloudflare account/zone and
  final route binding is a manual step outside this project's tooling -
  confirm both `kynetiqlabs.com/resources` and `kynetiqlabs.com/resources/*`
  are bound to it, and that the `www` DNS record is proxied.
- **Dependencies:** None remaining on the code side.

### `/resources` basePath migration
- **Goal:** Make Next.js aware it's served under a subpath so every internally
  generated link, asset path, and API route resolves correctly.
- **Why it exists:** Required for the reverse-proxy setup above to work at
  all - without it, `next/link` and `/_next/*` assets would resolve to the
  wrong paths the moment the app is proxied under a subpath.
- **Priority:** Critical.
- **Current status:** ✅ Complete. `basePath: '/resources'` set in
  `next.config.mjs`, deployed, verified live.
- **Dependencies:** None.

### Search endpoint fix under basePath
- **Goal:** Make the search dialog call the correct, basePath-prefixed API route.
- **Why it exists:** Fumadocs' default search client resolves its own base
  path via a Vite-specific mechanism that is a permanent no-op in this
  Next.js build - confirmed by reading the client source directly. Left
  unfixed, search would silently 404 on every query.
- **Priority:** Critical.
- **Current status:** ✅ Complete (superseded by the registry-driven search
  rewrite below, but the underlying fix - an explicit `api` override rather
  than relying on Fumadocs' default - is what made search work at all).
- **Dependencies:** None.

### OG image URL fix under basePath
- **Goal:** Correct `og:image` URLs for docs pages so social previews resolve.
- **Why it exists:** `docsImageRoute` fed `openGraph.images` as a raw string
  outside `next/link`'s automatic basePath prefixing.
- **Priority:** Medium.
- **Current status:** ✅ Complete, verified live.
- **Dependencies:** None.

### Systemic internal-link bug fix
- **Goal:** Fix every internal cross-link across published content.
- **Why it exists:** All internal links were authored as absolute-style paths
  (`/8-seo-search-discovery/...`) rather than the `./`/`../`-relative form
  Fumadocs' `resolveHref` actually auto-resolves - confirmed by reading
  `resolveHref`'s implementation directly. Every such link silently 404'd.
- **Priority:** Critical (content was live and broken).
- **Current status:** ✅ Complete - 232 links across 41 files corrected;
  `kynetiq-docs` skill guidance updated so future-generated content doesn't
  repeat the mistake.
- **Dependencies:** None.
- **Known open follow-up:** a separate class of link issue remains -
  forward references from finished pillars into pillars/subtopics that don't
  exist yet (92 links found in the earlier audit). Tracked under **Pillar
  relationships** in Knowledge Architecture below, not here, since fixing it
  is a content/taxonomy decision, not a code bug.

### ContentProvider / ContentEntry interface
- **Goal:** One small, permanent, backend-agnostic contract every content
  type implements, so no cross-cutting system ever needs to know where
  content actually comes from.
- **Why it exists:** Originally, search and llms.txt only knew about the
  Docs collection; Essays were invisible to both because they were built as
  a raw array outside any shared abstraction.
- **Priority:** Critical - this is the foundation everything else in this
  document builds on.
- **Current status:** ✅ Complete. `ContentEntry` (`id`, `url`, `title`,
  `description?`, `content`, `breadcrumbs?`, `tags?`, `metadata?`) and
  `ContentProvider` (`id`, `title`, `getEntries()`, `includeInSearch?`,
  `includeInLlms?`) defined in `src/lib/content/types.ts`.
- **Dependencies:** None.

### Registry
- **Goal:** A single `ContentProvider[]` array that is the one source of
  truth for every cross-cutting content system.
- **Current status:** ✅ Complete - `src/lib/content/registry.ts`, two
  providers registered today (docs, essays).
- **Dependencies:** ContentProvider interface.

### Adapter pattern
- **Goal:** Isolate all backend-specific translation logic to exactly one
  file per content type; nothing outside an adapter may know how that
  content type actually stores or renders itself.
- **Current status:** ✅ Complete - `docs.adapter.ts` (wraps the existing
  Fumadocs `loader()` Source, unchanged), `essays.adapter.ts` (wraps the
  existing flat `defineCollections` array, **no migration required**).
- **Dependencies:** ContentProvider interface.
- **Known asymmetry (see design review):** `docs.adapter.ts` goes through
  Fumadocs' stable, documented `loader()`/Source API; `essays.adapter.ts`
  reaches directly into fumadocs-mdx's generated collection output, since
  essays were deliberately never migrated to `defineDocs`. This means
  essays.adapter.ts is more exposed to a Fumadocs-internal shape change than
  docs.adapter.ts is - an accepted tradeoff, not an oversight, but worth
  monitoring if fumadocs-mdx ever changes its collection entry shape.

### Unified search
- **Goal:** Search results include every registered provider, not just docs.
- **Current status:** ✅ Complete and verified live - essays now appear in
  search results for the first time ever. Rewritten against
  `createSearchAPI('simple', ...)` (the lower-level, publicly exported
  primitive) rather than the single-source `createFromSource` helper.
- **Dependencies:** Registry, adapters.

### Unified llms.txt
- **Goal:** The machine-readable site index includes every registered
  provider, grouped sensibly, not just docs.
- **Current status:** ✅ Complete and verified live - entries grouped by
  first breadcrumb within each provider's own section; essays included for
  the first time.
- **Dependencies:** Registry, adapters, `llms-format.ts`.

### Unified llms-full.txt
- **Goal:** Same as above, for the full-text dump.
- **Current status:** ✅ Complete and verified live - zero unprefixed
  `/docs` links remain anywhere in the output.
- **Dependencies:** Registry, adapters, `llms-format.ts`.

### URL resolver
- **Goal:** One module owning every URL-shaping concern (basePath today;
  canonical/absolute URL generation, multi-domain, CDN, staging later).
- **Current status:** ✅ Complete for today's actual need (`toPublicPath`,
  `rewriteInternalLinks`). `toAbsoluteUrl`/`toCanonicalUrl` deliberately not
  yet implemented - no consumer exists for them yet (see Near-term
  Improvements: sitemap.xml, canonical URLs). The design review's finding
  that `docs.adapter.ts` and `source.ts` passed the literal `'/docs'`
  instead of the canonical `docsRoute` constant has since been fixed - see
  **URL routing constant consolidation** below.
- **Dependencies:** None.

### Essays integrated into search and llms
- **Goal:** Essays should be discoverable through the same search box and
  machine-readable feeds users already have for docs.
- **Current status:** ✅ Complete, verified live, with zero migration of the
  essays content collection.
- **Dependencies:** ContentProvider architecture.

### Future-proof provider architecture
- **Goal:** Adding a new content type should require exactly two things -
  write an adapter, add one line to the registry - with zero changes to
  search, llms.txt, or llms-full.txt.
- **Current status:** ✅ Complete and validated by direct design review -
  the core boundary (only the docs adapter and `source.ts` may import
  Fumadocs) holds everywhere it was checked, with one confirmed exception
  (see Near-term Improvements).
- **Dependencies:** Everything above.

### URL routing constant consolidation
- **Goal:** Every call site that rewrites internal links uses the same
  canonical `docsRoute` constant - never a hand-typed `'/docs'` literal.
- **Why it exists:** Found in the post-implementation design review:
  `docs.adapter.ts` and `source.ts` both passed the literal string `'/docs'`
  into `rewriteInternalLinks` instead of importing `docsRoute` from
  `shared.ts` - a small but real duplication of the exact routing constant
  the URL resolver module exists to centralize.
- **Priority:** Low - cosmetic, but compounds silently if left.
- **Current status:** ✅ Complete - both call sites now import and pass
  `docsRoute`; verified with a clean `tsc --noEmit` and production build.
- **Dependencies:** None.

### Consistent link rewriting across providers
- **Goal:** Every `ContentProvider` that emits markdown runs it through
  `rewriteInternalLinks` before returning it, so `ContentEntry.content` is
  always public-URL-safe regardless of which provider produced it.
- **Why it exists:** Found in the design review: `docs.adapter.ts` rewrote
  internal links, but `essays.adapter.ts` didn't - invisible only because
  the one published essay happens to contain no internal links yet. The
  first essay that links to a doc page would have silently reproduced the
  same missing-prefix bug the 232-link fix already solved once.
- **Priority:** Medium - latent until content changes, then immediate.
- **Current status:** ✅ Complete - `essays.adapter.ts` now calls
  `rewriteInternalLinks(content, docsRoute)`, identical in shape to the docs
  adapter. Verified live: no internal links exist in the current essay to
  rewrite, so output is unchanged today; the fix is proven by type-check and
  build, not by a visible diff. As a related cleanup, the three `as string`
  casts on `entry.title`/`description`/`date` in the same file were removed
  - the underlying Zod schema (`z.object({ title, description, date })` in
  `source.config.ts`) already flows through fumadocs-mdx's generated types
  correctly, so the casts were unnecessary and are confirmed safe to drop by
  a clean `tsc --noEmit`.
- **Dependencies:** URL resolver.

### Provider failure isolation
- **Goal:** One failing provider must not take down search, llms.txt, or
  llms-full.txt for every other provider.
- **Why it exists:** Found in the design review: all three registry
  consumers used `Promise.all`, which rejects entirely the moment any single
  provider's `getEntries()` rejects. Invisible today because both current
  providers are file-based and can't fail at request time, but a hazard the
  moment the first network-backed provider (CMS/database/API) is added.
- **Priority:** Was low today, rising to high once a network-backed provider
  exists - fixed now while it's cheap, ahead of that need.
- **Current status:** ✅ Complete - `api/search/route.ts`, `llms.txt/route.ts`,
  and `llms-full.txt/route.ts` all replaced `Promise.all` with
  `Promise.allSettled`, logging and excluding any rejected provider while
  still serving every provider that succeeded. Verified live: both
  Documentation and Essays sections still render correctly in all three
  routes after the change. No shared helper was introduced - each of the
  three call sites implements the same small settle/log/flatten pattern
  independently, matching the existing decision to leave llms.txt and
  llms-full.txt's outer shell duplicated rather than abstracted.
- **Dependencies:** Registry.

### Content-generation skills
- **Goal:** Make ongoing content production repeatable and self-tracking
  across sessions, rather than re-deriving taxonomy/rules from scratch
  every time.
- **Current status:** ✅ Complete - `.claude/skills/kynetiq-docs/SKILL.md`
  (17-pillar taxonomy, per-article template, one-pillar-per-run batching)
  and `.claude/skills/kynetiq-essays/SKILL.md` (long-form voice rules,
  topic backlog).
- **Dependencies:** None.

---

# Near-term Improvements

### Fix `proxy.ts` markdown negotiation under basePath
- **Goal:** Make `.md`-suffix and markdown-content-negotiated requests
  (e.g. `technical-seo.md`) resolve correctly.
- **Why it exists:** Confirmed broken - the underlying route it rewrites to
  works perfectly (200, correct content) when hit directly, so the bug is
  isolated specifically to `proxy.ts`'s pathname-matching under `basePath`.
  Not caused by, or related to, the ContentProvider redesign.
- **Priority:** Medium - degrades an AI-agent/markdown-consumption feature,
  doesn't affect human-facing pages.
- **Current status:** Diagnosed, not fixed.
- **Dependencies:** None technical; needs focused debugging of
  `fumadocs-core/negotiation`'s `rewritePath` interaction with Next's
  basePath-stripped `request.nextUrl.pathname`.

### Decide the search-engine-library import exception
- **Goal:** Resolve whether `fumadocs-core/search/server` importing directly
  inside `api/search/route.ts` is an accepted exception to "no file outside
  the docs adapter may import Fumadocs," or whether it should be wrapped
  behind a thin, neutral `search-engine.ts`.
- **Why it exists:** Found in design review - a literal (if arguably
  defensible in spirit) breach of the stated import boundary, since it's
  being used purely as generic search infrastructure, never to reach Docs
  content directly.
- **Priority:** Low - a documentation/rule-clarity decision more than a bug.
- **Current status:** Flagged, undecided.
- **Dependencies:** None.

### sitemap.xml
- **Goal:** Generate a standards-compliant sitemap covering every registered
  provider's public URLs.
- **Why it exists:** Confirmed completely absent from the project in an
  earlier audit - no `sitemap.ts` anywhere. Was explicitly required in the
  original project brief.
- **Priority:** High - directly affects SEO/crawlability, which is the
  entire point of this platform.
- **Current status:** Not started.
- **Dependencies:** Registry (✅ ready); `toAbsoluteUrl` in the URL resolver
  (not yet implemented - this is its first real consumer).

### robots.txt
- **Goal:** A standard robots.txt permitting full crawl of the docs/essays
  sections.
- **Why it exists:** Confirmed completely absent. Required by the original brief.
- **Priority:** High - trivial to build, currently just missing.
- **Current status:** Not started.
- **Dependencies:** None (doesn't need the registry - static content).

### Canonical URLs
- **Goal:** Every page emits an explicit `alternates.canonical` tag.
- **Why it exists:** Confirmed absent everywhere in the metadata audit -
  no page in the project sets this today.
- **Priority:** High - directly affects duplicate-content handling in search.
- **Current status:** Not started.
- **Dependencies:** `toCanonicalUrl` in the URL resolver (reserved, not yet
  implemented - this is its first real consumer).

### Twitter Cards
- **Goal:** `twitter` metadata alongside the existing (partial) Open Graph tags.
- **Why it exists:** Confirmed absent everywhere. Without it, platforms that
  check specifically for Twitter Card tags fall back to whatever Open Graph
  exists, which today is docs-only and incomplete.
- **Priority:** Medium.
- **Current status:** Not started.
- **Dependencies:** None blocking, but naturally paired with completing
  Open Graph coverage on the homepage and essays pages (currently only docs
  pages set `openGraph` at all).

### JSON-LD
- **Goal:** Structured data (`Article`/`TechArticle`/`BreadcrumbList`
  schema.org markup) on docs and essay pages.
- **Why it exists:** Confirmed completely absent, despite this being a
  documentation/article-heavy site where it's directly applicable.
- **Priority:** Medium - meaningful for AI/search citation, not urgent for
  human-facing UX.
- **Current status:** Not started.
- **Dependencies:** Registry (`ContentEntry` already carries enough - title,
  description, breadcrumbs - to generate basic structured data per entry).

### RSS feed
- **Goal:** A feed for the Essays provider (and later, Blog/News).
- **Why it exists:** Confirmed absent. Essays' `getEntries()` already returns
  everything a feed generator needs.
- **Priority:** Low-Medium - nice-to-have, not blocking launch.
- **Current status:** Not started.
- **Dependencies:** Registry (✅ ready) - genuinely one of the cheapest items
  on this list to build given the architecture already in place.

### GA4
- **Goal:** Real analytics on the docs platform.
- **Why it exists:** Explicitly required in the original project brief;
  never implemented.
- **Priority:** High - no visibility into real usage today.
- **Current status:** Not started.
- **Dependencies:** None architectural - a script tag and a property ID.

### Google Search Console
- **Goal:** Verify and monitor the docs platform's indexing/search performance.
- **Why it exists:** Explicitly required in the original brief.
- **Priority:** High, and blocked behind sitemap.xml existing first.
- **Current status:** Not started.
- **Dependencies:** sitemap.xml (should exist before submitting to GSC).

### Favicon basePath verification
- **Goal:** Confirm whether Next 16's metadata API auto-applies `basePath`
  to the `icons.icon` field, or whether it needs manual prefixing like the
  OG image URL did.
- **Why it exists:** Flagged as genuinely unverified twice now - explicitly
  called out as "don't assume, test" territory.
- **Priority:** Low - cosmetic (missing favicon doesn't break functionality).
- **Current status:** Flagged, not tested.
- **Dependencies:** None - a five-minute check in a browser once prioritized.

---

# Platform Evolution

Architectural capabilities that are real, valuable, and intentionally not
being built yet. Every item here consumes `ContentEntry` exclusively - none
of them should ever need to know which provider an entry came from.

### ContentGraph
- **Goal:** A structural graph connecting `ContentEntry` records to each
  other (by explicit link, shared tags, breadcrumb proximity, or topical
  similarity) as its own first-class data structure.
- **Why it exists:** Several items below (internal linking engine, entity
  graph, topic clustering, related content) are really different views onto
  the same underlying graph - building that graph once, generically, avoids
  four separate ad hoc implementations later.
- **Priority:** Medium - foundational for several other items, but nothing
  urgent depends on it yet.
- **Current status:** Not started.
- **Dependencies:** Registry (✅ ready). Likely the prerequisite for: Related
  content engine, Internal linking engine, Entity graph, Topic clustering.

### Related content engine
- **Goal:** Surface "related pages" on every docs/essay page automatically.
- **Priority:** Medium.
- **Current status:** Not started.
- **Dependencies:** ContentGraph or Embeddings (either could power this;
  which one first is an open design question, not yet decided).

### Internal linking engine
- **Goal:** Suggest or automatically insert internal cross-links while
  content is being authored, rather than relying on the author to remember
  every relevant sibling page.
- **Why it exists:** Directly motivated by the 92-broken-forward-reference
  finding and the `resolveHref` `./`/`../`-only quirk discovered during this
  migration - both are symptoms of internal linking being entirely manual
  today.
- **Priority:** Medium-High given the concrete pain already observed.
- **Current status:** Not started.
- **Dependencies:** ContentGraph.

### Entity graph
- **Goal:** Model the actual named entities (frameworks, tools, companies,
  concepts) referenced across content, independent of which page mentions them.
- **Priority:** Low - valuable for AI/semantic search positioning, not
  urgent for current scale.
- **Current status:** Not started.
- **Dependencies:** ContentGraph, likely NLP/entity-extraction over
  `ContentEntry.content`.

### Recommendation engine
- **Goal:** "What to read next" personalized beyond simple breadcrumb-sibling logic.
- **Priority:** Low.
- **Current status:** Not started.
- **Dependencies:** Embeddings, usage analytics (GA4, listed above).

### Semantic search
- **Goal:** Search that matches on meaning, not just keyword/tokenizer overlap.
- **Priority:** Medium - directly relevant to this platform's own
  AEO/GEO subject matter.
- **Current status:** Not started.
- **Dependencies:** Embeddings, vector search infrastructure.

### Embeddings
- **Goal:** Vector representations of every `ContentEntry` for semantic
  operations.
- **Priority:** Medium - the prerequisite for several higher-value items above.
- **Current status:** Not started.
- **Dependencies:** Registry (✅ ready - this is exactly the kind of
  cross-cutting consumer the architecture was built to support without
  touching search/llms code).

### Vector search
- **Goal:** A search backend/mode that queries embeddings rather than
  (or alongside) the current Orama tokenizer-based index.
- **Priority:** Low-Medium.
- **Current status:** Not started.
- **Dependencies:** Embeddings.

### Topic clustering
- **Goal:** Automatically group entries into topic clusters rather than
  relying solely on the manually-authored pillar/topic taxonomy.
- **Priority:** Low.
- **Current status:** Not started.
- **Dependencies:** Embeddings or ContentGraph.

### Learning paths
- **Goal:** Ordered, guided sequences through a subset of content (a platform
  *capability* - rendering and tracking a curated sequence of entries).
- **Why it exists:** Distinct from, but related to, a gap already found in
  the content taxonomy audit: "Learning Paths" was explicitly named in the
  original project brief as a target content type and never made it into
  pillar 17's actual sub-topic list. That's a taxonomy/content gap (see
  Knowledge Architecture); this entry is about the platform machinery to
  actually render and track a learning path once one exists.
- **Priority:** Low.
- **Current status:** Not started.
- **Dependencies:** Registry; a taxonomy decision on how a "path" references
  a sequence of entries (likely via `metadata`).

### AI content recommendations
- **Goal:** Use an LLM to suggest what to write next, what's thin, what's outdated.
- **Priority:** Low.
- **Current status:** Not started.
- **Dependencies:** Registry, Embeddings, and likely reuses the same
  taxonomy source of truth the `kynetiq-docs` skill already maintains.

### Content quality audits
- **Goal:** Automated flags for thin content, missing descriptions,
  stale pages, inconsistent voice.
- **Priority:** Medium - genuinely cheap to build given what already exists.
- **Current status:** Not started.
- **Dependencies:** Registry only (✅ ready) - notably lighter-weight than
  its neighbors in this section; every `ContentEntry` already carries
  enough (title, description, content length) for a first version of this.

### Broken link detection
- **Goal:** Automatically detect entries whose content links to a URL that
  doesn't correspond to any registered entry.
- **Why it exists:** Directly motivated by the 92-broken-forward-reference
  finding from the content audit earlier in this project.
- **Priority:** Medium-High - the underlying problem is already known and
  quantified, just not automated.
- **Current status:** Not started.
- **Dependencies:** Registry only (✅ ready) - like content quality audits,
  this is genuinely low-effort relative to its neighbors: cross-reference
  every entry's content against the full set of registered `url`s.

---

# Future Content Providers

The adapter pattern and registry are already built and validated - adding
any provider below is, architecturally, "write an adapter, add one line to
`registry.ts`." What actually gates each one is a content/product decision
(should this exist, what's its taxonomy), not a technical blocker, except
where noted.

### Blogs
- **Goal:** Opinionated, timely, shorter-form posts - distinct from Essays'
  long-form single-author voice and Docs' reference voice.
- **Priority:** Medium.
- **Current status:** Not started.
- **Dependencies:** Adapter pattern (✅ ready). Needs its own voice/style
  guide the way `kynetiq-essays`'s skill defines one for essays.

### Articles
- **Goal:** A general-purpose provider for content that doesn't fit Docs,
  Essays, or Blog specifically.
- **Priority:** Low - likely to be subsumed by more specific providers below
  once defined.
- **Current status:** Not started.
- **Dependencies:** Adapter pattern (✅ ready).

### Case Studies
- **Goal:** Real customer/usage narratives.
- **Priority:** Medium.
- **Current status:** Not started.
- **Dependencies:** Adapter pattern (✅ ready).

### Research Papers
- **Goal:** Original research/data-backed publications.
- **Priority:** Low.
- **Current status:** Not started.
- **Dependencies:** Adapter pattern (✅ ready); likely needs PDF or long-form
  asset handling beyond plain MDX.

### Templates
- **Goal:** Downloadable/copyable reusable templates.
- **Priority:** Medium - explicitly named in the original project brief's
  long-term goal.
- **Current status:** Not started (pillar 17 has a placeholder `templates`
  sub-topic, but that's a Docs-taxonomy entry, not a separate provider - a
  decision on which one this actually belongs in is needed).
- **Dependencies:** Adapter pattern (✅ ready).

### Checklists
- **Goal:** Actionable, structured checklists.
- **Priority:** Medium.
- **Current status:** Not started (same taxonomy-vs-provider decision as Templates).
- **Dependencies:** Adapter pattern (✅ ready).

### Frameworks
- **Goal:** A canonical, reusable reference for named strategic frameworks.
- **Why it exists / naming conflict flagged:** This name is already in use
  twice in the existing Docs taxonomy - as a sub-topic under
  Marketing Foundations (pillar 1) and as a planned sub-topic under
  Resources & Reference (pillar 17). Before building this as a *separate
  provider*, decide whether "Frameworks" should be a provider at all, or
  whether it should stay a Docs sub-topic (possibly consolidating the two
  existing taxonomy entries into one).
- **Priority:** Low until the naming/taxonomy question is resolved.
- **Current status:** Not started - blocked on a decision, not on architecture.
- **Dependencies:** A Knowledge Architecture decision (see Taxonomy below).

### Resources
- **Goal:** General free-resource hub.
- **Priority:** Low - likely overlaps heavily with Templates/Checklists/Downloads.
- **Current status:** Not started.
- **Dependencies:** Same taxonomy-vs-provider decision as Templates/Checklists.

### Downloads
- **Goal:** Distributable files (PDFs, spreadsheets, etc.), not just rendered pages.
- **Priority:** Low.
- **Current status:** Not started.
- **Dependencies:** Adapter pattern (✅ ready for the metadata/listing side);
  needs actual file-hosting/asset strategy, which is a new technical
  concern this platform hasn't needed yet.

### News
- **Goal:** Short, dated, frequently-published items (product updates,
  industry news).
- **Priority:** Low.
- **Current status:** Not started.
- **Dependencies:** Adapter pattern (✅ ready); pairs naturally with RSS
  (Near-term Improvements) once it exists.

### CMS provider
- **Goal:** A `ContentProvider` backed by a real headless CMS rather than
  MDX files in this repo.
- **Why it exists:** Explicitly named in the original architecture
  conversation as the reason the registry had to be backend-agnostic in
  the first place.
- **Priority:** Low today - no CMS has been chosen yet.
- **Current status:** Not started.
- **Dependencies:** A CMS vendor decision. Provider failure isolation (see
  Completed Foundation) is already in place, so this - the first provider
  that can genuinely fail at request time - is no longer blocked on it.

### Database provider
- **Goal:** A `ContentProvider` backed by a database table/query.
- **Priority:** Low.
- **Current status:** Not started.
- **Dependencies:** Same as CMS provider - a real data source needs to exist
  first. Provider failure isolation is already in place.

### Remote API provider
- **Goal:** A `ContentProvider` backed by a third-party or internal API.
- **Priority:** Low.
- **Current status:** Not started.
- **Dependencies:** Same as above, plus likely caching/rate-limit handling
  the current architecture doesn't have yet (see design review's caching
  findings).

---

# Knowledge Architecture

Reserved section - the deeper information-architecture decisions that sit
above individual providers and features. Less "build this" than "decide
this, then build accordingly."

### Taxonomy
- **Goal:** A complete, coherent map of every knowledge domain this
  platform will ever cover.
- **Current status:** Partially audited, not resolved. A prior review
  against the full target subject list found genuine gaps: Performance
  Marketing/Paid Media, Learning Paths, Certifications, CMS (as a topic),
  Context Engineering, Embeddings/Vector Search/Internal Linking as named
  topics, and APIs - none currently have a dedicated home in the 17-pillar
  taxonomy.
- **Priority:** High - blocks confidently expanding several pillars further.
- **Dependencies:** A decision on where each gap slots in (existing pillar
  vs. new pillar vs. accepted omission).

### URL conventions
- **Goal:** A single, written convention for how every provider's `url`
  field should be shaped (slugs, nesting depth, trailing slashes).
- **Why it exists:** Today's convention is implicit and inconsistent across
  providers - docs URLs come from Fumadocs' folder structure; essays URLs
  are hand-built as `/essays/${slug}`. Future providers have no written
  standard to follow.
- **Priority:** Medium.
- **Dependencies:** URL resolver (✅ ready to encode whatever convention is decided).

### Metadata model
- **Goal:** A written convention for what goes inside `ContentEntry.metadata`
  - which keys mean what, across every provider, so a future consumer (RSS,
  content audits, an entity graph) can rely on `metadata.publishedAt`
  meaning the same thing everywhere rather than each provider inventing its
  own key names.
- **Why it exists:** `metadata` was deliberately left untyped for
  flexibility; today only `essays.adapter.ts` populates it
  (`publishedAt`), with no written standard for what a second provider
  should call the same concept.
- **Priority:** Medium - worth resolving before a third and fourth provider
  each invent their own conventions independently.
- **Dependencies:** None technical.

### Entity relationships
- **Goal:** Formal model of how named entities (frameworks, tools, people,
  companies) relate to the content that mentions them.
- **Current status:** Not started.
- **Dependencies:** Taxonomy decisions; feeds the Entity graph platform capability above.

### Tagging strategy
- **Goal:** An actual, written tagging taxonomy - what tags exist, when to
  apply them, how many per entry.
- **Why it exists:** `ContentEntry.tags` exists in the shipped interface and
  is read by the search index (`keywords`) today, but **no adapter
  currently populates it** - it's live in the type system and completely
  unused in practice.
- **Priority:** Medium - low effort, meaningfully improves search once populated.
- **Dependencies:** None technical; needs a taxonomy decision, then a small
  adapter update per provider.

### Cross-linking rules
- **Goal:** A written, enforceable convention for how content should
  cross-link (when to link, how many links per section, absolute vs.
  relative authoring style).
- **Why it exists:** The `resolveHref` `./`/`../`-only auto-resolution quirk
  (discovered during this migration) and the requirement that every
  absolute-style link include `/docs/` explicitly are both non-obvious
  technical constraints that content authors - human or AI - need to know
  about every time, and currently only live in skill-file prose rather than
  being enforced anywhere.
- **Priority:** Medium-High given this has already caused two rounds of
  real bugs.
- **Dependencies:** Internal linking engine (Platform Evolution) would
  eventually make this self-enforcing rather than convention-based.

### Pillar relationships
- **Goal:** A resolved, intentional map of which pillars are allowed to
  reference which others, replacing today's ad hoc forward references.
- **Why it exists:** The content audit found 92 links pointing at pages that
  don't exist yet - the large majority are placeholder pillars' own
  "coming soon" cards (arguably fine as a roadmap preview), but 7 are
  genuine forward-reference bugs from already-published pillars into
  not-yet-written ones.
- **Priority:** High for the 7 genuine bugs; low for the placeholder-card category.
- **Dependencies:** Taxonomy (needs to be settled before pillar-to-pillar
  relationships can be finalized).

### Content lifecycle
- **Goal:** Formal states for content - draft, published, archived,
  deprecated - and what each state means for search/llms/sitemap inclusion.
- **Why it exists:** `metadata.draft`/`featured` were named as illustrative
  example fields when the metadata field was designed, but no provider
  populates them and no consumer respects them yet.
- **Priority:** Medium - becomes necessary the moment content authoring
  scales beyond one or two people.
- **Dependencies:** Metadata model (should be decided together).

### Publishing workflow
- **Goal:** A formal pipeline - taxonomy → draft → review → publish →
  internal-linking pass → SEO pass - matching what the original project
  brief specified.
- **Why it exists:** Partially implemented today via the `kynetiq-docs`
  skill (frozen taxonomy, one-pillar-per-run batching, a fixed article
  template), but the brief's full workflow (human review step, a dedicated
  internal-linking pass, a dedicated SEO pass) isn't formalized anywhere
  beyond that skill's prose instructions.
- **Priority:** Medium.
- **Dependencies:** Content lifecycle, Cross-linking rules.
