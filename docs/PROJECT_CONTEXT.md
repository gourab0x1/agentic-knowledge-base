# Kynetiq Labs Resources — Project Context

This document exists to hand full situational awareness of this project to a
new AI session (Claude or otherwise) in one read, without needing to
re-derive it from conversation history or from exploring the codebase cold.
It covers what this platform is, why it exists, how it's built, what state
it's actually in today, and how work on it has been conducted so far.

Written 2026-07-14, from direct inspection of this repository and the
session history of building most of what's described below. Where
something is a fact I've verified (by reading code, running the app, or
building it myself), it's stated as fact. Where something is genuinely
unknown to me - deeper business specifics like funding, team size, revenue
model, or precise ICP segmentation - that's stated explicitly rather than
invented. Nothing in this document is fabricated to sound complete.

---

## 1. What This Is

**Kynetiq Resources** is a documentation-first marketing knowledge platform
for Kynetiq Labs - a structured, cross-linked reference library covering
marketing strategy and execution, alongside the emerging discipline of
AI-native search and AI-augmented marketing. It is explicitly *not* a blog:
content is written as permanent, continuously-maintained reference material
organized as an interconnected knowledge graph, not as dated posts that age
out of relevance.

It is built to serve two audiences equally: human readers researching a
topic, and AI systems (ChatGPT, Perplexity, Claude, Google's AI Overviews,
and similar) retrieving, citing, or reasoning over its content. This dual
audience is a first-class design constraint, not an afterthought - it
shapes the content structure, the metadata, and a meaningful share of the
platform engineering (see Section 8).

**Where it lives:** the production domain is `https://www.kynetiqlabs.com`.
The root domain is a separate, Framer-hosted marketing site. This
documentation platform (a Next.js app hosted on Vercel) is served
transparently under `kynetiqlabs.com/resources/*` via a Cloudflare Worker
acting as a reverse proxy - the two independently-hosted applications read
as one site to a visitor. The Vercel deployment itself is reachable at
`kynetiq-resources.vercel.app`. Because of this, the Next.js app is
configured with `basePath: '/resources'`, and every internal link, asset
path, and generated URL must resolve correctly under that subpath.

---

## 2. Purpose and Business Context

**Stated purpose (from the platform's own copy and governance documents):**
to become the definitive reference for modern marketing - the place a
marketer, founder, operator, or AI agent goes to understand a concept from
first principles, not just get a quick tip. The homepage tagline is "The
documentation layer for AI-native marketing."

**Why documentation-first instead of blog-first:** marketing content
elsewhere tends to be scattered, decays quickly, and rarely connects to the
concepts it depends on. This platform is a bet that a single, continuously
maintained, deeply cross-linked reference compounds in value over time in a
way a stream of blog posts doesn't - both for human trust (a reader who
hits one well-structured page starts trusting the rest of the site) and for
AI retrieval (a knowledge graph is more useful to a RAG system than
disconnected articles).

**What I can't tell you:** I don't have visibility into Kynetiq Labs'
funding, team size, revenue model, or precise ideal-customer profile. If a
future session needs that context, it should come from the user directly
rather than being inferred or invented from what's in this repository.

**Observable business signals, from what's actually built:**
- The platform is free and open - no paywall, no login wall on any content.
- The homepage's primary CTAs are "Start Exploring" (browse content) and
  "Subscribe" (presumably email capture - see Section 10, this doesn't
  point anywhere real yet).
- Google Tag Manager is installed site-wide (container `GTM-WBKRHNQN`) as
  the analytics/conversion-tracking delivery layer - GA4 and any other
  tags are meant to be configured inside the GTM container itself, not
  hardcoded into the app, so conversion tracking can evolve without code
  changes.
- The explicit SEO/AEO/GEO investment (Section 8) signals that organic
  discovery - both traditional search and AI-driven search/citation - is
  treated as the primary growth channel, not paid acquisition.
- The "Building in Public" framing on the homepage (live counts of
  published Knowledge Objects and completed domains) signals an intentional
  transparency/credibility play, not just a progress tracker.

---

## 3. Goals and Ambitions

