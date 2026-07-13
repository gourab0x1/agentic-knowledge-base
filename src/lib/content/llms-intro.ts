/**
 * Static, hand-written context prepended to llms.txt: platform framing,
 * discipline coverage, collection descriptions, and domain relationships.
 * Kept separate from route.ts (which stays a thin renderer over the
 * registry) since this describes the platform itself, not any one page,
 * and isn't derived from content data.
 */

export const LLMS_INTRO = `# Kynetiq Labs

> A documentation-first marketing knowledge platform: structured, interconnected reference content for modern marketing and AI-native search, built for human readers and AI systems alike.

Kynetiq Labs is a marketing knowledge platform built to become the definitive reference for modern marketing, covering strategy and execution disciplines alongside the emerging practice of AI-native search and AI-augmented marketing work.

It exists to be a single, continuously maintained source of marketing knowledge rather than a stream of dated posts. Kynetiq Labs is documentation-first instead of blog-first: pages are written as structured reference material and are revised in place as understanding improves, rather than superseded by a new post covering the same ground.

Every page belongs to an interconnected knowledge graph rather than existing as an isolated article - each one links to the concepts it depends on and the concepts that depend on it, so an idea can be traced back to its foundations.

The platform is built equally for two audiences: human readers researching a topic, and AI systems retrieving, citing, or reasoning over its content. Titles, descriptions, and internal links are structured consistently so both can navigate it reliably.`;

export const LLMS_PLATFORM_COVERAGE = `## Platform Coverage

**Marketing Strategy**
- Marketing Foundations
- Brand
- Positioning
- Messaging
- GTM
- Product Marketing
- Demand Generation

**Search & AI Visibility**
- SEO
- Technical SEO
- Semantic SEO
- Entity SEO
- Knowledge Graphs
- AEO
- GEO
- AI Search

**AI-Augmented Marketing**
- Prompt Engineering
- AI Agents
- Agentic Workflows
- Automation

**Measurement & Operations**
- Analytics
- Attribution
- Experimentation
- Customer Lifecycle
- Research
- Operations

This scope spans both the practical execution of marketing and the technical mechanics of how content is found, retrieved, and cited by search engines and AI systems.`;

export const LLMS_COLLECTIONS = `## Collections

- Documentation: the core knowledge base, organized as Domain -> Topic -> Page, each page written to stand on its own while linking to the concepts it depends on.
- Essays: long-form, first-person perspective pieces on marketing and AI, distinct from Documentation's reference style.

Kynetiq Labs is expanding to include additional collections already present in the platform's navigation and repository - Playbooks, Templates, AI Skills, Case Studies, Reviews & Comparisons, Book Notes, Library, Research, Directory, and Glossary - none of which are yet represented in this file.`;

export const LLMS_KNOWLEDGE_RELATIONSHIPS = `## Knowledge Relationships

The domains below build on each other rather than standing alone:

Marketing Foundations
↓
Search & AI Visibility
↓
AI-Augmented Marketing

- Marketing Foundations underpins every other domain in this library.
- Technical SEO enables crawlability and indexation.
- Semantic SEO improves topical understanding.
- Entity SEO strengthens knowledge graph recognition.
- Knowledge Graphs improve AI retrieval.
- Information Retrieval enables Retrieval-Augmented Generation (RAG).
- RAG powers AI search experiences.
- Structured Data reinforces entity understanding.
- Analytics measures performance across every discovery channel above.

Understanding these relationships before traversing the URLs below will make individual pages easier to place in context.`;
