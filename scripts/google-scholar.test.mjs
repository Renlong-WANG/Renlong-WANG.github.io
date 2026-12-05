import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, rmdir, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fetchScholarSnapshot, parseScholarPage, syncScholarSnapshot } from './lib/google-scholar.mjs';

const profileUrl = 'https://scholar.google.com/citations?user=abc&hl=en';
const fixedDate = () => new Date('2026-12-04T12:00:00Z');
const log = { log() {}, warn() {} };
const row = (id = 'one', citations = '29', title = 'A &amp; B') => `
  <tr class="gsc_a_tr"><td><a class="gsc_a_at" href="/citations?user=abc&amp;citation_for_view=abc:${id}">${title}</a></td>
  <td><a class="gsc_a_ac" href="/scholar?cites=123">${citations}</a></td></tr>`;
const page = (rows = row(), more = false, total = '1,234') => `
  <div id="gsc_prf_in">Example Author</div>
  <table id="gsc_rsb_st"><tr><td class="gsc_rsb_std">${total}</td><td class="gsc_rsb_std">900</td></tr></table>
  <table><tbody id="gsc_a_b">${rows}</tbody></table>
  <button id="gsc_bpf_more" ${more ? '' : 'disabled'}>Show more</button>`;

async function temporaryOutput(t) {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'scholar-sync-test-'));
  const outputPath = path.join(directory, 'snapshot.json');
  t.after(async () => {
    await rm(outputPath, { force: true });
    await rm(`${outputPath}.tmp`, { force: true });
    await rmdir(directory);
  });
  return outputPath;
}

test('reads all-time citations, decoded titles and individual citing-article links', () => {
  const result = parseScholarPage(page(), profileUrl);
  assert.equal(result.totalCitations, 1234);
  assert.equal(result.articles[0].title, 'A & B');
  assert.equal(result.articles[0].citations, 29);
  assert.equal(result.articles[0].citationsUrl, 'https://scholar.google.com/scholar?cites=123');
  assert.equal(result.hasMore, false);
});

test('distinguishes a verified zero-citation article from an unavailable article list', () => {
  assert.equal(parseScholarPage(page(row('one', '')), profileUrl).articles[0].citations, 0);
  assert.throws(() => parseScholarPage(page(''), profileUrl), /incomplete/);
  assert.throws(() => parseScholarPage(page(row().replace('class="gsc_a_ac"', '')), profileUrl), /Incomplete/);
});

test('rejects blocked pages, malformed counts and articles from another author', () => {
  assert.throws(() => parseScholarPage('<html>Captcha required</html>', profileUrl), /unavailable/);
  assert.throws(() => parseScholarPage(page(row('one', 'not-a-number')), profileUrl), /Invalid/);
  assert.throws(() => parseScholarPage(page(row().replace('abc:one', 'other:one')), profileUrl), /Incomplete/);
});

test('fetches all profile pages and deduplicates repeated article IDs', async () => {
  const starts = [];
  const snapshot = await fetchScholarSnapshot(profileUrl, async (url) => {
    const start = url.searchParams.get('cstart');
    starts.push(start);
    return new Response(start === '0' ? page(row(), true) : page(row() + row('two', '0')));
  }, fixedDate);
  assert.deepEqual(starts, ['0', '100']);
  assert.equal(snapshot.articles.length, 2);
  assert.equal(snapshot.totalCitations, 1234);
  assert.equal(snapshot.updatedAt, fixedDate().toISOString());
});

test('retains the previous snapshot byte-for-byte and preserves its date on failure', async (t) => {
  const outputPath = await temporaryOutput(t);
  const saved = await fetchScholarSnapshot(profileUrl, async () => new Response(page()), fixedDate);
  const text = JSON.stringify(saved);
  await writeFile(outputPath, text);
  const result = await syncScholarSnapshot({ profileUrl, outputPath,
    fetchImpl: async () => new Response('Blocked', { status: 403 }), log });
  assert.equal(result.refreshed, false);
  assert.equal(await readFile(outputPath, 'utf8'), text);
  assert.equal(result.snapshot.updatedAt, fixedDate().toISOString());
});

test('writes a complete successful refresh atomically', async (t) => {
  const outputPath = await temporaryOutput(t);
  const result = await syncScholarSnapshot({ profileUrl, outputPath,
    fetchImpl: async () => new Response(page()), now: fixedDate, log });
  assert.equal(result.refreshed, true);
  assert.deepEqual(JSON.parse(await readFile(outputPath, 'utf8')), result.snapshot);
  await assert.rejects(readFile(`${outputPath}.tmp`), { code: 'ENOENT' });
});

test('fails instead of inventing counts when there is no valid previous snapshot', async (t) => {
  const outputPath = await temporaryOutput(t);
  const fetchImpl = async () => { throw new Error('Offline'); };
  await assert.rejects(syncScholarSnapshot({ profileUrl, outputPath, fetchImpl, log }), /no matching saved snapshot/);
  await writeFile(outputPath, JSON.stringify({ profileUrl, updatedAt: 'invalid', articles: [] }));
  await assert.rejects(syncScholarSnapshot({ profileUrl, outputPath, fetchImpl, log }), /no matching saved snapshot/);
});
