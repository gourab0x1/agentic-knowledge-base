# Platform Structure

This document sits above `KNOWLEDGE_MODEL.md`, `KNOWLEDGE_TAXONOMY.md`,
`CONTENT_INVENTORY.md`, `EDITORIAL_GUIDELINES.md`, `METADATA_STANDARD.md`,
and `CONTENT_LIFECYCLE.md` in the sense that matters to a visitor: those
six documents describe knowledge - what it is, where it belongs, what
should exist, how it's written, how it's schematized, how it lives and
dies. None of them describe what a person actually sees when they land on
the site, because each one deliberately excluded that question to keep
subject-organization decisions from getting tangled up with
presentation decisions. This document is where that excluded question
finally gets answered: **if a visitor lands on Kynetiq Resources, what
does the platform look like, and how is knowledge presented?**

It does not modify, and does not need to modify, any of the six documents
above. It builds a product on top of a foundation that was deliberately
built to support one without needing to change.

**Revision note (v2):** The original version of this document anchored
every top-level destination exclusively to one of the Knowledge Model's
eight Systems, deliberately excluding Directory and folding kind-shaped
content (Playbooks, Templates) into Resource Library rather than giving
them their own collections. That decision has been deliberately
superseded: the platform now ships twelve independent top-level
collections from day one, several organized around a distinct content
model and publishing workflow rather than a System. Sections 2, 3, 4, 6,
7, 10, and 11 below have been updated to match what's actually built.
This is a recorded reversal, not a silent one - the original reasoning
is kept inline wherever a section changed, so a future reader can see
what changed and why, consistent with how this project has always
handled revisiting a frozen decision (see Knowledge Taxonomy's own
seventeen-pillars-to-fifteen-domains history).

---

# 1. Purpose

**Knowledge structure** (Knowledge Model) answers what kinds of things are
true - genres, systems, lifecycle shapes, independent of subject or
presentation. **Content structure** (Taxonomy plus Inventory) answers
what subjects exist and what should be written within them - still
information architecture, not yet product. **Product structure** (this
document) answers how a human being actually encounters, moves through,
and discovers all of the above - navigation, homepage, URL shape,
discoverability.

These are three different questions, and conflating them is exactly how
knowledge platforms end up with a taxonomy that's secretly also a
sitemap, or a sitemap that's secretly reshaping the taxonomy underneath
it. Keeping them separate is why the Taxonomy could be redesigned once
already in this project's history (seventeen pillars becoming fifteen
domains) without touching a single navigation decision - because no
navigation decisions had been made yet to break. This document exists so
that the reverse is also true from now on: product decisions made here
should never require reopening the Taxonomy, the Model, or the Inventory
to accommodate them.

---

# 2. Top-Level Platform Navigation

Top-level navigation was originally anchored exclusively to the
Knowledge Model's eight **Systems**, deliberately excluding any
destination shaped by a `kind` or a publishing workflow rather than a
System. That decision has been partially superseded (see the revision
note above): the platform now ships twelve independent top-level
collections from day one. The underlying discipline hasn't disappeared,
even though the rule softened - every destination below still has to
earn its place by mapping to *either* a System *or* a genuinely distinct
content model and publishing workflow, not merely a different
subject-matter label applied to the same kind of page. A destination
that's just "the same kind of page, different topic" still doesn't get
its own collection - see Frameworks, still excluded below, for the test
that separates the two cases.

Each nav item states what it maps to - a System, or (for the newer
additions) the distinct content model that justifies its own collection
- so the reasoning stays visible rather than implicit.

### Included today

