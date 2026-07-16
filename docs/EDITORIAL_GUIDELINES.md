# Editorial Guidelines

This is the permanent editorial constitution for Kynetiq Resources. Where
`KNOWLEDGE_MODEL.md` defines what kinds of knowledge exist, `KNOWLEDGE_TAXONOMY.md`
defines where each kind belongs, and `CONTENT_INVENTORY.md` defines what
should eventually be written, this document defines **how anything gets
written at all** - the craft layer beneath all three. It does not discuss
subjects, domains, or backlog items anywhere in what follows.

It is binding on every future human writer and every future AI agent that
generates content for this platform, equally. Neither gets a different
standard. Where this document formalizes something that previously lived
only as ad hoc convention, this document now supersedes that convention as
the single source of truth.

---

# 1. Purpose

Editorial Guidelines sit beneath the Knowledge Model, not beside it. The
Model defines nine genres, each with its own truth-claim and voice. This
document is what makes those distinctions actually enforceable, sentence
by sentence, for whoever is holding the pen - a rule like "Argued
Knowledge is personal, Reference Knowledge is institutional" only matters
if there's a document a writer can be held to when they blur the two.

**Consistency matters more than volume, and this platform's own history
already proves it.** Twenty-two published articles hit a genuinely high
bar - zero em-dash violations, complete cross-linking discipline in the
large majority of cases - not because they were long, but because they
were disciplined. A thousand inconsistent pages are worth less than a
hundred consistent ones, for a concrete reason: a reader (human or AI)
who hits one badly structured, badly voiced page starts distrusting every
other page on the site, including the good ones. Consistency is the only
thing that lets trust generalize from one article to the next without
the reader re-verifying it each time. That is the entire value
proposition of a knowledge platform over a blog, and it is won or lost at
the sentence level, not the roadmap level.

---

# 2. Writing Principles

- **Teach before persuading.** The reader should understand a mechanism
  before being told what to think about it. If a piece can't teach
  someone who disagrees, it isn't teaching, it's arguing with extra
  steps - which is fine for Argued Knowledge, and disqualifying for
  everything else.
- **Precision over cleverness.** A precise, plain sentence beats a clever
  one that requires the reader to decode the metaphor first. If a
  sentence is memorable but a reader would struggle to say what it means,
  cut it.
- **Explain assumptions.** Never assume the reader already accepts a
  premise the article depends on. State it, even briefly, before
  building on it.
- **Never use unnecessary hype.** "Groundbreaking," "revolutionary," and
  "game-changing" are claims, not descriptions. If the thing is actually
  significant, describe the mechanism that makes it so; the significance
  will be self-evident.
- **Never optimize for clicks.** A title's job is to accurately describe
  what's inside, not to create curiosity that content then has to
  satisfy. Curiosity gaps are a liability the moment a reader (or a
  retrieval system) can see the whole title and the whole passage at
  once.
- **Prefer durable knowledge over trends.** If a claim will be false in
  eighteen months, either it doesn't belong in Reference Knowledge at
  all, or it must say so explicitly, in the text, not just in a metadata
  field a reader can't see.
- **Separate facts from opinions, visibly.** A reader should never have
  to guess whether a sentence is something the platform can defend or
  something a writer believes. If both appear in the same piece, the
  genre is probably wrong, or the piece needs to say "in my view"
  out loud.
- **Be technically correct, even when it's inconvenient.** A simplified
  explanation that is technically wrong is worse than a slightly harder
  explanation that is right. If a simplification is necessary for
  readability, say explicitly that it's a simplification.
- **Avoid cargo-cult advice.** Never state a tactic without stating the
  mechanism that makes it work. "Post consistently" is cargo-cult advice.
  "Consistent publishing compounds because each new page inherits link
  equity and audience trust from the ones before it" is the same advice,
  earned.
- **State the mechanism, not just the outcome.** This is what separates
  the best content already on this platform from generic industry
  writing - explaining *why* AEO and GEO differ mechanically is more
  useful than a list of tips for "ranking better with AI," and it ages
  better too.

---

# 3. Voice & Tone

