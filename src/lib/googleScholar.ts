import fs from 'node:fs';
import path from 'node:path';
import { isScholarSnapshot, type ScholarSnapshot } from './scholarMetrics';

export function getGoogleScholarSnapshot(): ScholarSnapshot | null {
  try {
    const data: unknown = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'public/data/google-scholar.json'), 'utf8'));
    return isScholarSnapshot(data) ? data : null;
  } catch {
    return null;
  }
}

/** Prebuild synchronization is the sole network reader for all citation counts. */
export async function getGoogleScholarCitations(profileUrl?: string, fallback?: number): Promise<number | null> {
  const snapshot = getGoogleScholarSnapshot();
  if (snapshot && snapshot.profileUrl === profileUrl) return snapshot.totalCitations;
  return typeof fallback === 'number' && Number.isSafeInteger(fallback) && fallback >= 0 ? fallback : null;
}
