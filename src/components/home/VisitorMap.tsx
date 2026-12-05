'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface VisitorMapProps {
  widgetId?: string;
}

export default function VisitorMap({ widgetId }: VisitorMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !widgetId) return;

    // This public widget key must belong to this site, not the reference homepage.
    // Minimal light style: light-grey land (cl), white background (co),
    // site accent colours for older (cmo) and new (cmn) visitor dots,
    // and t=n to hide the pageview count and date-range text.
    const params = new URLSearchParams({
      d: widgetId,
      cl: 'ebebeb',
      w: 'a',
      t: 'n',
      co: 'ffffff',
      cmo: 'b8914d',
      cmn: 'd4a562',
    });
    const script = document.createElement('script');
    script.id = 'mapmyvisitors';
    script.src = `https://mapmyvisitors.com/map.js?${params}`;
    script.async = true;
    script.onerror = () => setFailed(true);
    container.appendChild(script);

    return () => {
      script.onerror = null;
      container.replaceChildren();
    };
  }, [widgetId]);

  return (
    <section aria-label="World map" className="pt-4">
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white p-3 sm:p-6">
        {(!widgetId || failed) && (
          <Image
            src="/world-map.svg"
            alt="World map"
            width={1000}
            height={490}
            className="h-auto w-full"
          />
        )}
        <div
          ref={containerRef}
          hidden={!widgetId || failed}
          className="visitor-map min-h-40 w-full"
        />
      </div>
    </section>
  );
}
