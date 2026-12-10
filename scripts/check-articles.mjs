#!/usr/bin/env node
// Checks Market Insights articles (src/content/insights/*.md, *.mdx) against the
// site's SEO and editorial rules. Runs before every `npm run build`, so a
// failing check stops the Cloudflare deploy. No dependencies: Node built-ins only.
//
//   npm run check:articles                 check every article
//   node scripts/check-articles.mjs --dir <folder>   check another folder (tests)
//   node scripts/check-articles.mjs --update-baseline
//
// Errors fail the build. Warnings are printed and never fail it.
// Issues that already existed in published articles are listed in
// scripts/article-baseline.json and are skipped, so old articles never block a
// deploy. Any NEW issue, including one added to an old article, still fails.
// Don't add a new article's issues to the baseline: fix the article.

import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const args = process.argv.slice(2);
const argVal = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const dir = path.resolve(root, argVal('--dir') ?? 'src/content/insights');
const baselineFile = path.resolve(root, argVal('--baseline') ?? 'scripts/article-baseline.json');
const updateBaseline = args.includes('--update-baseline');
const noBaseline = args.includes('--no-baseline');
const rel = (f) => path.relative(root, f) || f;

const MAX_TITLE = 60;
const MAX_DESCRIPTION = 155;

// Topics come straight from the content schema, so the two can't drift apart.
const topics = (() => {
  const src = fs.readFileSync(path.join(root, 'src/content.config.ts'), 'utf8');
  const m = src.match(/z\.enum\(\[([^\]]+)\]\)/);
  return m ? [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]) : [];
})();

// Pages an article may link to: real routes in src/pages, every article, every
// submarket, and files in public/.
const routes = (() => {
  const set = new Set(['/']);
  for (const f of fs.readdirSync(path.join(root, 'src/pages'))) {
    const m = f.match(/^([a-z0-9-]+)\.(astro|md)$/);
    if (m && m[1] !== 'index' && m[1] !== '404') set.add(`/${m[1]}/`);
  }
  for (const f of fs.readdirSync(path.join(root, 'src/content/insights'))) {
    const m = f.match(/^(.+)\.mdx?$/);
    if (m) set.add(`/insights/${m[1]}/`);
  }
  if (dir !== path.join(root, 'src/content/insights') && fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) { const m = f.match(/^(.+)\.mdx?$/); if (m) set.add(`/insights/${m[1]}/`); }
  }
  const subs = fs.readFileSync(path.join(root, 'src/data/submarkets.ts'), 'utf8');
  for (const m of subs.matchAll(/slug:\s*'([^']+)'/g)) set.add(`/submarkets/${m[1]}/`);
  return set;
})();