- **Home** → not a System; the entry point (Section 5).
- **Knowledge Base** → maps directly to the Knowledge Base System. Purpose: reference lookup, browsable by subject. Audience: everyone; the widest-audience section on the platform. Why it exists: this is the majority of the platform's content and its primary reason for existing at all. Relationship to other sections: everything else on the platform either cites it, demonstrates it, or is built from it.
- **Essays** → maps to the Insights System. Purpose: argued, personal-voice perspective. Audience: readers who already have the fundamentals and want a point of view, not a definition. Why it exists: Argued Knowledge is the one genre this platform has already proven it can execute at a high level, and it's the register everything institutional-voice content is explicitly forbidden from using. Relationship to other sections: argues from Knowledge Base findings without becoming reference material itself. Now organized into fifteen thematic categories (Marketing, Strategy, GTM, AI, Search, Product, Startup, Leadership, Psychology, Systems Thinking, Philosophy, Reviews, Opinions, Contrarian Ideas, Long-form) rather than one reverse-chronological list - the categories are thematic, not Domain-based, so the original reasoning (essays shouldn't be buried in the Knowledge Base subject tree) still holds.
- **Playbooks** → a `kind` (Procedural Knowledge), not a System - independent by deliberate decision rather than a Resource Library facet. Purpose: sequenced, step-by-step execution guides. Audience: practitioners mid-execution, not mid-research. Why independent: a playbook's publishing workflow (a fixed sequence, tied to a specific channel or motion, revised as tactics change) and the intent behind searching for one ("give me the sequence") differ enough from browsing Knowledge Base's Procedural content that collapsing the two was judged to cost more in discoverability than it saved in nav simplicity.
- **Templates** → a `kind` (structured, fill-in-the-blank work artifacts), independent for the same reason as Playbooks. Purpose: briefs, canvases, SLAs, prompt templates - documents a visitor fills in, not reads. Relationship to Library, below: Templates is the fill-in-the-blank half of what used to be a single Resource Library destination.
- **AI Skills** → the practical front door to what the Knowledge Model called the Workbench System (Executable Knowledge), built now rather than waiting for the "arrives last, deliberately" threshold Workbench's original sequencing assumed. Purpose: reusable, runnable AI configuration - Claude Skills, Cursor Rules, system prompts, agent workflows, MCP servers. Audience: practitioners who want to run something, not read about it. Why the acceleration: this category already has enough immediately-useful, self-contained artifacts (prompts, rules, skills) that waiting for platform-wide maturity would withhold genuinely useful content for no real reason - unlike the rest of Workbench's originally-assumed scope.
- **Case Studies** → maps to the Examples System (Case Knowledge). Renamed from the earlier "Examples" label by deliberate decision, reversing this document's original reasoning (which chose "Examples" specifically to avoid a future rename once Company Breakdowns and GTM Teardowns outgrew cooperative client case studies). That renaming risk was judged and accepted; "Case Studies" is the durable label going forward.
- **Reviews & Comparisons** → the evaluative half of the Directory System (Catalog Knowledge). Purpose: judgment - rankings, comparisons, buyer's guides, alternatives. Relationship to Directory, below: Directory catalogs what exists; Reviews & Comparisons is the opinion layer on top of it, split out because "what exists" and "which one should you pick" are different enough intents to browse separately.
- **Book Notes** → the practical front door to Curated External Knowledge. Purpose: summaries, key takeaways, and reading order for external source material the platform didn't originate. Why independent: curated-external content about books has a distinct enough shape (author, source, takeaways) that it doesn't fit naturally inside a hierarchy that assumes the platform is the original source.
- **Library** → maps to the Resource Library System (Procedural Knowledge, Craft Libraries, Curated External Knowledge) - the reference-grade half of what used to be a single Resource Library destination. Purpose: cheat sheets, swipe files, canvases, decision trees, mind maps - things a visitor takes and uses as-is. Relationship to Templates, above: the non-fill-in-the-blank sibling.
- **Research** → maps to the Intelligence System (Empirical Knowledge). Purpose: original, methodology-transparent findings. Audience: anyone needing proof, not opinion. Why it exists: per the Knowledge Model, this is the one genre a competitor cannot simply out-write - it's the platform's actual moat.
- **Directory** → maps to the Directory System (Catalog Knowledge - tool reviews, comparisons, vendor profiles). No longer deferred: the original caution (thin, scattered content doesn't deserve a primary nav slot) still applies to the *content* on day one, but the decision to build the collection immediately rather than wait was made deliberately alongside the other additions, on the view that an honestly-empty collection with clear "coming soon" states is preferable to withholding the destination once the platform is committed to shipping the full collection set at once.
- **Glossary** → not its own System - a special *view* into Knowledge Base's Reference content specifically. Purpose: the fastest possible path from an unfamiliar term to its definition. Why it deserves its own nav item despite not being its own System: Knowledge Model's own properties table already flags glossary entries as directory-shaped - structurally different from the rest of Knowledge Base even though it's the same genre.

### Still deliberately excluded or deferred, and why

- **Learning Paths** (the Learning System) is not a nav item yet, on the Knowledge Model's own explicit timeline - Learning assemblies are sequenced *from* Knowledge Base and Examples content that doesn't exist in sufficient depth yet to sequence into something worth completing. Unlike Directory or Workbench's practical front door (AI Skills), nothing about Learning Paths has an immediately-buildable subset - a sequence either has enough behind it to sequence, or it doesn't.
- **Frameworks** as its own top-level nav item is still explicitly rejected, not merely deferred. Frameworks are a Reference `kind` scattered across essentially every Knowledge Base domain, and - unlike Playbooks or Templates - a framework's publishing workflow and the intent behind looking for one ("what is this concept") are the same as any other piece of Reference content. This is the test the newer collections above were held to: a `kind` earns its own collection only when its workflow and search intent are genuinely different, not merely when it's numerous. Giving Frameworks its own destination would recreate exactly the mistake the Taxonomy already found and dissolved once - the old "Resources & Reference" pillar that tried to be a 17th domain built from genres rather than subjects.
- **Search** is not a section at all - it's a persistent, global mechanism, not a destination with content of its own. Covered in Sections 6 and 8, not listed as a peer here.
- **About** exists, but as utility navigation (company/contact information), not knowledge navigation - it doesn't belong in the same list as the knowledge-bearing sections above.

---

# 3. Knowledge Base Structure

```
Domain → Subdomain → Topic → Subtopic → Knowledge Object
```

Each level exists for a distinct navigational reason, not merely because
the Taxonomy defined it:

- **Domain** is the visitor's first orientation choice - which of the
  fifteen broad areas is relevant. This is the level at which the
  platform switches sidebars entirely (Section 6).
- **Subdomain** groups Topics that share a common thread within a Domain
  - but it is metadata and breadcrumb context only, not a sidebar node.
  Earlier revisions of this document described it as "a sidebar section
  header, typically collapsible, not independently linkable content";
  that's reversed now. The platform's sidebar rules require that
  anything visible in navigation be clickable with its own landing page,
  and a Subdomain doesn't have enough independent identity to deserve
  one - so rather than force one into existence, Subdomain was removed
  from the sidebar entirely. Topics attach directly to their Domain.
  Where a Domain landing page still wants to group its Topics visually,
  it does so with a plain-text heading inside the page content (not a
  nav node) above the relevant cards.
- **Topic** is the actual clickable sidebar entry, directly beneath
  Domain - a landing page presenting an overview and cards linking down
  to its Subtopics.
- **Subtopic** is a real page, exactly like Topic - a landing page with
  cards linking to its Knowledge Objects, or, where it contains exactly
  one object, the object's own page. Earlier revisions of this document
  described Subtopic as "a grouping concept, not a page with content of
  its own"; that was reversed during implementation, in direct response
  to a build that stopped one level too shallow to feel like real depth.
  Every visible sidebar node - Domain, Topic, and Subtopic alike - is now
  a destination, not just a label.
- **Knowledge Object** is where actual content lives, and **gets its own
  page**, always - never shared with a sibling object under the same
  Subtopic. This is deliberate: per the Metadata Standard, each object
  carries independent `id`, `status`, `lastVerified`, and lifecycle
  state. A Framework and its paired Checklist under the same Subtopic
  are two objects with two independent lifecycles (the Framework is
  Living and revised occasionally; the Checklist might be revised on a
  different schedule entirely) - cramming them onto one page would blur
  an identity boundary the whole documentation stack depends on staying
  sharp.

The depth exists because the Taxonomy's own principle - "every domain
must have an obvious next four levels" - is a content-organization
requirement first, and this section confirms it also produces a
navigable, non-arbitrary product hierarchy, not a contradiction between
the two.

---

# 4. Other Content Collections

Every collection outside Knowledge Base now shares **one uniform
browsing pattern**, implemented identically: a collection landing page
presenting its categories as cards, each category a real page of its
own, none of them inheriting Knowledge Base's deep Domain/Topic/Subtopic
hierarchy, because none of them need it. Earlier revisions of this
document described a different, bespoke pattern per collection (flat,
faceted, alphabetical); that variety was collapsed into one consistent
shape during implementation, once every collection's sidebar was held to
the same "everything visible must be clickable" rule. What still differs
per collection is *what the categories mean* and *how it relates to
Knowledge Objects*, not the navigation mechanism itself.

**Essays:** now organized into fifteen thematic categories (Marketing,
Strategy, GTM, AI, Search, Product, Startup, Leadership, Psychology,
Systems Thinking, Philosophy, Reviews, Opinions, Contrarian Ideas,
Long-form) rather than a single reverse-chronological list. The
categories are thematic, not Domain-based, so the original reasoning
still holds - Frozen, dated, single-author content doesn't benefit from
being buried in a subject tree. Relationship to Knowledge Objects:
argues from them, cited occasionally, never authoritative for a
definition. Cross-linking expectation: light and occasional from
Knowledge Base into Essays; essays link back to what they're arguing
from more freely.

**Case Studies** *(renamed from Examples - see Section 2)*: categorized
by the practitioner's actual filtering instinct (SEO, GEO, AI SEO, SaaS,
Enterprise, Startup, Ecommerce, B2B, B2C, Branding, Content, Product
Marketing, Automation, Growth, Experiments) rather than a flat list
filtered by Domain alone. Relationship to Knowledge Objects: demonstrates
them - a Case Study or Teardown should link back to every Concept,
Framework, or Playbook it's an instance of, and those objects should
link forward to "see this in practice." This is the platform's strongest
bidirectional cross-linking expectation, stronger than any other
collection pairing.

