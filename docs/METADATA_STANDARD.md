# Metadata Standard

This is the permanent metadata contract for every Knowledge Object on
Kynetiq Resources. It sits beneath `KNOWLEDGE_MODEL.md`,
`KNOWLEDGE_TAXONOMY.md`, `CONTENT_INVENTORY.md`, and
`EDITORIAL_GUIDELINES.md` - those four define what knowledge exists,
where it belongs, what should eventually be written, and how it should
read. This document defines the one schema every single Knowledge Object
inherits from, regardless of content type, so that every claim the other
four documents make about a piece of content is actually checkable rather
than a matter of prose and memory.

This is a platform-level specification, not an implementation guide. It
does not name a framework, a database, or a file format, and it does not
describe writing style - that's Editorial Guidelines' job. It defines
fields, their meaning, their allowed values, and the rules that make them
trustworthy.

---

# 1. Purpose

Every other document in this stack makes claims that only mean something
if they're checkable: a genre determines voice (Editorial Guidelines), a
priority determines what gets written next (Content Inventory), a
domain determines where something belongs (Taxonomy), a lifecycle shape
determines how something gets revised (Knowledge Model). None of those
claims survive contact with reality if they live only in a writer's head
or a paragraph of prose. **Metadata is the formal, structured encoding of
facts this platform has already decided matter - it is not bookkeeping
bolted on afterward, it is the mechanism by which the rest of this
documentation stack becomes enforceable instead of aspirational.**

This matters most for the two audiences that can't infer what a human
would infer from context. A future AI agent deciding what to write next
cannot read intent from a well-organized folder; it reads a `priority`
field. A retrieval system deciding whether a passage can be cited alone
cannot sense that a piece is Frozen Argued Knowledge rather than a Living
Reference page; it reads a `genre` field. Get the metadata schema wrong,
and every genre-aware, priority-aware, lifecycle-aware decision this
platform has already made becomes invisible to the two things most
likely to actually act on it at scale.

---

# 2. Core Metadata

Every Knowledge Object carries these fields, regardless of kind or genre.

- **id** - A permanent, stable identifier assigned once, at creation, and
  never reused or reassigned - not even if the title, slug, or domain
  later changes. Every relationship in Section 6 and every reference from
  another document points to this field, not to a title or a slug,
  because titles and slugs are allowed to change and `id` is not.
- **title** - The human-readable name, following Editorial Guidelines'
  title rules: specific, front-loaded with the actual term, never clever
  or vague.
- **slug** - The kebab-case naming identity derived from the title,
  matching the taxonomy's own vocabulary for whatever Domain, Subdomain,
  Topic, or Subtopic it belongs to.
- **description** - One sentence, outward-facing: what this object *is*,
  written the way a search result or a citation preview would need it.
- **summary** - Two to four sentences, distinct from description: what a
  reader will actually come away understanding. Description answers "what
  is this" for something deciding whether to open it; summary answers
  "what will I get" for something that already opened it and is deciding
  whether to keep reading.
- **kind** - The specific content type: Concept, Definition, Framework,
  Mental Model, Glossary Entry, Checklist, Playbook, Template, SOP, Tool
  Review, Comparison, Vendor Profile, Case Study, Company Breakdown,
  Campaign Breakdown, GTM Teardown, Research Paper, Benchmark, Report,
  Experiment, Survey, Prompt Library Entry, Swipe File, Messaging Library
  Entry, Storytelling Library Entry, Curated Resource, Essay, Opinion
  Piece, AI Workflow, AI Agent, or any future registered kind. This list
  is extensible - new kinds get registered as the platform grows.
  **Two things are explicitly not valid `kind` values: the eight Systems
  (Knowledge Base, Insights, Intelligence, Directory, Examples, Resource
  Library, Learning, Workbench) are destinations a Knowledge Object gets
  assembled into, never a kind of object itself; and a genre name itself
  (e.g. "Executable Knowledge") is not a kind - the kind is the specific
  thing within that genre, such as AI Workflow or AI Agent.**
- **domain** - One of the fifteen domains defined in the Taxonomy. A
  closed set, not extensible per the Taxonomy's own principle of
  resisting domain proliferation.
