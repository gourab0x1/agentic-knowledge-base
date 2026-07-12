# Knowledge Taxonomy

This document is the practical implementation of `docs/KNOWLEDGE_MODEL.md`,
which is frozen as Version 1 and constitutional. Nothing here contradicts
it. Where the Knowledge Model defined what kinds of knowledge exist -
genres, systems, Knowledge Objects, Entities, assemblies, lifecycle shapes
- this document answers a single, narrower question: **where does every
piece of marketing knowledge belong, by subject.**

Genres and Systems, from the Knowledge Model, are orthogonal to everything
in this document. A Domain here is a subject. A genre is a form. Any
domain can and should contain multiple genres - that orthogonality is the
single most important thing this taxonomy inherits from the Knowledge
Model, and it is the reason several decisions below look different from
the 17-pillar structure that came before this document.

This document does not think about folders, URLs, navigation, or
implementation. Those are later documents. This one organizes knowledge,
not files.

---

## 1. What Changed From the 17-Pillar Structure, and Why

The existing 17 pillars were reviewed in full, not assumed correct. Two
structural changes are large enough to state up front, before the
domain-by-domain detail, so the reasoning isn't scattered across the
document piecemeal.

### The three-way search/AI split is resolved by splitting on the right axis

The old pillars **SEO & Search Discovery**, **AI & Intelligent
Marketing**, and **Search Intelligence (AEO/GEO)** were three different
top-level pillars answering variations of one question: how does content
get found, understood, and cited by search engines and AI systems. They
were never cleanly separable by subject, because the underlying subject
is one thing wearing three names.

But the old AI & Intelligent Marketing pillar itself was quietly doing two
different jobs at once, and *that* seam is the real dividing line. Half
of it - LLM fundamentals, retrieval mechanics (RAG), information
retrieval - is about **AI as the reader**: the mechanism by which a
system finds and cites your content. The other half - prompt engineering,
AI agents, agentic workflows, AI-driven automation - is about **AI as a
tool**: something a marketer picks up to do their own work faster. Those
are not the same subject just because both involve "AI." Someone looking
for "how do I get cited by ChatGPT" and someone looking for "how do I use
an AI agent to draft ad variants" want completely different things, and
forcing them into one pillar under one word served neither.

The fix: **the three old pillars become two new domains**, split on that
axis rather than kept apart or merged into one undifferentiated block.

- **Search & AI Visibility** absorbs the old SEO pillar, the old Search
  Intelligence pillar, and the *retrieval-mechanism* half of the old AI
  pillar (RAG, information retrieval, the retrieval-relevant parts of LLM
  fundamentals). This domain answers: how does content get found,
  understood, and cited.
- **AI-Augmented Marketing** absorbs the *practitioner-capability* half of
  the old AI pillar (prompt engineering, AI agents, agentic workflows, AI
  automation) and gains a home for Context Engineering, which belongs
  beside prompt engineering as its natural complement. This domain
  answers: how does a marketer use AI to do the work.

One caution carried forward explicitly: **AI-Augmented Marketing is not
the same domain as Operations & Technology's marketing-automation.**
Marketing automation (drip campaigns, lead-scoring workflows,
CRM-triggered sequences) is a MarTech/RevOps discipline that predates
LLMs by two decades. AI automation (agentic task execution) is new and
different. They sound alike and are not the same subject - keep them in
their separate domains, the same way "Frameworks" and "Playbooks" turned
out to mean different things in different pillars once examined closely
(see below).

### "Resources & Reference" is not a domain - it was genres wearing a domain's clothes

The old pillar 17 contained templates, playbooks, checklists, SOPs, case
studies, benchmarks, research, tool reviews, glossary, and FAQs. Read
against the Knowledge Model, every one of those is a **genre**, not a
subject - Procedural Knowledge, Case Knowledge, Empirical Knowledge,
Catalog Knowledge, Reference Knowledge's smallest unit. None of them are
*about* a topic the way Brand & Positioning or Demand Generation are
about a topic. A template is always a template *of something* - a GTM
plan template belongs to Strategy & Planning, a positioning canvas
belongs to Brand & Positioning, a cold outreach template belongs to Sales
& Enablement. Filing them all in a 17th pillar instead of inside the
domain they're actually about was the taxonomy equivalent of a library
shelving every hardcover separately from every paperback, regardless of
subject.

**This taxonomy has no 17th domain.** Every domain below can and should
contain Procedural, Case, Empirical, and Catalog Knowledge about its own
subject. What used to be pillar 17 is now two things: the *genre
instances themselves*, distributed to the domain each one is actually
about, and the *cross-domain browsing experience* (a full glossary, a
full template library, a full case study index) - which is a System, per
the Knowledge Model (Knowledge Base, Resource Library, Examples,
Directory), assembling Knowledge Objects from across every domain. A
system is not a domain. This dissolves the pillar 17 problem, the
"Frameworks" naming collision between the old pillars 1 and 17, and the
"Playbooks" naming collision and sequencing dependency (pillar 17 needing
16 other pillars to exist before it could honestly be written) all at
once, because none of them were ever really taxonomy problems - they were
genre/domain confusion.

### Everything else that moved, and why

- **`lifecycle` marketing** moves out of the old Channels & Distribution
  pillar (where it was mis-filed as if it were a channel) into **Customer
  Success & Lifecycle Marketing**, alongside `customer-journey`, which
  also needed a better home - both are about orchestration across the
  customer's relationship with the company, not a channel or a narrow
  post-sale function.