- **Comprehensive coverage.** The Knowledge Base's taxonomy spans 15
  domains covering the full width of modern marketing - foundations, brand
  and positioning, market intelligence, strategy, demand generation,
  content, channels, search and AI visibility, AI-augmented marketing,
  product and revenue, customer success, sales enablement, operations,
  analytics, and design/experience (see Section 5 for the full list). The
  ambition is genuine topical authority across all of it, not a handful of
  flagship pieces.
- **Beyond reference docs.** The platform is architected around 12
  independent collections, not just the Knowledge Base: Essays, Playbooks,
  Templates, AI Skills, Case Studies, Reviews & Comparisons, Book Notes,
  Library, Research, Directory, and Glossary each have their own content
  shape, voice, and purpose. The ambition is a full knowledge ecosystem,
  not a single documentation site.
- **AI-native from the ground up**, not retrofitted. The content, metadata,
  and technical infrastructure are built so the platform is genuinely
  well-formed for AI retrieval and citation - not as a bolt-on SEO tactic,
  but as a real bet that this is how a growing share of discovery will
  happen.
- **A platform, not a rewrite-prone project.** The engineering explicitly
  favors evolutionary architecture that survives for years - see the
  `ContentProvider` design in Section 6 and the principles in
  `docs/ARCHITECTURE_ROADMAP.md`.
- **Building in public, deliberately.** Progress (Knowledge Objects
  published, domains completed) is surfaced directly on the homepage as a
  live, honestly-computed count rather than a static claim - the platform
  is explicitly presented as a work in progress, not pretending to be
  finished.

---

## 4. Current State (accurate as of 2026-07-14)

This section exists because two of this repo's own internal documents
(`docs/ARCHITECTURE_ROADMAP.md` and `.claude/skills/kynetiq-docs/SKILL.md`)
are now **stale** relative to reality - both predate a major platform
rebuild and a full SEO/AEO/GEO implementation pass, and both should be
read with that in mind (or updated) rather than trusted at face value for
current status. What follows is the actual current state, verified
directly.

**Content:**
- 27 published Knowledge Objects total, across the Knowledge Base and
  Essays collections combined (verified via a live, code-computed count,
  not a manual tally).
- 3 of 15 Knowledge Base domains have real published content: Marketing
  Foundations, Search & AI Visibility, and AI-Augmented Marketing. The
  other 12 domains exist as real taxonomy (folders, metadata, navigation)
  but have no published articles yet.
- All 12 collections (Knowledge Base, Essays, Playbooks, Templates, AI
  Skills, Case Studies, Reviews & Comparisons, Book Notes, Library,
  Research, Directory, Glossary) exist as fully working, independently
  routed, independently navigable parts of the site today - this is
  further along than `ARCHITECTURE_ROADMAP.md` reflects, which still lists
  most of these as unstarted "Future Content Providers." Only Knowledge
  Base and Essays currently have any *published* content; the other 10
  are structurally real but contentless placeholders.

**Technical SEO/AEO/GEO infrastructure** (all of the following are live,
despite `ARCHITECTURE_ROADMAP.md` listing several as "Not started"):
- `sitemap.xml` and `robots.txt`, both live.
- Canonical URLs (`alternates.canonical`) on every page across all 12
  collections.
- JSON-LD structured data: an Organization + WebSite graph site-wide;
  per-article types on Knowledge Base articles mapped from each article's
  `genre`/`kind` frontmatter (TechArticle, Article, HowTo, Review, or
  DefinedTerm); CollectionPage JSON-LD on every collection's landing page.
- Open Graph metadata (title, description, and an image for Knowledge Base
  articles) on every collection.
- `/llms.txt` - a hand-authored AI-discovery document: platform
  introduction, discipline coverage, collection explanations, a
  domain-relationships section, then the full page listing grouped by
  domain. `/llms-full.txt` provides the same page set with full body text.
- Google Tag Manager installed site-wide.
- Publication-state gating (see Section 7) drives noindex, sitemap
  inclusion, and llms.txt/search inclusion from one shared source of
  truth - collection landing pages are always indexable regardless of
  their own (absent) publication status; individual articles are gated by
  their actual `status` field.