**Playbooks:** categorized by motion or channel (SEO, GEO, AEO, AI SEO,
Content, Demand Gen, Product Marketing, GTM, Outbound, Inbound, Email,
LinkedIn, ABM, AI Agents, Automation, Growth Systems). Relationship to
Knowledge Objects: operationalizes a Concept or Framework into a
sequence - tightly paired, usually near 1:1.

**Templates:** categorized by the artifact being filled in (Messaging,
Positioning, ICP, Personas, GTM, Campaigns, Email, LinkedIn, Cold
Outreach, Newsletters, Reports, Dashboards, SOPs, Documentation, Prompt
Templates, AI Agent Templates, Claude Templates, Cursor Rules, MD
Skills, Checklists) - the fill-in-the-blank half of what used to be one
Resource Library destination (Section 2).

**Library:** categorized by asset shape (Frameworks, Cheat Sheets,
Checklists, Worksheets, Swipe Files, SOPs, Decision Trees, Canvases,
Matrices, Mind Maps, Infographics, Downloads, Assets, Prompt Packs,
Reference Cards) - the reference-grade, non-fill-in half of the same
former Resource Library destination.

**AI Skills:** categorized by tool and technique (Claude Skills, Cursor
Rules, System Prompts, Prompt Packs, Context Packs, AI Agents, Agent
Workflows, MCP Servers, n8n, LangGraph, OpenAI, Anthropic, Gemini, Local
AI, Automation Recipes) - the practical front door to Executable
Knowledge (Section 2).

