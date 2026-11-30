import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { submarkets } from './src/data/submarkets.ts';

// Submarket pages report the date of Peter's latest note as <lastmod>.
const noteDates = Object.fromEntries(
  submarkets.filter((s) => s.notes).map((s) => [`https://renobusinessproperty.com/submarkets/${s.slug}/`, s.notes.updated]),
);

// Static build for Cloudflare Pages.
// trailingSlash + directory format keep every URL identical to the WordPress site
// (e.g. /property-owners/ and /insights/what-is-a-cap-rate-commercial-real-estate/).
export default defineConfig({
  site: 'https://renobusinessproperty.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/brand-preview/'),
      serialize(item) {
        if (noteDates[item.url]) item.lastmod = new Date(noteDates[item.url]).toISOString();
        return item;
      },
    }),
    mdx(),
  ],
});