- **`developer-marketing`** moves out of Operations & Technology (it isn't
  a technology topic, it's an audience-specific GTM motion) into
  **Product & Revenue**, alongside b2b, b2c, and enterprise marketing,
  where it actually belongs by kind.
- **`revops`** stops being filed as a peer sibling of `sales-ops` inside
  Operations & Technology. It's re-scoped as the umbrella discipline over
  marketing-ops and sales-ops, not one item in a flat list next to the
  thing it's supposed to contain.
- **Marketing Mix** stops being a third peer topic alongside Fundamentals
  and Frameworks inside Marketing Foundations. The 4Ps is a framework; it
  is now taught as one of the named frameworks within that topic, not a
  separate co-equal one.

Sixteen pillars become **fifteen domains** - three removed (the old SEO,
AI, and Search Intelligence pillars), two added (Search & AI Visibility,
AI-Augmented Marketing), one dissolved entirely (Resources & Reference).
Every other domain keeps its name and most of its scope; several gain
subtopics that closed real gaps found in the earlier content audit.

---

## 2. Design Principles for This Taxonomy

- **Genre and domain are orthogonal.** A domain answers "what subject." A
  genre (Knowledge Model) answers "what form." Never solve a genre
  problem by inventing a domain, and never solve a domain problem by
  inventing a genre.
- **Resist domain proliferation.** Every gap found in the earlier content
  audit was evaluated for whether it deserved a new top-level domain or a
  subtopic inside an existing one. Almost all of them were subtopics. A
  taxonomy a person can hold in their head beats one that's technically
  more complete but unusable. Fifteen domains is close to the practical
  ceiling for something a CMO and a junior marketer can both navigate from
  memory.
- **A boundary is often a better fix than a merger.** Overlap between
  domains (Demand Generation, Product & Revenue, and Sales & Enablement
  all touch pipeline) doesn't always mean two domains are secretly one -
  sometimes it means the line between them needs to be drawn more
  precisely. Both moves are used below, deliberately, case by case.
- **Every domain must have an obvious next four levels.** Domain →
  Subdomain → Topic → Subtopic. If a new piece of content can't find a
  topic to nest under without a debate, the hierarchy isn't deep enough
  yet.
- **This taxonomy organizes what's true about the subject, not what's
  currently written.** Several domains below are entirely conceptual today
  (matching the real state found in the earlier audit - most pillars are
  still landing pages). That's a content-production fact, not a taxonomy
  fact, and doesn't change how a domain is scoped here.

---

## 3. The Fifteen Domains

### Domain 1 - Marketing Foundations

**Purpose:** The vocabulary, frameworks, and mental models every other
domain assumes the reader already has.

**Scope:** What marketing is and isn't; foundational frameworks (4Ps,
STP, AIDA, and other named models); how the marketing function itself is
organized, staffed, and how careers progress inside it.