- **subdomain** - A valid subdomain within the declared domain.
- **topic** - A valid topic within the declared subdomain.
- **subtopic** - A valid subtopic within the declared topic, matching a
  real row in the Content Inventory wherever one exists.
- **genre** - One of the nine genres defined in the Knowledge Model:
  Reference, Argued, Empirical, Case, Procedural, Craft Library, Catalog,
  Curated External, Executable. A closed set. Never a tenth.
- **difficulty** - One of the four Learning Progression stages defined
  per domain in the Taxonomy: Beginner, Intermediate, Advanced, Expert.
  Describes the reader's required level, not the object's importance.
- **priority** - One of the four Content Inventory tiers: Core, Advanced,
  Optional, Future. Describes backlog importance, not reader level.
  **These two fields share the word "Advanced" by coincidence of two
  already-approved vocabularies, and they mean different things - a
  reader must always read `difficulty` and `priority` together, never
  infer one from the other.**
- **status** - The object's own editorial workflow state: Draft, In
  Review, Published, or Deprecated. A property of the object itself,
  meaningful only once something is actually being written.
- **coverage** - The inventory-row fulfillment state, using the Content
  Inventory's own vocabulary: Not Created, In Progress, Already Created,
  or Needs Revision. A property of the backlog row this object fulfills,
  distinct from `status` - `coverage: Already Created` corresponds to
  `status: Published`, tracked from the inventory's point of view rather
  than the object's.
- **tags** - Open vocabulary, but disciplined: real entities and concepts,
  lowercase-kebab, singular nouns preferred, no duplicate near-synonyms
  for the same thing (never both "seo" and "search-engine-optimization"
  as separate tags for the same concept).
- **keywords** - Distinct from tags: search-oriented terms and variants a
  reader might actually type to find this object, including abbreviations
  and synonyms (e.g. "AEO" as a keyword alongside "Answer Engine
  Optimization" as the title concept). Tags categorize; keywords help
  something be found.

---

# 3. Publishing Metadata

- **author** - Who wrote it. For Argued Knowledge, a real, named voice,
  matching Editorial Guidelines' first-person requirement. For
  Reference, Procedural, and Catalog content, this may be the
  institutional byline rather than an individual, matching the
  institutional-voice rule those genres follow.
- **reviewer** - Who verified it before publication. This field is the
  record that Editorial Guidelines' verification rule actually happened,
  not a courtesy credit.
- **created** - When the object was first drafted. May precede
  `published` by any length of time.
- **published** - When it went live. For Frozen genres especially, this
  date is part of the object's meaning - it states what was true or
  believed as of this date, permanently.
- **updated** - The last time any change was made at all, including minor
  corrections. Changes on every edit.
- **lastVerified** - The last time someone confirmed the content is
  *still accurate*, whether or not anything was actually edited. This is
  the field that operationalizes Editorial Guidelines' "last verified"
  signal for Perishable-tier content. `updated` and `lastVerified` are
  independent - a review that confirms a page is still correct updates
  `lastVerified` without touching `updated`.
- **version** - An incrementing counter for substantive revisions. For
  Living genres, increments each time a real revision happens. For Frozen
  genres, stays at 1 forever - a Frozen object is never revised, only
  superseded by a new object entirely.
- **deprecated** - Whether this object's guidance is confirmed wrong or
  obsolete, not merely old. A boolean, distinct from being due for
  routine revalidation.
- **replacement** - If `deprecated` is true, the `id` of the object that
  supersedes it. Required whenever `deprecated` is true, so nothing this
  platform has ever published becomes a dead end.

---

# 4. SEO Metadata

- **canonical** - Declares this object as the single authoritative
  version of its content, so the same knowledge is never treated as
  duplicate or competing with itself if it's ever mirrored or syndicated
  elsewhere.
- **robots** - Whether this object should be indexed and followed.
  Deprecated content typically sets this to discourage indexing while
  remaining reachable to anyone who already has the link - visible enough
  not to be a dead end, not promoted as current guidance.
- **ogTitle / ogDescription / ogImage** - Social preview fields. Default
  to `title` and `description` unless the on-page phrasing genuinely
  doesn't fit a social card's format. Never rewritten toward
  sensationalism - Editorial Guidelines' "never optimize for clicks" rule
  applies here exactly as it applies to the title itself.
- **twitterTitle / twitterDescription / twitterImage** - Same purpose and
  same restraint, for the platforms that read this format specifically
  instead of Open Graph.
- **schemaType** - The structured-data type this object represents,
  determined by genre: Reference and Argued content map to Article or
  TechArticle; Procedural content (Playbooks, Checklists) maps to HowTo;
  Catalog content (Tool Reviews) maps to Review; a Glossary Entry maps to
  DefinedTerm.
- **readingTime** - Estimated from actual `wordCount`, never guessed
  independently.
- **wordCount** - The real word count of the body. This is the field
  that makes Editorial Guidelines' word-count rules (600-900 for Core
  Reference and Procedural pieces, 900-1500 for Essays) checkable rather
  than a matter of eyeballing.

