// Peter's closed transactions. Every entry here was announced publicly by Dickson
// Commercial Group (see `source`). Show only entries with `public: true`.
// Street numbers are left out on purpose so these don't read as current listings.

export type DealType = 'office' | 'retail' | 'industrial' | 'land';
export type Zone = 'downtown' | 'meadows' | 'sparks' | 'tric';
export type Role = 'tenant' | 'buyer' | 'seller' | 'landlord';

export interface Deal {
  date: string;            // YYYY-MM (month DCG announced it)
  client: string;          // as DCG published it; "Undisclosed buyer" when DCG didn't name them
  type: DealType;
  use: string;             // short description, e.g. "industrial flex"
  size: string;            // e.g. "2,062 SF" or "2.68 acres"
  place: string;           // building, center, or street name plus area. No street numbers.
  zone?: Zone;             // one of the site's four submarkets, if it falls in one
  kind: 'lease' | 'purchase' | 'sale';
  role: Role;
  with?: string[];         // DCG co-agents
  price?: string;          // purchases and sales only, as DCG published
  source: string;          // DCG announcement
  public: boolean;
}

export const deals: Deal[] = [
  { date: '2026-05', client: 'Undisclosed buyer', type: 'land', use: 'light industrial land', size: '2.68 acres', place: 'Carson Valley Business Park, Minden', kind: 'purchase', role: 'buyer', price: '$425,000', source: 'https://dicksoncg.com/news-archive/dcgs-peter-larsen-represents-the-buyer-in-2-68-ac-minden-industrial-land-purchase/', public: true },
  { date: '2026-02', client: 'Crest View Wealth Group', type: 'office', use: 'office suite', size: '1,021 SF', place: 'Mountain View Corporate Center, Meadowood', kind: 'lease', role: 'tenant', source: 'https://dicksoncg.com/news-archive/dcg-secures-office-lease-for-crest-view-wealth-group-in-meadowood/', public: true },
  { date: '2025-12', client: 'Convergence LLC', type: 'office', use: 'office building', size: '6,340 SF', place: 'Sparks Boulevard, Sparks', zone: 'sparks', kind: 'purchase', role: 'buyer', with: ['Travis Hansen'], price: '$1,625,000', source: 'https://dicksoncg.com/news-archive/dcg-represents-buyer-in-sparks-blvd-office-acquisition/', public: true },
  { date: '2024-07', client: 'CFBR Structural Group', type: 'office', use: 'garden office headquarters', size: '4,793 SF', place: 'Meadow Wood Lane, Meadowood', kind: 'purchase', role: 'buyer', with: ['Dominic Brunetti'], price: '$1,250,000', source: 'https://dicksoncg.com/news-archive/dcg-represents-buyer-cfbr-structural-group-in-4793-sf-meadowood-office/', public: true },
  { date: '2023-10', client: 'Fit Reno', type: 'industrial', use: 'industrial flex space', size: '2,062 SF', place: 'Turn Air Crossing, Airport area', kind: 'lease', role: 'tenant', source: 'https://dicksoncg.com/news-archive/dcg-represents-fit-reno-in-leasing-2062-sf-at-4690-longley-ln-suite-15/', public: true },
  { date: '2023-09', client: 'Creative Edge Dance', type: 'industrial', use: 'industrial flex space', size: '6,528 SF', place: 'Double R Boulevard, South Meadows', zone: 'meadows', kind: 'lease', role: 'tenant', source: 'https://dicksoncg.com/news-archive/dcgs-peter-larsen-represents-creative-edge-dance-in-6528-industrial-flex-lease/', public: true },
  { date: '2023-07', client: 'MMMJerky', type: 'retail', use: 'retail suite', size: '1,440 SF', place: 'Sierra Center, West Sparks', zone: 'sparks', kind: 'lease', role: 'tenant', source: 'https://dicksoncg.com/news-archive/dcgs-peter-larsen-represents-mmmjerky-in-leasing-1440-sf-retail-suite/', public: true },
  { date: '2023-04', client: 'Endless Ink', type: 'retail', use: 'retail suite', size: '1,500 SF', place: 'Thoma Street, MidTown', zone: 'downtown', kind: 'lease', role: 'tenant', source: 'https://dicksoncg.com/news-archive/dcgs-peter-larsen-represents-endless-ink-in-leasing-a-1500-sf-retail-suite/', public: true },
  { date: '2023-01', client: 'Berkich Lucey Law Group', type: 'office', use: 'garden office', size: '4,812 SF', place: 'Maestro Drive, South Meadows', zone: 'meadows', kind: 'purchase', role: 'buyer', with: ['Dominic Brunetti, CCIM', 'Scott Shanks, SIOR'], price: '$1,560,000', source: 'https://dicksoncg.com/news-archive/dcg-represents-law-group-in-4812-sf-office-acquisition/', public: true },
  { date: '2022-08', client: 'Undisclosed buyer', type: 'industrial', use: 'industrial building', size: '13,440 SF', place: 'Glendale Avenue, Sparks industrial area', zone: 'sparks', kind: 'sale', role: 'seller', with: ['Dominic Brunetti, CCIM', 'Scott Shanks, SIOR'], price: '$2,640,000', source: 'https://dicksoncg.com/news-archive/dcg-represented-the-seller-in-13440-sf-sparks-industrial-disposition/', public: true },
  { date: '2022-07', client: 'Hand Up Homes for Youth Northern Nevada', type: 'office', use: 'mixed-use building', size: '6,072 SF', place: 'Yori Avenue, central Reno', kind: 'sale', role: 'seller', with: ['Travis Hansen, SIOR, CCIM'], price: '$915,000', source: 'https://dicksoncg.com/news-archive/dcg-represents-client-in-mixed-use-building-sale-located-in-central-reno-airport-submarket/', public: true },
];

/** Public deals, newest first, optionally filtered. */
export function findDeals(opts: { types?: DealType[]; zone?: Zone; roles?: Role[]; limit?: number } = {}) {
  let list = deals.filter((d) => d.public).sort((a, b) => b.date.localeCompare(a.date));
  if (opts.types) list = list.filter((d) => opts.types!.includes(d.type));
  if (opts.zone) list = list.filter((d) => d.zone === opts.zone);
  if (opts.roles) list = list.filter((d) => opts.roles!.includes(d.role));
  return opts.limit ? list.slice(0, opts.limit) : list;
}