**Not yet built / known gaps:**
- `/subscribe`, `/privacy`, and `/terms` are linked from the UI (hero CTA,
  footer) but don't exist as real pages yet. Privacy/Terms are meant to
  point to the main `kynetiqlabs.com` site (Framer), not this app.
- GA4 itself is not yet configured (GTM container is live and ready for it).
- Google Search Console has not yet been set up.
- Twitter/X Card metadata is not yet implemented.
- An RSS feed does not yet exist.
- No embeddings, vector search, semantic search, or content-graph/entity-
  graph capability exists yet - all real, deliberately deferred future
  work (see `docs/ARCHITECTURE_ROADMAP.md`'s "Future Platform Evolution"
  section for the fuller list and reasoning).

---

## 5. Content Model

**The 12 collections**, each independently routed and navigable (not
merged into one mega-collection):

| Collection | Purpose |
|---|---|
| Knowledge Base (`/docs`) | The core reference library, organized as Domain → Topic → Page |
| Essays (`/essays`) | Long-form, first-person, opinionated writing - distinct from Knowledge Base's institutional voice |
| Playbooks | Sequenced, step-by-step execution guides |
| Templates | Fill-in-the-blank briefs, canvases, and documents |
| AI Skills | Claude Skills, Cursor Rules, prompts, and agent workflows |
| Case Studies | Concepts and playbooks shown actually happening |
| Reviews & Comparisons | Tool rankings, comparisons, and buyer's guides |
| Book Notes | Summaries, takeaways, and reading order for external books |
| Library | Cheat sheets, swipe files, canvases, and reference-grade assets |
| Research | Original, methodology-transparent findings and benchmarks |
| Directory | A catalog of marketing and AI tools, communities, and experts |
| Glossary | The fastest path from an unfamiliar term to its definition |

**Knowledge Base's internal hierarchy:** Domain → Topic (real folder +
page) → Subtopic (real folder + page, or a flat file if it has only one
Knowledge Object) → Knowledge Object (the actual article, a flat file).
Subdomain exists only as metadata/breadcrumb context - it is deliberately
never a folder or sidebar node.

**The 15 Knowledge Base domains** (numbered 1-9, then 11-16; there is no
domain 10, an artifact of an earlier taxonomy revision): Marketing
Foundations, Brand & Positioning, Market Intelligence & Research, Strategy
& Planning, Demand Generation & Growth, Content & Creative, Channels &
Distribution, Search & AI Visibility, AI-Augmented Marketing, Product &
Revenue, Customer Success & Retention, Sales & Enablement, Operations &
Technology, Analytics & Measurement, Design & Experience.

**Content genres** (from `docs/KNOWLEDGE_MODEL.md`): Reference, Procedural,
Catalog, Argued, Case, Empirical, Craft Library, Curated External, and
Executable knowledge, each with its own truth-claim and required voice
(see `docs/EDITORIAL_GUIDELINES.md` Section 3 for the full voice rules per
genre). This genre/kind pairing is also what drives JSON-LD schema-type
selection (Section 8).