---

# 5. AI Metadata

- **llmsVisible** - Whether this object is included in the platform's
  machine-readable index. Deprecated content typically sets this false,
  consistent with `robots`.
- **searchVisible** - Whether this object appears in on-site search
  results. Independent of `llmsVisible` - a very granular Craft Library
  entry might be searchable on-site but excluded from the machine-readable
  index if it's too fragmentary to stand as a citation on its own.
- **rssVisible** - Whether this object appears in a feed. Mainly
  meaningful for Frozen, dated genres like Essays; most Living Reference
  content isn't feed-shaped, since it updates in place rather than
  arriving as a discrete new item.
- **sitemapVisible** - Whether this object is included in crawlable
  sitemap output. Typically false once `deprecated` is true.
- **embeddingEligible** - Whether this object should be included in a
  future vector/embedding index. A per-object decision, not an
  all-or-nothing genre setting, so this can be turned on selectively as
  that capability matures.
- **citationPriority** - High, Medium, or Low. How strongly this object
  should be preferred as a citation source when more than one object
  could plausibly answer a similar query - most relevant for Reference
  and Empirical content, where overlapping coverage is most likely.
- **entityNames** - The real, named Entities (per the Knowledge Model's
  distinction between a Knowledge Object and an Entity) that this object
  is substantively about or references - companies, tools, frameworks,
  people, metrics. The structured implementation of Editorial Guidelines'
  entity-first writing rule, rather than leaving entity recognition to
  inference.
- **aliases** - Other names or abbreviations this concept is known by,
  matching Editorial Guidelines' abbreviation rule ("AEO" as an alias of
  "Answer Engine Optimization").
- **relatedConcepts** - A soft, associative list of topically adjacent
  concepts or entities - distinct from the hard structural relationships
  in Section 6, useful for surfacing connections even where no explicit
  Related link has been curated.

---

# 6. Relationships

Every relationship below is expressed as one or more `id` references, not
titles or slugs.

- **Prerequisites** - Other objects a reader should understand first.
  Follows directly from `difficulty` - an Advanced-tier object commonly
  lists its Core-tier prerequisite.
- **Related** - The structured backing for Editorial Guidelines' mandatory
  Related section: at minimum three references, at least one crossing a
  domain boundary. The rendered Related section a reader sees is
  generated from this field, not maintained separately from it.
- **Next / Previous** - Populated only when this object is an explicit
  step in a sequence (a Learning assembly, per the Knowledge Model). Most
  standalone objects leave these empty.
- **Parent** - The object this one nests under *as content*, which is not
  always the same thing as its position in the Domain/Subdomain/Topic/
  Subtopic hierarchy. A Topic-level overview Concept can be the parent of
  several Subtopic-level Concepts nested under it; a Case Study's parent
  might be a themed collection rather than a taxonomy node.
- **Children** - The inverse of Parent: objects that elaborate on or nest
  under this one.
- **Successors** - Distinct from `replacement` (Section 3). A successor
  continues or extends this object's line of thought without this object
  being wrong or deprecated - an essay that continues an earlier essay's
  argument, where the earlier one remains entirely valid. `replacement`
  means "this is now wrong, go here instead"; `successor` means "this is
  still right, and here is what comes next in the same line of thinking."
