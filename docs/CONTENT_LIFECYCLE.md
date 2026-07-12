# Content Lifecycle

This document defines how a Knowledge Object moves from idea to
retirement on Kynetiq Resources. It builds directly on `KNOWLEDGE_MODEL.md`,
`KNOWLEDGE_TAXONOMY.md`, `CONTENT_INVENTORY.md`, `EDITORIAL_GUIDELINES.md`,
and `METADATA_STANDARD.md`, and redefines none of them - no new field is
introduced here that doesn't already exist in the Metadata Standard, and
every governance rule below is expressed in terms of fields and values
those five documents have already established. This is platform-level
governance: process, not schema; sequence, not style.

The audience is every future human editor and every future AI agent that
touches a Knowledge Object at any point in its life, held to the same
standard.

---

# 1. Purpose

A knowledge platform's entire value rests on a reader - human or machine
- being able to trust any page without having separately verified it.
Untended content is the single fastest way to lose that trust, and it
does so invisibly: a stale page doesn't look stale. It radiates the same
institutional confidence on the day it goes quietly wrong as it did on
the day it was correct. Lifecycle governance exists so that "publish and
forget" is never this platform's default behavior - so decay gets caught
on a schedule, not by accident, the way this platform's own broken-link
incidents were once caught only because a reader happened to click
something.

**Knowledge ages differently by genre because the genre's truth-claim
differs**, and that difference is the whole reason the Knowledge Model
defined lifecycle shapes in the first place. A definition can simply
become more correct over time at no cost to revising it in place. An
essay's argument would have its integrity destroyed by being "corrected"
after the fact - the entire point of Argued Knowledge is that it's a
record of a considered view at a specific moment. A benchmark is only as
good as its measurement date, and quietly reusing an old number under a
"current" framing is a subtle form of fabrication. A tool comparison goes
actively wrong within months on a clock this platform doesn't control. A
single universal review policy would be simultaneously too aggressive for
Frozen content and dangerously too lax for Perishable content. This
document exists specifically so that never happens.

---

# 2. Lifecycle Shapes

The four shapes were named in the Knowledge Model and given editorial
consequence in the Editorial Guidelines. This section gives each its full
governance treatment - not what they mean, but what governing them
actually requires.

**Living** - revision happens in place, indefinitely, with no cost to
correctness. Governance distinguishes two kinds of revision: a **minor**
revision (a typo, a clarity fix) that can skip most of the Editorial
Workflow and simply be applied; and a **major** revision (a substantive
change to the claims or structure) that goes through a workflow
materially similar to original publication, though the domain and
taxonomy placement are usually already settled. Any editor with standing
authorization can make a minor revision; a major one re-enters the full
workflow at Draft.

**Frozen** - the object itself is governed as immutable after
publication, with one narrow exception for genuine typo or factual
correction. Governance's enforceable rule: a Frozen object can never be
moved back to Draft or In Review to reflect a changed view. If the view
needs to change, a new object is created, related back via `successor`,
and it runs its own complete lifecycle from Idea onward. The original
object is never touched to accommodate it.

**Maturing** - governed as a chain of Frozen milestones, not a single
object that ripens. A Research Note, the Experiment write-up built from
it, and the eventual Paper are typically three separate objects linked by
`successor`, because the Note may be cited on its own before the Paper
exists. Each milestone freezes at its own publication; the underlying
dataset, if the platform keeps collecting for it, produces new dated
successors rather than silently rewriting an old one.

**Perishable** - governed on the shortest leash on the platform, and
governed by two independent triggers, not one. A calendar cadence
(Section 5) is the floor. An external event - a vendor ships a pricing
change, an AI system visibly changes its citation behavior - triggers an
off-cycle revalidation regardless of where the object sits in its
scheduled cycle. Perishable content that only gets checked on a calendar
and never in response to a real-world signal is being under-governed.

---

# 3. Editorial Workflow

Every Knowledge Object moves through the following stages. Not every
genre uses every stage at full weight - genre-specific compression is
noted inline - but no genre skips a stage's *purpose* entirely without
that skip being a deliberate, logged exception (Section 11).

