// Builds a 1200x630 social share card for every page at /og/<slug>.png.
// Runs at build time only; nothing here ships to the browser.
import type { APIRoute, GetStaticPaths } from 'astro';
import fs from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { pages, ogSlug } from '../../data/pages';
import { submarkets } from '../../data/submarkets';
import { allArticles } from '../../lib/articles';

// Paths are relative to the project root, where `npm run build` runs.
const root = process.cwd();
const font = (w: number) =>
  fs.readFile(path.join(root, `node_modules/@fontsource/overpass/files/overpass-latin-${w}-normal.woff`));
const asset = (name: string) => path.join(root, 'src/assets/images', name);

export const getStaticPaths = (async () => {
  const list: { slug: string; title: string; kicker: string; image?: string }[] = [];
  for (const [path, p] of Object.entries(pages)) list.push({ slug: ogSlug(path), title: p.card, kicker: 'Reno Business Property', image: p.image });
  for (const s of submarkets) list.push({ slug: `submarkets/${s.slug}`, title: s.cardTitle, kicker: 'Reno–Sparks submarkets', image: undefined });
  for (const a of await allArticles()) list.push({ slug: `insights/${a.id}`, title: a.data.title, kicker: 'Market insights', image: undefined });
  return list.map((p) => ({ params: { slug: p.slug }, props: p }));
}) satisfies GetStaticPaths;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (Node | string)[]): Node =>
  ({ type, props: { style, children: children.length === 1 ? children[0] : children } });

export const GET: APIRoute = async ({ props }) => {
  const { title, kicker, image } = props as { title: string; kicker: string; image?: string };
  const [f400, f700, f800] = await Promise.all([font(400), font(700), font(800)]);
  const logo = (await sharp(await fs.readFile(asset('dcg-logo-white.png'))).resize({ height: 120 }).png().toBuffer()).toString('base64');
  const photo = image
    ? (await sharp(await fs.readFile(asset(image))).resize(470, 630, { fit: 'cover', position: image.includes('headshot') ? 'north' : 'centre' }).jpeg({ quality: 82 }).toBuffer()).toString('base64')
    : null;

  const size = title.length > 70 ? 50 : title.length > 45 ? 60 : 70;
  const left = h('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1, padding: '64px 64px 56px' },
    h('div', { display: 'flex', flexDirection: 'column' },
      h('div', { display: 'flex', fontSize: 24, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#8fd3f0', marginBottom: 28 }, kicker),
      h('div', { display: 'flex', fontSize: size, fontWeight: 800, lineHeight: 1.08, color: '#ffffff', letterSpacing: -1 }, title),
    ),
    h('div', { display: 'flex', alignItems: 'center' },
      { type: 'img', props: { src: `data:image/png;base64,${logo}`, height: 60, style: { marginRight: 22 } } },
      h('div', { display: 'flex', flexDirection: 'column' },
        h('div', { display: 'flex', fontSize: 28, fontWeight: 800, color: '#ffffff' }, 'Peter Larsen, CCIM'),
        h('div', { display: 'flex', fontSize: 22, fontWeight: 700, color: '#ffffff' }, 'Dickson Commercial Group'),
        h('div', { display: 'flex', fontSize: 20, fontWeight: 400, color: '#b9c7d4' }, 'Nevada license S.195204 · renobusinessproperty.com'),
      ),
    ),
  );
  const right = photo
    ? { type: 'img', props: { src: `data:image/jpeg;base64,${photo}`, width: 470, height: 630, style: { objectFit: 'cover' } } }
    : h('div', { display: 'flex', width: 300, height: 630, position: 'relative', background: '#105284' },
        h('div', { position: 'absolute', left: 0, right: 0, top: 360, height: 14, background: '#ffffff', opacity: 0.9 }),
        h('div', { position: 'absolute', top: 0, bottom: 0, left: 120, width: 14, background: '#ffffff', opacity: 0.9 }),
        h('div', { position: 'absolute', top: 340, left: 100, width: 54, height: 54, borderRadius: 9999, background: '#009bd2', border: '8px solid #ffffff' }),
      );

  const svg = await satori(
    h('div', { display: 'flex', width: 1200, height: 630, background: '#082942', fontFamily: 'Overpass', borderTop: '12px solid #009bd2' }, left, right as Node),
    { width: 1200, height: 630, fonts: [
      { name: 'Overpass', data: f400, weight: 400, style: 'normal' },
      { name: 'Overpass', data: f700, weight: 700, style: 'normal' },
      { name: 'Overpass', data: f800, weight: 800, style: 'normal' },
    ] },
  );
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
