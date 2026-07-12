---
name: kynetiq-docs
description: Write the next batch of Kynetiq Labs Knowledge Base documentation. Run this repeatedly - it inspects the content folder to find what's missing against the full taxonomy below, writes one complete pillar's worth of articles at a time, and stops. Use whenever asked to "generate more docs", "write the next pillar", or "continue the knowledge base".
---

# Kynetiq Labs Knowledge Base - Content Generation

This skill is the content engine for `content/docs/`. It follows the workflow from the
original project brief: taxonomy is already frozen (below) - never invent new pillars or
topics, never reorganize. Only write content, one pillar per run, then stop.

## How to figure out what to write next

The filesystem is the progress tracker. There is no separate state file.

1. Read `content/docs/<pillar-folder>/meta.json` for every pillar in the taxonomy table
   below, in order (01 first).
2. Compare its `pages` array against that pillar's full sub-topic list in this file.
3. The first pillar (in order 01-17) that has missing sub-topics is the one to write
   this run. Pillars 08, 09, 10 are already complete - skip them.
4. Write ALL missing sub-topics for that one pillar, then stop. Do not start a second
   pillar in the same run, even if there's room left - this matches the brief's explicit
   instruction to publish in logical batches, not thousands of pages at once.
5. After writing a pillar's last missing sub-topic, flip that pillar's `live` flag to
   `true` and set its `topicAreas` count correctly in the `pillars` array in
   `src/app/(home)/page.tsx`, so the homepage reflects it as live automatically.

## Per-article checklist

For every new sub-topic, create `content/docs/<pillar-folder>/<slug>/index.mdx` and add
`<slug>` to that pillar's `meta.json` `pages` array (keep the array alphabetically sorted,
`index` first).

Match this exact structure (copy the pattern from any already-published article, e.g.
`content/docs/9-ai-intelligent-marketing/rag/index.mdx`, if in doubt):

```mdx
---
title: <Article Title>
description: <One sentence, specific, no fluff>
---

import { Callout } from 'fumadocs-ui/components/callout';

<Intro paragraph - 2-4 sentences defining the topic and why it's in this pillar.>

## <Section 1>

<Substantive content. Use bold for key terms, numbered lists for sequences, bullet
lists for parallel concepts. Link inline to related already-published pages, always
including the /docs prefix, e.g. [Technical SEO](/docs/8-seo-search-discovery/technical-seo/).
Fumadocs' resolveHref only auto-adds this prefix for ./ and ../ relative links, not for
absolute-style /pillar/topic/ links - every internal link in this content must include
/docs explicitly or it silently 404s under the site's basePath.>

## <Section 2>

...

<Callout type="info">
One genuinely useful nuance, caveat, or "here's what people get wrong" - not filler.
</Callout>

## Related

- [<Related page 1>](<path>)
- [<Related page 2>](<path>)
- [<Related page 3>](<path>)
```

Rules, all non-negotiable:

- **2-3 H2 sections** between the intro and the Callout. No H1 (title is already the H1
  via frontmatter).
- **600-900 words** in the body. Long enough to be genuinely useful, never padded to hit
  a number.
- **No em dashes anywhere.** Use a plain hyphen with spaces (` - `) or restructure the
  sentence. This was an explicit, repeated instruction - check before finishing.
- **Documentation voice, not blog voice.** No "In this article, we'll explore...", no
  first person, no calls to action, no opinions presented as hot takes. State things
  plainly, the way Stripe Docs or AWS docs do.
- **Related links must point only to pages that already exist** (published in an earlier
  run, or elsewhere in this same run). Never link to a pillar/topic that hasn't been
  written yet - it creates a dead link on a live site.
- **Every internal link, inline or in Related, must start with `/docs/`.** Confirmed via
  a production bug: Fumadocs' `resolveHref` only auto-resolves `./`/`../`-style relative
  links; an absolute-style link like `/8-seo-search-discovery/technical-seo/` (missing
  `/docs`) is returned unchanged and 404s. Always write the full
  `/docs/<pillar-folder>/<slug>/` path.