- **Dependencies** - Distinct from Prerequisites. A dependency is a
  content-integrity relationship, not a reading-order one: other objects
  whose claims this object's own claims rely on being current. If a
  Framework this object assumes gets deprecated, every object listing it
  as a dependency should be flagged for review, whether or not a reader
  would ever need to read that Framework first.

---

# 7. Validation Rules

**Universally required, on every object regardless of genre:** `id`,
`title`, `slug`, `description`, `kind`, `genre`, `domain`, `subdomain`,
`topic`, `subtopic`, `difficulty`, `priority`, `status`, `coverage`,
`author`, `created`.

**Conditionally required:**

- `reviewer` - required once `status` moves past Draft.
- `published` and `lastVerified` - required once `status` is Published.
- `replacement` - required whenever `deprecated` is true.
- `entityNames` - required for Case Knowledge and Catalog Knowledge,
  since both genres are fundamentally about naming real things.
- `citationPriority` - required for Reference and Empirical Knowledge;
  optional elsewhere.
- `next` / `previous` / `parent` / `children` - required only when the
  object genuinely participates in a sequence or content hierarchy.

**Universally optional:** `tags`, `keywords`, `aliases`,
`relatedConcepts`, `ogImage`, `twitterImage`, `rssVisible` for
non-dated genres.

**Allowed values, restated as closed sets:**

- `genre`: Reference, Argued, Empirical, Case, Procedural, Craft Library,
  Catalog, Curated External, Executable.
- `domain`: the fifteen domains named in the Taxonomy.
- `priority`: Core, Advanced, Optional, Future.
- `difficulty`: Beginner, Intermediate, Advanced, Expert.
- `coverage`: Not Created, In Progress, Already Created, Needs Revision.
- `status`: Draft, In Review, Published, Deprecated.
- `citationPriority`: High, Medium, Low.

**Naming conventions:** titles in title case, descriptions in sentence
case, no hype words in either (Editorial Guidelines, Section 2).

**Slug conventions:** kebab-case, derived directly from the title, using
the taxonomy's own vocabulary for its Domain/Subdomain/Topic/Subtopic.

**Date format:** ISO 8601 (`YYYY-MM-DD`), matching the format already in
use across the platform's published content.

**Version format:** a plain incrementing integer starting at 1. Fixed at
1 permanently for Frozen genres.

**Tag format:** lowercase-kebab, singular nouns, no duplicate
near-synonyms for a single concept.

---

# 8. Metadata Lifecycle

Field behavior follows the Knowledge Model's four lifecycle shapes, not a
single universal editing policy.

**Living objects (Reference, Procedural, Craft Library):** `updated`
changes on every edit. `lastVerified` changes independently, whenever
someone confirms accuracy, whether or not an edit happened alongside it.
`version` increments on substantive revisions only - a typo fix updates
`updated` without bumping `version`. `deprecated` stays false for the
object's entire useful life; it only becomes true if the underlying
concept itself is confirmed obsolete, at which point `replacement` is set
in the same change.

**Frozen objects (Argued, Case):** `published` is set once and never
revisited. `updated` should almost never change after publication except
for a genuine typo or factual correction - never a change of view.
`version` stays at 1 permanently. If the view needs to change, a new
object is created with a `successor` relationship back to this one; this
object's own fields do not change to reflect the new view.

**The Maturing genre (Empirical):** `published` marks when a finding went
live; the finding itself does not change after that. A dataset extension
becomes a new, separately dated object, related back via `successor`,
rather than an edit to `updated` on the original.

**Perishable objects (fast-decaying Catalog entries, and the
fastest-moving Reference content):** `lastVerified` is expected to move on
a materially shorter cycle than Living content generally needs, and its
value should be visible to a reader in the rendered content itself, not
just in the metadata, per Editorial Guidelines' Perishable-tier rule.

---

# 9. Examples

Each example shows every relevant field; fields marked "Not applicable"
genuinely don't apply to that kind, which is itself informative about how
the schema flexes by genre. The Case Study and Template examples are
illustrative - neither exists yet, per the Content Inventory - and are
labeled as such, consistent with Editorial Guidelines' own rule that
fictional or illustrative examples must never be presented ambiguously as
real.

