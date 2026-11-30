// The four Reno–Sparks submarkets shown on the homepage map.
// Each one becomes a page at /submarkets/<slug>/. Keep figures out of this file:
// these pages explain how each area works, and current numbers come from a call.

export interface Submarket {
  slug: string;
  zone: 'downtown' | 'meadows' | 'sparks' | 'tric';
  name: string;
  short: string;            // label on the map panel
  seoTitle: string;         // under 60 characters
  description: string;      // under 155 characters
  cardTitle: string;        // social share card
  h1: string;
  lede: string;
  mapNote: string;          // one line in the homepage map panel
  intro: string[];
  types: { name: string; text: string; href?: string }[];
  access: string[];
  jurisdiction: string[];
  checks: { h: string; text: string }[];
  guides: string[];         // article ids in src/content/insights
  /** Peter's dated first-hand note ("What I'm seeing"). Leave out to hide the section. */
  notes?: SubmarketNote;
}

export interface SubmarketNote {
  updated: string;          // YYYY-MM-DD. Refresh quarterly; the build warns after 6 months.
  paragraphs: string[];     // Peter's observations, in his voice (see VOICE.md)
  takeaway: string;         // one practical point for an owner or tenant here
  link: { label: string; href: string };
  sources?: string;         // required whenever a paragraph uses a number
}