- **Cross-pillar linking is the point.** At least one of the three Related links (and
  ideally one inline link in the body) should point to a DIFFERENT pillar, not just
  siblings in the same one. This is what makes it a knowledge graph instead of 17
  disconnected folders.
- Don't touch pillars 08, 09, or 10 - they're done. Don't rewrite existing articles
  unless explicitly asked to.

## Full taxonomy (frozen - do not add, remove, or rename pillars/topics)

Status as of this skill's creation: **08, 09, 10 are complete.** Everything else has
only its pillar-level `index.mdx` placeholder and needs every sub-topic below written.

| # | Pillar folder | Sub-topics (slug) |
|---|---|---|
| 01 | `1-marketing-foundations` | `fundamentals`, `frameworks`, `marketing-mix` |
| 02 | `2-brand-positioning` | `branding`, `positioning`, `messaging`, `category-design`, `value-proposition` |
| 03 | `3-market-intelligence` | `market-research`, `competitive-intelligence`, `buyer-personas`, `icp`, `user-research` |
| 04 | `4-strategy-planning` | `go-to-market`, `product-strategy`, `pricing-strategy`, `market-expansion` |
| 05 | `5-demand-generation` | `demand-gen`, `lead-generation`, `growth-marketing`, `growth-loops`, `revenue-marketing` |
| 06 | `6-content-creative` | `content-marketing`, `content-strategy`, `content-operations`, `copywriting`, `storytelling`, `thought-leadership` |
| 07 | `7-channels-distribution` | `social-media`, `email-marketing`, `community`, `events-webinars`, `video-media`, `influencer-partnerships`, `pr-relations`, `newsletters`, `lifecycle` |
| 08 | `8-seo-search-discovery` | ✅ complete (seo-fundamentals, technical-seo, semantic-seo, entity-seo, local-seo, international-seo, ecommerce-seo, programmatic-seo, structured-data, knowledge-graphs) |
| 09 | `9-ai-intelligent-marketing` | ✅ complete (ai-fundamentals, llms, prompt-engineering, ai-agents, agentic-workflows, rag, information-retrieval, ai-automation) |
| 10 | `10-search-intelligence` | ✅ complete (aeo, geo, ai-search, search-analytics) |
| 11 | `11-product-revenue` | `product-marketing`, `product-led-growth`, `saas-marketing`, `b2b-marketing`, `b2c-marketing`, `enterprise-marketing` |
| 12 | `12-customer-success` | `customer-journey`, `customer-success`, `retention`, `expansion` |
| 13 | `13-sales-enablement` | `sales-enablement`, `abm`, `abx`, `inbound-outbound`, `partnerships` |
| 14 | `14-operations-technology` | `marketing-automation`, `crm`, `martech`, `marketing-ops`, `revops`, `sales-ops`, `developer-marketing`, `integrations` |
| 15 | `15-analytics-measurement` | `analytics-fundamentals`, `attribution`, `experimentation`, `conversion-optimization`, `product-analytics`, `web-analytics`, `dashboards-reporting` |
| 16 | `16-design-experience` | `ux`, `ui`, `landing-pages`, `websites`, `design-systems`, `web-performance`, `accessibility` |
| 17 | `17-resources-reference` | `templates`, `frameworks`, `playbooks`, `checklists`, `sops`, `case-studies`, `benchmarks`, `research`, `tool-reviews`, `glossary`, `faqs` |

This table is the single source of truth for slugs and order. If it ever conflicts with
`src/app/(home)/page.tsx`'s `pillars` array (title/description wording), this table wins
for taxonomy/slugs; that file wins for the homepage-facing title/description copy.

## After writing a pillar

1. Run `npm run build` to confirm the new MDX compiles and every route generates.
2. Spot check one new page in the browser (or via `curl`) to confirm frontmatter and
   internal links render.
3. Report back: which pillar was completed, how many articles, and which pillar is next
   in line for the following run.
