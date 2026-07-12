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

Top-level navigation is anchored to the Knowledge Model's eight **Systems**,
not to the ever-growing list of `kind` values or genres. This is a
deliberate, load-bearing decision, not a stylistic one: Systems are the
one part of the whole content model explicitly designed to stay a fixed
set of eight regardless of how many Knowledge Objects exist beneath them.
Anchoring navigation to Systems is what lets the platform grow from
dozens to thousands of objects without the top-level navigation itself
ever needing to change shape - see Section 10.

Each nav item below is a human-friendly label mapped to exactly one
System, stated explicitly so the mapping is never ambiguous.

### Included today

- **Home** → not a System; the entry point (Section 5).
- **Knowledge Base** → maps directly to the Knowledge Base System. Purpose: reference lookup, browsable by subject. Audience: everyone; the widest-audience section on the platform. Why it exists: this is the majority of the platform's content and its primary reason for existing at all. Relationship to other sections: everything else on the platform either cites it, demonstrates it, or is built from it.
- **Essays** → maps to the Insights System. Purpose: argued, personal-voice perspective. Audience: readers who already have the fundamentals and want a point of view, not a definition. Why it exists: Argued Knowledge is the one genre this platform has already proven it can execute at a high level, and it's the register everything institutional-voice content is explicitly forbidden from using. Relationship to other sections: argues from Knowledge Base findings without becoming reference material itself. Labeled "Essays" rather than "Insights" because a single kind currently populates the System; if Opinion Pieces or Industry Analysis are added later under the same System, this label should be revisited, not assumed permanent.
- **Examples** → maps to the Examples System (Case Knowledge: Case Studies, Company Breakdowns, Campaign Breakdowns, GTM Teardowns). Purpose: show a concept or playbook actually happening, to someone real. Audience: practitioners and consultants who want precedent, not just theory. Why it exists: per the Knowledge Model's own five-year sequencing, Case Knowledge is one of the earlier-priority genres precisely because it's what turns "we explained this well" into "we've shown this works." Labeled "Examples" rather than "Case Studies" specifically so the label doesn't need renaming when Company Breakdowns and GTM Teardowns - which aren't "case studies" in the strict sense - grow to outnumber cooperative client case studies.
- **Resource Library** → maps to the Resource Library System (Procedural Knowledge, Craft Libraries, Curated External Knowledge). Purpose: things a visitor takes and uses, not reads. Audience: practitioners mid-task. Why it exists: this is currently one of the most heavily populated genres in the Content Inventory. Relationship to other sections: tightly, often 1:1, paired with the specific Knowledge Base object it operationalizes.
- **Research** → maps to the Intelligence System (Empirical Knowledge). Purpose: original, methodology-transparent findings. Audience: anyone needing proof, not opinion. Why it exists: per the Knowledge Model, this is the one genre a competitor cannot simply out-write - it's the platform's actual moat. Labeled "Research" rather than "Intelligence" because the latter reads cold and abstract to a visitor who has never seen the internal model.
- **Glossary** → not its own System - a special *view* into Knowledge Base's Reference content specifically. Purpose: the fastest possible path from an unfamiliar term to its definition. Why it deserves its own nav item despite not being its own System: Knowledge Model's own properties table already flags glossary entries as directory-shaped ("Database? Glossary entries, yes; the rest is hierarchy, not records") - structurally different from the rest of Knowledge Base even though it's the same genre, and that structural difference is exactly what justifies a dedicated, alphabetically-browsable destination rather than burying entries inside the Domain/Topic tree.

### Deliberately excluded or deferred, and why

- **Directory** (Catalog Knowledge - tool reviews, comparisons, vendor profiles) exists as a System and will eventually deserve a nav item, but not yet. Current Catalog content in the Inventory is thin and scattered, with the flagship Martech Landscape object itself tagged Future priority. A primary nav item pointing at mostly-empty content repeats the platform's own founding mistake (presenting scaffolding with the confidence of substance). Directory is reserved as the next System to graduate into primary nav once Catalog content reaches real depth.
- **Learning Paths** (the Learning System) is not a nav item yet, for the same reason and on the Knowledge Model's own explicit timeline - Learning assemblies are sequenced *from* Knowledge Base and Examples content that doesn't exist in sufficient depth yet to sequence into something worth completing.
- **Workbench** (Executable Knowledge - AI Workflows, AI Agents) is deliberately absent. The Knowledge Model states this System "arrives last, deliberately" - shipping a destination for content that shouldn't exist yet would be worse than having no destination.
- **Frameworks** as its own top-level nav item is explicitly rejected, not merely deferred. Frameworks are a Reference `kind` scattered across essentially every domain (Marketing Foundations has some, Strategy & Planning has others, Brand & Positioning has others). Giving Frameworks its own top-level destination would recreate exactly the mistake the Taxonomy already found and dissolved once - the old "Resources & Reference" pillar that tried to be a 17th domain built from genres rather than subjects. A cross-domain index of frameworks is legitimate, but it's a filtered view inside Knowledge Base or Glossary, never its own primary destination.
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
  - this is a sidebar section header, typically collapsible, not
  independently linkable content.