| Stage | Entry Criteria | Exit Criteria |
|---|---|---|
| **Idea** | A gap is identified - a missing subtopic, a stale claim, a new format worth trying | The idea maps to an existing Content Inventory row, or a new row is proposed. No Knowledge Object exists yet. |
| **Inventory** | The idea has a home in the Taxonomy | A Content Inventory row exists with a confirmed `priority`; `coverage` is Not Created |
| **Research** | A Core or Advanced row is selected to work | Underlying facts, mechanism, and sources are actually understood and, for Empirical/Case/Catalog genres, verifiable. A Knowledge Object record now exists: `status: Draft`, `coverage: In Progress` |
| **Outline** | Research is sufficient to structure the piece | The genre-appropriate structure (Editorial Guidelines, Section 4) is sketched |
| **Draft** (via **AI Draft** or **Human Draft**) | Outline is ready | Full body text exists at the genre's target word count. AI Draft and Human Draft are authorship paths, not quality tiers - both converge on identical exit criteria and both enter the same subsequent review stages with no shortcut for either |
| **Technical Review** | Draft exists | Mechanism and claims are technically correct. Heaviest for Reference, Procedural, and Executable content; often minimal for Argued and Craft Library content, where technical correctness isn't the central risk |
| **Editorial Review** | Technical review passed (or not applicable) | Voice, tone, structure, and word count match Editorial Guidelines exactly for this genre |
| **Fact Verification** | Editorial review passed | Every citable claim is confirmed against a primary source by a human; an AI's self-reported confidence (Editorial Guidelines, Section 10) is input to this stage, never a substitute for it |
| **SEO Review** | Facts verified | Title, description, heading hierarchy, entity-naming, and the AEO/GEO self-containment test all pass |
| **Metadata Validation** | SEO review passed | The full Metadata Standard Validation Checklist (Section 10 of that document) passes |
| **Ready** | All prior gates passed | Final human sign-off is recorded. Content is approved but not yet live - this is distinct from Published to allow scheduled publication |
| **Published** | Ready, plus a publish trigger | `status: Published`, `published` date set. This is the steady state most content lives in |
| **Monitoring** | Object is Published | Not a stage the object exits - an ongoing activity for the life of the object, watching for the triggers in Section 5 and Section 10 |
| **Revision** | Monitoring or an external trigger surfaces something needing a fix | For Living objects: corrected in place, returns to Published, `version` increments if substantive. For Frozen or Maturing objects: this stage does not apply to the object itself - it instead triggers a new successor object entering its own workflow at Draft |
| **Archived** | Content is still true but no longer actively promoted | `status` remains Published; `sitemapVisible`, `llmsVisible`, and `searchVisible` are set to reduce surfacing, without deprecating content that isn't wrong |
| **Deprecated** | Content is confirmed wrong or obsolete, not merely quiet | `status: Deprecated`, `replacement` set to a valid object, visibility fields reduced - never left as a dead end |

**How this maps onto the Metadata Standard's `status` field, without
adding a value to it:** Idea and Inventory precede any object existing.
Research through Ready all correspond to `status: Draft` or `status: In
Review` - the workflow is a finer-grained process lens over the same two
coarse values. Published, Monitoring, and Archived are all `status:
Published`, distinguished only by the visibility fields already defined
in the Metadata Standard. Deprecated maps directly to `status: Deprecated`.
No new status value was needed to express seventeen stages with four.

---

# 4. Human vs. AI Responsibilities

| Activity | AI may do autonomously | Requires human confirmation | Requires editorial authority specifically |
|---|---|---|---|
| Research aggregation, outlining, drafting | Yes | - | - |
| Mechanical checks (word count, em dashes, heading levels, broken links, metadata completeness) | Yes | - | - |
| Flagging low-confidence claims at draft time | Yes | - | - |
| Technical Review | Assisted | Yes | - |
| Editorial Review | Assisted | - | Yes - an AI cannot approve its own Editorial Review; drafting and quality-gating the same piece is never the same actor |
| Fact Verification | Assisted (AI confidence is an input) | Yes | - |
| Approving Case Studies involving a real, named client | No | Yes | Yes - permission is a relationship matter, not a content-quality one |
| Moving an object from Ready to Published | No | Yes | - |
| Deprecating an object | No | Yes | Yes - "confirmed wrong" is a governance judgment, not a mechanical check |
| Invoking an Exception (Section 11) | No | Yes | Yes |

The governing principle underneath the table: **AI owns anything
genuinely mechanical and checkable. Anything requiring judgment about
truth, permission, or consequence requires a human, and several of those
specifically require editorial authority rather than any available
human** - the same separation-of-duties logic that keeps a drafter from
approving their own work applies whether the drafter is a person or an
agent.

