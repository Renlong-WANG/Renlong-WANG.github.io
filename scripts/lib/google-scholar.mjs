import { load } from 'cheerio';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

function parseCount(text) {
  const value = text.trim().replace(/[,\s]/g, '');
  if (!/^\d+$/.test(value)) throw new Error('Invalid Google Scholar citation count');
  const count = Number(value);
  if (!Number.isSafeInteger(count)) throw new Error('Citation count is out of range');
  return count;
}

export function parseScholarPage(html, profileUrl) {
  const $ = load(html);
  const profileId = new URL(profileUrl).searchParams.get('user');
  const name = $('#gsc_prf_in').text().trim();
  const countCell = $('#gsc_rsb_st .gsc_rsb_std').first();
  if (!profileId || !name || !countCell.length || !$('#gsc_a_b').length) {
    throw new Error('Google Scholar profile unavailable or access blocked');
  }
  const articles = $('#gsc_a_b .gsc_a_tr').toArray().map((row) => {
    const titleLink = $(row).find('a.gsc_a_at');
    const articleUrl = new URL(titleLink.attr('href') || '', profileUrl);
    const id = articleUrl.searchParams.get('citation_for_view');
    const title = titleLink.text().trim();
    const citationLink = $(row).find('a.gsc_a_ac');
    if (!id?.startsWith(`${profileId}:`) || !title || !citationLink.length) {
      throw new Error('Incomplete Google Scholar article row');
    }
    const text = citationLink.text().trim();
    // An empty citation cell on a verified article is Scholar's zero-citation state.
    const citations = text ? parseCount(text) : 0;
    const citationsUrl = new URL(citationLink.attr('href') || '', profileUrl);
    return { id, title, citations, articleUrl: articleUrl.href,
      citationsUrl: citations > 0 ? citationsUrl.href : articleUrl.href };
  });
  const moreButton = $('#gsc_bpf_more');
  if (!articles.length && parseCount(countCell.text()) > 0) {
    throw new Error('Google Scholar article list is incomplete');
  }
  return { name, totalCitations: parseCount(countCell.text()), articles,
    hasMore: moreButton.length > 0 && moreButton.attr('disabled') === undefined };
}

export async function fetchScholarSnapshot(profileUrl, fetchImpl = fetch, now = () => new Date()) {
  const canonical = new URL(profileUrl);
  if (canonical.origin !== 'https://scholar.google.com' || !canonical.searchParams.get('user')) {
    throw new Error('A public Google Scholar profile URL is required');
  }
  canonical.searchParams.delete('authuser');
  canonical.searchParams.set('hl', 'en');
  const articles = new Map();
  let firstPage;
  for (let start = 0; start < 1000; start += 100) {
    const url = new URL(canonical);
    url.searchParams.set('cstart', String(start));
    url.searchParams.set('pagesize', '100');
    const response = await fetchImpl(url, { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error(`Google Scholar returned HTTP ${response.status}`);
    const page = parseScholarPage(await response.text(), canonical.href);
    firstPage ??= page;
    page.articles.forEach((article) => articles.set(article.id, article));
    if (!page.hasMore) {
      return { profileUrl: canonical.href, updatedAt: now().toISOString(),
        totalCitations: firstPage.totalCitations, articles: Array.from(articles.values()) };
    }
    if (!page.articles.length) throw new Error('Google Scholar pagination is incomplete');
  }
  throw new Error('Google Scholar pagination limit reached; keeping the previous snapshot');
}

export async function syncScholarSnapshot({ profileUrl, outputPath, fetchImpl, now, log = console }) {
  try {
    const snapshot = await fetchScholarSnapshot(profileUrl, fetchImpl, now);
    await mkdir(path.dirname(outputPath), { recursive: true });
    const temporaryPath = `${outputPath}.tmp`;
    await writeFile(temporaryPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
    await rename(temporaryPath, outputPath);
    log.log(`Google Scholar synced: ${snapshot.articles.length} articles, ${snapshot.totalCitations} citations (${snapshot.updatedAt}).`);
    return { snapshot, refreshed: true };
  } catch (error) {
    const snapshot = JSON.parse(await readFile(outputPath, 'utf8').catch(() => 'null'));
    if (!snapshot || snapshot.profileUrl !== profileUrl || !Array.isArray(snapshot.articles)
      || !Number.isFinite(Date.parse(snapshot.updatedAt))
      || !Number.isSafeInteger(snapshot.totalCitations) || snapshot.totalCitations < 0
      || !snapshot.articles.every((article) => article && typeof article.id === 'string'
        && Number.isSafeInteger(article.citations) && article.citations >= 0)) {
      throw new Error('Google Scholar sync failed and no matching saved snapshot is available', { cause: error });
    }
    log.warn(`::warning::Google Scholar sync failed: ${error.message}. Keeping data from ${snapshot.updatedAt}.`);
    return { snapshot, refreshed: false };
  }
}
