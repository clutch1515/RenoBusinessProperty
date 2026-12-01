// Peter's active listings. Only listings where Peter is a listing agent (approved by
// DCG's managing broker, Nov 2026). The full listing, photos, and flyer stay on DCG's
// LoopLink page; this site links to it.
//
// KEEP IT ACCURATE: update `verified` whenever you confirm a listing is still current.
// A listing is hidden automatically when its status isn't active/under contract, or
// when `verified` is more than 30 days old. The build prints a warning for each one.

import type { ArtName } from '../components/Art.astro';
import type { Zone } from './deals';

export type ListingType = 'retail' | 'office' | 'industrial' | 'flex' | 'land';
export type ListingStatus = 'active' | 'under contract' | 'leased' | 'sold';

export interface Listing {
  id: string;               // short unique id, used for anchors
  name: string;             // property or center name as marketed
  address: string;          // as marketed publicly on the DCG listing
  city: string;
  zone?: Zone;              // one of the site's four submarkets, if it falls in one
  type: ListingType;
  kind: 'lease' | 'sale';
  size: string;             // e.g. "807 SF" or "4,954–10,642 SF"
  price: string;            // rate or price as marketed, e.g. "$44.52/SF/yr NNN" or "Upon request"
  highlights: string[];     // 2–3 short facts
  with?: string[];          // co-listing agents
  url: string;              // full listing on DCG's LoopLink
  art: ArtName;             // line illustration (no listing photos on this site)
  status: ListingStatus;
  verified: string;         // YYYY-MM-DD, the last date Peter confirmed it's current
}

export const listings: Listing[] = [
  {
    id: 'prater-way',
    name: 'Prater Way retail with yard',
    address: '1953½ Prater Way',
    city: 'Sparks',
    zone: 'sparks',
    type: 'retail',
    kind: 'lease',
    size: '807 SF',
    price: '$44.52/SF/yr NNN',
    highlights: ['Small office plus three garage spaces', 'Gated yard, about 73 × 35 ft', 'Quick access to I-80 and I-580'],
    url: 'https://looplink.dicksoncg.com/Listing/1953-1-2-Prater-Way-Sparks-NV/36093491/',
    art: 'retail',
    status: 'active',
    verified: '2026-11-30',
  },
  {
    id: 'pioneer-crossing',
    name: 'Pioneer Crossing Center',
    address: '11 N Main St',
    city: 'Yerington',
    type: 'retail',
    kind: 'lease',
    size: '4,954–10,642 SF',
    price: 'Rate upon request',
    highlights: ['Two spaces that can be combined or divided', 'Fully built out and available now', 'Attached to Pioneer Crossing Casino (no gaming use in the space)'],
    with: ['Travis Hansen, SIOR, CCIM'],
    url: 'https://looplink.dicksoncg.com/Listing/11-N-Main-St-Yerington-NV/31577675/',
    art: 'retail',
    status: 'active',
    verified: '2026-11-30',
  },
];

const DAY = 1000 * 60 * 60 * 24;

/** Date (YYYY-MM-DD) after which a listing is stale. Also checked in the browser, so a
 *  stale listing disappears even if the site hasn't been rebuilt. */
export const expiresOn = (l: Listing) => new Date(new Date(`${l.verified}T12:00:00Z`).getTime() + 30 * DAY).toISOString().slice(0, 10);
const isCurrent = (l: Listing, now = Date.now()) =>
  (l.status === 'active' || l.status === 'under contract') && now - new Date(`${l.verified}T12:00:00Z`).getTime() <= 30 * DAY;

let warned = false;
/** Listings safe to show right now. Prints one build warning per hidden listing. */
export function activeListings(opts: { types?: ListingType[]; zone?: Zone } = {}) {
  if (!warned) {
    warned = true;
    for (const l of listings) {
      if (!isCurrent(l)) console.warn(`[listings] Hidden: "${l.name}" (status: ${l.status}, last verified ${l.verified}). Confirm it and update \`verified\`, or remove it.`);
    }
  }
  let list = listings.filter((l) => isCurrent(l));
  if (opts.types) list = list.filter((l) => opts.types!.includes(l.type));
  if (opts.zone) list = list.filter((l) => l.zone === opts.zone);
  return list;
}