There is one shared baseline across every genre, and then genre-specific
inflections on top of it. The baseline never moves: **calm, precise,
intellectually honest, never salesy, never motivational, never
academic for its own sake.** Nobody writing for this platform is trying
to sound impressive. They are trying to be understood correctly by
someone who will act on what they read.

**Genre inflections on that baseline:**

- **Reference, Procedural, Catalog** (documentation-shaped genres):
  institutional voice. No first person. No opinions presented as fact.
  State things the way Stripe's or AWS's documentation does - the fact
  first, no throat-clearing before it.
- **Argued** (essays): first person, personal, allowed to be wrong in an
  interesting way, allowed real opinion - but still calm, still not
  hype-driven, still intellectually honest even while arguing a position.
  A first-person essay that's also breathless is a bad essay in this
  voice, not a good one.
- **Case Knowledge**: narrative, but evidenced - a story told about a
  real instance, not invented for effect. Voice sits between
  institutional and personal: told as a story, but never editorializing
  beyond what the evidence actually supports.
- **Empirical Knowledge**: the most stripped-down register on the
  platform. Voice is almost entirely about methodological transparency -
  show the work, state the sample, state the date. Personality has no
  place here; credibility does all the work.
- **Craft Libraries**: minimal voice, mostly annotation - a sentence on
  *why* a given example works, not a full argument about it.

**Good and bad, at the sentence level:**

- Bad (hype): *"This groundbreaking framework will revolutionize how you
  think about positioning forever."*
  Good (calm, precise): *"Positioning determines which messaging,
  channel, and even product decisions make sense afterward."*
- Bad (salesy, CTA leaking into reference voice): *"Ready to supercharge
  your SEO? Let's dive in!"*
  Good: *"Search engine optimization is the practice of shaping a site so
  that search engines can find, understand, and rank its content for
  relevant queries."*
- Bad (academic for its own sake): *"The epistemological ramifications of
  algorithmic content discovery necessitate a paradigmatic
  reconsideration of traditional optimization heuristics."*
  Good: *"AEO optimizes for extraction as a direct answer. GEO optimizes
  for inclusion and correct attribution inside a synthesized response."*
- Bad (motivational): *"Every marketer has the power within them to build
  a legendary brand."*
  Good: *"Brand equity compounds when identity stays consistent long
  enough for repetition to do the work persuasion can't."*

---

# 4. Article Structure

There is no single structure that fits every genre. What follows is the
default skeleton for **Reference and Procedural** content - the two
genres that make up the majority of the platform - with an explicit note
on which parts are mandatory, and how every other genre departs from it
on purpose.

**The default skeleton:**

1. **Introduction** - mandatory. Two to four sentences. Defines the topic
   and states why it belongs where it is. No "in this article, we'll
   explore" framing - just the definition.
2. **Core Concepts** - mandatory. Two to three sections. This is where
   the actual content lives.
3. **Mental Model** - optional. Included only when the topic genuinely
   has one worth naming; never forced in to fill space.
4. **Examples** - usually folded into Core Concepts rather than
   separated out. A standalone Examples section is only justified when
   the examples are long enough to disrupt the flow of the concept
   they're illustrating.
5. **Common Mistakes** - handled as a single, sharp Callout for
   Core-tier pieces: one genuinely useful caveat or "here's what people
   get wrong," never a list of generic pitfalls. Advanced-tier,
   deeper-dive pieces may promote this into its own section if there's
   real material for it.
6. **Best Practices** - usually folded into Core Concepts as stated,
   actionable claims rather than a separate list at the end.
7. **Further Reading** - included only when genuinely relevant external
   material exists (Curated External Knowledge). Absence is normal, not
   a gap.
8. **Related Articles** - mandatory. Exactly the pattern already
   established and proven: three links, at least one of which crosses a
   domain boundary. This section is never optional and never links to
   anything unpublished (Section 6).

**Word count:** Core-tier Reference and Procedural pieces run 600-900
words in the body. This is a floor stated as a floor for a reason - it
is already known, from this platform's own history, that output has
drifted toward 250-350 words per piece in practice, which reads as sharp
but under-delivers on "genuinely useful." Hitting the floor is not
optional; padding to hit it with filler is equally unacceptable. If a
topic genuinely can't sustain 600 words of non-padded content, it's a
sign the subtopic is scoped too narrowly, not a license to publish short.

