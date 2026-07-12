# Architecture Roadmap

This is the permanent, living engineering document for the Kynetiq Labs
content platform. It explains where the platform started, what has already
been achieved, what is currently being worked on, what comes next, what is
intentionally deferred, and what the long-term vision is.

**This file should be updated whenever the architecture changes, not
reconstructed from conversation history.** If a decision was made, a
tradeoff was accepted, or a gap was found, it belongs here, permanently.

Scope note: this document tracks *architecture and platform capability*, not
content-authoring progress. What's actually written inside the Docs pillars
is tracked separately by the taxonomy table in
`.claude/skills/kynetiq-docs/SKILL.md`.

---

# Vision

This repository is intended to become the permanent knowledge platform
behind Kynetiq Labs - not a documentation site with a shelf life, but the
long-term system of record for how the company thinks about marketing, AI,
and search, and eventually the substrate for AI-first knowledge products
built on top of that content.

The architecture is deliberately built to outlive any single content type.
Docs and Essays are the first two things the platform serves; they are not
what the platform *is*. Every design decision in Platform Foundation v1 -
the `ContentProvider` contract, the registry, the adapter boundary - exists
so that Blogs, a CMS, a database, or a future AI-native content system can
be added later without another redesign. The goal is a platform that
survives for years on evolutionary changes, not architectural rewrites.

---

# Completed Milestones

The items below are not "finished forever." They are completed milestones
in the platform's ongoing evolution - each one shipped, verified, and now
load-bearing for everything built on top of it. Revisiting a completed
milestone is fine when a real requirement demands it; nothing here is
sacred, but nothing here is temporary either.

## Platform Foundation v1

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
  exist yet (92 links found in a later audit). Tracked under **Internal
  linking** in Current Focus below, since fixing it is a content/taxonomy
  decision, not a code bug.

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
- **Known asymmetry (accepted tradeoff):** `docs.adapter.ts` goes through
  Fumadocs' stable, documented `loader()`/Source API; `essays.adapter.ts`
  reaches directly into fumadocs-mdx's generated collection output, since
  essays were deliberately never migrated to `defineDocs`. This means
  essays.adapter.ts is more exposed to a Fumadocs-internal shape change than
  docs.adapter.ts is - a deliberate, accepted tradeoff (see Architecture
  Principles), not an oversight, but worth monitoring if fumadocs-mdx ever
  changes its collection entry shape.

### Unified Search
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
  yet implemented - no consumer exists for them yet (see Next Milestones:
  sitemap.xml, canonical URLs).
- **Dependencies:** None.

### Essays integrated into platform
- **Goal:** Essays should be discoverable through the same search box and
  machine-readable feeds users already have for docs.
- **Current status:** ✅ Complete, verified live, with zero migration of the
  essays content collection.
- **Dependencies:** ContentProvider architecture.

### Future-proof provider architecture
- **Goal:** Adding a new content type should require exactly two things -
  write an adapter, add one line to the registry - with zero changes to
  search, llms.txt, or llms-full.txt.
- **Current status:** ✅ Complete and validated by a direct design review -
  the core boundary (only the docs adapter and `source.ts` may import
  Fumadocs) holds everywhere it was checked, with one documented exception
  (see Architecture Principles).
- **Dependencies:** Everything above.

### URL rewriting cleanup
- **Goal:** Every internal-link rewrite in the platform goes through the
  same canonical `docsRoute` constant and the same `rewriteInternalLinks`
  utility, with no duplicated string literals and no unnecessary type casts
  standing between a provider and its content.
- **Why it exists:** A post-implementation design review found three
  related gaps: `docs.adapter.ts` and `source.ts` hardcoded the literal
  `'/docs'` instead of importing `docsRoute`; `essays.adapter.ts` never
  called `rewriteInternalLinks` at all (latent, since the one published
  essay has no internal links yet); and the same file carried three
  unnecessary `as string` casts left over from an older pattern, despite the
  Zod schema in `source.config.ts` already typing those fields correctly.
- **Priority:** Low individually, but exactly the kind of small drift that
  compounds silently across years - fixed as one pass rather than three.
- **Current status:** ✅ Complete. All three gaps closed, verified with a
  clean `tsc --noEmit` and production build, and confirmed live: both
  Documentation and Essays sections render correctly in search, llms.txt,
  and llms-full.txt.
- **Dependencies:** URL resolver, ContentProvider architecture.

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
  independently, matching the decision to leave llms.txt and llms-full.txt's
  outer shell duplicated rather than abstracted (see Architecture Principles).
- **Dependencies:** Registry.

### Architecture documentation
- **Goal:** Capture the platform's architecture, history, and forward plan
  in a single, permanent, living document instead of conversation history.
