# Knowledge Model

This document defines what kinds of knowledge exist inside Kynetiq Labs,
before any decision about taxonomy, folders, URLs, or navigation. It is the
layer beneath the layer beneath the software - architecture describes how
the platform runs; taxonomy will describe how subjects are organized;
this describes what a piece of knowledge fundamentally *is*, independent
of subject and independent of where it lives.

**This document precedes taxonomy and should be consulted before it, not
derived alongside it.** When a new kind of content is proposed later - a
new system, a new format, a new contributor type - the question to ask
first is not "where does this go" but "what is this, according to this
document," and if the answer doesn't fit cleanly, this document should be
amended before the taxonomy is.

---

## 1. What Kynetiq Is Trying to Become

Not a documentation site, and not a blog with better production values.
The intent is an operating system for modern marketing knowledge - a
single body of knowledge precise enough for a CMO, structured enough for a
student, and legible enough for a machine, serving all three without
compromising for any of them.

That last clause is the discipline this document exists to protect. Most
knowledge products pick a primary audience and let the others use it as a
side effect. Kynetiq is committing to treat humans across a wide
experience range - students, junior marketers, growth/product/SEO/demand-gen
practitioners, founders, consultants, heads of marketing, CMOs - and AI
systems - Google, ChatGPT, Claude, Gemini, Perplexity, and whatever comes
after them - as co-equal, permanent audiences, each shaping how a given
piece of knowledge should be built, not just how it's delivered.

---

## 2. Two Ways to See the Same Thing

Two frameworks were proposed for this model, and the instinct to pick the
better one would be a mistake, because they aren't competing - they're
orthogonal. Each answers a different question about the same underlying
material:

- **Genres** (Viewpoint B) answer: *what kind of truth-claim is this, and
  what form does it naturally take?* A genre is a property of a single
  unit of knowledge - a definition, a template, a finding, a story. It
  doesn't care who's looking for it.
- **Systems** (Viewpoint A) answer: *what job is a specific person trying
  to do right now, and what do they need assembled in front of them to do
  it?* A system is a destination, defined by intent, not by form. A
  system routinely pulls from more than one genre at once.

Neither is a subset of the other. A single Reference Knowledge atom - say,
the definition of Generative Engine Optimization - can sit inside the
Knowledge Base as a lookup, get sequenced as step two of a Learning path,
get cited inside an Insight essay arguing about where GEO is headed, and
get pulled into an Intelligence digest summarizing what changed this
quarter - without the underlying definition changing at all. The genre is
fixed. The system it's serving is situational. Section 5 makes this
relationship precise; it's the actual resolving idea of this document.

---

## 3. The Genres - the Atomic Units of Knowledge

Nine genres, each a fixed point across five properties: truth claim,
authorship model, half-life, consumption mode, and monetizability.

### Reference Knowledge
*Documentation, Concepts, Definitions, Frameworks, Mental Models, Glossary*

What's true about the discipline, stated once, correctly, without an
argument attached. Institutional voice. Timeless in form; the content
inside still needs periodic revalidation, especially anything touching
AI/search behavior.

### Argued Knowledge
*Essays, Opinion Pieces, Industry Analysis*

What someone believes, and why, defended well enough to survive the
obvious objection. Personal or house voice, never institutional-neutral.
**Industry Analysis is a hybrid worth naming explicitly**: it wants the
authority of Reference Knowledge but is actually interpretive - it's a
house point of view on where the market is going, not a settled fact. It
belongs here, not in Reference, precisely because five years from now it
may turn out to have been wrong, and that has to be an acceptable outcome
for this genre in a way it can never be for a definition.

### Empirical Knowledge
*Research Papers, Research Notes, Reports, Benchmarks, Experiments,
published Surveys*

What was actually measured. This is the one genre a competitor cannot
simply out-write - anyone can publish an opinion, nobody can publish your
data. **Research Notes belong here too, at a different maturity level**:
a note is a raw, early-stage observation; a Paper or Report is the same
kind of knowledge after it's been finished and defended. Empirical
Knowledge has an internal maturity spectrum (note -> experiment write-up
-> paper -> recurring report), not four separate genres.