### Example: Reference Article

*(Real, published content: "Retrieval-Augmented Generation (RAG)")*

- id: `ref-rag-001` · title: Retrieval-Augmented Generation (RAG) · slug:
  `rag` · description: How RAG grounds LLM output in your own content,
  and why it matters for AEO/GEO visibility · summary: Explains the
  retrieval-then-generation mechanism underlying modern AI search, and
  the direct mechanical link between classic SEO and Generative Engine
  Optimization · kind: Concept · domain: Search & AI Visibility ·
  subdomain: Semantic & Entity Understanding · topic: Information
  Retrieval & RAG · subtopic: Retrieval Mechanics · genre: Reference ·
  difficulty: Intermediate · priority: Core · status: Published ·
  coverage: Already Created · tags: `rag`, `retrieval`, `llm-mechanics` ·
  keywords: RAG, retrieval-augmented generation, vector search
- author: Kynetiq Resources (institutional) · reviewer: (editorial) ·
  created: 2026-06-01 · published: 2026-06-04 · updated: 2026-06-04 ·
  lastVerified: 2026-06-04 · version: 1 · deprecated: false ·
  replacement: Not applicable
- canonical: self · robots: index, follow · schemaType: TechArticle ·
  readingTime: 2 min · wordCount: 341
- llmsVisible: true · searchVisible: true · rssVisible: false ·
  sitemapVisible: true · embeddingEligible: true · citationPriority:
  High · entityNames: RAG, LLM, Perplexity, ChatGPT, Google AI Overviews
  · aliases: Retrieval-Augmented Generation · relatedConcepts:
  information retrieval, vector search, hallucination
- prerequisites: Information Retrieval (Concept) · related: Information
  Retrieval, Generative Engine Optimization, Knowledge Graphs · next /
  previous: Not applicable (standalone, not sequenced) · parent:
  Information Retrieval & RAG (topic overview) · children: none ·
  successors: none · dependencies: Information Retrieval (Concept)

### Example: Essay

*(Real, published content: "Documentation Beats Content Marketing Now")*

- id: `essay-doc-vs-content-001` · title: Documentation Beats Content
  Marketing Now · slug: `documentation-beats-content-marketing` ·
  description: Why we built a knowledge base instead of a blog, and what
  changed to make that the right call · summary: Argues that the writing
  style long correct for a specific kind of reader has become the style
  both human searchers and AI retrieval systems now prefer, at the same
  time, for the first time · kind: Essay · domain: Content & Creative ·
  subdomain: Authority · topic: Thought Leadership · subtopic: A
  Documentation-First Case · genre: Argued · difficulty: Intermediate ·
  priority: Core · status: Published · coverage: Already Created · tags:
  `documentation`, `content-strategy` · keywords: documentation vs
  content marketing, AI-native content
- author: (named, first-person voice) · reviewer: (editorial) · created:
  2026-07-10 · published: 2026-07-12 · updated: 2026-07-12 ·
  lastVerified: Not applicable (Frozen genre) · version: 1 · deprecated:
  false · replacement: Not applicable
- canonical: self · robots: index, follow · schemaType: Article ·
  readingTime: 4 min · wordCount: 875
- llmsVisible: true · searchVisible: true · rssVisible: true ·
  sitemapVisible: true · embeddingEligible: true · citationPriority:
  Medium · entityNames: Stripe · aliases: none · relatedConcepts:
  documentation, retrieval, AI-native search
- prerequisites: none · related: (cross-links into Search & AI
  Visibility, if curated) · next / previous: Not applicable · parent:
  none (standalone essay) · children: none · successors: none ·
  dependencies: none

### Example: Case Study *(illustrative - not yet created)*