**Reviews & Comparisons:** categorized by evaluation type (Best Tools,
Tool Reviews, Software Reviews, AI Reviews, Platform Comparisons,
Feature Comparisons, Pricing Comparisons, Alternatives, Buyer's Guides,
Stack Recommendations, Product Rankings, Top Lists, Roundups, Vendor
Comparisons, Decision Guides). Every entry follows Editorial Guidelines'
Catalog structure - criteria stated first, then every item evaluated
consistently against those same criteria.

**Book Notes:** categorized by subject and by treatment (Marketing
Books, AI Books, Psychology Books, Product Books, Sales Books, Startup
Books, Leadership Books, Business Books, Reading Lists, Book Reviews,
Book Summaries, Key Takeaways, Quotes, Concepts, Reading Order) - the
practical front door to Curated External Knowledge.

**Research:** categorized by artifact type (Original Research, Industry
Reports, Market Maps, Benchmarks, Surveys, Experiments, AI Research,
Search Research, Consumer Research, Competitive Reports, Trend Reports,
Datasets, Whitepapers, Publications, Annual Reports). Maturing Empirical
objects that form a chain (Note → Experiment → Paper → Report, linked by
`successor`) should still be visually groupable within a category, so a
visitor can see a finding's maturity arc rather than encountering
disconnected pages.