// Wording rules from VOICE.md and claude/site-notes.md. Errors are phrases that
// are almost never right on this site; warnings have legitimate uses
// ("negotiating leverage", "landscaped lot"), so a person decides.
const phraseRules = [
  { level: 'error', re: /—|&mdash;/g, rule: 'em-dash', msg: 'em dash', fix: 'Use a period, comma, or colon instead (voice guide).' },
  { level: 'error', re: /\bCCIM,\s*MBA\b/g, rule: 'name-format', msg: '"CCIM, MBA"', fix: 'Use "Peter Larsen, CCIM". The MBA goes in credentials only.' },
  { level: 'error', re: /\bI-80 corridor\b/gi, rule: 'region', msg: '"I-80 corridor"', fix: 'Say "Northern Nevada".' },
  { level: 'error', re: /\bplain[- ]English\b/gi, rule: 'banned-phrase', msg: '"plain-English"', fix: 'Retired stock phrase (voice guide). Cut it.' },
  { level: 'error', re: /\bin today[’']s (?:market|landscape|environment)\b/gi, rule: 'banned-phrase', msg: '"in today\'s market"', fix: 'Banned phrase (voice guide). Name the actual period or data.' },
  { level: 'error', re: /\bwhether you[’']re\b/gi, rule: 'banned-phrase', msg: '"Whether you\'re…"', fix: 'Banned pattern (voice guide). Try "If you\'re…".' },
  { level: 'error', re: /\b(?:unlock(?:s|ed|ing)?|empower(?:s|ed|ing)?|streamlin(?:e|es|ed|ing)|seamless(?:ly)?|robust)\b/gi, rule: 'banned-word', msg: 'banned word', fix: 'Not Peter\'s vocabulary (voice guide). Say what actually happens.' },
  { level: 'warn', re: /\bnavigat(?:e|es|ed|ing)\b/gi, rule: 'banned-word', msg: '"navigate"', fix: 'Banned when figurative ("navigate the market"). Fine if literal.' },
  { level: 'warn', re: /\blandscape\b/gi, rule: 'banned-word', msg: '"landscape"', fix: 'Banned when figurative ("competitive landscape"). Fine for landscaping.' },
  { level: 'warn', re: /\bleverag(?:e|es|ed|ing) (?:the|your|our|this|these|its|their|a|an)\b/gi, rule: 'banned-word', msg: '"leverage" as a verb', fix: 'Use "use". Leverage as a noun (financing, negotiating) is fine.' },
  { level: 'warn', re: /\bnot just\b[^.?!\n]{1,60}\bbut\b/gi, rule: 'banned-pattern', msg: '"not just X, but Y"', fix: 'Banned pattern (voice guide). Say the point directly.' },
  { level: 'warn', re: /\b(?:talk|work) through\b/gi, rule: 'stock-phrase', msg: 'retired stock phrase', fix: 'Voice guide retires "talk through" / "work through".' },
  { level: 'warn', re: /[A-Za-z0-9)]!(?=\s|$)/g, rule: 'exclamation', msg: 'exclamation point', fix: 'Avoid except in a holiday or congratulations line (voice guide).' },
];

// Minimal front matter reader: `key: value`, quoted strings, [a, b] arrays,
// and `- item` lists. Enough for this site's articles.
function parse(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return null;
  const data = {}; const lines = m[1].split(/\r?\n/); let listKey = null;
  for (const line of lines) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) { data[listKey].push(unquote(item[1])); continue; }
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) continue;
    let [, key, raw] = kv; raw = raw.trim();
    listKey = null;
    if (raw === '') { data[key] = []; listKey = key; continue; }
    if (raw.startsWith('[')) { data[key] = raw.replace(/\s+#.*$/, '').slice(1, -1).split(',').map((s) => unquote(s.trim())).filter(Boolean); continue; }
    data[key] = /^["']/.test(raw) ? unquote(raw) : raw.replace(/\s+#.*$/, '');
  }
  const fmLines = m[0].split(/\r?\n/).length - 1;
  return { data, body: text.slice(m[0].length), bodyStart: fmLines + 1 };
}
function unquote(s) {
  s = s.trim();
  const q = s[0];
  if ((q === '"' || q === "'") && s.endsWith(q) && s.length >= 2) return s.slice(1, -1).replace(/\\"/g, '"');
  return s;
}

function checkFile(file) {
  const issues = [];
  const add = (level, rule, line, msg, fix, key = msg) => issues.push({ level, rule, line, msg, fix, key: `${rule}:${key}` });
  const text = fs.readFileSync(file, 'utf8');
  const fm = parse(text);
  if (!fm) { add('error', 'front-matter', 1, 'No front matter block (--- ... ---) at the top of the file.', 'Start the file with the article header (see README).'); return issues; }
  const d = fm.data;
  const lineOf = (key) => text.split(/\r?\n/).findIndex((l) => l.startsWith(`${key}:`)) + 1 || 1;

  // Required metadata
  for (const key of ['title', 'description', 'date']) {
    if (!d[key] || (typeof d[key] === 'string' && !d[key].trim())) add('error', 'required', lineOf(key) || 1, `Missing required "${key}".`, `Add ${key}: to the front matter.`, key);
  }
  if (!Array.isArray(d.topics) || d.topics.length === 0) add('error', 'required', lineOf('topics'), 'Missing "topics": the article would not appear in any Market Insights section.', `Add topics: [...] using any of: ${topics.join(', ')}.`, 'topics');
  if (!d.summary) add('warn', 'summary', 1, 'No "summary": article lists will show nothing under the title.', 'Add a one-line summary.', 'missing');

  // Date
  if (d.date) {
    const date = new Date(d.date);
    if (Number.isNaN(date.valueOf()) || !/^\d{4}-\d{2}-\d{2}/.test(d.date)) add('error', 'date', lineOf('date'), `Date "${d.date}" isn't a valid YYYY-MM-DD date.`, 'Use the publish date, e.g. date: 2026-12-10.');
    else if (date.valueOf() > Date.now() + 36 * 3600e3) add('warn', 'date', lineOf('date'), `Date ${d.date} is in the future.`, 'Use the actual publish date (not a news or event date).');
  }

  // Topics
  for (const t of Array.isArray(d.topics) ? d.topics : []) {
    if (!topics.includes(t)) add('error', 'topic', lineOf('topics'), `Unknown topic "${t}".`, `Use only: ${topics.join(', ')}.`, t);
  }

  // SEO lengths (the page <title> is seoTitle, or the headline if there is none)
  const seo = d.seoTitle || d.title;
  if (seo && seo.length > MAX_TITLE) add('error', 'seo-title', lineOf(d.seoTitle ? 'seoTitle' : 'title'), `SEO title is ${seo.length} characters (max ${MAX_TITLE}): "${seo}".`, d.seoTitle ? 'Shorten seoTitle. Leave off the site name; it is added automatically when it fits.' : 'Add a shorter seoTitle: line (the headline can stay long).', 'length');
  if (d.seoTitle && /\|\s*(Reno Business Property|Peter Larsen)/i.test(d.seoTitle)) add('warn', 'seo-title', lineOf('seoTitle'), 'seoTitle includes the site name.', 'Leave it off: " | Peter Larsen, CCIM" is added automatically when it fits.', 'suffix');
  if (d.description && d.description.length > MAX_DESCRIPTION) add('error', 'description', lineOf('description'), `Meta description is ${d.description.length} characters (max ${MAX_DESCRIPTION}).`, 'Shorten the description. Search results cut it off past about 155 characters.', 'length');

  // Featured image
  if (d.image) {
    if (!d.imageAlt || !d.imageAlt.trim()) add('error', 'image-alt', lineOf('image'), `Featured image "${d.image}" has no imageAlt.`, 'Add imageAlt: describing the image.');
    if (!fs.existsSync(path.join(root, 'src/assets/images', d.image))) add('error', 'image-file', lineOf('image'), `Featured image "${d.image}" isn't in src/assets/images/.`, 'Add the file there, or fix the file name.');
  } else if (d.imageAlt || d.imageCaption) add('warn', 'image-file', lineOf(d.imageAlt ? 'imageAlt' : 'imageCaption'), 'imageAlt/imageCaption set but no image.', 'Add image: or remove the extra fields.');

  // Front matter copy readers see
  for (const key of ['title', 'seoTitle', 'description', 'summary', 'imageAlt', 'imageCaption']) {
    if (typeof d[key] !== 'string') continue;
    for (const r of phraseRules) for (const m of d[key].matchAll(r.re)) add(r.level, r.rule, lineOf(key), `${r.msg} in ${key}: "${m[0]}"`, r.fix, `${key}:${m[0].toLowerCase()}`);
  }

  // Body
  const lines = fm.body.split(/\r?\n/);
  let hasDisclaimer = false; let hasRelated = false; let inCode = false;
  lines.forEach((raw, i) => {
    const n = fm.bodyStart + i;
    if (/^\s*(```|~~~)/.test(raw)) { inCode = !inCode; return; }
    if (inCode || /^(import|export)\s/.test(raw)) return;
    const prose = raw.replace(/`[^`]*`/g, '').replace(/\]\([^)]*\)/g, ']'); // skip code and URLs
    if (/^#\s/.test(raw)) add('error', 'h1', n, 'Body has an H1 ("# "). The page template already prints the title as the only H1.', 'Use "## " for section headings.', raw.trim());
    if (/^#{2,3}\s+related guides/i.test(raw)) hasRelated = true;
    if (/this article is educational/i.test(raw)) hasDisclaimer = true;
    for (const r of phraseRules) for (const m of prose.matchAll(r.re)) add(r.level, r.rule, n, `${r.msg}: "${context(prose, m.index, m[0].length)}"`, r.fix, m[0].toLowerCase());
    for (const m of raw.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)) if (!m[1].trim()) add('error', 'image-alt', n, `Inline image ${m[2]} has no alt text.`, 'Write the alt text inside the brackets: ![description](file).', m[2]);
    for (const m of raw.matchAll(/<img\b[^>]*>/gi)) if (!/\balt\s*=\s*["'][^"']+["']/i.test(m[0])) add('error', 'image-alt', n, 'An <img> tag has no alt text.', 'Add alt="description".', m[0].slice(0, 60));
    for (const m of raw.matchAll(/\]\((\/[^)\s#?]*)[^)]*\)/g)) {
      const p = m[1];
      const ok = path.extname(p) ? fs.existsSync(path.join(root, 'public', p)) : routes.has(p.endsWith('/') ? p : `${p}/`);
      if (!ok) add('error', 'internal-link', n, `Internal link ${p} doesn't match any page on the site.`, 'Check the address against an existing page (with the trailing slash).', p);
      else if (!path.extname(p) && !p.endsWith('/')) add('warn', 'internal-link', n, `Internal link ${p} has no trailing slash.`, `Use ${p}/ (the site's URL format).`, p);
    }
  });
  if (!hasDisclaimer) add('error', 'disclaimer', lines.length + fm.bodyStart - 1, 'No educational disclaimer at the end.', 'End with: *This article is educational and does not replace legal, tax, accounting, appraisal, zoning, engineering, or environmental advice.*', 'missing');
  if (!hasRelated) add('warn', 'related', lines.length + fm.bodyStart - 1, 'No "Related guides" section.', 'Add 2-3 links to existing guides before the disclaimer.', 'missing');
  return issues.sort((a, b) => a.line - b.line);
}

function context(s, i, len) {
  const a = Math.max(0, i - 25); const b = Math.min(s.length, i + len + 25);
  return `${a > 0 ? '…' : ''}${s.slice(a, b).trim()}${b < s.length ? '…' : ''}`;
}

// Run
if (!fs.existsSync(dir)) { console.error(`check-articles: folder not found: ${rel(dir)}`); process.exit(2); }
const files = fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f)).sort().map((f) => path.join(dir, f));
const baseline = !noBaseline && fs.existsSync(baselineFile) ? JSON.parse(fs.readFileSync(baselineFile, 'utf8')) : {};
const known = baseline.known ?? {};

const results = files.map((f) => ({ file: f, name: path.basename(f), issues: checkFile(f) }));

if (updateBaseline) {
  const out = {};
  for (const r of results) {
    const keys = [...new Set(r.issues.map((x) => x.key))].sort();
    if (keys.length) out[r.name] = keys;
  }
  const doc = {
    note: 'Issues that already existed in published articles on the date below. check-articles.mjs skips these so old articles never block a deploy. Do not add new articles here: fix them instead.',
    created: new Date().toISOString().slice(0, 10),
    known: out,
  };
  fs.writeFileSync(baselineFile, JSON.stringify(doc, null, 2) + '\n');
  console.log(`check-articles: baseline written to ${rel(baselineFile)} (${Object.values(out).flat().length} known issues in ${Object.keys(out).length} files).`);
  process.exit(0);
}

let errors = 0; let warnings = 0; let skipped = 0; const stale = [];
for (const r of results) {
  const allowed = new Set(known[r.name] ?? []);
  const seen = new Set();
  const shown = [];
  for (const x of r.issues) {
    seen.add(x.key);
    if (allowed.has(x.key)) { skipped++; continue; }
    shown.push(x);
  }
  for (const k of allowed) if (!seen.has(k)) stale.push(`${r.name} → ${k}`);
  if (!shown.length) continue;
  for (const x of shown) {
    const tag = x.level === 'error' ? 'ERROR' : 'warn ';
    console.log(`${tag} ${rel(r.file)}:${x.line}  ${x.msg}\n      → ${x.fix}`);
    x.level === 'error' ? errors++ : warnings++;
  }
}
for (const name of Object.keys(known)) if (!files.some((f) => path.basename(f) === name)) stale.push(`${name} (file no longer exists)`);

const summary = `check-articles: ${files.length} articles, ${errors} error${errors === 1 ? '' : 's'}, ${warnings} warning${warnings === 1 ? '' : 's'}${skipped ? `, ${skipped} known older issue${skipped === 1 ? '' : 's'} skipped (scripts/article-baseline.json)` : ''}.`;
if (stale.length) console.log(`note: fixed since the baseline, safe to remove from scripts/article-baseline.json:\n  ${stale.join('\n  ')}`);
if (errors) { console.error(`${summary}\nFix the errors above, then build again. The site was not deployed.`); process.exit(1); }
console.log(summary);