**Formatting within the default skeleton:** Reference content is prose
and headings only, per the hierarchy rule in Section 11. Procedural
content sharing this same skeleton renders any genuinely sequential
material (the steps of a Playbook, SOP, or Checklist) using the `Steps`
component rather than a plain numbered list - the same content, rendered
as something a reader can visually track progress through rather than a
wall of numbered paragraphs.

**How other genres depart from this, on purpose:**

- **Argued Knowledge** does not use this skeleton at all. Prose only. No
  headers, no bullet lists, no Callouts. Paragraphs are the only
  structural unit. 900-1500 words, one argument, built to complicate
  itself partway through rather than just defended in a straight line.
- **Case Knowledge** is structured as narrative: context, what happened,
  what it demonstrates, what to take from it - not the Reference
  skeleton's Core Concepts / Callout shape.
- **Empirical Knowledge** leads with methodology (what was measured, how,
  when, at what sample size) before the finding itself, not after.
- **Catalog Knowledge** is structured as comparison: criteria stated
  first, then entries evaluated consistently against those same
  criteria - never a different rubric per entry. The comparison itself is
  a markdown table (already styled site-wide); the `Rating` component
  drops into a table cell wherever a criterion is a score rather than a
  fact, so evaluative and factual criteria stay visually distinct from
  each other.
- **Craft Library** entries are short: the example itself plus one to
  three sentences on why it works. Never expanded into a full article
  around a single example.
- **Curated External Knowledge** (Book Notes) opens with the book and
  author named directly, plus a link to it, and one or two sentences on
  why it's on this platform at all. The body is Key Takeaways - three or
  more distinct ideas from the book, each a real H3 per the heading
  hierarchy rule in Section 11, never a single wall of summary. It closes
  with who should actually read the full book. Every idea presented is
  explicitly the book's own view being reported, not Kynetiq's - this
  genre never slides into Argued Knowledge's first-person voice
  (Section 3), and never presents a summarized claim as something this
  platform itself is asserting.
- **Executable Knowledge** (AI Skills: Claude Skills, Cursor Rules,
  prompts, agent workflows) states what it does and when to use it in the
  introduction, exactly like Reference content - the difference starts
  after that. The actual skill content (the prompt, the rule, the
  instructions) is the piece's centerpiece, shown as a real code block, or
  as a `Files`/`Folder` tree when it's a genuine multi-file skill, never
  paraphrased in prose. Installation or usage is a `Steps` sequence, not a
  paragraph. It closes with a stated limitation or two - what this skill
  doesn't handle, or when it breaks - since a reader has to know, before
  they run something, what they're actually engaging with: this genre is
  read and then invoked, never just read (see the Knowledge Model's
  guardrail against Executable Knowledge borrowing Procedural Knowledge's
  passive framing).

---

# 5. Definitions

A term is introduced the first time it appears in a given piece, briefly,
inline - never assume the reader has already read the glossary entry for
it, even though one may exist. It does not need re-defining every
subsequent time it appears in the same piece.

**Abbreviations** are spelled out in full on first use, with the
abbreviation immediately following in parentheses - *"Answer Engine
Optimization (AEO)"* - exactly as the platform's own published content
already does. Every use after that may use the abbreviation alone.

**Concepts should link to their canonical definition rather than being
re-explained at length inline.** If restating a concept takes more than
one sentence, that's a signal the concept deserves its own linked article
- link to it instead of duplicating it.

**Glossary entries** (the smallest unit of Reference Knowledge) stay
strictly neutral: one definition, no debate, no opinion, ever - even for
genuinely contested or evolving terms. If a term is actually contested,
that debate belongs in an essay, which the glossary entry may link to,
without importing the debate into the definition itself.

---

# 6. Internal Linking

**When to link:** the first time a concept is mentioned that has its own
article, published or planned. Don't re-link the same term every time it
recurs in the same piece.

