// Tests for check-articles.mjs: npm run test:articles
// Each case writes a throwaway article to a temp folder and runs the real
// script against it. Nothing here touches src/content/insights.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const script = path.resolve('scripts/check-articles.mjs');
const DISCLAIMER = '*This article is educational and does not replace legal, tax, accounting, appraisal, zoning, engineering, or environmental advice.*';

function article({ fm = {}, body } = {}) {
  const front = {
    title: '"A test headline about Sparks retail"',
    seoTitle: '"Sparks Retail Test"',
    description: '"A short, valid description for a test article about retail property in Sparks."',
    summary: '"One line for the list."',
    date: '2026-12-01',
    topics: '[market-updates, retail-industrial]',
    draft: 'false',
    ...fm,
  };
  const head = Object.entries(front).filter(([, v]) => v !== undefined).map(([k, v]) => `${k}: ${v}`).join('\n');
  const text = body ?? `I think this is a fine paragraph. See the [retail page](/retail-storefronts/).\n\n## Practical takeaway\n\nKeep it simple.\n\n### Related guides\n\n- [Cap rates](/insights/what-is-a-cap-rate-commercial-real-estate/)\n\n${DISCLAIMER}\n`;
  return `---\n${head}\n---\n${text}`;
}

function run(files, extra = []) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rbp-check-'));
  for (const [name, content] of Object.entries(files)) fs.writeFileSync(path.join(dir, name), content);
  const r = spawnSync(process.execPath, [script, '--dir', dir, ...extra], { encoding: 'utf8' });
  fs.rmSync(dir, { recursive: true, force: true });
  return { code: r.status, out: r.stdout + r.stderr };
}
const fails = (files, ...expect) => {
  const r = run(files, ['--no-baseline']);
  assert.equal(r.code, 1, `expected failure, got:\n${r.out}`);
  for (const e of expect) assert.match(r.out, e);
  return r;
};

test('valid article passes with no errors or warnings', () => {
  const r = run({ 'good-article.md': article() }, ['--no-baseline']);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /0 errors, 0 warnings/);
});

test('SEO title over 60 characters fails', () => {
  fails({ 'x.md': article({ fm: { seoTitle: `"${'A'.repeat(61)}"` } }) }, /x\.md:3 .*SEO title is 61 characters \(max 60\)/);
});

test('long headline with no seoTitle fails and suggests adding one', () => {
  fails({ 'x.md': article({ fm: { seoTitle: undefined, title: `"${'Long headline '.repeat(5)}"` } }) }, /SEO title is \d+ characters/, /Add a shorter seoTitle/);
});

test('description over 155 characters fails', () => {
  fails({ 'x.md': article({ fm: { description: `"${'d'.repeat(156)}"` } }) }, /Meta description is 156 characters \(max 155\)/);
});

test('em dash in body and in front matter fails, with line numbers', () => {
  const r = fails({ 'x.md': article({ fm: { summary: '"Rents rose — slightly."' }, body: `Para one.\n\nThe market moved—quickly.\n\n### Related guides\n\n${DISCLAIMER}\n` }) }, /em dash in summary/, /x\.md:12 .*em dash/);
  assert.match(r.out, /Use a period, comma, or colon/);
});

test('featured image without alt text fails; missing file fails', () => {
  fails({ 'x.md': article({ fm: { image: '"retail-site-selection-northern-nevada.jpg"' } }) }, /has no imageAlt/);
  fails({ 'x.md': article({ fm: { image: '"nope.jpg"', imageAlt: '"Alt"' } }) }, /isn't in src\/assets\/images/);
});

test('inline image without alt text fails', () => {
  fails({ 'x.md': article({ body: `![](/brand/badge.svg)\n\n### Related guides\n\n${DISCLAIMER}\n` }) }, /Inline image \/brand\/badge\.svg has no alt text/);
});

test('missing required metadata fails', () => {
  fails({ 'x.md': article({ fm: { description: undefined, date: undefined, topics: undefined } }) }, /Missing required "description"/, /Missing required "date"/, /Missing "topics"/);
  fails({ 'x.md': 'No front matter here.\n' }, /No front matter block/);
});

test('invalid topic and bad date fail', () => {
  fails({ 'x.md': article({ fm: { topics: '[market-updates, retail]' } }) }, /Unknown topic "retail"/, /market-updates, ownership, leasing, retail-industrial/);
  fails({ 'x.md': article({ fm: { date: '12/01/2026' } }) }, /isn't a valid YYYY-MM-DD date/);
});

test('editorial rules: banned phrases, name format, region, H1, disclaimer, broken link', () => {
  const body = `# A second H1\n\nWhether you're an owner or a tenant, we streamline the process along the I-80 corridor. Peter Larsen, CCIM, MBA. A plain-English guide. See [this](/no-such-page/).\n\n### Related guides\n`;
  fails({ 'x.md': article({ body }) },
    /Body has an H1/, /"Whether you're…"/, /banned word: .*streamline/, /"I-80 corridor"/, /"CCIM, MBA"/, /"plain-English"/,
    /Internal link \/no-such-page\/ doesn't match any page/, /No educational disclaimer/);
});

test('judgment calls are warnings only and do not fail the build', () => {
  const body = `You can leverage your position. The competitive landscape changed. Let's talk through it! It's not just rent, but cost.\n\n${DISCLAIMER}\n`;
  const r = run({ 'x.md': article({ body }) }, ['--no-baseline']);
  assert.equal(r.code, 0, r.out);
  for (const e of [/"leverage" as a verb/, /"landscape"/, /retired stock phrase/, /exclamation point/, /"not just X, but Y"/, /No "Related guides" section/]) assert.match(r.out, e);
  assert.match(r.out, /0 errors, 6 warnings/);
});

test('legitimate wording is not flagged', () => {
  const body = `Tenants lose negotiating leverage late in a lease. The lot is landscaped. Spaces of 4,954–10,642 SF. Rent is $1.25/SF, not $2.\n\n### Related guides\n\n${DISCLAIMER}\n`;
  const r = run({ 'x.md': article({ body }) }, ['--no-baseline']);
  assert.equal(r.code, 0, r.out);
  assert.match(r.out, /0 errors, 0 warnings/);
});

test('baseline skips known old issues but still fails new ones in the same file', () => {
  const old = article({ fm: { seoTitle: `"${'A'.repeat(61)}"` } });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rbp-base-'));
  const baseline = path.join(dir, 'baseline.json');
  fs.writeFileSync(baseline, JSON.stringify({ known: { 'old.md': ['seo-title:length'] } }));
  const ok = run({ 'old.md': old }, ['--baseline', baseline]);
  assert.equal(ok.code, 0, ok.out);
  assert.match(ok.out, /1 known older issue skipped/);
  const worse = run({ 'old.md': old.replace('fine paragraph', 'fine paragraph—now') }, ['--baseline', baseline]);
  assert.equal(worse.code, 1, worse.out);
  assert.match(worse.out, /em dash/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('the real articles pass against the committed baseline', () => {
  const r = spawnSync(process.execPath, [script], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
});
