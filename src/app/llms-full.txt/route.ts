import { registry } from '@/lib/content/registry';
import { groupByFirstBreadcrumb } from '@/lib/content/llms-format';

export const revalidate = false;

export async function GET() {
  const providers = registry.filter((provider) => provider.includeInLlms !== false);

  const results = await Promise.allSettled(
    providers.map(async (provider) => {
      const entries = await provider.getEntries();
      const groups = groupByFirstBreadcrumb(entries, provider.title);

      const body = groups
        .map(({ group, entries }) => {
          const pages = entries
            .map((entry) => `# ${entry.title} (${entry.url})\n\n${entry.content}`)
            .join('\n\n');
          return `## ${group}\n\n${pages}`;
        })
        .join('\n\n');

      return `# ${provider.title}\n\n${body}`;
    }),
  );

  const sections = results.flatMap((result, i) => {
    if (result.status === 'rejected') {
      console.error(`Content provider "${providers[i].id}" failed to load, excluding it from llms-full.txt:`, result.reason);
      return [];
    }
    return result.value;
  });

  return new Response(sections.join('\n\n'));
}