---

# 5. Review Cadence

| Genre | Lifecycle Shape | Baseline Cadence | Event Trigger |
|---|---|---|---|
| Reference | Living | Annual; quarterly for fast-moving topics (e.g. AEO/GEO-adjacent Reference content) | The underlying mechanism it describes changes |
| Procedural | Living | Annual | The tools or channels it assumes materially change |
| Case | Frozen | No content revalidation - annual link-integrity check only | None; the record doesn't change |
| Essay | Frozen | No content revalidation - annual link-integrity check only | None |
| Research | Maturing | The finding is never revalidated; the dataset (if ongoing) is recollected on its own schedule, producing a new dated successor | A prior finding is contradicted by new data |
| Glossary | Living, slowest decay | 18-24 months | The term's accepted meaning genuinely shifts |
| Catalog | Perishable, fastest decay | Monthly to quarterly | A vendor ships a material pricing or feature change |
| Executable | Perishable, capability-tied | Quarterly floor | The underlying AI model or platform capability it depends on changes |

Cadence is a floor, not a ceiling - any object may be revalidated early
for cause. An object past its cadence window without a corresponding
`lastVerified` update is, by definition, contributing to Knowledge Debt
(Section 9).

---

# 6. Versioning Policy

**Version increments** apply only to Living objects, only for
substantive changes - a change a reader would notice in what they take
away, not a grammatical fix. The test: if the prior version would still
have been true and useful on its own terms at the time it was published,
and this change reflects new understanding rather than correcting an
error, prefer creating a **new object with a successor relationship**
over silently overwriting the old one. If the prior version was simply
wrong, revise in place instead, for Living genres only.

**New objects (not version bumps) are required** whenever: a Frozen
object's view needs to change (always a new object); a Maturing object
advances to its next milestone (Note to Paper is always a new object);
or a Living change is large enough that the result is genuinely a
different piece, not a corrected one.

**Successor objects should exist** whenever new work builds on, extends,
or updates the temporal scope of an earlier Frozen or Maturing object
without that earlier object being wrong. A successor says "this is still
right, and here is what comes next"; it never implies the original needs
fixing.

**Revision versus replacement, stated plainly:** a **revision** corrects
or improves the same object in place - same `id`, `version` increments,
Living genres only. A **replacement** ends the old object's active life
- `deprecated: true` on the old object, a new `id` entirely for the new
one, connected via `replacement`. The dividing line is whether the old
content was *wrong* (replacement) or merely *less complete* (revision, if
Living, or successor, if Frozen/Maturing).

---

# 7. Deprecation Policy

**Deprecation is triggered only when content is confirmed wrong or
obsolete** - never merely old, and never merely because a better
treatment now exists elsewhere (that's what a successor is for, without
touching the original). Triggering deprecation requires editorial
authority (Section 4).

**Replacement rules:** an object is never deprecated without a
`replacement` already set to a valid, at-minimum-Ready object. The
correct sequence is always: get the replacement to Ready first, then
deprecate the old object - never the reverse. Deprecating first and
scrambling to replace afterward is exactly how a dead end gets created.

**Redirect behavior:** a deprecated object remains reachable at its own
identity. Its content is replaced with a clear, honest notice pointing to
its replacement - it is never silently deleted and never silently
swapped without explanation. Anyone or anything that already linked to it
- including an AI system that indexed it before deprecation - lands on an
explanation, not a void.

**Historical preservation:** Frozen genres especially are never deleted
merely because a successor exists. The historical record - what was
believed or true at a specific moment - retains value on its own terms.
Deprecation for Argued or Case Knowledge is reserved for genuine factual
error, essentially never for "we have a better take now."

**Dead link prevention** is the umbrella this whole section serves. This
platform has already had real incidents caused by broken and dead-end
links. The rule that a replacement must exist before deprecation takes
effect is what prevents a third one structurally, rather than relying on
anyone remembering to check.

---

# 8. Quality Gates

