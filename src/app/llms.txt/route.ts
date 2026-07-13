import { registry } from '@/lib/content/registry';
import { groupByFirstBreadcrumb } from '@/lib/content/llms-format';
import { LLMS_INTRO, LLMS_PLATFORM_COVERAGE, LLMS_COLLECTIONS, LLMS_KNOWLEDGE_RELATIONSHIPS } from '@/lib/content/llms-intro';

export const revalidate = false;

export async function GET() {
  const providers = registry.filter((provider) => provider.includeInLlms !== false);

  const results = await Promise.allSettled(
    providers.map(async (provider) => {
      const entries = await provider.getEntries();
      const groups = groupByFirstBreadcrumb(entries, provider.title);

      const body = groups
        .map(({ group, entries }) => {
          const items = entries
            .map((entry) => `- [${entry.title}](${entry.url})${entry.description ? `: ${entry.description}` : ''}`)
            .join('\n');
          return `### ${group}\n\n${items}`;
        })
        .join('\n\n');

      return `## ${provider.title}\n\n${body}`;
    }),
  );

  const sections = results.flatMap((result, i) => {
    if (result.status === 'rejected') {
      console.error(`Content provider "${providers[i].id}" failed to load, excluding it from llms.txt:`, result.reason);
      return [];
    }
    return result.value;
  });

  return new Response(
    [LLMS_INTRO, LLMS_PLATFORM_COVERAGE, LLMS_COLLECTIONS, LLMS_KNOWLEDGE_RELATIONSHIPS, ...sections].join('\n\n'),
  );
}