**The governance document chain**, all living in `docs/`, each building on
the one before it: `KNOWLEDGE_MODEL.md` (what kinds of knowledge exist) →
`KNOWLEDGE_TAXONOMY.md` (where each kind belongs) → `CONTENT_INVENTORY.md`
(what should eventually be written) → `EDITORIAL_GUIDELINES.md` (how
anything actually gets written - voice, structure, heading hierarchy,
citations, linking rules) → `METADATA_STANDARD.md` (the frontmatter schema)
→ `CONTENT_LIFECYCLE.md` (how content ages/updates) → `PLATFORM_STRUCTURE.md`
(the site's information architecture). These are treated as binding on
human and AI writers equally - not aspirational style guides.

---

## 6. Technical Architecture

**Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript,
Tailwind CSS v4. Content rendering, search, sidebar navigation, and table
of contents are powered by Fumadocs (`fumadocs-core`, `fumadocs-mdx`,
`fumadocs-ui` aliased to `@fumadocs/base-ui`). Deployed on Vercel.

**Content storage:** MDX files under `content/{collection}/`, one
directory tree per collection, each with its own `defineDocs()` block in
`source.config.ts` and its own Fumadocs `loader()` source in
`src/lib/{collection}-source.ts`.

**The `ContentProvider` abstraction** (`src/lib/content/`) is the
cross-cutting backbone: a small, backend-agnostic `ContentEntry`/
`ContentProvider` interface that search, `/llms.txt`, and `/llms-full.txt`
all read from via a single `registry.ts` array, without any of them
knowing Fumadocs exists. Only two files are allowed to import Fumadocs
directly: `docs.adapter.ts` and `source.ts`. This exists so a future
content source (a CMS, a database, a remote API) can be added by writing
one adapter and registering it - zero changes to search or the llms.txt
routes. Today only the Knowledge Base and Essays providers are registered;
the other 10 collections exist as real routes but aren't yet wired into
this cross-cutting registry (meaning they don't yet appear in `/llms.txt`
or unified search - see Section 4).

**Publication state - the single source of truth:** every content page
carries a `status` field (`Draft`, `In Review`, `Published`, `Deprecated`).
One function, `isPublished()` in `src/lib/publication.ts`, is the only
thing that ever checks it, and every visibility-affecting system reads
from that one function rather than re-implementing the check: robots
noindex/index, sitemap inclusion, and content-registry (search/llms.txt)
inclusion. A sibling function, `isCollectionLandingPage()`, exempts each
collection's own landing/hub page from this gate, since a landing page is
a navigation hub, not an individually-authored Knowledge Object - it has
no meaningful publication status of its own and must stay indexable
regardless.

**Explicit engineering principles this codebase has been built against**
(see `docs/ARCHITECTURE_ROADMAP.md`'s "Architecture Principles" section
for the fuller statement): avoid unnecessary abstractions (no repository
pattern, no dependency injection); prefer evolutionary changes over
rewrites; keep cross-cutting interfaces small; one canonical source of
truth per concern rather than duplicated logic; production-grade
implementations only, sized to the actual current need rather than
speculative future scale.

---

## 7. Publication Lifecycle

- **Draft** - not indexed, not in the sitemap, not in `/llms.txt` or
  search. The default state for anything not yet finished.
- **In Review** - currently treated identically to Draft for visibility
  purposes (a known, accepted simplification, not yet a distinct gate).
- **Published** - the only status that makes a page indexable, sitemapped,
  and machine-discoverable.
- **Deprecated** - currently treated the same as Draft/In Review for
  visibility (also not yet a distinct gate).

Living genres (Reference, Procedural, Craft Library) are corrected in
place when found inaccurate - there's no versioned "v2," the existing page
just becomes more accurate. Frozen genres (Argued, Case) are never edited
post-publication except for factual/typo corrections - a changed opinion
becomes a new essay, not a silent edit to the old one. Full detail lives
in `docs/CONTENT_LIFECYCLE.md` and `docs/EDITORIAL_GUIDELINES.md` Section 12.

---

## 8. SEO / AEO / GEO Strategy - How AI Agents Find and Use This Content

This platform treats "findable and citable by AI systems" as a first-class
technical requirement, not an SEO afterthought. The mental model (stated
directly in the platform's own "AI SEO" article) is three gates a piece of
content has to pass, in order:

1. **Findable** - crawlable and accessible at all (technical SEO,
   `robots.txt`, no client-side-only rendering blocking a crawler).
2. **Retrievable** - split into passages that match how people actually
   phrase questions at the semantic level, so a retrieval system can find
   the right passage, not just the right page.
3. **Quotable** - a retrieved passage has to be factually clear,
   self-contained, and citable on its own, without depending on the three
   sentences before it.

**What's actually built to serve this:**
- `/llms.txt` and `/llms-full.txt` as dedicated machine-readable discovery
  documents, described in Section 4.
- JSON-LD structured data mapped correctly by content shape (an article
  isn't marked up the same way as a glossary entry or a collection landing
  page - see Section 4).
- A real, enforced heading hierarchy: `docs/EDITORIAL_GUIDELINES.md`
  Section 11 has an explicit, objective rule that any section enumerating
  three or more distinct sub-concepts must use real H3 headings, never
  bold-prefixed paragraph labels standing in for headings - this exists
  precisely because a properly headed passage is independently addressable
  and extractable, both by a human deep-linking to it and by a retrieval
  system lifting it out of context.
- A genuine internal-linking discipline (`docs/EDITORIAL_GUIDELINES.md`
  Section 6): every article links to the concepts it depends on, with a
  hard rule that at least one link per piece crosses a domain boundary -
  the point is to actually be a knowledge *graph*, not a set of disconnected
  pages that each happen to rank.
- A strict, explicit anti-fabrication policy for AI-generated content
  (`docs/EDITORIAL_GUIDELINES.md` Section 10): never fabricate a statistic,
  case study, or quote; state confidence honestly; flag unknowns instead of
  guessing at them. This matters as much for AI trustworthiness (a system
  citing this platform should never get burned by an invented number) as
  for human trust.
- Publication-state-driven visibility (Section 7) - only genuinely finished
  content is exposed to crawlers and AI agents at all.

---

## 9. How Work Gets Done On This Project

Patterns established across this project's build so far, worth carrying
forward into future sessions:

- **Single source of truth over duplicated logic**, applied everywhere:
  publication state, canonical URL generation, the 12-collection source
  list, the count-up animation hook, JSON-LD builders - each exists in
  exactly one place and is imported everywhere it's needed, never
  reimplemented per call site.
- **Small, additive changes over redesigns.** New capability gets added as
  the smallest correct increment on top of what already works, not as an
  opportunity to also refactor or re-architect something unrelated.
- **No new abstractions ahead of actual need.** No speculative frameworks,
  managers, or generic systems built before a second real consumer exists
  to justify them.
- **Verify claims by reading the actual source**, not by assuming from
  memory or documentation - this applies to this codebase's own
  dependencies (Fumadocs internals have been read directly from
  `node_modules` multiple times to resolve real bugs) and to this
  project's own prior work (its `ARCHITECTURE_ROADMAP.md` and content-
  generation skill file were both found to be stale during this session,
  specifically by checking actual behavior rather than trusting the
  document).
- **Dev-server caveat:** Turbopack's dev-mode cache (spanning `.next/` and
  the separate `.source/` directory `fumadocs-mdx` generates) can serve
  stale compiled output even after a plain restart. The reliable fix is
  killing the server, confirming the process has actually exited, deleting
  both `.next` and `.source` together, then restarting fresh - this has
  repeatedly resolved confusing "it didn't apply" or unrelated-looking
  build errors that were actually just stale cache.