**A challenge worth stating plainly: "Survey" is two different things
wearing one name.** A survey as a published finding ("we surveyed 500
marketers, here's what they said") is Empirical Knowledge. A survey as an
on-page instrument a reader takes ("what's your GTM maturity") is
Executable Knowledge that *produces* Empirical Knowledge as its output.
Conflating the instrument with the finding will eventually cause a real
production problem - keep them named apart.

### Case Knowledge
*Case Studies, Company Breakdowns, Campaign Breakdowns, GTM Teardowns*

What happened, to someone specific, once. Narrative, anchored to a real,
named instance rather than a general argument.

**Case Study and Company Breakdown are not the same genre wearing two
names - this is a permission and legal-review distinction, not a
stylistic one.** A Case Study covers Kynetiq's own client, told with their
cooperation. A Company Breakdown or GTM Teardown covers a third party,
analyzed without their cooperation, from public information - which means
it needs editorial legal judgment instead of a subject's sign-off. A
Campaign Breakdown is a Company Breakdown zoomed into one motion rather
than a whole company; same stance, narrower aperture. Treat Case Study and
Breakdown as the same genre in a workflow and one of them will eventually
create a real problem.

### Procedural Knowledge
*Templates, Checklists, Playbooks, SOPs*

What to do, in order, to get a specific outcome. Used, not read. Internal
spectrum by prescriptiveness: a **Template** is a structure to fill in, a
**Checklist** is a binary verification pass, a **Playbook** is a decision
tree with branching judgment calls ("if X, do Y; if Z, do W") - meaningfully
richer than a checklist. **Playbook and Checklist are not
interchangeable words for the same thing**; a playbook flattened into a
checklist loses the judgment it exists to carry, and a checklist inflated
into playbook language just adds false complexity to a binary pass/fail
task.

### Craft Libraries
*Prompt Libraries, Messaging Libraries, Storytelling Libraries, Swipe Files*

Worked examples of a specific skill, collected for pattern-matching and
reuse. Not read start to finish - browsed, the way a designer browses a
mood board. **A Prompt Library is a Craft Library, not a separate genre**:
it's "worked examples of a specific craft, organized so you can borrow the
pattern," same as Messaging and Storytelling libraries, just applied to
the craft of prompting instead of the craft of positioning. A Swipe File
is the same job with a different intent signal - a template says "fill
this in," a swipe file says "here's a real one that worked, borrow the
pattern" - referential, not generative.

### Catalog Knowledge
*Marketing Tool Reviews, Software Comparisons, Vendor Profiles, Martech
Landscape, Pricing Comparisons*

What exists in the market and how it compares. Structurally, this genre
wants to *be* records, not prose, from day one - a Review (single-subject,
evaluative) and a Comparison (multi-subject, relative) are two views into
one underlying dataset, not two production pipelines. Vendor Profile and
Martech Landscape are likewise the same data at two grains - one entry,
versus the whole map.

### Curated External Knowledge
*Books, Podcasts, Videos, External Resources*

What's good, that Kynetiq didn't make. Structurally unlike every other
genre: the trust model is "we vouch for this," not "we authored this."
Lowest production cost, and the genre most naturally opened to community
submission, because getting one entry wrong costs the least.

### Executable Knowledge
*AI Workflows, AI Agents, Executable Systems*

Knowledge packaged as something that does work, rather than something
that explains work. Categorically different from every genre above it:
the test is whether it's read and then performed by a human (Procedural
Knowledge) or handed to a system that performs it (Executable Knowledge).
The newest genre in this model, and the one most likely to have no
existing home in a systems view built before it existed - see Section 4.

### Three things on the original list that are not genres at all

Naming these explicitly is as important as naming the nine genres, because
each one, left uncorrected, will eventually get treated as a peer of the
genres above and mis-scoped as a result.

- **Learning Paths are a sequencing layer, not a genre.** A path has no
  truth-claim, voice, or half-life of its own - it's an ordering applied
  across instances of the other nine genres. The same Reference atom can
  be a cold lookup and step three of a path simultaneously, unchanged.
- **Guest Contributors and Community Contributions are a point on the
  authorship axis, not a genre.** A guest can write an Essay, submit a
  Craft Library entry, or propose a Case Study - "who wrote this" is a
  property that applies *across* genres, not a tenth genre alongside them.
- **Downloads, Notion Templates, Figma Files, Google Sheets, PDFs, and
  Assets are containers, not genres.** A Template is Procedural Knowledge
  regardless of whether it's delivered as a Notion page, a Figma file, a
  spreadsheet, or a PDF. The genre answers what it is; the container
  answers what it's wrapped in for delivery. Collapsing the two means
  re-deciding "is this downloadable" once per file format instead of once
  per genre - Section 6 answers it properly, at the genre level.

