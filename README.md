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
