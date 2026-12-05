import type { AbsRating, JournalQuartile } from '@/types/publication';

export function parseJournalQuartile(value?: string): JournalQuartile | undefined {
  const match = value?.match(/\bQ\s*([1-4])\b/i);
  return match ? `Q${match[1]}` as JournalQuartile : undefined;
}

export function parseAbsRating(value?: string | number): AbsRating | undefined {
  const normalized = String(value ?? '').trim();
  const match = normalized.match(/^(4\s*\*|[1-4])$/)
    ?? normalized.match(/\bABS\s*[:-]?\s*(4\s*\*|[1-4])(?=$|[\s,;)/])/i);

  return match ? match[1].replace(/\s/g, '') as AbsRating : undefined;
}