**Boundaries:** Teaches frameworks in general (JTBD, the funnel, STP) as
mental models to internalize. Does not teach a framework's *application*
to a specific discipline in depth - Positioning's own frameworks
(April Dunford's method) live in Brand & Positioning, not here. This
domain is the front door, not the whole house.

**Typical audience:** Students, junior marketers, anyone new to
structured marketing thinking, and any experienced marketer new to this
library specifically.

**Relationship to other domains:** Upstream of everything. Every other
domain can safely assume a reader has been through this one.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Fundamentals | What Marketing Is | Definition and boundaries, marketing vs. sales vs. advertising, core vocabulary (TAM/SAM/SOM, CAC, LTV, GTM) |
| Fundamentals | How the Library Fits Together | A guided map of all fifteen domains and how they relate |
| Frameworks & Mental Models | Foundational Frameworks | 4Ps/marketing mix, STP, AIDA, the funnel as a model (and its limits) |
| Frameworks & Mental Models | Named Mental Models | JTBD, the map-is-not-the-territory caution, opportunity cost applied to marketing choices |
| The Marketing Function | Org Design & Careers | How marketing teams are typically structured, career progression paths, how this domain differs from Strategy & Planning's org-level GTM planning |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: "What Is Marketing"; Definition: core vocabulary entries; Framework: 4Ps, STP |
| Argued | Essay: why the definition of marketing keeps expanding |
| Case | Illustrative example woven into a concept page (not a full teardown) |
| Curated External | Recommended foundational reading list |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can define marketing, name the funnel stages, and distinguish marketing from sales and advertising |
| Intermediate | Can apply the 4Ps and STP to a real product without prompting |
| Advanced | Can explain *why* a framework is a simplification and where it breaks down |
| Expert | Builds new mental models for cases the standard frameworks don't cover cleanly |

---

### Domain 2 - Brand & Positioning

**Purpose:** How a company decides what it is, who it competes against,
and why it deserves to win - and communicates that decision consistently.

**Scope:** Brand architecture and identity, positioning methodology,
messaging hierarchy, category design, value proposition construction,
crisis and reputation management, internal communications alignment.

**Boundaries:** Owns the *decision* (what our position is) and the
*message* (how we say it once). Does not own the *execution* of that
message into finished creative - that's Content & Creative. Does not own
*where* the message gets distributed - that's Channels & Distribution.

**Typical audience:** Brand marketers, product marketers, founders,
heads of marketing making category-level bets.

**Relationship to other domains:** Feeds Content & Creative (copywriting
inherits messaging), Sales & Enablement (battlecards inherit positioning
against competitors), and Product & Revenue (positioning differs by
business model).

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Identity | Branding | Brand architecture, verbal/visual identity systems, brand equity |
| Strategic Position | Positioning | Competitive alternatives, unique attributes, April Dunford-style methodology |
| Strategic Position | Category Design | When to name a new category vs. compete in an existing one |
| Communication | Messaging | Messaging hierarchy, value proposition, JTBD-based value framing |
| Communication | Crisis & Reputation | Crisis communications, reputation management, internal alignment during a crisis |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: positioning methodology; Framework: category design criteria |
| Procedural | Template: messaging hierarchy doc; Checklist: pre-launch positioning audit |
| Case | Company Breakdown: how a named company repositioned |
| Craft Library | Messaging Library, Positioning Library |
| Argued | Opinion: when category creation is a timing bet, not a naming exercise |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can write a one-sentence positioning statement for a known product |
| Intermediate | Can run a competitive-alternatives exercise and defend a chosen position |
| Advanced | Can decide, defensibly, whether a category needs to be created or entered |
| Expert | Can realign an entire company's messaging hierarchy after a repositioning |

---

### Domain 3 - Market Intelligence & Research

**Purpose:** The research disciplines that should precede every strategy
decision, not follow it.

**Scope:** Market research methodology, competitive intelligence, analyst
relations, buyer personas, ICP definition, user research.

**Boundaries:** Produces *inputs* to decisions. Does not make the
decisions itself - a competitive teardown lives here as research; the
strategic response to it lives in Strategy & Planning.

**Typical audience:** Market researchers, product marketers, strategists,
founders validating a market before committing.

**Relationship to other domains:** Directly upstream of Strategy &
Planning and Brand & Positioning; analyst relations output feeds Sales &
Enablement's enterprise battlecards.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Market Understanding | Market Research | Methodology, qualitative vs. quantitative, sizing (TAM/SAM/SOM in practice) |
| Competitive Understanding | Competitive Intelligence | Monitoring, battlecard-ready research, win/loss inputs |
| Competitive Understanding | Analyst Relations | Working with Gartner/Forrester-class analysts, briefing programs |
| Customer Understanding | Buyer Personas & ICP | Persona construction, ICP scoring, disqualification criteria |
| Customer Understanding | User Research | Qualitative interviews, usability research, synthesis methods |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: ICP vs. persona, when to use each |
| Procedural | Template: interview discussion guide; Checklist: competitive audit |
| Empirical | Research Paper: original market sizing study; Survey findings |
| Catalog | Vendor Profile: research tool comparisons |
| Case | Company Breakdown built from public research, used as a worked research example |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can write a basic buyer persona from existing customer data |
| Intermediate | Can design and run a competitive intelligence monitoring process |
| Advanced | Can build and defend an ICP scoring model used to qualify pipeline |
| Expert | Can run an analyst relations program that shapes external market narrative |

---

### Domain 4 - Strategy & Planning

**Purpose:** Turning market intelligence and positioning into a
go-to-market plan with a sequence, an owner, and a budget.

**Scope:** Go-to-market planning, product strategy, pricing and packaging
strategy, market expansion, fundraising and investor narrative.

**Boundaries:** Owns the *plan*. Does not own the *research* that informs
it (Market Intelligence) or the *execution engine* that runs it (Demand
Generation, Sales & Enablement).

**Typical audience:** Founders, heads of marketing, CMOs, strategists.

**Relationship to other domains:** Consumes Market Intelligence and Brand
& Positioning; produces the brief that Demand Generation, Content &
Creative, and Sales & Enablement all execute against.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Go-to-Market | GTM Planning | Sequencing, launch tiering, channel selection at the plan level |
| Go-to-Market | Product Strategy | Roadmap-to-market alignment, positioning-to-product feedback loop |
| Monetization | Pricing & Packaging | Pricing models, packaging tiers, usage-based vs. subscription vs. freemium |
| Growth Strategy | Market Expansion | New segment entry, new geography entry, land-and-expand strategy |
| Capital Strategy | Fundraising & Investor Narrative | Building the strategic narrative for fundraising, distinct from customer-facing GTM narrative |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: GTM motion types; Framework: Ansoff Matrix, launch tiering |
| Procedural | Template: GTM plan; Playbook: market expansion sequencing |
| Case | GTM Teardown: how a named company entered a new segment |
| Argued | Essay: why most GTM plans fail before launch, not after |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can outline a basic GTM plan for a single product and segment |
| Intermediate | Can choose and defend a pricing/packaging model for a given business model |
| Advanced | Can sequence a multi-quarter market expansion plan with real tradeoffs |
| Expert | Can build the fundraising narrative and the customer GTM narrative so they reinforce each other |

---

### Domain 5 - Demand Generation & Growth

**Purpose:** The systems that generate and convert pipeline - the engine
GTM strategy funds.

**Scope:** Funnel-based demand generation, lead generation, paid and
performance media, growth marketing, growth loops, revenue marketing,
loyalty and referral programs.

**Boundaries:** This is the domain that draws the sharpest three-way
boundary in the whole taxonomy, and it's worth stating precisely rather
than merging the three: **Demand Generation owns how pipeline gets
built and how growth compounds. Product & Revenue owns which motion
applies given the business model (self-serve vs. enterprise). Sales &
Enablement owns what happens once a sales-assisted deal is already in
motion.** A PLG growth loop is designed here; whether PLG is the right
motion for a given business at all is decided in Product & Revenue.

**Typical audience:** Growth marketers, demand-gen managers, revenue
marketers.

**Relationship to other domains:** Funded by Strategy & Planning's plan;
constrained by Product & Revenue's chosen motion; hands qualified pipeline
to Sales & Enablement; measured by Analytics & Measurement.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Funnel-Based Generation | Demand Generation | Campaign structure, MQL definitions, sales handoff |
| Funnel-Based Generation | Lead Generation | Inbound/outbound tactics, lead scoring, qualification |
| Paid Acquisition | Performance & Paid Media | Paid search, paid social, programmatic/display, retargeting |
| Loop-Based Growth | Growth Marketing | Experiment-driven acquisition and activation |
| Loop-Based Growth | Growth Loops | Viral, content, and paid loops; loyalty and referral programs |
| Pipeline Quality | Revenue Marketing | Aligning to pipeline/revenue targets over lead volume |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: funnel vs. loop models; Definition: MQL/SQL |
| Procedural | Playbook: campaign launch sequence; Checklist: lead-scoring setup |
| Empirical | Benchmark: channel-level CAC and conversion rates |
| Catalog | Software Comparison: paid media platforms |
| Case | Campaign Breakdown: a specific named campaign's mechanics |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can run a basic funnel campaign with defined MQL criteria |
| Intermediate | Can design and instrument a growth loop, not just a linear funnel |
| Advanced | Can shift a team from lead-volume incentives to pipeline-quality incentives |
| Expert | Can diagnose why a growth loop stopped compounding and redesign it |

---

### Domain 6 - Content & Creative

**Purpose:** How content gets planned, produced, and operationalized at
scale - not just written.

**Scope:** Content marketing, content strategy, content operations,
copywriting, storytelling, thought leadership.

**Boundaries:** Owns *producing* content. Does not own *where it's
distributed* (Channels & Distribution) or *how it's found* (Search & AI
Visibility) - though both are close, constant collaborators. Data
storytelling - turning analytics into narrative - is a genuine
intersection with Analytics & Measurement; it's taught here as a
storytelling skill, cross-referenced there as an application (see Section
4).