| Gate | What It Checks | Governing Standard | Checked At |
|---|---|---|---|
| Technical | Mechanism and claims are correct | Editorial Guidelines §2 | Technical Review |
| Editorial | Voice, structure, word count match genre | Editorial Guidelines §3-4, §13 | Editorial Review |
| Metadata | Every field is present, valid, and internally consistent | Metadata Standard §10 | Metadata Validation |
| SEO | Titles, headings, entity-naming, self-containment | Editorial Guidelines §11 | SEO Review |
| Evidence | Citations meet the genre's evidentiary bar; methodology stated for Empirical Knowledge | Editorial Guidelines §7 | Fact Verification |
| Entity Verification | Every named real entity is independently verifiable | Editorial Guidelines §10 | Fact Verification |
| Cross-Link Validation | Every internal link resolves to already-published content; at least one Related link crosses a domain boundary | Editorial Guidelines §6 | Metadata Validation |
| LLM Readiness | Passes the "stands alone out of context" test; AI-visibility fields deliberately set, not left at default | Editorial Guidelines §11, Metadata Standard §5 | SEO Review, Metadata Validation |

No object reaches Ready with a failed gate. Cross-Link Validation in
particular is the gate that would have caught this platform's own
historical broken-link incidents before they shipped, not after.

---

# 9. Operational Metrics

- **Coverage %** - rows in the Content Inventory at `coverage: Already
  Created` or `In Progress`, divided by total rows. Computed directly
  from the Inventory.
- **Freshness %** - percentage of Published Living or Perishable objects
  whose `lastVerified` falls inside their genre's cadence window
  (Section 5).
- **Verification %** - percentage of Empirical, Case, and Catalog objects
  with a `reviewer` set and citations meeting the Editorial Guidelines
  evidentiary bar.
- **Broken links** - count of internal links resolving to a non-existent
  object, or to a Deprecated object with no `replacement`. Should always
  be zero; any non-zero count is a Quality Gate failure that already
  escaped review.
- **Average age** - mean time since `lastVerified` across Published
  Living and Perishable objects. A rising average is an early warning
  that Monitoring isn't actually happening.
- **Knowledge debt** - a composite: the count of Core-priority Content
  Inventory rows still Not Created, plus the count of Published objects
  overdue against their cadence window. One number representing how far
  the platform has drifted from its own stated standard, combining
  backlog debt and maintenance debt.
- **Cross-link density** - average Related-link connections per object,
  and specifically the percentage crossing a domain boundary - the
  metric that would have caught this platform's own historical
  cross-domain-linking shortfall had it existed at the time.
- **Update velocity** - rate of Idea-to-Published transitions per period.
  A throughput metric that also reveals where the pipeline is stalling.

---

# 10. Automation Opportunities

| Opportunity | AI Autonomous | Requires Human Confirmation |
|---|---|---|
| Finding stale content | Yes - compare `lastVerified` against cadence, flag overdue objects | - |
| Finding missing links | Suggest candidates | Yes - not every mention should become a link; over-linking is its own failure mode |
| Detecting taxonomy drift | Flag content whose subject no longer cleanly matches its declared placement | Yes - whether the taxonomy itself should change is an editorial decision |
| Metadata validation | Yes - the most purely mechanical opportunity here | - |
| Broken references | Yes - confirm every relationship field resolves to a real object | - |
| Duplicate content | Flag likely overlaps | Yes - merge, differentiate, or supersede is a judgment call |
| Fact revalidation | Flag what's due, attempt re-verification against a primary source | Yes - an AI's re-verification is an input to Fact Verification, never a replacement for the human sign-off that updates `lastVerified` |

The dividing line throughout is the same one from Section 4: pure
detection and mechanical checking are AI's to own outright; anything
resolving a judgment call about truth, taxonomy, or duplication needs a
human in the loop before anything changes.

---

# 11. Exceptions

**Emergency updates** apply when a factual error is significant enough
that leaving it live actively misleads or harms a reader - a wrong
compliance claim, a broken link on a high-traffic page. The full workflow
sequence may be compressed for speed, but never for rigor on the specific
fix: at minimum, an editorial sign-off is still required before the fix
goes live, even if abbreviated.

**Hotfix policy:** every hotfix is logged - what changed, why, who
approved it - specifically so the fix gets a proper, full-rigor review
afterward. "Emergency" is never a standing excuse to permanently skip the
gates it bypassed in the moment.

**Temporary removals** apply to content found to be actively wrong that
doesn't yet have a ready replacement. The object is pulled from
visibility (`searchVisible`, `llmsVisible`, `sitemapVisible` all set
false) without being formally deprecated, as a stopgap, while a proper
deprecation-with-replacement (Section 7) completes behind the scenes.
This is the one legitimate exception to "never deprecate without a ready
replacement" - precisely because it isn't deprecation.

