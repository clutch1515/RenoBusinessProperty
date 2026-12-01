# renobusinessproperty.com

Static site built with [Astro](https://astro.build), hosted on Cloudflare Pages.

## Publishing a new article

1. Add a Markdown file to `src/content/insights/`. The file name becomes the URL:
   `my-new-guide.md` -> `/insights/my-new-guide/`
2. Start it with this header:

   ```
   ---
   title: "Headline as it appears on the page"
   seoTitle: "Shorter title for Google | Reno Business Property"   # optional
   description: "One or two sentences for search results."
   summary: "One line shown in article lists."                    # optional
   date: 2026-12-01
   topics: [market-updates, ownership]   # any of: market-updates, ownership, leasing, retail-industrial
   draft: false
   ---
   ```
3. Commit and push. Cloudflare rebuilds and publishes in about a minute.

Each article gets a social share image and an `llms.txt` entry automatically.
Titles over 60 characters drop the " | Reno Business Property" suffix on their own.

## Listings

Peter's active listings live in `src/data/listings.ts` and show on `/listings/`,
the matching property-type page, and the matching submarket page. Each card links to
the full listing on DCG's LoopLink (looplink.dicksoncg.com).

- **Add one:** copy an entry, then fill in the name, address, size, price, 2–3 highlights, the LoopLink URL, `status: 'active'`, and today's date in `verified`.
- **Confirm one:** update `verified` to today's date. Do this at least every 30 days.
- **Retire one:** set `status` to `'leased'` or `'sold'` (it hides right away), then add the deal to `src/data/deals.ts` if DCG announces it.
- A listing is hidden automatically, with a build warning, if it isn't active/under contract or if `verified` is more than 30 days old.
- Only Peter's own listings (DCG broker approval, Nov 2026). Credit co-listing agents in `with`.

## Updating a submarket note ("What I'm seeing")

Each area page can show a short, dated note from Peter. Edit the `notes` block for
that area in `src/data/submarkets.ts`:

- `updated`: today's date (YYYY-MM-DD). This shows on the page, in search data, and in the sitemap.
- `paragraphs`: 100–180 words in Peter's voice (see `VOICE.md`). Any number needs a source.
- `takeaway` and `link`: one practical point and the guide it points to.
- `sources`: list the sources whenever a paragraph uses a number.

Refresh each note about once a quarter. The build prints a warning when a note is
more than 6 months old. Delete the `notes` block to hide the section.

## Where things live

- Colors and fonts: `src/styles/global.css` (the `--color-*` tokens at the top)
- Contact details: `src/data/site.ts`
- FAQ answers: `src/data/faqs.ts`
- Submarket pages and the homepage map: `src/data/submarkets.ts`
- Testimonials: `src/data/testimonials.ts` (the section stays hidden while the list is empty)
- Voice and tone for all copy: `VOICE.md`
- Calculators: `src/components/tools/`. The two articles that embed them are `.mdx` files.

## Images

Put photos in `src/assets/images/` and reference them by file name. They are
resized and converted to modern formats automatically at build time.

## Local preview

```
npm install
npm run dev
```

## Cloudflare Pages settings

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION` = `22`