- **Topic** is usually the actual clickable sidebar entry - a landing
  page presenting an overview and cards linking down to its Subtopics.
- **Subtopic** is a grouping concept, not a page with content of its own.
  It exists to cluster related Knowledge Objects, the same way a Topic
  page presents cards linking to its children.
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

Each collection outside Knowledge Base has its own browsing pattern -
none of them should inherit Knowledge Base's deep hierarchy by default,
because none of them need it.

**Essays:** flat, reverse-chronological. No Domain-based sub-navigation -
Frozen, dated, single-author content doesn't benefit from being buried in
a subject tree. Relationship to Knowledge Objects: argues from them,
cited occasionally, never authoritative for a definition. Discoverability:
primarily its own listing page and Related Knowledge links inbound from
Knowledge Base, not the reverse. Cross-linking expectation: light and
occasional from Knowledge Base into Essays; essays link back to what
they're arguing from more freely.

**Examples:** flat by default, filterable by Domain as a facet (a
practitioner in Product & Revenue wants PLG teardowns, not Brand
teardowns). Relationship to Knowledge Objects: demonstrates them - a Case
Study or Teardown should link back to every Concept, Framework, or
Playbook it's an instance of, and those objects should link forward to
"see this in practice." This is the platform's strongest bidirectional
cross-linking expectation, stronger than any other collection pairing.

**Resource Library:** faceted, not flat and not deeply hierarchical -
filterable by `kind` (Template, Checklist, Playbook, SOP, Swipe File,
Prompt Library) and by Domain. Relationship to Knowledge Objects: usually
paired 1:1 with the specific Framework or Concept it operationalizes,
the tightest coupling of any cross-collection relationship on the
platform.

**Research:** faceted like Resource Library (by Domain, by `kind` -
Report, Benchmark, Experiment, Survey), with one addition: Maturing
Empirical objects that form a chain (Note → Experiment → Paper → Report,
linked by `successor`) should be visually groupable, so a visitor can see
a finding's maturity arc rather than encountering four disconnected
pages.

**Glossary:** alphabetical, full stop - the one collection where Domain,
recency, and hierarchy are all the wrong axis. A jump-to-letter
affordance is the entire navigation model this collection needs.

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
- **Sidebar navigation:** appears within Knowledge Base (and in lighter,
  faceted form within Resource Library and Research), showing the
  Domain → Subdomain → Topic tree for whichever Domain is currently
  active, with a domain-switching control (below) rather than requiring
  a return to global nav.
- **Breadcrumbs:** Domain → Subdomain → Topic → Knowledge Object title,
  a direct rendering of Section 3's hierarchy.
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
- **Collection switching:** a persistent control (distinct from global
  nav) for moving between Domains while staying inside Knowledge Base,
  and between collections entirely (Knowledge Base to Essays, etc.) via
  global nav.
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
- **New collections follow the same pattern:** `/resources/examples` for
  Case Knowledge, `/resources/research` for Intelligence,
  `/resources/glossary` for Glossary. Resource Library is the one
  deliberate exception to "match the nav label exactly" -
  `/resources/resource-library` reads as an awkward, doubled construction
  given `/resources` is already the platform-wide root, so
  `/resources/library` is the recommended segment instead.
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
- **Knowledge Base ↔ Examples:** Case Knowledge *demonstrates* Reference
  and Procedural Knowledge. Strongly bidirectional - a Concept links
  forward to "see this in practice," an Example links back to what it
  demonstrates.
- **Knowledge Base ↔ Resource Library:** Procedural Knowledge *applies*
  Reference Knowledge, almost always as a tight, near-1:1 pairing (a
  Framework and its paired Checklist), not a loose "see also."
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
by design, Resource Library and Research have isolated entries rather
than real facets. Directory, Learning Paths, and Workbench remain
correctly absent from primary navigation. Search can be close to
exhaustive - there isn't enough content yet for it to need to be
sophisticated.

**~1,000 objects:** Advanced and Optional tiers fill in behind the Core
spine. Faceted browsing in Resource Library and Research stops being
optional and becomes necessary. Directory and Learning Paths become
viable enough to justify promotion into primary navigation - this is the
entire payoff of having reserved eight System-shaped navigation slots
from day one rather than five: the platform grows into slots that
already existed conceptually, instead of inventing new top-level
structure under pressure. Recommendations becomes viable for the first
time, now that real behavioral data exists to power it honestly.

**10,000+ objects:** Workbench activates, per the Knowledge Model's own
sequencing. Entity pages become genuinely necessary - at this volume,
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
  Subdomain/Topic/Subtopic structure or one of the eight Systems.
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
- **Systems, not kinds, anchor navigation.** The list of `kind` values
  will keep growing; the eight Systems and the top-level nav built on
  them should not.
- **Don't promise what doesn't exist yet.** A nav item, a homepage
  section, or a claim of popularity is never presented with more
  confidence than the content or data behind it actually has.
- **Hierarchy organizes; search and recommendation discover, at scale.**
  Both are necessary, and they take over from each other gradually, not
  at a single cutover point.
