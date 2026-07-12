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
  type LucideIcon,
} from 'lucide-react';
import { LogoMark } from '@/components/logo';
import { HeroStats } from '@/components/hero-stats';
import { AgentMarquee } from '@/components/agent-marquee';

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
    description: 'The core concepts, frameworks, and vocabulary that every other pillar builds on.',
    topicAreas: 3,
    live: false,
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
    slug: '8-seo-search-discovery',
    title: 'SEO & Search Discovery',
    description: 'Traditional and AI-era search visibility - from crawl budget to knowledge graph presence.',
    topicAreas: 10,
    live: true,
    icon: Search,
  },
  {
    slug: '9-ai-intelligent-marketing',
    title: 'AI & Intelligent Marketing',
    description: 'The technical foundations of LLMs, agents, and retrieval - for marketers building with AI, not just prompting it.',
    topicAreas: 8,
    live: true,
    icon: Bot,
  },
  {
    slug: '10-search-intelligence',
    title: 'Search Intelligence (AEO/GEO)',
    description: 'Getting cited and recommended by ChatGPT, Claude, Gemini, and Perplexity - the newest, fastest-moving pillar here.',
    topicAreas: 4,
    live: true,
    icon: Sparkles,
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
  {
    slug: '17-resources-reference',
    title: 'Resources & Reference',
    description: 'Templates, playbooks, benchmarks, and definitions - the reusable reference layer across every pillar.',
    topicAreas: 11,
    live: false,
    icon: Library,
  },
];

const quickstarts = [
  {
    label: 'SEO & Search Discovery',
    description: 'Technical, semantic, entity & programmatic SEO',
    href: '/docs/8-seo-search-discovery/seo-fundamentals',
  },
  {
    label: 'AI & Intelligent Marketing',
    description: 'LLMs, agents, RAG, and automation',
    href: '/docs/9-ai-intelligent-marketing/ai-fundamentals',
  },
  {
    label: 'Search Intelligence',
    description: 'Answer & generative engine optimization',
    href: '/docs/10-search-intelligence/aeo',
  },
  {
    label: 'Browse the full library',
    description: 'All 17 pillars, organized by knowledge domain',
    href: '/docs',
  },
];

const totalPlanned = pillars.reduce((sum, p) => sum + p.topicAreas, 0);
const totalLive = pillars.filter((p) => p.live).reduce((sum, p) => sum + p.topicAreas, 0);

export default function HomePage() {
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
                A structured, interconnected knowledge base covering SEO, GEO, AEO, GTM, and AI agents - built
                like developer documentation, not a blog. Every page is a node in a larger knowledge graph,
                cross-linked by design so you always know what to read next.
              </p>
              <div className="kn-hero-actions">
                <Link className="kn-btn kn-btn-primary" href="/docs/8-seo-search-discovery/seo-fundamentals">
                  Start with SEO Fundamentals
                </Link>
                <Link className="kn-btn kn-btn-secondary" href="/docs/9-ai-intelligent-marketing/ai-fundamentals">
                  Explore AI &amp; Agents
                </Link>
              </div>
              <div className="kn-stats">
                <div>
                  <div className="kn-stat-number">17</div>
                  <div className="kn-stat-label">Pillars</div>
                </div>
                <div>
                  <div className="kn-stat-number">{totalPlanned}</div>
                  <div className="kn-stat-label">Topic areas planned</div>
                </div>
                <div>
                  <div className="kn-stat-number">{totalLive}</div>
                  <div className="kn-stat-label">Live today</div>
                </div>
                <div>
                  <div className="kn-stat-number">100%</div>
                  <div className="kn-stat-label">Free, forever</div>
                </div>
              </div>
            </div>
            <div className="kn-hero-visual">
              <HeroStats />
              <AgentMarquee />
            </div>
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
          <h2 className="kn-section-heading">Every pillar</h2>
          <p className="text-sm text-fd-muted-foreground mb-6 max-w-2xl">
            The library is organized by knowledge domain, not by service line. SEO &amp; Search Discovery, AI
            &amp; Intelligent Marketing, and Search Intelligence have full topic coverage today - the rest
            are scoped and being built out pillar by pillar.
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
            <LogoMark className="h-4 w-4" />
            <span>&copy; {new Date().getFullYear()} Kynetiq Labs. All rights reserved.</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