**Typical audience:** Content marketers, copywriters, content strategists,
anyone producing brand narrative.

**Relationship to other domains:** Inherits messaging from Brand &
Positioning; feeds Channels & Distribution and Search & AI Visibility;
intersects with Analytics & Measurement on data storytelling.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Planning | Content Strategy | Editorial planning, pillar/cluster models, content-to-funnel mapping |
| Production | Content Marketing | Formats, briefs, production workflow |
| Production | Content Operations | Workflow tooling, editorial calendars, review cycles |
| Craft | Copywriting | Conversion copywriting frameworks (AIDA, PAS), technical/UX microcopy |
| Craft | Storytelling | Narrative frameworks, data storytelling as an applied skill |
| Authority | Thought Leadership | Executive ghostwriting, original-perspective content |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: content-to-funnel mapping; Framework: AIDA, PAS |
| Procedural | Template: content brief; SOP: editorial review process |
| Craft Library | Swipe Files, Storytelling Library |
| Case | Company Breakdown: a notably good content program |
| Argued | Opinion Essay: documentation vs. content marketing (already published) |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can write a clear brief and produce on-brand copy from it |
| Intermediate | Can run an editorial calendar mapped to funnel stages |
| Advanced | Can turn a dry analytics finding into a narrative a non-analyst remembers |
| Expert | Can build a thought-leadership program that shapes how a category talks about itself |

---

### Domain 7 - Channels & Distribution

**Purpose:** Where content and campaigns actually reach an audience -
channel-by-channel practice.

**Scope:** Social media, email marketing, community, events and webinars,
video and podcast media, influencer and affiliate partnerships, PR,
newsletters.

**Boundaries:** Owns the *channel mechanics* (how a platform works, best
practices per channel). Does not own the *content itself* (Content &
Creative) or the *orchestration logic across channels over a customer's
lifetime* (Customer Success & Lifecycle Marketing, which is where
`lifecycle` now lives, not here).

**Typical audience:** Channel managers, social/community/PR specialists,
demand-gen practitioners executing distribution.

**Relationship to other domains:** Receives finished creative from
Content & Creative; receives campaign structure from Demand Generation;
feeds performance data to Analytics & Measurement.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Owned & Earned | Social Media | Platform-specific practice, organic strategy |
| Owned & Earned | Email & Newsletters | Deliverability, list strategy, newsletter craft |
| Owned & Earned | Community | Community-led growth, moderation, forums |
| Live & Recorded | Events & Webinars | Field marketing, trade shows, webinar production |
| Live & Recorded | Video & Podcast Media | Video production, podcast marketing (as a channel) |
| Third-Party Reach | Influencer, Affiliate & PR | Influencer partnerships, affiliate programs, PR and analyst-adjacent media relations |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: channel selection logic; Definition: deliverability terms |
| Procedural | Checklist: webinar production; Playbook: community launch |
| Catalog | Tool Review: email/community platform comparisons |
| Case | Campaign Breakdown: a specific channel campaign |
| Empirical | Benchmark: channel-level engagement rates |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can run a single channel (e.g., a newsletter) competently end to end |
| Intermediate | Can choose the right channel mix for a given campaign and audience |
| Advanced | Can build a community or influencer program that compounds over time |
| Expert | Can diagnose channel-mix decay and reallocate before performance visibly drops |