**Directory:** categorized by entity type (Marketing Tools, AI Tools,
SEO Tools, Communities, Agencies, Courses, Podcasts, Newsletters,
YouTube Channels, Conferences, Experts, APIs, Companies, Datasets,
Resources) - the catalog of what exists, distinct from Reviews &
Comparisons' opinion layer on top of it (Section 2).

**Glossary:** categorized by subject (Marketing, AI, SEO, GEO, AEO, GTM,
Growth, Product, Sales, Branding, Analytics, Research, Operations,
Business, Acronyms) rather than a single alphabetical list - the one
adjustment to this collection's original design, made so Glossary fits
the same category-then-entries pattern as everything else. A jump-to-letter
affordance within a category remains the right secondary affordance once
any one category grows large.

---

# 5. Homepage Architecture

- **Hero** - states what the platform is, for both audiences it serves
  (the existing "for humans & AI agents" framing already validated
  earlier in this project's history is exactly right and should persist
  here, not be reinvented). Primary call to action points into Marketing
  Foundations specifically, since that domain is the designed front door.
- **Search** - prominent, at or near the hero, not buried below several
  scrolls of marketing framing.
- **Domain Browser** - all fifteen domains, presented honestly: which
  have real depth and which are still being built, exactly as the
  platform's own docs-root page already does today. This honesty is not
  optional - it's the direct fix for the platform's own earlier,
  corrected mistake of implying completeness a section didn't have.
- **Featured Knowledge** - editorially curated highlights from Knowledge
  Base, explicitly labeled as curated, never labeled "popular" or "most
  read" unless backed by real usage data.
- **Featured Essays** - small and deliberately so, matching the Knowledge
  Model's own instruction that Argued Knowledge should stay small and
  personal rather than scale by volume.
- **Recently Updated** - surfaces Living content that was substantively
  revised or reverified, which is a genuine, honest trust signal this
  platform can make good on (Content Lifecycle's Freshness metric feeds
  this directly) - distinct from "Recently Published," which would only
  show volume, not maintenance.
- **"Start Here," not "Popular Topics"** - until real behavioral data
  exists, a data-shaped claim like "Popular Topics" repeats the exact
  fabricated-confidence mistake this platform has already made and
  corrected once. "Start Here," pointing new visitors at Marketing
  Foundations, makes the same editorial recommendation honestly, as a
  curated suggestion rather than a data claim it can't yet back up.

Learning Paths is deliberately absent from the homepage, consistent with
its absence from primary navigation (Section 2) - not an oversight.

---

# 6. Navigation Model

- **Global navigation:** persistent header carrying the Tier-1 sections
  from Section 2, the Search affordance, and utility navigation (About).
  **Currently empty by deliberate, temporary product decision** while the
  platform is under internal structural review - the collections exist
  and are reachable directly, but the header carries no links yet. This
  is a suppression of the designed state below, not a change to it;
  restoring these links is a styling/rollout decision, not a rebuild.