**How often:** there is no fixed quota, but there is a hard, proven rule:
**cross-domain linking is the point, not decoration.** At least one of
the mandatory three Related links, and ideally one inline link in the
body, must point to a different domain than the one the current piece
lives in. A piece that only links to its own siblings is not
contributing to the knowledge graph, regardless of how good the writing
is - this platform has already measured that failure mode in roughly a
third of its own published output, and it is the single most common way
an otherwise excellent piece falls short.

**Anchor text** is always descriptive and matches (or closely echoes) the
linked piece's actual title. Never "click here," never a bare URL, never
anchor text that requires the surrounding sentence to explain what's
being linked.

**Domain and subdomain links:** when referencing another part of the
taxonomy, name it by its actual Domain or Subdomain, not by an informal
paraphrase - a reader following the link should recognize the
destination from the anchor text alone.

**Related reading is mandatory and has one absolute rule:** it must
**only** point to material that is already published. Never link to a
Content Inventory row still marked "Not Created." This exact failure -
publishing confident links to content that doesn't exist yet - is a
proven, repeated bug on this platform, and it is the single most damaging
thing a Related section can do, because it teaches a reader (or a
retrieval system) that this platform's links can't be trusted.

---

# 7. Citations

**Primary sources always outrank secondary ones.** If a fact traces back
to an original document, dataset, or statement, cite that directly -
never a summary of it written by someone else.

**When a claim requires evidence:** any claim that a reasonable expert
reader could dispute needs a cited source. A claim that is simply how a
well-understood mechanism works (how crawling and indexing function, for
instance) does not need a citation to a third party - it needs to be
explained clearly enough that the mechanism itself is the evidence.

**Empirical Knowledge has the strictest citation bar on the platform.**
Every number needs a stated source, a stated methodology, a stated
sample size, and a stated date range, in the piece itself, not just
implied. A benchmark without a visible methodology is indistinguishable
from an invented one, and Empirical Knowledge's entire value as a genre
depends on that distinction being real and checkable.

**Argued Knowledge cites differently.** An essay is strengthened by
referencing something real and specific - a named product's actual
behavior, a specific mechanism - rather than vague industry-speak, but it
is not required to hyperlink-cite the way Reference content is. The rule
for essays is narrower and absolute: specificity has to be true, never
just sound true. Never fabricate a statistic, a quote, or a detail to
make an argument land better.

**Case Knowledge sourcing follows directly from what kind of Case
Knowledge it is.** A Case Study, about a real client, is sourced from
that client's own data, shared with their permission. A Company or
Campaign Breakdown, about a company with no such relationship, is sourced
only from public information, and every claim in it needs to be
defensible from that public record - never from speculation about what
probably happened internally.

---

# 8. Visual Content

**Callouts** carry exactly one genuinely useful nuance, caveat, or "here's
what people get wrong" per article - never filler, never decorative,
never more than one per piece unless the piece is explicitly Advanced-tier
and structured to need more than one.

**Tables** are used when comparing three or more parallel items - they
are almost always clearer than the equivalent paragraph of prose for
side-by-side comparison, and should be preferred over prose in that
situation, not the other way around.

**Tabs** switch between parallel variations of the same thing - a
Before/After rewrite, platform-specific instructions, alternative
approaches to the same problem. Never used to hide content every reader
actually needs to see; if a reader would reasonably want both tabs'
content at once, it isn't a tabs situation.

**Steps** render genuinely sequential, ordered material - the steps of a
Playbook, SOP, or Checklist - as something a reader can visually track
progress through, rather than a plain numbered list. Reserved for
material actually meant to be followed in order, the same test Section 4
applies to when a section becomes H3s versus stays prose.

**Folder and file trees** (`Files`/`Folder`/`File`) show a real directory
or file structure - an AI Skill's actual file layout, a Template's
deliverable structure. Never used decoratively for content that isn't
actually structured as files.

**Stat blocks and ratings** (`StatBlock`, `Rating`) present a single
number or score with enough visual weight to be scanned, not buried
mid-sentence. `StatBlock` always carries a citation via its `source` prop
when the underlying claim is disputable, per Section 7. `Rating` is a
scoring primitive for Catalog content, dropped inside a table cell - never
a replacement for the table itself.