- **Why it exists:** The ContentProvider redesign was significant enough,
  and this repository important enough, that its rationale, tradeoffs, and
  open questions needed a durable home a future session could read cold.
- **Priority:** High for a platform meant to survive for years.
- **Current status:** ✅ Complete and actively maintained. This document,
  `docs/ARCHITECTURE_ROADMAP.md`, was created after a dedicated design
  review of the ContentProvider implementation against its agreed
  architecture, and is updated whenever the architecture changes rather
  than left to drift.
- **Dependencies:** None.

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

# Current Focus

Platform Foundation v1 is stable (see Architecture Freeze below). The
primary focus of development now shifts from platform mechanics to the
knowledge layer sitting on top of it - the decisions about how content is
organized, named, linked, and described, which no amount of registry or
adapter engineering can substitute for.

## Knowledge Architecture

### Taxonomy
A prior audit against the full target subject list found genuine gaps in
the 17-pillar taxonomy: Performance Marketing/Paid Media, Learning Paths,
Certifications, CMS (as a topic, distinct from a CMS content provider),
Context Engineering, and Embeddings/Vector Search/Internal Linking as named
topics, and APIs. None currently have a dedicated home. Resolving this
blocks confidently expanding several pillars further.

### URL philosophy
Today's URL convention is implicit and inconsistent across providers: Docs
URLs come from Fumadocs' folder structure; Essays URLs are hand-built as
`/essays/${slug}`. Future providers have no written standard to follow. The
URL resolver is ready to encode whatever convention gets decided - it just
doesn't know one yet.

### Metadata model
`ContentEntry.metadata` was deliberately left untyped for flexibility.
Today only `essays.adapter.ts` populates it (`publishedAt`), with no
written standard for what a second provider should call the same concept.
Worth resolving before a third and fourth provider each invent their own
key names independently.

### Entity relationships
No formal model exists yet for how named entities - frameworks, tools,
companies, concepts - relate to the content that mentions them. This is a
prerequisite for the Entity graph capability under Future Platform
Evolution.

### Tagging strategy
`ContentEntry.tags` exists in the shipped interface and is already read by
the search index's `keywords` field - but no adapter currently populates
it. It's live in the type system and completely unused in practice. Low
effort, meaningful search improvement, once a tagging taxonomy is written
down.

### Internal linking
Two real bugs have already come from this being purely convention-based
rather than enforced: the 232-link fix (absolute-style links authored as
`/pillar/topic/` rather than the `./`/`../`-relative form Fumadocs'
`resolveHref` actually resolves) and a second class of 92 forward-reference
links found in a later content audit - about 85 are placeholder pillars'
own "coming soon" cards (arguably fine as a roadmap preview), but 7 are
genuine bugs from already-published pillars (8, 9, 10) into pillars that
don't exist yet. The rule that every absolute-style link must start with
`/docs/` is currently enforced only by prose in the `kynetiq-docs` skill
file, not by anything mechanical.

### Content hierarchy
The pillar → topic → subtopic nesting is real and working, but which
pillars are allowed to reference which others has never been decided
explicitly - today it's ad hoc. Content lifecycle states (draft, published,
archived, deprecated) were named as illustrative `metadata` fields when the
field was designed, but no provider populates them and no consumer respects
them yet.

### Publishing workflow
Partially implemented today via the `kynetiq-docs` skill - a frozen
taxonomy, one-pillar-per-run batching, a fixed article template. The
original brief's full pipeline (a human review step, a dedicated
internal-linking pass, a dedicated SEO pass) isn't formalized anywhere
beyond that skill's prose instructions.

---

# Next Milestones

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

# Future Platform Evolution

Architectural capabilities that are real, valuable, and intentionally
postponed. Every item here consumes `ContentEntry` exclusively - none of
them should ever need to know which provider an entry came from.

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
- **Dependencies:** Embeddings, usage analytics (GA4, see Next Milestones).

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
  Current Focus); this entry is about the platform machinery to actually
  render and track a learning path once one exists.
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

The adapter pattern and registry are already built and validated. Adding
any provider below should require only:

1. Creating an adapter
2. Registering it in `registry.ts`

