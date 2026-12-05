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
      <dl aria-label={messages.label} className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            title={metric.note}
            className="group relative flex min-w-0 flex-col gap-3 rounded-xl border border-neutral-200 bg-neutral-50/60 p-4 shadow-sm transition-colors hover:border-accent/50 dark:bg-neutral-100/40 dark:shadow-none"
          >
            <dt className="order-last min-h-10 text-[13px] font-medium leading-5 text-neutral-600">
              {metric.label}
            </dt>
            <dd className="font-serif text-[2rem] leading-none tracking-tight text-primary tabular-nums">
              {metric.href ? (
                <a
                  href={metric.href}
                  target={metric.external ? '_blank' : undefined}
                  rel={metric.external ? 'noopener noreferrer' : undefined}
                  aria-label={`${metric.value ?? '—'} ${metric.label}`}
                  className="inline-block transition-colors after:absolute after:inset-0 after:rounded-xl group-hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent"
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