- id: `case-client-x-001` · title: How [Client] Cut Time-to-First-Response
  by Half · slug: `client-x-response-time-case-study` · description: A
  cooperative case study on a lifecycle-orchestration redesign and its
  measured effect on response time · summary: Walks through the client's
  starting state, the specific changes made, and the measured outcome ·
  kind: Case Study · domain: Customer Success & Lifecycle Marketing ·
  subdomain: Orchestration · topic: Lifecycle Marketing · subtopic:
  Stage-Triggered Messaging · genre: Case · difficulty: Intermediate ·
  priority: Advanced · status: Draft · coverage: In Progress · tags:
  `lifecycle-marketing`, `case-study` · keywords: response time, lifecycle
  orchestration case study
- author: Kynetiq Resources (institutional, with client's stated
  permission) · reviewer: (editorial and client sign-off) · created:
  2026-08-01 · published: Not yet set · updated: 2026-08-01 ·
  lastVerified: Not applicable until published · version: 1 · deprecated:
  false · replacement: Not applicable
- canonical: self · robots: noindex until published · schemaType:
  Article · readingTime: (set at publication) · wordCount: (set at
  publication)
- llmsVisible: false until published · searchVisible: false until
  published · rssVisible: false · sitemapVisible: false until published
  · embeddingEligible: true once published · citationPriority: Medium ·
  entityNames: [Client, named with permission] · aliases: none ·
  relatedConcepts: lifecycle marketing, retention
- prerequisites: Lifecycle Marketing (Concept) · related: (curated at
  publication) · next / previous: Not applicable · parent: none ·
  children: none · successors: none · dependencies: Lifecycle Marketing
  (Concept)

### Example: Template *(illustrative - not yet created)*

- id: `template-gtm-plan-001` · title: Go-to-Market Plan Template · slug:
  `gtm-plan-template` · description: A structured template for
  sequencing a go-to-market plan, from launch tiering through channel
  selection · summary: A fill-in document covering the sections a real
  GTM plan needs, in order · kind: Template · domain: Strategy & Planning
  · subdomain: Go-to-Market · topic: GTM Planning · subtopic: GTM
  Sequencing · genre: Procedural · difficulty: Intermediate · priority:
  Core · status: Draft · coverage: In Progress · tags: `gtm`, `template`
  · keywords: go-to-market plan template, GTM sequencing
- author: Kynetiq Resources (institutional) · reviewer: (editorial) ·
  created: 2026-08-05 · published: Not yet set · updated: 2026-08-05 ·
  lastVerified: (set once Living and published) · version: 1 ·
  deprecated: false · replacement: Not applicable
- canonical: self · robots: noindex until published · schemaType: HowTo
  · readingTime: (set at publication) · wordCount: Not applicable
  (structured document, not prose)
- llmsVisible: false until published · searchVisible: false until
  published · rssVisible: false · sitemapVisible: false until published
  · embeddingEligible: true once published · citationPriority: Medium ·
  entityNames: none · aliases: none · relatedConcepts: GTM planning,
  launch tiering
- prerequisites: GTM Sequencing (Concept) · related: Launch Tiering
  (Framework) · next / previous: Not applicable · parent: GTM Planning
  (topic overview) · children: none · successors: none · dependencies:
  GTM Sequencing (Concept)

### Example: Glossary Entry

- id: `gloss-cac-001` · title: CAC (Customer Acquisition Cost) · slug:
  `cac` · description: The cost of acquiring one new customer, inclusive
  of the marketing and sales spend behind it · summary: Not applicable -
  a glossary entry's description is its content · kind: Glossary Entry ·
  domain: Marketing Foundations · subdomain: Fundamentals · topic: What
  Marketing Is · subtopic: Core Vocabulary · genre: Reference ·
  difficulty: Beginner · priority: Core · status: Published · coverage:
  Not Created · tags: `vocabulary`, `metrics` · keywords: CAC, customer
  acquisition cost
- author: Kynetiq Resources (institutional) · reviewer: (editorial) ·
  created: (set at drafting) · published: (set at publication) ·
  updated: (set at drafting) · lastVerified: (revalidated on a standard
  cycle, since terms rarely change meaning) · version: 1 · deprecated:
  false · replacement: Not applicable
- canonical: self · robots: index, follow · schemaType: DefinedTerm ·
  readingTime: under 1 min · wordCount: under 50 (by design - a glossary
  entry is a single definition, never expanded into an article)
