import { parseAbsRating, parseJournalQuartile } from '@/lib/publicationMetrics';
import { cn } from '@/lib/utils';

interface PublicationVenueProps {
    venue?: string;
    index?: string;
    quartile?: string;
    abs?: string | number;
    className?: string;
}

export default function PublicationVenue({ venue, index, quartile, abs, className }: PublicationVenueProps) {
    if (!venue) return null;

    const jcrQuartile = parseJournalQuartile(quartile);
    const absRating = parseAbsRating(abs) ?? parseAbsRating(quartile);
    const labels = [
        index?.trim(),
        jcrQuartile && `JCR ${jcrQuartile}`,
        absRating && `ABS ${absRating}`,
    ].filter(Boolean);

    return (
        <p className={cn('font-medium leading-relaxed text-neutral-800 dark:text-neutral-300', className)}>
            <span>{venue}</span>
            {labels.length > 0 && (
                <>
                    {' '}
                    <span className="inline-flex max-w-full flex-wrap gap-1.5 align-middle">
                        {labels.map((label) => (
                            <span
                                key={label}
                                className="whitespace-nowrap rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-xs font-medium leading-5 text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800/70 dark:text-neutral-300"
                            >
                                {label}
                            </span>
                        ))}
                    </span>
                </>
            )}
        </p>
    );
}
