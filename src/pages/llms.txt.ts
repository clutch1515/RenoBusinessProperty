// /llms.txt: a plain-text guide to the site for AI assistants and search tools.
// Built from the same data as the pages, so new articles appear automatically.
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { pages } from '../data/pages';
import { submarkets } from '../data/submarkets';
import { allArticles } from '../lib/articles';

export const GET: APIRoute = async () => {
  const u = (p: string) => new URL(p, site.url).href;
  const articles = await allArticles();
  const lines = [
    `# ${site.brand} | ${site.name}`,
    '',
    `> Commercial real estate guidance for Reno and Sparks, Nevada, from ${site.agent}, ${site.title.toLowerCase()} with ${site.brokerage}. Covers property owners, tenants and business buyers, and investors, across retail, flex and warehouse, and office property.`,
    '',
    `Contact: ${site.phone}, ${site.email}. Office: ${site.address}. ${site.license}.`,
    `Profiles: LinkedIn ${site.profiles.linkedin} · Dickson Commercial Group ${site.profiles.dcg}`,
    'Content is educational and is not legal, tax, or appraisal advice. Example figures in articles are hypothetical unless a source is cited.',
    '',
    '## Main pages',
    ...Object.entries(pages)
      .filter(([p]) => p !== '/privacy-policy/')
      .map(([p, m]) => `- [${m.name}](${u(p)}): ${m.card}`),
    '',
    '## Submarkets',
    ...submarkets.map((s) => `- [${s.name}](${u(`/submarkets/${s.slug}/`)}): ${s.description}`),
    '',
    '## Guides and market notes',
    ...articles.map((a) => `- [${a.data.title}](${u(`/insights/${a.id}/`)}): ${a.data.description}`),
    '',
    '## Optional',
    `- [Privacy policy](${u('/privacy-policy/')})`,
    `- [Sitemap](${u('/sitemap-index.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
