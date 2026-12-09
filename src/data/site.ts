// Single source for contact and brokerage details used across the site.
export const site = {
  name: 'Reno Business Property',   // site name, used as the tagline under Peter's name
  brand: 'Peter Larsen, CCIM',       // leads the brand everywhere (prompt 3, option B)
  url: 'https://renobusinessproperty.com',
  agent: 'Peter Larsen, CCIM',
  title: 'Commercial Real Estate Advisor',
  license: 'Nevada license S.195204',
  phone: '(775) 762-5179',
  phoneHref: 'tel:+17757625179',
  email: 'plarsen@dicksoncg.com',
  brokerage: 'Dickson Commercial Group',
  brokerageUrl: 'https://dicksoncg.com',
  // Peter's profiles elsewhere. Used for visible links and the schema `sameAs` list.
  // Add the Google Business Profile and the CCIM chapter board page once available.
  profiles: {
    linkedin: 'https://www.linkedin.com/in/peter-larsen-cre-mba-20a195393/',
    dcg: 'https://dicksoncg.com/team-members/peter-larsen/',
  },
  address: '6140 Plumas St., Suite 100, Reno, NV 89519',
  gaId: 'G-B7Z8JLHR7Z', // Google Analytics 4 measurement ID
};

export const nav = [
  { label: 'Property owners', href: '/property-owners/', children: [
    { label: 'Commercial property values', href: '/commercial-property-values/' },
  ] },
  { label: 'Tenants & buyers', href: '/tenants-buyers/' },
  { label: 'Property types', children: [
    { label: 'Retail & storefronts', href: '/retail-storefronts/' },
    { label: 'Flex & warehouse space', href: '/flex-warehouse-space/' },
    { label: 'Office space', href: '/office-space/' },
  ] },
  { label: 'Listings', href: '/listings/' },
  { label: 'Market insights', href: '/market-insights/' },
  { label: 'About & contact', href: '/about-contact/' },
];

export const topics = [
  { id: 'market-updates', label: 'Market updates', blurb: 'What changed in the Reno and Sparks market, with sources.' },
  { id: 'leasing', label: 'Leasing & business space', blurb: 'Compare locations, occupancy costs, and lease terms.' },
  { id: 'ownership', label: 'Property ownership', blurb: 'Value, renewals, improvements, and timing for owners.' },
  { id: 'retail-industrial', label: 'Retail & flex', blurb: 'Check whether the space fits the operation.' },
] as const;

/** A "send me your requirements" email with a short template, so the first email has what
 *  Peter needs and says which page it came from (lets him record the lead source). */
export function requirementMail(what: string, page: string) {
  const subject = `${what[0].toUpperCase()}${what.slice(1)} requirement`;
  const body = [
    'Hi Peter,',
    '',
    `I'm looking for ${what} in Northern Nevada.`,
    '',
    'Area or submarket:',
    'Size (square feet, or number of people):',
    'Lease or buy:',
    'Budget:',
    'Timing:',
    'How I will use the space:',
    '',
    `(Sent from renobusinessproperty.com${page})`,
  ].join('\n');
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