---

### Domain 8 - Search & AI Visibility

**Purpose:** How content gets found, understood, and cited - by search
engines and by AI systems - and measured once it is.

**Scope:** Technical SEO, semantic and entity understanding, information
retrieval and RAG mechanics, answer and generative engine optimization,
specialized search contexts, search/AI visibility measurement.

**Boundaries:** Owns *visibility mechanics* - why content is or isn't
found and cited. Does not own *using AI as a production tool*
(AI-Augmented Marketing) or *page-load performance as a UX concern*
(Design & Experience, though Core Web Vitals is a genuine, explicitly
cross-referenced intersection with this domain - see Section 4).

**Typical audience:** SEO specialists, content strategists optimizing for
discoverability, technical marketers, anyone responsible for AI-citation
performance.

**Relationship to other domains:** Consumes finished content from
Content & Creative; hands off practitioner-facing AI capability questions
to AI-Augmented Marketing; feeds Analytics & Measurement.

**Hierarchy (worked in full depth as the reference pattern for this
taxonomy):**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Technical Foundations | Crawling & Indexing | Crawl budget, sitemap strategy, JavaScript rendering, duplicate content |
| Technical Foundations | Technical Health & Structured Data | Schema markup, mobile-first indexing, internal linking practice |
| Semantic & Entity Understanding | Entity SEO & Knowledge Graphs | Entity disambiguation, knowledge panel presence |
| Semantic & Entity Understanding | Information Retrieval & RAG | Embeddings, vector search, retrieval mechanics, passage-level optimization |
| Answer & Generative Optimization | Answer Engine Optimization (AEO) | Featured snippets, FAQ schema, voice search |
| Answer & Generative Optimization | Generative Engine Optimization (GEO) | Citation optimization, multi-source synthesis, cross-platform visibility (ChatGPT, Claude, Gemini, Perplexity) |
| Specialized Contexts | Local, International, Ecommerce & Programmatic SEO | Each a topic in its own right, with its own subtopics |
| Measurement | Search & AI Visibility Analytics | Rank tracking, prompt-based citation auditing |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: AEO vs. GEO; Framework: the crawl/index/rank model |
| Procedural | Checklist: technical SEO audit; Playbook: GEO citation-recovery process |
| Empirical | Benchmark: citation-rate by content structure; original research on AI citation behavior |
| Catalog | Tool Review: SEO/AI-visibility monitoring platforms |
| Executable | AI Workflow: automated structured-data audit; scheduled prompt-based citation monitor |
| Case | Company Breakdown: how a specific site's content gets cited |
| Argued | Essay: where GEO is headed (explicitly provisional, given this domain's fast decay rate) |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Understands crawling, indexing, and ranking; can run a basic on-page audit |
| Intermediate | Can diagnose whether a visibility problem is technical, semantic, or generative in nature |
| Advanced | Can design content structurally optimized for retrieval and citation, not just ranking |
| Expert | Can diagnose why a well-optimized page still isn't cited by an AI system and correct the underlying retrieval-shape problem |

---

### Domain 9 - AI-Augmented Marketing

**Purpose:** How a marketer uses AI as a working tool - not how content
gets found by one.

**Scope:** AI fundamentals for practitioners, prompt engineering, context
engineering, AI agents and agentic workflows for marketing tasks,
AI-driven task automation.

**Boundaries:** Owns *AI as a tool marketers wield*. Does not own *AI as
the audience reading your content* (Search & AI Visibility) or
*marketing-automation platforms in the MarTech/RevOps sense*
(Operations & Technology) - both are named explicitly because they are
the two most likely places for this domain's scope to blur.

**Typical audience:** Every practitioner role, since AI-as-tool now cuts
across all of them - this domain is closer to a horizontal capability
than a vertical specialty, and should be written that way.

**Relationship to other domains:** Draws its foundational concepts from
Search & AI Visibility's retrieval mechanics without duplicating them;
produces workflows and agents that other domains' practitioners use to do
their own work faster.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Foundations | AI Fundamentals for Marketers | What an LLM is, capability and limitation, from a practitioner's vantage point |
| Craft | Prompting & Context | Prompt engineering, context engineering |
| Applied Capability | AI Agents & Agentic Workflows | Deploying agents for marketing tasks, multi-step agentic workflows |
| Applied Capability | AI-Driven Automation | Task automation distinct from MarTech-platform automation |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: what context engineering is and how it differs from prompting |
| Procedural | Playbook: deploying an agentic workflow for a specific task |
| Craft Library | Prompt Library - the primary home for this genre across the whole taxonomy |
| Executable | AI Workflow, AI Agent - the primary home for this genre across the whole taxonomy |
| Catalog | Software Comparison: AI tooling for marketers |
| Case | Company Breakdown: how a team deployed AI agents in their marketing workflow |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can write an effective prompt for a well-defined marketing task |
| Intermediate | Can manage context across a multi-step AI-assisted workflow |
| Advanced | Can design and deploy an agentic workflow that runs with limited supervision |
| Expert | Can judge which marketing tasks should and shouldn't be automated, and why |

---

### Domain 10 - Product & Revenue

**Purpose:** Marketing motions shaped by business model - a tactic that
works for self-serve SaaS often fails for enterprise, and vice versa.

**Scope:** Product marketing (including launch strategy, competitive
battlecards, win/loss analysis), product-led growth, SaaS marketing, B2B
marketing, B2C marketing, enterprise marketing, developer marketing.

**Boundaries:** Owns *which motion applies to this business model*. Does
not own the demand-generation *mechanics* that execute within a chosen
motion (Demand Generation & Growth) or what happens once a
sales-assisted enterprise deal is already moving (Sales & Enablement).

**Typical audience:** Product marketers, founders, growth leads deciding
their core motion.

**Relationship to other domains:** Constrains Demand Generation's tactics;
hands qualified enterprise motions to Sales & Enablement; developer
marketing draws on Content & Creative and Channels & Distribution for
execution.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Product Marketing | Launch & Positioning | Launch tiering, competitive battlecards, win/loss analysis |
| Motion by Model | Product-Led Growth | Self-serve acquisition, activation, expansion |
| Motion by Model | SaaS Marketing | Subscription metrics, churn, funnel shapes unique to SaaS |
| Motion by Audience | B2B, B2C & Enterprise Marketing | Buying committees, procurement cycles, mass-channel B2C practice |
| Motion by Audience | Developer Marketing | Dev-focused GTM, community-led growth for technical audiences |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: PLG vs. sales-led vs. hybrid motions |
| Procedural | Playbook: product launch sequencing; Template: competitive battlecard |
| Empirical | Benchmark: SaaS metrics by segment |
| Case | GTM Teardown: a named company's PLG or enterprise motion |
| Catalog | Vendor Profile: PLG analytics tooling |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can distinguish which business-model motion a given company is running |
| Intermediate | Can write a competitive battlecard and a basic launch plan |
| Advanced | Can run a win/loss program that changes how the company positions itself |
| Expert | Can identify when a company's motion no longer fits its business model and needs to change |

---

### Domain 11 - Customer Success & Lifecycle Marketing

**Purpose:** The full arc of the customer relationship - not just what
happens after the deal closes, but the orchestration logic that acts on
every stage of it.

**Scope:** Customer journey (end to end, not just post-sale), lifecycle
marketing orchestration, onboarding, customer success, retention and
win-back, expansion, customer advocacy and reference programs, voice of
customer and NPS.

**Boundaries:** This domain now owns two things the old structure kept
apart for no good reason: the *map* of the customer journey and the
*orchestration engine* (lifecycle marketing) that acts on it. It does not
own the *channels* lifecycle campaigns run through (Channels &
Distribution) or the *product experience itself* (Design & Experience) -
only the marketing logic that decides who gets what message at which
stage.

**Typical audience:** Customer marketers, lifecycle/CRM marketers, CS
leaders, retention-focused growth marketers.

**Relationship to other domains:** Journey-mapping touches every other
domain at some stage (awareness maps to Demand Generation, consideration
to Content & Creative); lifecycle execution runs through Channels &
Distribution; retention data is measured in Analytics & Measurement.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Journey | Customer Journey Mapping | End-to-end mapping, stage definitions, cross-domain ownership at each stage |
| Orchestration | Lifecycle Marketing | Onboarding sequences, stage-triggered messaging, win-back campaigns |
| Retention | Customer Success & Retention | Health scoring, renewal motion, churn diagnosis |
| Growth from Base | Expansion | Upsell/cross-sell motion, expansion revenue |
| Voice | Advocacy & Voice of Customer | Reference programs, NPS, UGC programs |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: full-funnel journey mapping vs. post-sale-only models |
| Procedural | Playbook: onboarding sequence design; Checklist: churn-risk triage |
| Empirical | Benchmark: retention/expansion rates by segment |
| Case | Case Study: a client's retention program (cooperative, Kynetiq's own) |
| Craft Library | Swipe File: strong onboarding email sequences |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can map a basic customer journey with defined stages |
| Intermediate | Can design a lifecycle campaign triggered by a specific customer behavior |
| Advanced | Can build a health-scoring model that predicts churn before it happens |
| Expert | Can redesign the full journey-to-lifecycle system after a product or ICP change |

