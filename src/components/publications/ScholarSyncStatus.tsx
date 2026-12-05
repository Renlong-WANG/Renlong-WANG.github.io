'use client';

import { useMessages } from '@/lib/i18n/useMessages';

export default function ScholarSyncStatus({ updatedAt, className = '' }: { updatedAt?: string; className?: string }) {
  const messages = useMessages().publications;
  return (
    <p className={`text-xs leading-relaxed text-neutral-500 ${className}`}>
      {messages.citationSource} · {messages.hourlyUpdates}
      {updatedAt && (
        <> · {messages.lastSynced}: <time dateTime={updatedAt}>
          {new Date(updatedAt).toISOString().slice(0, 16).replace('T', ' ')} UTC
        </time></>
      )}
    </p>
  );
}