- **Sidebar navigation:** every collection now gets the identical
  treatment - its own persistent sidebar, built from the same
  category-then-page pattern, with no non-clickable grouping labels
  anywhere (Section 4). Within Knowledge Base specifically, the sidebar
  shows the Topic → Subtopic tree for whichever Domain is currently
  active, with a **domain switcher** pinned above it - a dropdown
  listing all fifteen Domains by name and icon, letting a visitor jump
  between Domains without leaving Knowledge Base or returning to global
  nav. This is implemented as Fumadocs' native root-toggle primitive,
  not a custom component - each Domain is a `root: true` folder sharing
  one underlying source.
- **Breadcrumbs:** Domain → Subdomain → Topic → Knowledge Object title,
  a direct rendering of Section 3's hierarchy. Subdomain appears here
  even though it no longer appears in the sidebar (Section 3) - the
  breadcrumb is metadata context, not a click target, which is exactly
  the role Subdomain was narrowed down to.
- **Previous/Next:** a Knowledge-Base-and-Learning-specific pattern, not
  applied to every collection. Where a domain has a designed pedagogical
  sequence (as demonstrated for Marketing Foundations), Previous/Next
  follows that sequence, not raw declaration order. Essays, Examples, and
  Research are not sequenced content and should not carry Previous/Next
  at all - imposing it on Frozen, standalone content invents an ordering
  relationship that doesn't exist.
- **Related Knowledge:** universal, across every collection, rendered
  directly from the Metadata Standard's `related` field.
- **Cross-domain navigation:** a visually distinct element - separate
  from generic Related links - surfacing specifically when a Knowledge
  Object's clearest continuation lives in a different Domain. Given that
  cross-domain linking has already been identified as the single most
  common way an otherwise-strong piece under-delivers, it earns
  distinct visual treatment rather than being folded into an undifferentiated list.
- **Collection switching:** two distinct mechanisms at two distinct
  scopes, not one. Moving between the fifteen Domains while staying
  inside Knowledge Base uses the domain switcher described above.
  Moving between collections entirely (Knowledge Base to Playbooks, to
  Essays, and so on) is global navigation's job - normally the header
  links from Section 2, currently reachable by direct URL only while
  those links are suppressed (see above).
- **Search-driven navigation:** results are always labeled by genre and
  `kind` (this is a Concept; this is an Essay; this is a Template) before
  a visitor clicks through, so relevance can be judged without a
  round-trip. This labeling is generated directly from existing Metadata
  Standard fields, not a separate content decision.

---

# 7. URL Philosophy

Principles, not implementation:

- **One canonical URL per Knowledge Object**, matching the Metadata
  Standard's `canonical` field directly - even when an object is linked
  from many places, it lives at exactly one address.
- **URL depth mirrors conceptual structure, but doesn't encode every
  taxonomy level.** Subdomain groups the sidebar visually but doesn't
  need its own path segment - Topic is already specific enough to
  disambiguate, and adding Subdomain to every path would be the URL
  equivalent of inventing unnecessary hierarchy.
- **Existing, real path segments are kept, not reinvented.** `/resources`
  as the platform root, `/resources/docs` for Knowledge Base, and
  `/resources/essays` for Essays are already live conventions and stay
  exactly as they are - this document extends the same principle to
  collections that don't have a real URL yet rather than inventing a
  competing vocabulary for what already exists.
- **New collections follow the same pattern**, matching their nav label
  in kebab-case: `/resources/case-studies` (renamed from the originally
  proposed `/resources/examples` - Section 2), `/resources/playbooks`,
  `/resources/templates`, `/resources/ai-skills`, `/resources/reviews`
  (shortened from "Reviews & Comparisons" for the same reason Resource
  Library was shortened, below), `/resources/book-notes`,
  `/resources/research`, `/resources/directory`, and
  `/resources/glossary`. **Library** is the one deliberate exception to
  "match the nav label exactly" - `/resources/resource-library` would
  read as an awkward, doubled construction given `/resources` is already
  the platform-wide root, so `/resources/library` is the segment used
  instead, same reasoning as originally proposed, just carried onto the
  narrower collection this label now refers to (Section 2).
