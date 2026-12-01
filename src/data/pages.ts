// Short names for breadcrumbs and the text on each page's social share card.
// `image` is a file in src/assets/images used on the share card.
export interface PageMeta { name: string; card: string; image?: string }

export const pages: Record<string, PageMeta> = {
  '/': { name: 'Home', card: 'Commercial real estate decisions in Reno & Sparks' },
  '/property-owners/': { name: 'Property owners', card: 'Sell, hold, or renew? Start with the numbers.', image: 'rbp-property-owners.jpg' },
  '/commercial-property-values/': { name: 'Property values & investing', card: 'What is a Reno commercial property worth?' },
  '/tenants-buyers/': { name: 'Tenants & buyers', card: 'Find space that fits the way you work.', image: 'rbp-tenants-buyers.jpg' },
  '/retail-storefronts/': { name: 'Retail & storefronts', card: 'A storefront has to work at street level.', image: 'rbp-retail-storefronts.jpg' },
  '/flex-warehouse-space/': { name: 'Flex & warehouse space', card: 'Flex and warehouse space in Reno & Sparks', image: 'rbp-flex-warehouse.jpg' },
  '/office-space/': { name: 'Office space', card: 'Office space in Reno & Sparks', image: 'rbp-office.jpg' },
  '/listings/': { name: 'Listings', card: 'Current listings for lease and sale' },
  '/market-insights/': { name: 'Market insights', card: 'Reno commercial real estate guides & market notes', image: 'rbp-market-insights.jpg' },
  '/about-contact/': { name: 'About & contact', card: 'Peter Larsen, CCIM · Dickson Commercial Group', image: 'peter-larsen-headshot.jpg' },
  '/privacy-policy/': { name: 'Privacy policy', card: 'Privacy policy' },
};

/** "/insights/foo/" -> "insights/foo", "/" -> "home". Used for /og/<slug>.png */
export const ogSlug = (path: string) => path.replace(/^\/|\/$/g, '') || 'home';
