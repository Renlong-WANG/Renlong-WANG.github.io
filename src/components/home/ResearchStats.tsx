'use client';

import type { ResearchStatsData } from '@/lib/researchStats';
import { useMessages } from '@/lib/i18n/useMessages';
import { useScholarSnapshot } from '@/lib/useScholarSnapshot';
import ScholarSyncStatus from '@/components/publications/ScholarSyncStatus';

interface ResearchStatsProps {
  stats: ResearchStatsData;
  scholarUrl?: string;
}

export default function ResearchStats({ stats, scholarUrl }: ResearchStatsProps) {
  const messages = useMessages().home.researchStats;
  const snapshot = useScholarSnapshot();
  const useSnapshot = snapshot && snapshot.profileUrl === scholarUrl
    && (!stats.citationsUpdatedAt || Date.parse(snapshot.updatedAt) >= Date.parse(stats.citationsUpdatedAt));
  const citations = useSnapshot ? snapshot.totalCitations : stats.citations;
  const syncedAt = useSnapshot ? snapshot.updatedAt : stats.citationsUpdatedAt;
  const metrics = [
    { label: messages.soleAuthor, value: stats.soleAuthor, href: '/publications/' },
    { label: messages.firstAuthor, value: stats.firstAuthor, href: '/publications/', note: messages.excludesSoleAuthor },
    { label: messages.correspondingAuthor, value: stats.correspondingAuthor, href: '/publications/' },
    { label: messages.citations, value: citations, href: scholarUrl, external: true },
  ];

  return (
    <div>
    <dl
      aria-label={messages.label}
      className="grid grid-cols-2 gap-x-6 gap-y-7 border-y border-neutral-200 dark:border-neutral-800 py-6 sm:grid-cols-4"
    >
      {metrics.map((metric) => (
        <div key={metric.label} className="flex min-w-0 flex-col gap-3" title={metric.note}>
          <dt className="order-last text-sm leading-relaxed text-neutral-600">
            {metric.label}
          </dt>
          <dd className="font-serif text-4xl leading-none tracking-tight text-primary tabular-nums sm:text-5xl">
            {metric.href ? (
              <a
                href={metric.href}
                target={metric.external ? '_blank' : undefined}
                rel={metric.external ? 'noopener noreferrer' : undefined}
                aria-label={`${metric.value ?? '—'} ${metric.label}`}
                className="inline-block rounded-sm transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {metric.value?.toLocaleString('en-US') ?? '—'}
              </a>
            ) : metric.value?.toLocaleString('en-US') ?? '—'}
          </dd>
        </div>
      ))}
    </dl>
      <ScholarSyncStatus updatedAt={syncedAt} className="mt-3" />
    </div>
  );
}