- **Within Knowledge Base**, the conceptual shape is
  `/resources/docs/{domain}/{topic}/{object}` - Domain and Topic in the
  path because they're genuine navigation decisions a visitor makes;
  Subdomain omitted for the reason above.
- **URLs are meaningful on their own.** A visitor should be able to guess
  roughly what a page is about from the URL alone, matching Editorial
  Guidelines' entity-first and slug conventions.
- **URLs are close to permanent.** Once published, a URL is treated as a
  long-term commitment - moving or renaming content is rare, and always
  paired with the redirect behavior Content Lifecycle already requires
  for deprecated objects, never a silent break.

---

# 8. Discoverability

Each mechanism serves a genuinely different discovery need - they are not
redundant with each other:

- **Navigation** serves a visitor who already knows roughly what they
  want and can self-orient by Domain or collection.
- **Search** serves a visitor with a specific term in mind, cutting
  across every collection at once.
- **Learning Paths** (once real) serve a visitor who doesn't yet know
  what they need and has to be guided in sequence - discovery by being
  told what's next, not discovery by looking.
- **Related Knowledge** serves adjacent, editorially-curated discovery -
  what to read next that the visitor wouldn't have thought to search for.
- **Cross-links** (inline, in body text) serve discovery at the exact
  moment of need - an unfamiliar term encountered mid-sentence, resolved
  without losing the reader's place.
- **Recommendations** are deliberately distinct from Related Knowledge:
  Related Knowledge is editorially curated; Recommendations would be
  behaviorally driven (what similar readers looked at next). Until real
  usage data exists to power that honestly, Recommendations should not
  exist as a labeled feature - presenting anything as "recommended for
  you" without real behavioral data behind it is the same mistake this
  platform has already corrected once with fabricated popularity claims.
- **Glossary** serves the narrow, high-frequency case of hitting an
  unfamiliar term and wanting the single fastest path to its definition,
  bypassing Domain navigation entirely.
- **Entity pages** (a page aggregating everything the platform has ever
  said about a specific company, tool, or named framework) are a
  genuinely desirable future discovery mechanism, not yet available -
  this depends on the Entity Registry that both the Knowledge Model and
  the Taxonomy already explicitly deferred to a future document, which
  still doesn't exist. Listed here as an honest aspiration, not a
  present capability.

---

# 9. Relationships

Using the Knowledge Model's own relationship verbs, not new ones:

- **Knowledge Base ↔ Essays:** Essays *argue from* Knowledge Base
  concepts without becoming reference material. Linking is asymmetric
  and light - occasional forward links from Knowledge Base when a
  concept has real argued depth worth exploring; Reference content should
  never read as though it's constantly pushing opinion.
- **Knowledge Base ↔ Case Studies** *(renamed from Examples - Section 2)*:
  Case Knowledge *demonstrates* Reference and Procedural Knowledge.
  Strongly bidirectional - a Concept links forward to "see this in
  practice," a Case Study links back to what it demonstrates.
- **Knowledge Base ↔ Playbooks/Templates/Library** *(the three
  collections that succeed the original single Resource Library -
  Section 2)*: Procedural Knowledge *applies* Reference Knowledge,
  almost always as a tight, near-1:1 pairing (a Framework and its paired
  Playbook or Template), not a loose "see also."
- **Glossary ↔ everything:** the most asymmetric relationship on the
  platform. Every collection links heavily *into* Glossary on first use
  of a term, per Editorial Guidelines' own rule. Glossary entries link
  *out* sparingly, staying neutral and minimal, consistent with their own
  genre rules.
- **Research ↔ Knowledge Objects:** Empirical findings get cited by
  Reference, Argued, and Case content, and Research content links back to
  the specific Concepts it measures (a benchmark about CAC links to the
  CAC glossary entry, not just to "marketing metrics" generally).

---

# 10. Growth Strategy

Product structure does not change across these tiers - only the content
inside it does, and which already-reserved slots get activated.