---

### Domain 12 - Sales & Enablement

**Purpose:** Where marketing output becomes sales ammunition - once a
sales-assisted deal is already in motion.

**Scope:** Sales enablement content and process, account-based marketing
(ABM) and account-based experience (ABX), inbound/outbound alignment,
partnerships, buying-committee navigation.

**Boundaries:** Owns the *sales-assisted motion in flight*. Does not own
*which motion applies in the first place* (Product & Revenue) or *pipeline
generation mechanics* (Demand Generation).

**Typical audience:** Sales enablement managers, ABM practitioners,
partnership managers.

**Relationship to other domains:** Consumes battlecards from Product &
Revenue and research from Market Intelligence; receives qualified pipeline
from Demand Generation.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Enablement | Sales Enablement | Content, training, deal-support tooling |
| Account-Based | ABM & ABX | Account selection, orchestrated multi-touch, experience design |
| Motion Alignment | Inbound/Outbound | Handoff logic, SLA design between marketing and sales |
| Extended Reach | Partnerships | Channel partners, co-selling, buying-committee multi-threading |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: ABM vs. ABX; Definition: buying committee roles |
| Procedural | Playbook: account selection and orchestration; Checklist: deal-support handoff |
| Catalog | Tool Review: ABM platforms |
| Case | Company Breakdown: a notable ABM program |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can produce a basic sales enablement asset (one-pager, deck section) |
| Intermediate | Can run an account-selection process for an ABM program |
| Advanced | Can design multi-threaded orchestration across a buying committee |
| Expert | Can diagnose why marketing/sales handoff is failing and redesign the SLA |

