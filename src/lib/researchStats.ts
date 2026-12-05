import type { Publication } from '@/types/publication';

export interface ResearchStatsData {
  soleAuthor: number;
  firstAuthor: number;
  correspondingAuthor: number;
  citations: number | null;
  citationsUpdatedAt?: string;
}

export function getResearchStats(
  publications: Publication[],
  citations: number | null,
): ResearchStatsData {
  const papers = publications.filter((publication) =>
    publication.type === 'journal'
    && (publication.status === 'published' || publication.status === 'accepted'),
  );

  return {
    soleAuthor: papers.filter((paper) =>
      paper.authors.length === 1 && paper.authors[0].isHighlighted,
    ).length,
    // Count first authorship on multi-author papers separately from sole authorship.
    firstAuthor: papers.filter((paper) =>
      paper.authors.length > 1 && paper.authors[0].isHighlighted,
    ).length,
    // Corresponding authors are explicitly marked with * in publications.bib.
    correspondingAuthor: papers.filter((paper) =>
      paper.authors.some((author) => author.isHighlighted && author.isCorresponding),
    ).length,
    citations,
  };
}
