'use client';

import { useEffect, useState } from 'react';
import { isScholarSnapshot, type ScholarSnapshot } from './scholarMetrics';

export function useScholarSnapshot() {
  const [snapshot, setSnapshot] = useState<ScholarSnapshot | null>(null);
  useEffect(() => {
    let active = true;
    let controller: AbortController | null = null;
    const refresh = async () => {
      if (document.visibilityState === 'hidden') return;
      controller?.abort();
      controller = new AbortController();
      try {
        const response = await fetch('/data/google-scholar.json', {
          cache: 'no-store', signal: controller.signal,
        });
        if (!response.ok) return;
        const data: unknown = await response.json();
        if (active && isScholarSnapshot(data)) {
          setSnapshot((previous) => !previous || Date.parse(data.updatedAt) >= Date.parse(previous.updatedAt) ? data : previous);
        }
      } catch {
        // Keep the last valid counts when the snapshot cannot be reached.
      }
    };
    void refresh();
    const interval = window.setInterval(() => void refresh(), 10 * 60 * 1000);
    const onVisible = () => void refresh();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      active = false;
      controller?.abort();
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);
  return snapshot;
}
