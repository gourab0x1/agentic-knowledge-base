import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { Tabs, Tab } from 'fumadocs-ui/components/tabs';
import { Steps, Step } from 'fumadocs-ui/components/steps';
import { Files, Folder, File } from 'fumadocs-ui/components/files';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { TypeTable } from 'fumadocs-ui/components/type-table';
import { Banner } from 'fumadocs-ui/components/banner';
import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import { StatBlock } from '@/components/stat-block';
import { Rating } from '@/components/rating';
import { Funnel, Quadrant } from '@/components/diagrams';
import { Mermaid } from '@/components/mermaid';

// fumadocs-ui ships these components, but defaultMdxComponents (the base
// spread below) only wires up CodeBlock/Card/Cards/table/headings/Callout -
// confirmed by reading fumadocs-ui/dist/mdx.js directly. Registering the
// rest here makes them usable in every .mdx file with no per-file import,
// the same way Card/Cards already work.
const richComponents = {
  Tabs,
  Tab,
  Steps,
  Step,
  Files,
  Folder,
  File,
  Accordion,
  Accordions,
  TypeTable,
  Banner,
  ImageZoom,
  StatBlock,
  Rating,
  Funnel,
  Quadrant,
  Mermaid,
};

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ...richComponents,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