- llmsVisible: true · searchVisible: true · rssVisible: false ·
  sitemapVisible: true · embeddingEligible: true · citationPriority:
  High · entityNames: none · aliases: Customer Acquisition Cost ·
  relatedConcepts: LTV, unit economics
- prerequisites: none · related: LTV (Glossary Entry) · next / previous:
  Not applicable · parent: Core Vocabulary (subtopic overview) ·
  children: none · successors: none · dependencies: none

### Example: Executable Knowledge

- id: `workflow-geo-citation-monitor-001` · title: Scheduled Prompt-Based
  Citation Monitor · slug: `geo-citation-monitor-workflow` · description:
  An AI Workflow that periodically checks whether a defined set of pages
  are being cited by major AI assistants · summary: Runs a representative
  set of prompts against major AI systems on a schedule and records
  whether, and how, the target content is cited · kind: AI Workflow ·
  domain: Search & AI Visibility · subdomain: Measurement · topic: Search
  & AI Visibility Analytics · subtopic: Prompt-Based Citation Auditing ·
  genre: Executable · difficulty: Advanced · priority: Future · status:
  Draft · coverage: Not Created · tags: `geo`, `ai-workflow`,
  `monitoring` · keywords: citation monitoring, GEO tracking workflow
- author: Kynetiq Resources (institutional) · reviewer: (editorial and
  technical review before activation) · created: (set at drafting) ·
  published: Not yet set · updated: (set at drafting) · lastVerified:
  (revalidated whenever the underlying AI systems' behavior is suspected
  to have changed) · version: 1 · deprecated: false · replacement: Not
  applicable
- canonical: self · robots: noindex (the workflow itself is not a page
  to be crawled) · schemaType: Not applicable · readingTime: Not
  applicable · wordCount: Not applicable
- llmsVisible: false (an executable object, not a citable passage) ·
  searchVisible: true (discoverable as a capability) · rssVisible: false
  · sitemapVisible: false · embeddingEligible: false · citationPriority:
  Not applicable · entityNames: ChatGPT, Claude, Gemini, Perplexity ·
  aliases: none · relatedConcepts: GEO, citation optimization
- prerequisites: Generative Engine Optimization (Concept) · related:
  Search & AI Visibility Analytics (Concept) · next / previous: Not
  applicable · parent: none · children: none · successors: none ·
  dependencies: Generative Engine Optimization (Concept), Search & AI
  Visibility Analytics (Concept)

---

# 10. Validation Checklist

Every Knowledge Object must satisfy all of the following before
publication:

- [ ] `id` is present, unique, and was assigned at creation - never
      generated retroactively or reused from a deleted object
- [ ] All universally required fields (Section 7) are present
- [ ] All conditionally required fields for this object's genre and
      status are present
- [ ] `genre` is one of the nine canonical values - never invented
- [ ] `domain`, `subdomain`, `topic`, and `subtopic` form a real,
      existing path in the Taxonomy
- [ ] `kind` is a registered content type, and is not actually a System
      name or a genre name mistakenly used as a kind
- [ ] `priority`, `difficulty`, `coverage`, and `status` each use only
      their closed set of allowed values
- [ ] `slug` is kebab-case and derived from `title`
- [ ] All dates use ISO 8601 (`YYYY-MM-DD`)
- [ ] `version` is 1 unless this is a Living object with a genuine
      revision history
- [ ] If `deprecated` is true, `replacement` is set to a valid `id`
- [ ] Every `id` referenced under Relationships (Section 6) points to an
      object that actually exists
- [ ] `Related` includes at least one reference crossing a domain
      boundary, matching Editorial Guidelines' cross-domain linking rule
- [ ] `wordCount` reflects the real body length and matches what
      Editorial Guidelines requires for this genre and priority tier
- [ ] `entityNames` is populated for Case Knowledge and Catalog Knowledge
- [ ] `lastVerified` is set and current for any object in a Perishable
      lifecycle shape
- [ ] `citationPriority` is set for Reference and Empirical Knowledge
- [ ] No field contradicts another - a Frozen-genre object does not have
      `version` greater than 1; a Deprecated object is not also marked
      `llmsVisible: true`
