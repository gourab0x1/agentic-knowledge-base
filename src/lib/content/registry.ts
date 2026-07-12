/**
 * The single source of truth for every cross-cutting content system.
 * See README.md - no consumer of this file may import Fumadocs directly.
 */

import { docsProvider } from './adapters/docs.adapter';
import { essaysProvider } from './adapters/essays.adapter';
import type { ContentProvider } from './types';

export const registry: ContentProvider[] = [docsProvider, essaysProvider];
