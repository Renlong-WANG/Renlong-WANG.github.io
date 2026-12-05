import type { Publication } from '@/types/publication';

export interface ScholarArticle {
  id: string;
  title: string;
  citations: number;
  articleUrl: string;
  citationsUrl: string;
}

export interface ScholarSnapshot {
  profileUrl: string;
  updatedAt: string;
  totalCitations: number;
  articles: ScholarArticle[];
}

export function isScholarSnapshot(value: unknown): value is ScholarSnapshot {
  if (!value || typeof value !== 'object') return false;
  const data = value as ScholarSnapshot;
  const isScholarUrl = (url: unknown) => {
    try { return typeof url === 'string' && new URL(url).origin === 'https://scholar.google.com'; }
    catch { return false; }
  };
  return isScholarUrl(data.profileUrl)
    && typeof data.updatedAt === 'string' && Number.isFinite(Date.parse(data.updatedAt))
    && Number.isSafeInteger(data.totalCitations) && data.totalCitations >= 0
    && Array.isArray(data.articles)
    && data.articles.every((article) =>
      article && typeof article.id === 'string' && typeof article.title === 'string'
      && Number.isSafeInteger(article.citations) && article.citations >= 0
      && isScholarUrl(article.articleUrl) && isScholarUrl(article.citationsUrl),
    );
}

function normalizeTitle(title: string): string {
  return title.normalize('NFKC').toLowerCase().replace(new RegExp('[^\\p{L}\\p{N}]', 'gu'), '');
}

export function findScholarArticle(
  publication: Pick<Publication, 'title' | 'googleScholarId'>,
  snapshot: ScholarSnapshot,
): ScholarArticle | undefined {
  if (publication.googleScholarId) {
    return snapshot.articles.find((article) => article.id === publication.googleScholarId);
  }
  // Missing articles must not be confused with zero-cited papers.
  const matches = snapshot.articles.filter((article) => normalizeTitle(article.title) === normalizeTitle(publication.title));
  return matches.length === 1 ? matches[0] : undefined;
}

export function applyScholarMetrics(publications: Publication[], snapshot: ScholarSnapshot | null): Publication[] {
  if (!snapshot) return publications;
  return publications.map((publication) => {
    const article = findScholarArticle(publication, snapshot);
    return article ? {
      ...publication, googleScholarId: article.id, citations: article.citations,
      googleScholarUrl: article.articleUrl, googleScholarCitationsUrl: article.citationsUrl,
      googleScholarUpdatedAt: snapshot.updatedAt,
    } : {
      ...publication, citations: undefined, googleScholarUrl: undefined,
      googleScholarCitationsUrl: undefined, googleScholarUpdatedAt: undefined,
    };
  });
}