**Diagrams and flowcharts** are used only when a process or relationship
is genuinely easier to see than to read. A diagram never *replaces* the
prose explanation - it supplements it. The prose must stand alone and
remain fully correct even if the diagram is stripped out entirely, both
for accessibility and because a retrieval system extracting a passage
cannot see the diagram at all. In practice: `Funnel` and `Quadrant` for
the two shapes that recur constantly in marketing content (conversion
funnels, prioritization or positioning matrices), and `Mermaid`,
authored as plain text, for anything more bespoke - a Playbook's
branching decision tree, a sequence diagram. Never an image file for
something that could be one of these instead; a diagram-as-code stays
editable and accessible in a way a screenshot of a diagram never is.

**Screenshots** are used sparingly, only when an actual interface is
genuinely the fastest way to communicate something UI-specific. Every
screenshot needs real alt text describing its informational content
(Section 11), and the information it carries must also be stated in the
surrounding text - a screenshot is never the sole carrier of something
essential.

**Illustrations** are used only when they add real conceptual clarity,
never as decoration. This platform has already established the
discipline of sourcing real, verified visual assets rather than
inventing or guessing them; that same standard applies to every future
illustration.

**Code blocks** are used only where actual code or configuration is the
content itself - rare on a marketing knowledge platform, but real when it
occurs (a structured-data example, a prompt template). Every code block
is labeled with its language, is a complete and working example, and is
never pseudo-code presented as if it were real.

---

# 9. Examples

**Prefer real, named, verifiable examples over fictional ones**, wherever
the underlying fact is actually verifiable. This is a continuation of a
discipline this platform has already held itself to elsewhere - real
sources, never invented ones dressed up to look real.

**Fictional examples are allowed**, but must be unmistakably framed as
illustrative or hypothetical - never presented ambiguously as if they
were real. They are most appropriate in Procedural content, where the
point is a structure or a sequence, not a specific real company's actual
numbers.

**Real company examples** follow the distinction already established
between the two kinds of Case Knowledge: a Case Study requires the
company's cooperation and permission; a Company or Campaign Breakdown
does not, but every claim in it must be defensible from public
information alone, never from speculation dressed as fact.

**Discussing failures:** a real company's public mistake can be discussed
factually, from public evidence, without speculation about internal
motive and without unnecessary harshness - the goal is always the
reader's learning, never criticism for its own sake. A Kynetiq client's
failure is never discussed without that client's explicit permission;
that relationship belongs to Case Study territory and its rules, not to
an independent breakdown.

---

# 10. AI Writing Rules

These rules bind AI-generated content exactly as strictly as they bind
human-written content - there is no lower bar for either.

- **Never fabricate a statistic.** Not an approximate one, not a
  plausible-sounding placeholder, not a rounded estimate presented as
  fact. If a real number isn't available, say so explicitly rather than
  inventing one that looks real.
- **Never fabricate a case study, a named example, or a quote.** A Case
  Study or Company Breakdown must be built from real, verifiable
  information. A quote that doesn't exist is a fabrication regardless of
  how plausible it sounds in context.
- **State confidence honestly.** Content should never claim more
  certainty than the underlying source material actually supports. A
  clearly stated uncertainty is more valuable, and more trustworthy, than
  a confident-sounding guess - this platform has already had to correct
  course on this exact failure mode once, and the fix was refusing to
  invent a number rather than finding a softer way to present one.