export const submarkets: Submarket[] = [
  {
    slug: 'midtown-downtown-reno',
    zone: 'downtown',
    name: 'MidTown & Downtown Reno',
    short: 'MidTown & Downtown',
    seoTitle: 'Downtown & MidTown Reno Commercial Real Estate',
    description: 'Storefront retail, restaurant, and small office space in Downtown and MidTown Reno: parking, older buildings, zoning, and what to check first.',
    cardTitle: 'Commercial space in Downtown & MidTown Reno',
    h1: 'Downtown and MidTown Reno',
    lede: 'Older buildings, street-front retail, restaurants, and smaller offices along the Truckee River and South Virginia Street. Character is the draw. Parking and building age are the homework.',
    mapNote: 'Storefront retail, restaurants, and smaller office space around the urban core.',
    intro: [
      'Downtown Reno runs along the Truckee River near the I-80 and I-580/US-395 interchange. MidTown follows South Virginia Street south of downtown, with locally owned shops, restaurants, bars, and service businesses in a mix of converted houses, older retail buildings, and newer infill projects.',
      'Spaces here tend to be smaller and more varied than in the suburban submarkets. Two storefronts on the same block can differ a lot in condition, parking, and what it would cost to open the doors.',
    ],
    types: [
      { name: 'Storefront retail and restaurants', text: 'Street-level space where walk-by traffic and neighborhood identity matter as much as drive-by visibility.', href: '/retail-storefronts/' },
      { name: 'Small office and creative space', text: 'Upper floors, converted buildings, and small suites suited to professional and service firms.', href: '/office-space/' },
      { name: 'Older and historic buildings', text: 'Buildings with character that may need system, accessibility, or seismic work when the use changes.' },
    ],
    access: [
      'Close to the I-80 and I-580/US-395 interchange.',
      'RTC’s RAPID Virginia Line bus service runs along Virginia Street between downtown and south Reno.',
      'On-site parking is often limited, shared, or metered. Many businesses rely on street parking and nearby garages.',
    ],
    jurisdiction: [
      'This area is inside the City of Reno. Zoning, business licensing, and building permits run through the City of Reno.',
      'Downtown has its own mixed-use zoning districts, and MidTown sits along a corridor the city has planned for mixed use. Confirm the current zoning district and permitted uses for the specific parcel before relying on a listing description.',
    ],
    checks: [
      { h: 'Parking you can count on', text: 'Find out what is actually available to your customers and staff at your busiest hours, not what is nearby on paper.' },
      { h: 'Change-of-use triggers', text: 'A new use, such as retail to restaurant, can trigger building code upgrades for fire separation, restrooms, accessibility, or occupancy.' },
      { h: 'Building systems and age', text: 'Ask about the roof, HVAC, electrical service, and plumbing. In older buildings, ask what was updated and when.' },
      { h: 'Restaurant infrastructure', text: 'Grease interceptors, hood and exhaust routes, gas service, and ventilation are expensive to add if the space has never had them.' },
      { h: 'Licenses beyond zoning', text: 'Liquor, gaming, and some service uses need separate approvals. Check those before signing.' },
      { h: 'Events and closures', text: 'Downtown and MidTown host street events. Ask how closures affect deliveries, access, and parking.' },
    ],
    guides: ['retail-site-selection-checklist-reno-sparks', 'verify-business-use-zoning-reno', 'compare-commercial-spaces-beyond-asking-rent', 'what-does-nnn-mean-commercial-lease'],
  },
  {
    slug: 'south-meadows',
    zone: 'meadows',
    name: 'South Meadows',
    short: 'South Meadows',
    seoTitle: 'South Meadows Reno Office, Medical & Retail Space',
    description: 'South Meadows and south Reno along I-580: suburban office, medical office, flex, and retail space, with access, zoning, and what to verify.',
    cardTitle: 'Office, medical & retail space in South Meadows',
    h1: 'South Meadows and south Reno',
    lede: 'Newer suburban office, medical, flex, and shopping-center space along the I-580 corridor. Buildings are usually easier to evaluate, but association rules, signage, and parking ratios still decide whether a space works.',
    mapNote: 'Newer office, medical, and retail along the I-580 corridor.',
    intro: [
      'South Meadows covers the business parks and shopping centers along I-580 and US-395 in south Reno, around South Meadows Parkway, Double R Boulevard, and the Damonte Ranch area. Much of it was built from the 1990s on, so most buildings are newer than in the urban core.',
      'It draws medical and professional users, regional and national retailers, and flex and R&D tenants who want surface parking and quick freeway access to the rest of the valley and toward Carson City and Lake Tahoe.',
    ],
    types: [
      { name: 'Suburban and medical office', text: 'Single-story and low-rise office buildings with surface parking, including medical office near the area’s health care facilities.', href: '/office-space/' },
      { name: 'Shopping centers and pads', text: 'Anchored centers, strip retail, and freestanding pads along the main arterials.', href: '/retail-storefronts/' },
      { name: 'Flex and R&D', text: 'Business-park buildings that combine office with light assembly, storage, or lab space.', href: '/flex-warehouse-space/' },
    ],
    access: [
      'I-580/US-395 runs north to downtown Reno and south toward Carson City.',
      'The Mount Rose Highway connects south Reno with Galena and Lake Tahoe.',
      'Most properties have surface parking. Medical and high-traffic uses should still check the parking ratio against their own needs.',
    ],
    jurisdiction: [
      'Most of South Meadows is inside the City of Reno, but some nearby areas are unincorporated Washoe County. Confirm which jurisdiction a parcel is in before you check zoning or permits.',
      'Many business parks and centers here are part of planned developments or have recorded CC&Rs and owners’ associations. These can limit uses, signage, exterior changes, and parking beyond what zoning allows.',
    ],
    checks: [
      { h: 'CC&Rs and association rules', text: 'Read the recorded restrictions for the park or center. They can exclude your use even when zoning allows it.' },
      { h: 'Parking ratio for your use', text: 'Medical and service uses often need more parking than general office. Compare the ratio to your patient or customer volume.' },
      { h: 'Signage rights', text: 'Monument and building signs are often controlled by the landlord or association. Get the sign rights in writing.' },
      { h: 'Medical build-out', text: 'Plumbing in exam rooms, imaging shielding, and accessibility add cost. Ask what the existing space can support.' },
      { h: 'Operating expenses', text: 'In NNN and association-managed properties, ask for actual expense history, not just the estimate.' },
      { h: 'Co-tenancy and competition', text: 'In shopping centers, check the tenant mix, any exclusives, and what the anchor tenant’s lease allows.' },
    ],
    guides: ['compare-commercial-spaces-beyond-asking-rent', 'what-does-nnn-mean-commercial-lease', 'commercial-real-estate-letter-of-intent-explained', 'lease-vs-buy-commercial-space-owner-users'],
  },
  {
    slug: 'sparks-north-valleys',
    zone: 'sparks',
    name: 'Sparks & North Valleys',
    short: 'Sparks & North Valleys',
    seoTitle: 'Sparks & North Valleys Industrial and Retail Space',
    description: 'Flex, warehouse, and neighborhood retail space in Sparks, Spanish Springs, and Reno’s North Valleys: access, jurisdictions, and what to check.',
    cardTitle: 'Flex, industrial & retail in Sparks and the North Valleys',
    h1: 'Sparks and the North Valleys',
    lede: 'Industrial and flex space along I-80 and US-395, plus neighborhood retail in fast-growing residential areas. Three different jurisdictions can apply, so start by confirming which one you are in.',
    mapNote: 'Flex, industrial, and neighborhood retail along I-80 and US-395.',
    intro: [
      'Sparks is its own city, east of Reno along I-80. Its older industrial areas sit close to the freeway and the rail line, with newer retail and residential growth to the north in Spanish Springs and around the Pyramid Highway.',
      'The North Valleys run north of Reno along US-395 through Stead, Lemmon Valley, and Cold Springs. This area has larger industrial and distribution buildings as well as retail that serves the growing neighborhoods around them.',
    ],
    types: [
      { name: 'Flex and small-bay industrial', text: 'Buildings with roll-up doors and a small office area, used by contractors, service companies, and light manufacturers.', href: '/flex-warehouse-space/' },
      { name: 'Warehouse and distribution', text: 'Larger buildings with dock-high loading and truck courts, especially along I-80 in Sparks and US-395 in the North Valleys.', href: '/flex-warehouse-space/' },
      { name: 'Neighborhood retail', text: 'Grocery-anchored centers, pads, and strip retail serving residential growth in Spanish Springs and the North Valleys.', href: '/retail-storefronts/' },
    ],
    access: [
      'I-80 runs through Sparks east toward the Tahoe-Reno Industrial Center and west to downtown Reno.',
      'US-395 runs north through the North Valleys toward Stead and the California line.',
      'The Pyramid Highway serves Spanish Springs, and commute-time traffic on it is worth checking for customer-facing uses.',
    ],
    jurisdiction: [
      'Parcels here can be in the City of Sparks, the City of Reno (which includes much of Stead and parts of the North Valleys), or unincorporated Washoe County. Each has its own zoning code, permits, and business license.',
      'Some low-lying areas carry floodplain designations. Check the FEMA flood map and the local floodplain rules for the specific parcel.',
    ],
    checks: [
      { h: 'Which jurisdiction', text: 'Confirm whether the parcel is in Sparks, Reno, or unincorporated Washoe County before checking zoning or planning a build-out.' },
      { h: 'Loading and truck access', text: 'Match dock-high versus grade-level doors, turning radius, and trailer parking to your actual deliveries.' },
      { h: 'Power and clear height', text: 'Ask for the electrical service size and the clear height under the lowest obstruction, not just the roof peak.' },
      { h: 'Outside storage and yard', text: 'Outdoor storage, fleet parking, and fenced yards are often limited by zoning or the lease. Confirm what is allowed.' },
      { h: 'Floodplain and drainage', text: 'Check flood maps and ask about past drainage issues, especially in lower parts of the valley.' },
      { h: 'Workforce and customer commute', text: 'Map the drive for your employees and customers at the hours they will actually travel.' },
    ],
    guides: ['warehouse-flex-space-requirements-checklist', 'kiley-ranch-sparks-retail-healthcare-property-owners', 'verify-business-use-zoning-reno', 'exit-cap-rates-commercial-property-value-reno'],
    notes: {
      updated: '2026-11-30',
      paragraphs: [
        'There’s a lot happening in north Sparks right now. Renown is building a $140 million, 123,000 SF medical facility near Pyramid Way and Sparks Boulevard. Nearby, Barclay Group is developing Kiley Ranch Marketplace, a roughly 400,000 SF retail center with a planned Smith’s Marketplace, large-format retail, smaller shop buildings, and restaurant pads.',
        'On one hand, new shopping and health care could bring more people into the corridor and keep more spending close to home. On the other, several hundred thousand square feet of new retail means more competition for tenants and customers. A neighborhood center that has done well for years might suddenly be up against newer buildings and national tenants.',
        'I wouldn’t automatically assume all this development means higher rents or values for the older centers along Pyramid Way. But I do think it changes the conversation around tenant mix, access, and positioning. It’s a corridor I’d be paying close attention to over the next couple of years.',
      ],
      takeaway: 'If you own retail in Spanish Springs or north Sparks, look at your upcoming lease expirations and tenant mix against what’s opening nearby before your next renewal conversation.',
      link: { label: 'Read the full Kiley Ranch breakdown', href: '/insights/kiley-ranch-sparks-retail-healthcare-property-owners/' },
      sources: 'Renown Health and Barclay Group development announcements.',
    },
  },
  {
    slug: 'tahoe-reno-industrial-center',
    zone: 'tric',
    name: 'Tahoe-Reno Industrial Center',
    short: 'Tahoe-Reno Industrial Center',
    seoTitle: 'Tahoe-Reno Industrial Center (TRIC) Industrial Space',
    description: 'Large-format industrial, distribution, and manufacturing space at the Tahoe-Reno Industrial Center in Storey County: access, utilities, and checks.',
    cardTitle: 'Industrial space at the Tahoe-Reno Industrial Center',
    h1: 'Tahoe-Reno Industrial Center (TRIC)',
    lede: 'A large industrial park east of Sparks along I-80, in Storey County, built for distribution, manufacturing, and data centers. Utilities, labor, and building specs matter more here than street visibility.',
    mapNote: 'Large-format distribution and industrial space east along I-80.',
    intro: [
      'The Tahoe-Reno Industrial Center sits in McCarran, east of Sparks along I-80, and is reached mainly from the USA Parkway interchange. It is in Storey County, not Washoe County, and it is home to large manufacturing, distribution, and technology operations, including Tesla’s Gigafactory Nevada.',
      'USA Parkway runs south from I-80 through the park to US-50, linking it with the Fernley, Dayton, and Carson City areas.',
    ],
    types: [
      { name: 'Distribution and logistics', text: 'Large buildings with dock-high loading, deep truck courts, and trailer storage near I-80.', href: '/flex-warehouse-space/' },
      { name: 'Manufacturing', text: 'Buildings and land for production that needs heavy power, process water, or specialized permits.', href: '/flex-warehouse-space/' },
      { name: 'Land and build-to-suit', text: 'Development sites for users who need a building designed around their operation.' },
    ],
    access: [
      'I-80 connects the park west to Sparks and Reno and east toward Fernley and Salt Lake City.',
      'USA Parkway links I-80 to US-50 to the south.',
      'Most employees commute from the Reno–Sparks area, Fernley, or the Dayton and Carson City areas. Commute time is a real factor in hiring.',
    ],
    jurisdiction: [
      'TRIC is in Storey County. Zoning, building permits, and business licensing run through Storey County, not Reno, Sparks, or Washoe County.',
      'Much of the park has industrial zoning already in place, which can shorten approvals for many industrial uses. Confirm that your specific use, any hazardous materials, and any air permits fit the parcel before committing.',
    ],
    checks: [
      { h: 'Water and sewer capacity', text: 'Confirm the water and sewer service available to the parcel, especially for manufacturing or process water needs.' },
      { h: 'Power availability', text: 'Ask NV Energy and the landlord about current service, capacity, and the timeline and cost for any upgrade.' },
      { h: 'Building specifications', text: 'Clear height, column spacing, dock doors, trailer stalls, floor slab, and fire sprinkler system should match how you operate.' },
      { h: 'Labor and commute', text: 'Model where your workforce will come from and how long the drive will be, including winter weather on I-80.' },
      { h: 'Permits beyond zoning', text: 'Air quality, hazardous materials, and fire code permits can take longer than the lease negotiation. Start them early.' },
      { h: 'Incentives', text: 'Ask the Nevada Governor’s Office of Economic Development (GOED) whether any state incentive programs fit your project before you sign.' },
    ],
    guides: ['warehouse-flex-space-requirements-checklist', 'exit-cap-rates-commercial-property-value-reno', 'what-is-a-cap-rate-commercial-real-estate', 'lease-vs-buy-commercial-space-owner-users'],
  },
];

/** Submarkets with notes, most recently updated first. */
export const latestNotes = () =>
  submarkets.filter((s) => s.notes).sort((a, b) => b.notes!.updated.localeCompare(a.notes!.updated));

export const submarketByZone = (zone: Submarket['zone']) => submarkets.find((s) => s.zone === zone)!;