**Legal removals** may bypass the entire normal process and take effect
immediately - a client withdrawing permission, a claim that becomes
legally risky. This is the single exception to this document's
historical-preservation principle: a legal removal may require genuine
deletion, not archival, unlike every other exit path this document
defines.

---

# 12. Lifecycle Examples

**Reference article (Retrieval-Augmented Generation):** Idea (a gap in
retrieval-mechanics coverage) → Inventory (Core priority, row existed) →
Research → Outline → AI Draft → Technical Review (retrieval mechanism
confirmed correct) → Editorial Review → Fact Verification → SEO Review →
Metadata Validation → Ready → Published. Currently in Monitoring, on
its Reference cadence, `lastVerified` current, no revision pending.

**Essay (Documentation Beats Content Marketing Now):** Idea → Research
and Outline (shaping the argument) → Human Draft, first person → Editorial
Review (Paul Graham-voice compliance, no em dashes, the concessive turn
verified) → Fact Verification (the one real reference - Stripe's docs -
confirmed accurate) → lighter SEO Review, appropriate to Argued Knowledge
→ Metadata Validation → Ready → Published. Now Frozen, permanently in
Monitoring for link integrity only. If the view needs updating, a
successor essay is written as an entirely new object; this one is never
touched.

**Case Study (illustrative):** Idea (a client's lifecycle-orchestration
result is worth telling) → Inventory → Research (client agrees to
cooperate, shares data) → Outline → Human Draft → Technical Review
(numbers check out) → Editorial Review → Fact Verification (client
sign-off *is* the fact verification for this genre) → SEO Review →
Metadata Validation → Ready, requiring explicit human and legal approval
given real client involvement (Section 4) → Published. Frozen; Monitoring
for link integrity only, same as an essay.

**Glossary entry (CAC):** Idea/Inventory (a Core Vocabulary gap) →
Research (minimal - a well-established term) → AI Draft is entirely
appropriate here, the most mechanical genre on the platform → Technical
Review → Editorial Review (single neutral definition, no opinion) →
Metadata Validation → Ready → Published. Living, on its slow,
18-24-month cadence; revised in place only if the term's accepted meaning
genuinely shifts.

**AI Workflow (illustrative, scheduled citation monitor):** Idea (a gap
in Search & AI Visibility measurement) → Inventory (Future priority,
blocked on maturity) → Research (what the workflow actually needs to do)
→ Outline → Draft (the workflow's logic) → Technical Review (does it
actually do what it claims, tested before anything else) → Editorial
Review (its documentation meets voice standards) → Metadata Validation
(Executable-specific fields set) → Ready, requiring human and technical
approval before any executable object goes live, since it takes real
actions (Section 4) → Published. Perishable, Monitoring tied to changes
in the AI systems it watches rather than a fixed calendar.

---

# 13. Governance Checklist

Before any Knowledge Object advances between lifecycle stages:

- [ ] Its lifecycle shape (Frozen, Living, Maturing, Perishable) was
      identified before work began, and the correct workflow variant was
      followed
- [ ] Every stage's exit criteria (Section 3) were actually met, not
      skipped, before advancing to the next
- [ ] Human and AI responsibilities were respected exactly as divided in
      Section 4 - no AI-only publish, no AI-only deprecation, no AI
      approving its own Editorial Review
- [ ] The genre's review cadence (Section 5) is recorded, and the next
      scheduled check is set
- [ ] The version-versus-new-object decision (Section 6) was made
      deliberately, using the stated test, not defaulted
- [ ] If deprecated, a `replacement` already exists at Ready or Published
      before the deprecation takes effect (Section 7)
- [ ] All eight Quality Gates (Section 8) passed, in order, with no gate
      bypassed except through a logged Exception (Section 11)
- [ ] Relevant Operational Metrics (Section 9) reflect this transition -
      Coverage % and Knowledge Debt updated where applicable
- [ ] Any automation-flagged issue (Section 10) touching this object was
      resolved or explicitly, visibly accepted - never silently ignored
- [ ] If an Exception path was used, it is logged with what changed, why,
      and who approved it
- [ ] `status`, `coverage`, and every other Metadata Standard field are
      internally consistent with the object's actual lifecycle stage -
      no Deprecated object still marked `llmsVisible: true`, no Frozen
      object with `version` greater than 1
