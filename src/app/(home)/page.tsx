import Link from 'next/link';
import {
  BookOpen,
  Target,
  Telescope,
  Compass,
  TrendingUp,
  PenTool,
  Share2,
  Search,
  Bot,
  Users,
  GitBranch,
  Sparkles,
  Package,
  HeartHandshake,
  Handshake,
  Settings,
  ChartColumn,
  Palette,
  Library,
  PenLine,
  ClipboardList,
  LayoutTemplate,
  Briefcase,
  Star,
  BookOpenCheck,
  FlaskConical,
  FolderOpenDot,
  SpellCheck,
  type LucideIcon,
} from 'lucide-react';
import { LogoMark } from '@/components/logo';
import { HeroStats } from '@/components/hero-stats';
import { KnowledgeGraphStats } from '@/components/knowledge-graph-stats';
import { AgentMarquee } from '@/components/agent-marquee';
import { ALL_SOURCES } from '@/lib/all-sources';
import { isPublished } from '@/lib/publication';
import { siteUrl } from '@/lib/shared';

// Manually bumped whenever the platform gets a meaningful content or
// architecture update - there's no per-page "last updated" data to derive
// this from yet (see docs/METADATA_STANDARD.md: no published/updated dates
// are tracked in frontmatter today).
const lastUpdated = 'July 14, 2026';

// Editorial figures for the Knowledge Graph card - the broader planned
// taxonomy scope (concepts and cross-links), not a live-published count
// like publishedCount below. Update by hand as the taxonomy grows.
const totalConcepts = 320;
const totalConnections = 3500;

interface Pillar {
  slug: string;
  title: string;
  description: string;
  topicAreas: number;
  live: boolean;
  icon: LucideIcon;
}

const pillars: Pillar[] = [
  {
    slug: '1-marketing-foundations',
    title: 'Marketing Foundations',
    description: 'The core concepts, frameworks, and vocabulary that every other domain builds on.',
    topicAreas: 7,
    live: true,
    icon: BookOpen,
  },
  {
    slug: '2-brand-positioning',
    title: 'Brand & Positioning',
    description: 'How a company defines what it is, who it competes against, and why it deserves to win.',
    topicAreas: 5,
    live: false,
    icon: Target,
  },
  {
    slug: '3-market-intelligence',
    title: 'Market Intelligence & Research',
    description: 'The research disciplines that should precede every strategy decision, not follow it.',
    topicAreas: 5,
    live: false,
    icon: Telescope,
  },
  {
    slug: '4-strategy-planning',
    title: 'Strategy & Planning',
    description: 'Turning market intelligence and positioning into a go-to-market plan with a sequence and a budget.',
    topicAreas: 4,
    live: false,
    icon: Compass,
  },
  {
    slug: '5-demand-generation',
    title: 'Demand Generation & Growth',
    description: 'Systems for generating and converting pipeline - the engine that GTM strategy funds.',
    topicAreas: 5,
    live: false,
    icon: TrendingUp,
  },
  {
    slug: '6-content-creative',
    title: 'Content & Creative',
    description: 'How content gets planned, produced, and operationalized at scale - not just written.',
    topicAreas: 6,
    live: false,
    icon: PenTool,
  },
  {
    slug: '7-channels-distribution',
    title: 'Channels & Distribution',
    description: 'Where content and campaigns actually reach an audience - channel-by-channel playbooks.',
    topicAreas: 9,
    live: false,
    icon: Share2,
  },
  {
    slug: '8-search-ai-visibility',
    title: 'Search & AI Visibility',
    description: 'Traditional and AI-era search visibility - from crawl budget to knowledge graph presence to GEO/AEO.',
    topicAreas: 6,
    live: true,
    icon: Search,
  },
  {
    slug: '9-ai-augmented-marketing',
    title: 'AI-Augmented Marketing',
    description: 'The technical foundations of LLMs, agents, and retrieval - for marketers building with AI, not just prompting it.',
    topicAreas: 4,
    live: true,
    icon: Bot,
  },
  {
    slug: '11-product-revenue',
    title: 'Product & Revenue',
    description: 'Marketing motions shaped by business model - B2B, B2C, SaaS, PLG, and enterprise each play by different rules.',
    topicAreas: 6,
    live: false,
    icon: Package,
  },
  {
    slug: '12-customer-success',
    title: 'Customer Success & Retention',
    description: "What happens after the deal closes - the marketing motions that drive retention and expansion.",
    topicAreas: 4,
    live: false,
    icon: HeartHandshake,
  },
  {
    slug: '13-sales-enablement',
    title: 'Sales & Enablement',
    description: 'Where marketing output becomes sales ammunition - collateral, account targeting, and partner motions.',
    topicAreas: 5,
    live: false,
    icon: Handshake,
  },
  {
    slug: '14-operations-technology',
    title: 'Operations & Technology',
    description: 'The systems, stack, and processes that keep marketing operating at scale.',
    topicAreas: 8,
    live: false,
    icon: Settings,
  },
  {
    slug: '15-analytics-measurement',
    title: 'Analytics & Measurement',
    description: "Proving what worked - the measurement layer underneath every other pillar's claims.",
    topicAreas: 7,
    live: false,
    icon: ChartColumn,
  },
  {
    slug: '16-design-experience',
    title: 'Design & Experience',
    description: 'Where marketing meets product design - the experience layer that determines whether traffic converts.',
    topicAreas: 7,
    live: false,
    icon: Palette,
  },
];