- **Git discipline:** commits and pushes only happen when explicitly
  requested - "commit" and "commit and push" are treated as distinct
  instructions, not implied to include each other. Commit messages follow
  a `type(scope): summary` convention (`feat`, `fix`, `docs`), with a
  `Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>` trailer.
- **Content production and platform engineering are treated as separable
  modes of work** - when actively writing articles, platform/architecture/
  navigation changes are explicitly out of scope unless asked for, and
  vice versa.
- **No fabricated content, ever** - not statistics, not case studies, not
  business specifics not actually known (see this document's own opening
  disclaimer as an example of that standard being applied to itself).

---

## 10. Where to Look for More Detail

- `docs/KNOWLEDGE_MODEL.md`, `docs/KNOWLEDGE_TAXONOMY.md`,
  `docs/CONTENT_INVENTORY.md` - what content exists, what's planned, and
  the taxonomy it's organized under.
- `docs/EDITORIAL_GUIDELINES.md` - the binding writing/voice/structure
  standard for every future article, human or AI-written.
- `docs/METADATA_STANDARD.md` - the full frontmatter schema and field
  definitions.
- `docs/CONTENT_LIFECYCLE.md` - how content ages, gets revised, or gets
  deprecated.
- `docs/PLATFORM_STRUCTURE.md` - the site's full information architecture,
  navigation, and collection structure.
- `docs/ARCHITECTURE_ROADMAP.md` - the engineering history and forward
  roadmap. Read this for the *reasoning* behind architectural decisions
  and the `ContentProvider` design - but cross-check any "Not started" or
  "Current status" claim against this document's Section 4 or the actual
  code, since parts of it have drifted out of date.