---

### Domain 13 - Operations & Technology

**Purpose:** The systems, stack, and processes that keep marketing
operating at scale.

**Scope:** MarTech systems (CRM, martech stack, marketing automation
platforms, integrations, content management systems), revenue operations
as the umbrella over marketing-ops and sales-ops, marketing compliance
and legal.

**Boundaries:** Owns the *operational backbone*. Does not own AI-driven
task automation in the agentic sense (AI-Augmented Marketing) - marketing
automation here means platform-based, rules-triggered workflows, a
distinct and older discipline.

**Typical audience:** Marketing ops managers, RevOps leaders, martech
administrators.

**Relationship to other domains:** Supplies the infrastructure every
other domain runs on top of; feeds Analytics & Measurement with the data
plumbing that makes measurement possible.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| MarTech Systems | CRM, Stack & Integrations | Platform selection, integration architecture, CMS as a topic |
| MarTech Systems | Marketing Automation | Rules-based workflows, lead-scoring platforms |
| Revenue Operations | RevOps (umbrella) | Forecasting, pipeline management, cross-functional process ownership |
| Revenue Operations | Marketing Ops & Sales Ops | The two functions RevOps unifies, treated as components, not peers |
| Governance | Compliance & Legal | GDPR, CAN-SPAM, claims substantiation |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: RevOps as umbrella, not peer; Definition: compliance terms |
| Procedural | SOP: platform migration; Checklist: compliance audit |
| Catalog | Martech Landscape, Vendor Profiles, Pricing Comparisons - the primary home for this genre |
| Empirical | Benchmark: martech stack cost by company size |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can operate a CRM and a basic automation workflow |
| Intermediate | Can architect integrations across a small martech stack |
| Advanced | Can run a RevOps function that actually unifies marketing-ops and sales-ops |
| Expert | Can lead a platform migration or stack consolidation without disrupting revenue |

---

### Domain 14 - Analytics & Measurement

**Purpose:** Proving what worked - the measurement layer underneath every
other domain's claims.

**Scope:** Analytics fundamentals, attribution, marketing mix modeling and
incrementality testing, experimentation, conversion optimization, product
and web analytics, dashboards and reporting.

**Boundaries:** Owns *measuring* what happened. Does not own *deciding
what to do about it* (that's back in Strategy & Planning or the relevant
domain) - this domain answers "is it true," not "so what."

**Typical audience:** Analytics leads, growth marketers, CMOs needing
proof, RevOps.

**Relationship to other domains:** Downstream of every domain that
produces a claim; upstream of Strategy & Planning's next-cycle decisions.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Foundations | Analytics Fundamentals | Metric definitions, North Star Metric selection |
| Causal Measurement | Attribution & Incrementality | Attribution modeling, marketing mix modeling, incrementality testing |
| Testing | Experimentation & Optimization | Test design, statistical rigor, conversion optimization |
| Applied Analytics | Product & Web Analytics | Behavioral analytics, funnel instrumentation |
| Communication | Dashboards & Reporting | Reporting cadence, stakeholder-specific views, data storytelling applied |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: attribution vs. MMM vs. incrementality, when each applies |
| Procedural | Checklist: experiment design review |
| Empirical | Benchmark: conversion rates by industry; original incrementality studies |
| Executable | Interactive: filterable benchmark explorer; a self-assessment survey instrument |
| Catalog | Software Comparison: analytics platforms |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can read a dashboard and explain what a given metric means |
| Intermediate | Can design a valid A/B test and avoid the common statistical traps |
| Advanced | Can choose between attribution, MMM, and incrementality testing for a given question |
| Expert | Can build a measurement system that survives a platform's attribution model changing |

---

### Domain 15 - Design & Experience

**Purpose:** Where marketing meets product design - the experience layer
that determines whether traffic converts.

**Scope:** UX and UI principles for marketing surfaces, landing pages,
websites, design systems, web performance, accessibility.

**Boundaries:** Owns the *experience* of marketing surfaces. Web
performance is a genuine, explicit intersection with Search & AI
Visibility (Core Web Vitals is both a UX concern and a ranking signal) -
taught here as a design discipline, cross-referenced there as a ranking
factor.

**Typical audience:** Design-adjacent marketers, growth marketers running
landing page programs, web teams.

**Relationship to other domains:** Receives content from Content &
Creative; intersects with Search & AI Visibility on performance; measured
by Analytics & Measurement's conversion optimization.

**Hierarchy:**

| Subdomain | Topic | Representative Subtopics |
|---|---|---|
| Principles | UX & UI for Marketing | Conversion-focused design principles, design systems |
| Surfaces | Landing Pages & Websites | Landing page architecture, information hierarchy |
| Performance | Web Performance | Core Web Vitals, load-time optimization (cross-ref Search & AI Visibility) |
| Inclusion | Accessibility | WCAG-level practice for marketing surfaces |

**Genres and representative content types:**