interface Collection {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const collections: Collection[] = [
  { href: '/docs', title: 'Knowledge Base', description: 'Reference documentation, organized by domain.', icon: BookOpen },
  { href: '/essays', title: 'Essays', description: 'Long-form, opinionated writing on marketing, search, and AI.', icon: PenLine },
  { href: '/playbooks', title: 'Playbooks', description: 'Sequenced, step-by-step execution guides.', icon: ClipboardList },
  { href: '/templates', title: 'Templates', description: 'Fill-in-the-blank briefs, canvases, and documents.', icon: LayoutTemplate },
  { href: '/ai-skills', title: 'AI Skills', description: 'Claude Skills, Cursor Rules, prompts, and agent workflows.', icon: Bot },
  { href: '/case-studies', title: 'Case Studies', description: 'Concepts and playbooks shown actually happening.', icon: Briefcase },
  { href: '/reviews', title: 'Reviews & Comparisons', description: 'Tool rankings, comparisons, and buyer’s guides.', icon: Star },
  { href: '/book-notes', title: 'Book Notes', description: 'Summaries, takeaways, and reading order for external books.', icon: BookOpenCheck },
  { href: '/library', title: 'Library', description: 'Cheat sheets, swipe files, canvases, and reference-grade assets.', icon: Library },
  { href: '/research', title: 'Research', description: 'Original, methodology-transparent findings and benchmarks.', icon: FlaskConical },
  { href: '/directory', title: 'Directory', description: 'A catalog of marketing and AI tools, communities, and experts.', icon: FolderOpenDot },
  { href: '/glossary', title: 'Glossary', description: 'The fastest path from an unfamiliar term to its definition.', icon: SpellCheck },
];

const quickstarts = [
  {
    label: 'Marketing Foundations',
    description: 'Start here - vocabulary, frameworks, and mental models',
    href: '/docs/1-marketing-foundations',
  },
  {
    label: 'Search & AI Visibility',
    description: 'Technical, semantic, entity SEO, AEO, and GEO',
    href: '/docs/8-search-ai-visibility',
  },
  {
    label: 'AI-Augmented Marketing',
    description: 'LLMs, agents, RAG, and automation',
    href: '/docs/9-ai-augmented-marketing',
  },
  {
    label: 'Browse the full library',
    description: 'All fifteen domains, organized by knowledge subject',
    href: '/docs',
  },
];

export default function HomePage() {
  const publishedCount = ALL_SOURCES.flatMap((src) => src.getPages()).filter((page) =>
    isPublished(page.data.status),
  ).length;
  const domainsTotal = pillars.length;

  return (
    <main className="flex-1">
      <div className="mx-auto max-w-6xl px-6">
        <section className="kn-hero">
          <div className="kn-hero-grid">
            <div className="kn-hero-text">
              <span className="kn-hero-eyebrow">
                <span className="kn-eyebrow-icons">
                  <Users />
                  <Bot />
                </span>
                The knowledge base for humans &amp; AI agents
              </span>
              <span className="kn-powered-by">
                <GitBranch />
                Powered by{' '}
                <a
                  href="https://github.com/gourab-kl/memora"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kn-powered-by-link"
                >
                  Memora
                </a>
              </span>
              <h1 className="kn-hero-title">
                The documentation layer for AI-native marketing
              </h1>
              <p className="kn-hero-subtitle">
                Kynetiq Labs is home to thousands of deeply researched articles, frameworks, playbooks,
                case studies, and essays covering every discipline of modern marketing. From first principles
                to frontier AI. Built for marketers, founders, operators, and AI agents.
              </p>
              <div className="kn-hero-actions">
                <Link className="kn-btn kn-btn-primary" href="/docs">
                  Start Exploring
                </Link>
                <Link className="kn-btn kn-btn-secondary" href="/subscribe">
                  Subscribe
                </Link>
              </div>
            </div>
            <div className="kn-hero-visual">
              <HeroStats publishedCount={publishedCount} lastUpdated={lastUpdated} />
              <KnowledgeGraphStats
                domains={domainsTotal}
                concepts={totalConcepts}
                connections={totalConnections}
              />
              <AgentMarquee />
            </div>
          </div>
        </section>

        <section className="py-12 border-t border-fd-border">
          <h2 className="kn-section-heading">Every collection</h2>
          <p className="text-sm text-fd-muted-foreground mb-6 max-w-2xl">
            Knowledge Base is the deep, browsable reference layer. Everything else here is a
            separate, independent collection with its own kind of content and its own way of
            being browsed.
          </p>
          <div className="kn-pillar-grid">
            {collections.map((collection) => (
              <Link key={collection.href} className="kn-pillar-card" href={collection.href}>
                <span className="kn-pillar-icon">
                  <collection.icon />
                </span>
                <span className="kn-pillar-name">{collection.title}</span>
                <p className="kn-pillar-desc">{collection.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-12">
          <h2 className="kn-section-heading">Most Popular Knowledge Bases 🔥</h2>
          <div className="kn-quickstart-grid">
            {quickstarts.map((q) => (
              <Link key={q.href} className="kn-quickstart-card" href={q.href}>
                <span className="kn-quickstart-name">{q.label}</span>
                <span className="kn-quickstart-desc">{q.description}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="py-12 border-t border-fd-border">
          <h2 className="kn-section-heading">Every domain in Knowledge Base</h2>
          <p className="text-sm text-fd-muted-foreground mb-6 max-w-2xl">
            Knowledge Base is organized by knowledge domain, not by service line. Marketing
            Foundations, Search &amp; AI Visibility, and AI-Augmented Marketing have real published
            coverage today - the rest are scoped and being built out domain by domain.
          </p>
          <div className="kn-pillar-grid">
            {pillars.map((pillar) => (
              <Link key={pillar.slug} className="kn-pillar-card" href={`/docs/${pillar.slug}`}>
                <span className="kn-pillar-icon">
                  <pillar.icon />
                </span>
                <span className="kn-pillar-name">{pillar.title}</span>
                <p className="kn-pillar-desc">{pillar.description}</p>
                <span
                  className={`kn-pillar-count${pillar.live ? ' kn-pillar-count-live' : ''}`}
                >
                  {pillar.live
                    ? `${pillar.topicAreas} topic areas - live`
                    : `${pillar.topicAreas} topic areas planned`}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <footer className="kn-footer">
          <div className="flex items-center gap-2">
            <LogoMark className="h-4 w-4 -translate-y-px" />
            <span>&copy; {new Date().getFullYear()} Kynetiq Labs. All rights reserved.</span>
          </div>
          <nav className="kn-footer-links">
            <a href={`${siteUrl}/privacy`}>Privacy</a>
            <a href={`${siteUrl}/terms`}>Terms</a>
            <Link href="/sitemap.xml">Sitemap</Link>
            <Link href="/llms.txt">LLMS</Link>
          </nav>
        </footer>
      </div>
    </main>
  );
}