---

## 4. The Systems - Where Humans Actually Go

A system is a destination built for a job, not a form. Viewpoint A named
eight; the analysis below keeps eight, but not the same eight - two were
redundant with each other, one genre had nowhere to live, and the fix
addresses both problems with one move.

| System | Job it does | Genre(s) it assembles |
|---|---|---|
| **Knowledge Base** | "Tell me what this is" | Reference Knowledge |
| **Insights** | "Tell me what you think" | Argued Knowledge |
| **Intelligence** | "Tell me what's currently true about the market" | Empirical Knowledge |
| **Directory** | "Help me choose between options" | Catalog Knowledge |
| **Examples** | "Show me this done, for real" | Case Knowledge |
| **Resource Library** | "Give me something I can use" | Procedural Knowledge, Craft Libraries, Curated External Knowledge |
| **Learning** | "Take me through this in order" | Sequences atoms from Knowledge Base, Examples, Resource Library, and Intelligence |
| **Workbench** *(proposed addition)* | "Do this for me" | Executable Knowledge |

Three deliberate changes from the source framework, each worth stating
plainly rather than leaving implicit:

**Insights and Intelligence are redrawn with a hard, non-overlapping
line.** In most real products these two blur into each other until nobody
can tell which section a given post belongs in. Here the line is exact:
Insights is interpretation (Argued Knowledge only - "what we think").
Intelligence is measurement (Empirical Knowledge only - "what we
measured"). A piece with an opinion in it is an Insight, full stop, even
if it cites data. A piece that's pure data with no argument is
Intelligence, full stop, even if it's provocative.

**"Research" is dropped as its own system, folded into Intelligence.** The
source list named both, and they were never actually different jobs -
"Research" and "Intelligence" were both Empirical Knowledge wearing two
names, the same duplication pattern already found once in the genre list
itself (Prompt Libraries and Prompt Collections). One system, not two.

**Workbench is added, because Executable Knowledge has nowhere to live in
the original eight.** Knowledge Base, Insights, Intelligence, Directory,
Examples, Resource Library, and Learning were all conceived before
knowledge-that-runs was a category. Forcing an AI Workflow into Resource
Library alongside a static checklist buries the one distinction that
actually matters to a reader deciding whether to click it: is this going
to explain something, or do something. It needs its own destination.

**Craft Libraries currently lives inside Resource Library and is the
component most likely to outgrow it.** Prompt, messaging, storytelling,
and positioning libraries are being treated as one job today ("give me
something to use") shared with templates and checklists. If any one of
them grows large enough to need its own browsing experience, it should
graduate to its own system rather than being force-fit permanently -
flagged now so it isn't a surprise later.

---

## 5. The Relationship Model: Knowledge Objects and Assemblies

This is the proposed resolution to "merge, don't choose" - not a
compromise between the two frameworks, but a third idea that explains why
both are correct at the same time.

**Genres are atoms. Systems are assemblies.** Formally, the atom is a
**Knowledge Object** - the smallest independently-true unit of knowledge
(one definition, one template, one finding, one story) - and "atom"
continues to be used as its shorthand throughout this document. Every
Knowledge Object belongs to exactly one genre for its entire life. An
assembly is a destination built from Knowledge Objects, selected and
ordered by intent, and the same object can sit inside many assemblies at
once without being copied. The Knowledge Base and a Learning path do not
each need their own copy of what GEO is; they each reference the same
Knowledge Object for a different job.

**A Knowledge Object is not the same thing as an Entity, and this
document deliberately keeps that line uncrossed.** A Knowledge Object is
a piece of content - an essay, a template, a finding. An **Entity** is a
named thing that content is *about* or *references* - a company, a tool, a
framework, a person, a metric. "Stripe" is an entity; a Company Breakdown
about Stripe is a Knowledge Object. The same entity can be referenced by
Knowledge Objects across every genre at once - Stripe might be the
subject of a Company Breakdown, mentioned inside an essay, and listed in a
Vendor Profile - without any of those becoming Stripe itself. Which
entity types exist and how they relate to each other is an act of
organizing *subjects*, which is taxonomy's job, not this document's - see
Section 12.

**Assemblies come in three shapes, not the two named so far.** Systems
(Section 4) are permanent, structural destinations - there are exactly
eight of them, and they exist regardless of what happens to be published
today. Learning Paths are sequenced and pedagogical, ordered on purpose,
built to be completed start to finish. **Collections are the third
shape: ad hoc, thematic, and unsequenced** - a curatorial grouping built
around a moment or an audience rather than a job or a sequence
("everything published on GEO this quarter," "the Series A founder
starter kit"). Unlike Systems, there can be dozens of active Collections
at once; unlike Learning Paths, a Collection carries no implied order or
completion state. A Collection can also cut across genre freely - the
Series A founder kit might reasonably hold an Essay, a Template, and a
Case Study side by side - which is exactly what makes it a distinct
assembly shape rather than a subset of a System.

The consequence worth stating directly: **this model is a graph, not a
tree.** An atom does not have one parent system. It has as many
relationships as are true of it, and those relationships have real,
namable verbs, not just "belongs to":

- A Case Knowledge atom **demonstrates** a Procedural Knowledge atom (a
  teardown shows a playbook actually being run).
- An Argued Knowledge atom **argues from** an Empirical Knowledge atom (an
  essay is built on top of a finding, without becoming the finding).
- A Learning assembly **sequences** atoms from Knowledge Base, Examples,
  and Resource Library into an order none of them impose on their own.
- An Executable Knowledge atom **applies** a Reference Knowledge atom (a
  workflow encodes a concept as something runnable).
- A Directory atom **compares against** other Catalog atoms of the same
  kind (a review only means anything next to its neighbors).
- An Intelligence atom **is produced by** an Executable atom, when the
  "executable" in question is an interactive instrument like a
  self-assessment survey rather than a workflow.

None of this needs to be modeled as software to be true. It's true at the
level of what the knowledge *means*, before any system stores it as
anything. That's the point of doing this before taxonomy.

---

## 6. Properties, by Genre

Answering databases, assets, editorial control, executability, community
eligibility, institutional requirements, reusability, downloadability, and
interactivity - genre by genre, since these are properties of the atom,
not of whichever system happens to be displaying it.

| Genre | Database? | Asset? | Editorial control | Community-eligible? | Reusable? | Downloadable? | Interactive potential |
|---|---|---|---|---|---|---|---|
| **Reference** | Glossary entries, yes; the rest is hierarchy, not records | No - it's prose | Institutional, never crowd-edited | No - loses authority if it is | **Highest** - cited everywhere | No | Low |
| **Argued** | No | No | Personal/house voice, always editorially owned | Guest-authored, yes; crowd-edited, no | **Lowest** - meant to be read whole, not fragmented | No | Low |
| **Empirical** | Yes, especially benchmarks | No | Institutional, methodology-owned | No - one accountable owner required | High, as a citation | Sometimes (full dataset/report) | High - filterable by segment |
| **Case** | No | No | Editorial; Case Studies need subject sign-off, Breakdowns need legal judgment instead | No | Low - meant to be read whole | Sometimes (a one-pager) | Low |
| **Procedural** | No | **Yes - the core asset genre** | Institutional | Not initially | Medium | **Yes, by definition** | Medium |
| **Craft Libraries** | At scale, browsable like one | **Yes** | Institutional to start | **Yes, once there's an audience** (Notion/Figma pattern) | High - built to be borrowed from | Yes | Medium |
| **Catalog** | **Yes, definitionally** | No | Institutional base | **Yes - ratings layer over an editorial base** (G2/Capterra pattern) | Medium | No | **High - comparison tables** |
| **Curated External** | Directory-shaped at volume | Points at assets, isn't one | Light editorial | **Yes - the most naturally open genre** | Low | No | Low |
| **Executable** | Could become one (a workflow library) | **Yes, a "running" asset** | Institutional to start, community recipes plausible later | Later, once trust is established | Medium | No - invoked, not taken away | **Yes, by definition** |

---

## 7. Lifecycle Shapes, Not Just Half-Life

Section 6 named half-life as a property per genre - evergreen, slow,
fast, frozen. That deserves its own section rather than a table cell,
because genres don't just decay at different speeds, they have
fundamentally different *shapes* of life - true regardless of how any
future publishing workflow gets built.

- **Frozen.** Published once, never edited, because editing it would
  falsify what was actually true or believed at the time. A correction is
  a new object, not a revision to the old one. **Argued Knowledge** and
  **Case Knowledge** are Frozen - re-litigating an old essay or updating a
  teardown after the fact erases the record the genre exists to keep.
- **Living.** No natural end-state; stays correct by being corrected in
  place, indefinitely, with no meaningful "version" a reader needs to
  track. **Reference Knowledge** is the clearest case - a definition
  doesn't get a v2, it just gets more accurate. **Procedural Knowledge**
  and **Craft Libraries** are Living in the same sense, revalidated
  against current practice rather than re-published.
- **Maturing.** Starts informal and hardens into a more authoritative form
  through real stages - a Research Note becoming an Experiment write-up
  becoming a Paper becoming a recurring Report. **Empirical Knowledge** is
  the one genre with a true maturity arc, and it's a hybrid once it
  arrives: the *finding* freezes at publication the way Argued and Case
  Knowledge do, but the *dataset* underneath it should stay Living,
  continuously extended by further measurement.
- **Perishable.** Decays on a real clock and goes actively wrong, not just
  stale, if left untouched. **Catalog Knowledge** decays fastest of
  everything (pricing and features move monthly); **Executable
  Knowledge** decays alongside whatever model or tool capability it
  depends on. **Curated External Knowledge** is Perishable at a much
  slower rate - mostly Living, with light, continuous maintenance against
  link rot and better resources appearing.

The reason this belongs here rather than waiting for a metadata model:
the *shape* of a genre's lifecycle is a fact about the knowledge itself,
true independent of tooling. The workflow that enforces it - draft,
review, published, deprecated, who approves what, what a version number
means - is a real design question for whatever document defines the
metadata model next.

---

## 8. What Must Never Be Mixed Together

Guardrails worth stating explicitly, because each one is a genuine
failure mode observed in knowledge products that didn't draw these lines:

- **Argued voice must never leak into Reference voice.** A definition has
  to stay neutral and falsifiable; an essay is allowed to be wrong in an
  interesting way. The moment a glossary entry starts sounding like it has
  an opinion, it has quietly stopped being reference material.
- **Case Study and Company Breakdown must never be presented with the same
  implied permission.** A cooperative case study and an independent
  teardown carry different trust claims about the subject; blurring them
  risks presenting an uncooperative analysis with the credibility of a
  sign-off it never received.
- **Institutional Empirical Knowledge must never blend, uncredited, with
  Curated External Knowledge.** The moment Kynetiq's own measured findings
  and someone else's numbers are presented without a clear provenance
  line, the entire reason Empirical Knowledge is a moat - that it's
  verifiably Kynetiq's own work - collapses.
- **Community-contributed Catalog entries must never carry the same
  authority marker as institutional verdicts.** A crowd rating and a
  tested, accountable review are different claims; conflating them is the
  specific failure mode that makes user-review sites easy to game and
  hard to trust.
- **Executable Knowledge must never be presented with the passive framing
  of Procedural Knowledge.** A reader has to know, before they engage,
  whether something is about to explain a process or actually take an
  action - the two carry different risk and require different consent.

---

## 9. How Humans Should Consume This

Different roles want different systems as their front door, and designing
for one implied "ideal reader" is how a platform quietly stops serving
everyone else:

- **Students and junior marketers** need **Learning** as the entry point -
  sequenced, assembled from Knowledge Base and Examples, because they
  don't yet know what to look up.
- **Growth, product, SEO, and demand-gen practitioners** live in
  **Knowledge Base** and **Resource Library** - task-triggered lookups and
  reusable material, arriving already knowing roughly what they need.
- **Founders, heads of marketing, and CMOs** live in **Insights** and
  **Intelligence** - low time budget, need synthesis and market state, not
  raw material or sequence.
- **Consultants** live in **Resource Library** and **Examples** - they
  need citable, reusable material and real precedent to bring into client
  work, not a personal learning journey.

None of this is a taxonomy decision. It's a statement about which system
gets primacy of place for which audience, which is a knowledge-model
question - the taxonomy will later decide how each system is actually
organized inside itself.

---

## 10. How AI Should Consume This

The sharpest distinction in this entire document: **systems are for
humans; genres are for machines.** An AI retrieval system does not know or
care whether a passage came from the Knowledge Base or the Directory -
that's a navigation construct built for a person deciding where to click.
What a retrieval system cares about is the genre property directly:
whether this atom is self-contained enough to be pulled out of context and
still be true on its own.

That property splits the nine genres into two behaviors:

- **Reference, Empirical, Catalog, and Craft Libraries** need to be
  atomic and self-contained per-unit, because a retrieval system will
  extract one passage and evaluate it alone, with no memory of the page it
  came from.
- **Argued and Case Knowledge** are read by AI systems closer to how a
  human reads them - holistically, for synthesis or citation of a whole
  position ("according to Kynetiq's analysis of X..."), not extracted
  sentence by sentence.
- **Procedural and Executable Knowledge** are consumed differently again -
  an AI system doesn't extract a playbook, it follows or invokes it,
  which means its internal structure (the branching logic of a playbook,
  the steps of a workflow) has to survive being read by something that
  isn't a person skimming for the gist.

This is also the practical reason genre matters more than taxonomy for
being found by Google, ChatGPT, Claude, Gemini, and Perplexity: none of
them index "systems." They index atoms, and reward the ones that were
built to survive being read alone.

---

## 11. The Next Five Years

A rough order of investment, reasoned from which genres compound and
which genres a competitor could replicate with enough time:

1. **Reference Knowledge first**, because everything else assumes it and
   because it's the foundation that makes the platform findable at all.
2. **Argued Knowledge alongside it**, deliberately kept small and personal
   rather than scaled early - its value is voice, and voice doesn't scale
   by adding writers, it dilutes.
3. **Empirical Knowledge started early, even in small quantity.** This is
   the one genre that compounds into something no competitor can copy
   just by writing more; the earlier real measurement begins, the sooner
   there's a defensible dataset instead of a one-time report.
4. **Case Knowledge and Resource Library grow as the practitioner audience
   asks for proof and reusable material** - these are what turn "we
   explained this well" into "we've shown this works and here's how to do
   it yourself."
5. **Directory and Intelligence mature into real, queryable structures**
   once there's enough volume to justify the investment - too early, and
   a database with twelve rows just looks thin.
6. **Learning assemblies get built once there's enough raw material** in
   Knowledge Base and Examples to sequence into something worth
   completing - a learning path assembled from three atoms isn't a path,
   it's a stretched-out article.
7. **Workbench arrives last, deliberately.** Executable Knowledge should
   only automate what Reference and Procedural Knowledge already
   understand well enough to encode safely - shipping an AI Workflow
   before the underlying knowledge is mature enough is how a platform
   ships confidently wrong automation.
8. **Community and guest contribution open gradually, genre by genre,
   lowest-risk first** - Curated External Knowledge first, Catalog
   ratings next, Craft Libraries once there's an audience worth borrowing
   from, and Reference or Empirical Knowledge only if a strong editorial
   gate is proven first, the way GitHub Docs proves community-authored
   reference material can work when every change still passes through
   institutional review before it's trusted.

---

## 12. Deliberately Left for Later

Two more candidates were considered for this document and rejected on
purpose - worth recording so the omission reads as a decision, not an
oversight.

**The full Entity Type system** - which entity types exist (Company,
Tool, Framework, Person, Metric, Channel...) and how they relate to each
other. Section 5 draws the line between a Knowledge Object and an Entity
because that distinction is foundational to this model, but enumerating
entity types is an act of organizing *subjects* - taxonomy's job, not
this document's.

**The Asset Model** - file formats, versioning, storage, download
gating, licensing. This document establishes which genres are
asset-shaped (Procedural Knowledge, Craft Libraries - Section 6) and that
a container (a Notion page, a Figma file, a PDF) is not a genre (Section
3). What an asset needs as a managed object - a version number, a file
size, a license, a gating rule - is a metadata model and content pipeline
question, not a knowledge model one.

**The operational half of Knowledge Lifecycle** - draft, review,
publish, deprecate states; who approves a transition; what a version
number means to a reader. Section 7 establishes that genres have
different lifecycle *shapes*, true independent of tooling. The workflow
that enforces those shapes is a metadata model and content pipeline
question.

The pattern across all three: this document answers what is true about a
kind of knowledge. The documents that follow it answer how that truth
gets organized, stored, and operated. Keeping that line firm is what
keeps this document from needing a rewrite every time a later one is
designed.

---

## How to Use This Document

Before any future conversation about taxonomy, folders, or navigation,
the question to ask is: which genre is this, which system(s) will it be
assembled into, and does it violate any guardrail in Section 8. If a new
proposed content type doesn't answer those questions cleanly, the right
move is to amend this document, not to bend the taxonomy around a gap
this model should have caught first. And before treating something as
missing from this model entirely, check Section 12 - it may already have
been considered and deliberately left for a later document.