| Genre | Example content types here |
|---|---|
| Reference | Concept: conversion-focused design principles |
| Procedural | Checklist: pre-launch accessibility audit |
| Craft Library | Swipe File: landing page and UI pattern library |
| Catalog | Tool Review: page-builder and design-system tooling |
| Case | Campaign Breakdown: a landing page redesign and its conversion impact |

**Learning progression:**

| Stage | What it means in this domain |
|---|---|
| Beginner | Can identify basic UX problems on a landing page |
| Intermediate | Can design a landing page using conversion-focused principles from scratch |
| Advanced | Can build a design system that keeps conversion performance consistent at scale |
| Expert | Can diagnose whether a conversion problem is a design problem, a performance problem, or neither |

---

## 4. Cross-Domain Relationships

Genuine chains and intersections, not just adjacency - each one names the
actual dependency, not just "these are related":

- **Positioning → Messaging → Copywriting → Demand Generation →
  Measurement.** A positioning decision (Brand & Positioning) becomes a
  messaging hierarchy (Brand & Positioning), gets written as copy
  (Content & Creative), gets deployed in a campaign (Demand Generation &
  Growth), and its performance is proven or disproven (Analytics &
  Measurement). This is the canonical chain this whole taxonomy has to
  support cleanly.
- **Market Intelligence → Strategy & Planning → Product & Revenue → Sales
  & Enablement.** Competitive intelligence and ICP research become a GTM
  plan, which determines the business-model motion, which determines what
  sales enablement material actually gets used.
- **Search & AI Visibility → AI-Augmented Marketing.** The two domains
  this taxonomy split apart are not strangers to each other - a
  practitioner using an AI agent (AI-Augmented Marketing) to run a
  structured-data audit is directly acting on findings that live in
  Search & AI Visibility. The split is about subject, not about
  forbidding them to reference each other constantly.
- **Content & Creative ∩ Analytics & Measurement: Data Storytelling.**
  Neither domain fully owns this - it's taught as a craft in Content &
  Creative and applied as a reporting practice in Analytics &
  Measurement. Documented as an intersection on purpose, rather than
  forced into a single parent.
- **Design & Experience ∩ Search & AI Visibility: Web Performance.** Core
  Web Vitals is simultaneously a UX discipline and a ranking factor. Same
  treatment as data storytelling - taught once, referenced from both
  sides.
- **Operations & Technology → Analytics & Measurement.** RevOps and
  MarTech are the plumbing; measurement is only as good as the data
  infrastructure feeding it. A measurement problem is very often actually
  an operations problem wearing analytics clothes.
- **Customer Success & Lifecycle Marketing → Product & Revenue.**
  Expansion revenue (owned procedurally in Customer Success & Lifecycle
  Marketing) is frequently the same motion Product & Revenue's PLG
  content describes from the acquisition side - the same mechanism, two
  domains, two moments in the relationship.

---

## 5. Future Expansion Without Taxonomy Changes

Every item below slots into the existing fifteen domains through genre
and system flexibility (Knowledge Model), not through adding a
sixteenth domain:

- **AI Agents and Workflows** - live inside whichever domain they're
  operationally about, as Executable Knowledge. An AI agent that audits
  structured data belongs to Search & AI Visibility; one that drafts ad
  variants belongs to Demand Generation. AI-Augmented Marketing is where
  the *craft* of building them is taught; the agents themselves live with
  their subject.
- **Tool Databases** - Catalog Knowledge already belongs to every domain
  that has tools worth comparing (heaviest in Operations & Technology, but
  present in Search & AI Visibility, Channels & Distribution, and Design &
  Experience too). A global, cross-domain Directory is a System
  (Knowledge Model), assembling from all of them - no new domain required.
- **Community Contributions** - an authorship axis (Knowledge Model), not
  a domain. A community-contributed swipe file still belongs to whichever
  domain's Craft Library it's an example of.
- **Interactive Resources** - a property of a Knowledge Object (Knowledge
  Model, Section 6), not a domain. An interactive benchmark explorer
  belongs to Analytics & Measurement; an interactive self-assessment
  belongs wherever its subject matter does.
- **Certifications and formal Learning Paths** - assemblies (Knowledge
  Model) built from the Learning Progression stages defined per domain
  above. The progression already exists here; a Learning Path sequences
  existing Knowledge Objects against it, and a certification is a
  credential layered on top of completing one. Neither requires a new
  domain.

---

## 6. A Note on Entities

The Knowledge Model draws a line between a Knowledge Object (a piece of
content) and an Entity (a named thing content is about - a company, a
tool, a framework, a person) and defers the full entity system to this
document. This taxonomy organizes *subjects*, not the entity graph
itself, and a full entity registry is a separate, later effort - but the
relationship is worth stating plainly: every domain above will
accumulate entities as it's written (Stripe as a Company entity referenced
from a Product & Revenue teardown; HubSpot as a Tool entity referenced
from an Operations & Technology comparison; JTBD as a Framework entity
referenced from Marketing Foundations). Domains organize where content
lives. Entities are what the content, across many domains, is actually
about. Building the entity registry itself is intentionally left for a
future document, not designed here.

---

## How to Use This Document

Before writing anything new, find its domain here first, then its genre
in the Knowledge Model. If a piece of content doesn't have an obvious
subdomain → topic → subtopic home, that's a signal this taxonomy needs a
deliberate amendment, not a signal to force it in wherever seems close
enough. If a proposed addition looks like it wants to be a sixteenth
domain, revisit Section 2's principle on resisting domain proliferation
before agreeing that it is one.
