# renobusinessproperty.com

Static site built with [Astro](https://astro.build), hosted on Cloudflare Pages.

## Publishing a new article

1. Add a Markdown file to `src/content/insights/`. The file name becomes the URL:
   `my-new-guide.md` -> `/insights/my-new-guide/`
2. Start it with this header:

   ```
   ---
   title: "Headline as it appears on the page"
   seoTitle: "Shorter title for Google"          # optional; 60 characters max, no site name
   description: "One or two sentences for search results."   # 155 characters max
   summary: "One line shown in article lists."
   date: 2026-12-01                             # the actual publish date
   topics: [market-updates, ownership]   # any of: market-updates, ownership, leasing, retail-industrial
   image: "my-new-guide.jpg"                    # optional featured image in src/assets/images/
   imageAlt: "What the image shows"             # required when image is set
   imageCaption: "Caption"                      # optional
   draft: false
   ---
   ```
3. Commit and push. Cloudflare rebuilds and publishes in about a minute.

Each article gets a social share image and an `llms.txt` entry automatically.
" | Peter Larsen, CCIM" is added to the page title when it fits in 60 characters.

### Article check (runs before every build)

`npm run build` first runs `scripts/check-articles.mjs`. If an article breaks a rule
below, the build stops, Cloudflare doesn't deploy, and the log names the file, line,
problem, and fix. Run it on its own with `npm run check:articles`.

- **Errors (stop the deploy):** SEO title over 60 characters; description over 155;
  missing title, description, date, or topics; an invalid date or topic; a featured
  or inline image without alt text, or an image file that doesn't exist; em dashes;
  an H1 inside the article body; no educational disclaimer; a link to a page that
  doesn't exist; "CCIM, MBA"; "I-80 corridor"; "plain-English"; "in today's
  market"; "Whether you're…"; unlock, empower, streamline, seamless, robust.
- **Warnings (printed only):** words that are fine in some uses (navigate,
  landscape, leverage as a verb), "not just X, but Y", "talk through" / "work
  through", exclamation points, no "Related guides" section, no summary, a future
  date, and the site name inside seoTitle.

Issues already present in older articles on 2026-12-10 are listed in
`scripts/article-baseline.json` and skipped, so they never block a deploy. A new
issue, even in an old article, still fails. If you fix an old issue, the check tells
you which baseline line to delete. Don't add new articles to the baseline.

Tests for the check: `npm run test:articles`.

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
