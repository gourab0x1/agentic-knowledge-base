---
name: kynetiq-essays
description: Write the next long-form essay for the /essays section - opinionated, single-author, Paul Graham-style writing, distinct from the reference documentation in content/docs. Run repeatedly to work through the topic backlog below, or pass a specific topic to write that instead. Use whenever asked to "write an essay", "add to /essays", or "continue the essay backlog".
---

# Kynetiq Labs Essays - Content Generation

This is a **separate content type from `kynetiq-docs`.** Do not confuse the two voices:

- `content/docs/**` is reference documentation: terse, structured, cross-linked, no
  opinions, no first person. See the `kynetiq-docs` skill.
- `content/essays/**` is this skill: long-form, single-author, argumentative prose.
  Opinions are the point.

Never move an idea between the two formats. If a topic wants headers, bullet lists, and
a Callout box, it's a docs page, not an essay - stop and suggest `kynetiq-docs` instead.

## Voice, precisely

Model the voice on Paul Graham's essays (paulgraham.com), not on marketing blog content.
Concretely, that means:

- **First person** (singular "I" or plural "we"), never third person or brand-voice.
- **Prose only.** No headers, no bullet lists, no bold-as-structure, no Callout boxes.
  Paragraphs are the only structural unit. If you catch yourself reaching for a list,
  rewrite it as a sentence with "and" or "or" - that's almost always more honest anyway.
- **Start from a specific, concrete observation**, not a generic claim. "For about
  fifteen years, the standard advice was X" beats "In today's fast-paced digital
  landscape." If the first sentence could open a thousand other essays, rewrite it.
- **Build an argument that complicates itself.** A good essay in this voice doesn't
  just state a thesis and support it - it notices the obvious objection partway through
  and addresses it honestly, sometimes conceding real ground before recovering the
  thesis. "I don't think this makes X pointless, but..." is the shape.
- **Short paragraphs for emphasis, longer ones for reasoning.** Vary rhythm on purpose.
- **No em dashes anywhere** (same site-wide rule as the docs). Use a comma, a period, or
  restructure the sentence.
- **No calls to action, no "let's dive in," no summary paragraph that just repeats the
  thesis.** End on the sharpest version of the insight, not a recap.
- Reference real, specific things when it strengthens the point (Stripe's docs, a named
  product behavior, an actual mechanism) rather than vague industry-speak. Don't
  fabricate statistics, named customers, or quotes that don't exist - specificity has to
  stay true, not just sound true.

## Frontmatter and file format

Create `content/essays/<slug>.mdx` (flat file, no folder, no meta.json - this collection
has no sidebar tree):

```mdx
---
title: <Title, plain, no colon-subtitle formula, 4-9 words>
description: <One sentence, the actual claim of the essay, not a teaser>
date: '<YYYY-MM-DD, today's date>'
---

<Essay body. Prose only, as described above. 900-1500 words.>
```

Slug = kebab-case of the title. Word count: 900-1500 - long enough to actually build an
argument, short enough that it was clearly written in one sitting with one point, not
padded.

## How to pick what to write next

There's no folder tree to check here, just look at what filenames already exist in
`content/essays/`. Work through the backlog below in order, top to bottom, skipping
anything with a ✅. Write **one essay per run, then stop** - same batching discipline as
the docs skill.

If the user gives you a specific topic when invoking this skill, write that instead of
pulling from the backlog, and add it to the bottom of the backlog list in this file
(marked ✅ once written) so the running history stays accurate.

### Backlog

1. ✅ Documentation Beats Content Marketing Now - `documentation-beats-content-marketing.mdx`
2. Why Positioning Is Downstream of Product, Not Copy
3. The Funnel Was Always a Convenient Fiction
4. What "Brand" Means When Almost Nothing Gets Read Start to Finish
5. Attribution Is a Model of Reality, Not a Record of It
6. Why Most Go-to-Market Plans Fail Before Launch, Not After
7. SEO Was Never Really About Google
8. The Agent Doesn't Care About Your Value Proposition
9. Retention Is a Product Problem Wearing a Marketing Costume
10. Category Design Is Mostly a Timing Bet, Not a Naming Exercise
11. Why Cold Outbound Stopped Working and What Replaced It
12. The Difference Between a Playbook and a Habit

Feel free to add more ideas to the bottom of this list over time - it's meant to grow,
not just get consumed.

## After writing

1. Run `npm run build` and confirm `/essays` and the new `/essays/<slug>` route both
   generate without errors.
2. Check the new essay renders correctly at `/essays/<slug>` (title, date, body).
3. Report back which topic was written and which backlog item is next.