No changes to search, llms.txt, or llms-full.txt. What actually gates each
one is a content/product decision (should this exist, what's its taxonomy),
not a technical blocker, except where noted.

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

### Playbooks
- **Goal:** Step-by-step, operational how-to guides - distinct from
  Templates (fill-in documents) and Frameworks (conceptual models) in being
  sequential/procedural.
- **Why it exists / naming conflict flagged:** Same pattern as Frameworks
  below - "Playbooks" is already a planned sub-topic under Resources &
  Reference (pillar 17), and already referenced as a forward-link target
  from two other pillars in the broken-link audit
  (`9-ai-intelligent-marketing/agentic-workflows` and
  `8-seo-search-discovery/programmatic-seo` both point to
  `17-resources-reference/playbooks`). Before building this as a separate
  provider, decide whether it stays a Docs sub-topic or graduates to its
  own content type.
- **Priority:** Low until the naming/taxonomy question is resolved.
- **Current status:** Not started - blocked on a decision, not on architecture.
- **Dependencies:** Same Knowledge Architecture / Taxonomy decision as Frameworks.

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
- **Dependencies:** A Knowledge Architecture decision (see Taxonomy above).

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
  (Next Milestones) once it exists.

### CMS provider
- **Goal:** A `ContentProvider` backed by a real headless CMS rather than
  MDX files in this repo.
- **Why it exists:** Explicitly named in the original architecture
  conversation as the reason the registry had to be backend-agnostic in
  the first place.
- **Priority:** Low today - no CMS has been chosen yet.
- **Current status:** Not started.
- **Dependencies:** A CMS vendor decision. Provider failure isolation (see
  Completed Milestones) is already in place, so this - the first provider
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
  the current architecture doesn't have yet - deliberately not built ahead
  of need (see Architecture Principles).

---

# Technical Debt

### Fix `proxy.ts` markdown content negotiation under basePath

**Status:** Deferred

**Priority:** Low

**Reason:** The underlying markdown endpoint works correctly - confirmed by
hitting `/resources/llms.mdx/docs/.../content.md` directly, which returns
200 with correct content. The issue is isolated to `proxy.ts`'s
pathname-matching under `basePath` when a request arrives with a `.md`
suffix (e.g. `/resources/docs/.../technical-seo.md`), not to the content
negotiation logic itself or to anything introduced by the ContentProvider
redesign.

This does not affect:
- Docs
- Search
- Essays
- llms.txt
- Cloudflare proxy
- SEO
- Navigation

**Dependencies:** None technical; needs focused debugging of
`fumadocs-core/negotiation`'s `rewritePath` interaction with Next's
basePath-stripped `request.nextUrl.pathname`.

---

# Architecture Principles

These are the permanent engineering principles of the project. New code -
new providers, new cross-cutting systems, new routes - should be judged
against these before anything else.

- **Cross-cutting systems consume the ContentProvider registry.** Search,
  llms.txt, and llms-full.txt all read only from `registry`; none of them
  know Docs or Essays exist as concrete concepts.
- **Fumadocs remains an implementation detail.** Only `docs.adapter.ts` and
  `source.ts` may import Fumadocs directly. *Documented exception:* the
  search route imports `fumadocs-core/search/server` directly - accepted as
  generic search infrastructure, not content coupling, since it never
  reaches Docs content directly.
- **Rendering stays independent from platform services.** Docs and essay
  page components render through `source.ts`/`essays-source.ts` directly;
  they don't go through the registry, because rendering has different needs
  (full page tree, TOC, navigation) than cross-cutting aggregation does.
- **Adapters isolate provider implementations.** Each adapter is the only
  file that knows how its backend actually stores or shapes content.
  *Documented exception:* `essays.adapter.ts` reads fumadocs-mdx's generated
  collection output directly rather than through a stable, documented
  Source API - an accepted tradeoff since essays were deliberately not
  migrated to `defineDocs`.
- **Composition over inheritance.** The registry is a flat array of
  provider objects, not a class hierarchy - there is no `BaseProvider` to
  extend and no abstract lifecycle to override. A provider is anything that
  satisfies the `ContentProvider` interface.
- **Small explicit interfaces.** `ContentEntry` and `ContentProvider` are 8
  and 5 fields respectively. New provider-specific concerns go in
  `metadata`, an intentionally untyped escape hatch, rather than growing
  the core shape.
- **Avoid unnecessary abstractions.** No repository pattern, no dependency
  injection, no service locator - explicit non-goals from the original
  architecture brief. llms.txt and llms-full.txt intentionally keep
  near-identical code rather than sharing an abstraction neither needs yet.
  No shared caching layer exists yet either, for the same reason - it gets
  built when the first dynamic provider actually needs it, not before.
- **Prefer evolutionary architecture over rewrites.** Essays were integrated
  without migrating them to `defineDocs`. The registry was introduced
  without rewriting search or llms.txt's public behavior. Failure isolation
  was added without touching the registry itself. Each change lands as the
  smallest correct increment on top of what already works.

---

# Architecture Freeze

**Platform Foundation v1 is now considered stable.**

Future work should focus on:
- Knowledge architecture
- Content quality
- Publishing pipeline
- SEO / AEO / GEO
- AI discoverability
- Growth

Avoid architectural rewrites unless a genuine product requirement cannot be
implemented cleanly within the current architecture. The registry, the
adapter boundary, and the `ContentProvider` contract are the foundation
everything else in this document is built on top of - they are the thing
future work should build *with*, not work around.