**~100 objects:** Knowledge Base thin across most Domains, Essays sparse
by design, most of the newer collections (Playbooks, Templates, AI
Skills, Case Studies, Reviews & Comparisons, Book Notes, Library,
Research, Directory, Glossary) have isolated entries rather than real
depth per category. Learning Paths and Workbench's non-AI-Skills scope
remain correctly absent from primary navigation - this tier's plan for
those two is unchanged. **Directory is the one exception to this tier's
original plan:** it was meant to stay deferred until real content
existed (this section originally excluded it alongside Learning Paths
and Workbench), but was activated immediately alongside the other new
collections instead, on the view that an honestly-empty collection with
clear "coming soon" states is preferable to withholding the destination
once the platform committed to shipping the full collection set at
once (Section 2). Search can be close to exhaustive - there isn't
enough content yet for it to need to be sophisticated.

**~1,000 objects:** Advanced and Optional tiers fill in behind the Core
spine across every collection, not just Knowledge Base. Faceted
browsing within each collection's categories stops being optional and
becomes necessary as categories that started with a handful of "coming
soon" placeholders fill in unevenly. Learning Paths becomes viable
enough to justify promotion into primary navigation - the same payoff
this document has described from the start: the platform grows into
slots that already existed conceptually, instead of inventing new
top-level structure under pressure. Recommendations becomes viable for
the first time, now that real behavioral data exists to power it
honestly.

**10,000+ objects:** The remainder of Workbench activates - AI Skills
already covers Workbench's practical front door (Section 2), so what's
left at this tier is the fuller, more ambitious end of Executable
Knowledge the Knowledge Model's original sequencing had in mind. Entity
pages become genuinely necessary - at this volume,
navigating purely by Domain stops being sufficient for a visitor who
thinks in terms of "everything about Stripe" rather than "everything in
Product & Revenue." Most importantly: **the sidebar hierarchy's role
shifts from primary browsing mechanism to primary organizing mechanism.**
No sidebar comfortably presents 10,000 items no matter how well
structured, so search and recommendation-driven discovery become how
most visitors actually navigate - while the underlying Domain/Subdomain/
Topic/Subtopic hierarchy remains exactly as necessary as ever for
metadata, cross-linking, and editorial planning. The hierarchy doesn't
disappear at scale; it stops being the thing most visitors click through
top to bottom.

---

# 11. Principles

- **Knowledge before content.** What kind of thing something is gets
  decided before what it says.
- **Navigation before publishing.** A Knowledge Object should know where
  it lives and what it links to before it's written, not after.
- **Every page belongs somewhere.** No page exists outside the Domain/
  Subdomain/Topic/Subtopic structure, one of the eight Systems, or one of
  the small number of independent collections a `kind` has deliberately
  earned its own destination for (Section 2).
- **No orphan knowledge.** Every published object has at least one
  inbound path - navigation, search, or a Related link - or it
  shouldn't be published yet.
- **Everything should be discoverable**, through more than one of the
  mechanisms in Section 8 - never dependent on exactly one path in.
- **One source of truth.** A canonical URL per object, a canonical
  definition per Glossary term, never two competing versions of the same
  fact live at once.
- **The platform should remain understandable regardless of size.**
  Fifteen domains and eight Systems were both sized deliberately to stay
  memorable at any content volume - see Section 10.
- **Systems anchor navigation by default; a `kind` earns its own
  collection only when its workflow and search intent are genuinely
  different, not merely when it's numerous.** The list of `kind` values
  will keep growing, and most of them never need their own destination
  - Frameworks is the standing example of a numerous `kind` that still
  doesn't get one (Section 2). The handful that do (Playbooks,
  Templates, AI Skills, Book Notes, Reviews & Comparisons) are a
  deliberate, bounded exception to the original rule, not its
  abandonment - the same discipline just applies at the point where a
  `kind` gets promoted rather than at the point where nav gets built.
- **Don't promise what doesn't exist yet.** A nav item, a homepage
  section, or a claim of popularity is never presented with more
  confidence than the content or data behind it actually has.
- **Hierarchy organizes; search and recommendation discover, at scale.**
  Both are necessary, and they take over from each other gradually, not
  at a single cutover point.