- **Verify before citing.** Any external fact - a company's practice, a
  tool's actual feature set, a statistic - must be independently
  verifiable by a human editor before publication. If it can't be
  verified, it either gets cut or explicitly hedged ("commonly believed
  to be," "as of publication"), never stated as settled fact.
- **Flag unknowns instead of interpolating them.** When a genuine gap
  exists - current pricing, a recent change, an unconfirmed detail - the
  correct move is to flag it for human review, not to estimate a
  plausible value and present it as researched.
- **Self-report low-confidence claims at generation time.** An AI agent
  producing a draft should flag which specific claims it's least
  confident about, so a human reviewer knows exactly where to spend
  verification effort, rather than presenting a uniformly confident draft
  that hides where the actual uncertainty lives.

---

# 11. SEO Rules

**Heading hierarchy:** headings represent the article's actual conceptual
structure, not visual formatting. A heading exists because a distinct
idea exists at that level in the piece, never because a paragraph needed
to stand out on the page. The title is the article's only H1-equivalent,
set once, in the frontmatter - never duplicated as an in-body heading.
**H2 marks each major section of the piece.** Never skip a level (an H2
followed directly by an H4, with no H3 between, is never acceptable).

**The test for when an H2 section needs H3s underneath it is objective,
not a judgment call:** whenever an H2 section contains three or more
distinct concepts, components, principles, comparisons, definitions,
implementation considerations, or named ideas that a reader could
reasonably want to navigate to independently, each of those items
becomes its own real H3 heading. Count the distinct addressable ideas
inside the section - three or more means each one gets a heading.

**A bold-prefixed paragraph label is never an acceptable substitute for
a real heading**, no matter how clean it looks on the page. This is not
acceptable:

*"**Entities.** An entity is a specific, named thing..."*

*"**Knowledge Graphs.** A knowledge graph connects entities..."*

Each bolded label here is functioning as a heading without being one.
The same content must instead use real headings - `### Entities`,
`### Knowledge Graphs` - with the bold lead-in removed entirely, since
the heading now carries that role.

**This rule does not apply to sequential material.** Numbered
implementation steps, procedures meant to be followed in order, tightly
coupled walkthroughs where one step only makes sense after the last, and
passages of continuously flowing prose are not artificially chopped into
H3 headings just to satisfy this rule. The test is always whether a
reader would reasonably want to jump directly to one piece independent
of the others - if the material is meant to be read in sequence rather
than addressed piece by piece, it stays as prose or a numbered sequence.

**Why this matters:** correct heading hierarchy is what makes a section
readable at a glance, usable by a reader relying on assistive technology
that navigates a page by its headings rather than by scrolling, and
addressable by a direct link to one specific idea rather than an entire
section. It is also what makes the piece legible to search engines and
to AI systems that rely on document structure to understand what a page
actually contains and to extract one part of it cleanly. A meaningful,
well-organized table of contents is a byproduct of getting all of this
right, not the goal of it - the goal is that the document's visible
structure honestly reflects the structure of the ideas inside it. This
rule holds regardless of whatever specific documentation platform
renders the piece, now or in the future.

**Titles** are specific and front-loaded with the actual term, never
vague or clever - a title should work equally well as a search result and
as something an AI system would want to quote as a label. *"Retrieval-Augmented
Generation (RAG)"*, not *"The AI Trick Everyone's Talking About."*

**Descriptions** are one sentence, specific, stating the actual scope or
claim of the piece - never a generic teaser designed to create curiosity
rather than satisfy it.

**Slugs** read as the concept name itself, in plain kebab-case, matching
the taxonomy's own vocabulary for that Domain, Subdomain, Topic, or
Subtopic - never abbreviated to the point of losing meaning.

**Image alt text** describes the image's actual informational content for
someone who can't see it - never keyword-stuffed, never left empty, never
generic filler like "image of X."

**Structured data expectations:** content should be authored so that
markup can express it faithfully where relevant - a checklist's steps
should genuinely be sequential and enumerable; an FAQ-shaped section
should genuinely be phrased as question, then direct answer. This is an
authoring discipline, not something to retrofit after the fact.

**Internal linking expectations:** as defined fully in Section 6.

**Entity-first writing:** name the actual entity directly - a company, a
tool, a named concept - rather than relying on pronouns or implied
context. This is already the standard the platform's best published
content meets, and it matters for the same reason a retrieval system
does: neither a human skimming nor a machine extracting a passage can
resolve "it" back to its referent reliably.

**AEO/GEO considerations:** every passage should be able to pass the
platform's own established test - copy a single paragraph out with no
surrounding context; if it still fully answers the question it's
addressing, it's retrievable and citable. If it depends on the three
sentences before it to make sense, it fails that test regardless of how
good the writing is for a reader going start to finish.

---

# 12. Updating Articles

Update behavior follows directly from a Knowledge Object's genre, not
from a single universal editing policy.

**Living genres (Reference, Procedural, Craft Library)** are corrected in
place whenever found inaccurate or outdated. There is no "v2" - the
existing piece simply becomes more accurate. Revision is expected and
routine, not exceptional.

**Frozen genres (Argued, Case)** are never edited after publication except
for genuine factual or typographical corrections. If the underlying view
needs to change, that is a new piece, not a revision to the old one -
editing an old essay to reflect a changed mind erases the record the
genre exists to keep.

**The Maturing genre (Empirical)** freezes its finding at publication; the
underlying dataset may be extended and republished later as a new, dated
edition rather than a silent edit to the old one.

**Perishable content** (fast-decaying Catalog entries, and the
fastest-moving parts of Reference content, such as current AEO/GEO
practice) carries a visible "last verified" signal in the piece itself
and gets revalidated on a materially shorter cycle than Living content
generally needs. Stating a verification date is expected editorial
practice starting now, independent of whatever tooling eventually
enforces it.

**Deprecation:** when a piece's guidance is confirmed wrong or obsolete,
not just dated, it is marked explicitly as deprecated with a pointer to
its replacement. It is never silently deleted - a link or citation
already pointing to it, including one an AI system may have already
indexed, should land on an explanation, not a dead end.

**Versioning:** every substantive revision should be describable in one
honest sentence - what changed and why - even if that note only lives in
change history rather than on the page. A revision nobody can explain in
one sentence probably wasn't a considered revision.

---

# 13. Quality Checklist

Every piece must pass all of the following before publication:

- [ ] Genre is correctly identified, and voice matches it (Section 3)
- [ ] Structure matches genre expectations - the full skeleton for
      Reference/Procedural, prose-only for Argued, methodology-first for
      Empirical, comparison-first for Catalog (Section 4)
- [ ] Word count matches the genre's stated range - not padded, not
      short (Section 4)
- [ ] Every term is defined on first use; every abbreviation is spelled
      out once before being used alone (Section 5)
- [ ] Every internal link points to already-published material - never
      an unwritten inventory item (Section 6)
- [ ] At least one link crosses a domain boundary (Section 6)
- [ ] All anchor text is descriptive - no "click here," no bare URLs
      (Section 6)
- [ ] Every disputable claim is cited to a primary source (Section 7)
- [ ] Every empirical claim states its methodology, sample, and date
      (Section 7)
- [ ] Any visual supplements rather than replaces the prose it
      accompanies (Section 8)
- [ ] Rich formatting (tables, tabs, steps, diagrams, folder trees) is
      used wherever the content is genuinely structured that way, not
      left as plain prose by default (Section 8)
- [ ] Examples are real where verifiable; fictional examples are
      unmistakably labeled as such (Section 9)
- [ ] Zero fabricated statistics, zero fabricated case studies or
      quotes, zero invented company claims (Section 10)
- [ ] Every real-entity claim is independently verifiable by a human
      editor (Section 10)
- [ ] Low-confidence claims, if any, are explicitly flagged rather than
      smoothed over (Section 10)
- [ ] Title and description are specific, not generic or clickbait
      (Section 11)
- [ ] Heading hierarchy reflects the article's actual conceptual
      structure, not visual formatting, with no skipped levels
      (Section 11)
- [ ] No bold-prefixed paragraph label is used where a real heading is
      appropriate - every H2 section with three or more distinct,
      independently navigable concepts, components, principles,
      comparisons, definitions, or implementation considerations has a
      real H3 for each one (Section 11)
- [ ] Every substantial conceptual section produces a meaningful,
      independently addressable heading - sequential steps and
      continuously flowing prose are correctly left unsplit (Section 11)
- [ ] Entities are named directly, never left to a pronoun to resolve
      (Section 11)
- [ ] At least one passage passes the "stands alone out of context" test
      (Section 11)
- [ ] Zero em dashes, anywhere, in any genre
- [ ] Voice matches genre exactly - first person only where Argued
      Knowledge requires it, institutional everywhere else
- [ ] Zero hype language, zero calls to action, zero motivational framing
- [ ] A "last verified" date is present if the content is Perishable-tier
      (Section 12)

A piece that fails any line above is not ready, regardless of how good
the prose reads.
