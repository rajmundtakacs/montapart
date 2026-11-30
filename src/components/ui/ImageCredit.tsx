import { Info } from 'lucide-react';
import type { PhotoCredit } from '../../data/attractionDetails';

export default function ImageCredit({ credit }: { credit: PhotoCredit }) {
  return (
    <div className="mt-2 flex flex-wrap items-start gap-x-1 text-xs leading-relaxed text-midnight/60">
      <p className="py-0.5">
        Fotó: <a href={credit.sourceUrl} className="underline underline-offset-2 hover:text-sea-800">{credit.author}</a>
        {' · '}<a href={credit.licenseUrl} className="underline underline-offset-2 hover:text-sea-800">{credit.license}</a>
      </p>
      {credit.changes && (
        <details className="max-w-full">
          <summary className="flex min-h-6 min-w-6 w-fit cursor-pointer list-none items-center justify-center rounded text-sea-700 hover:text-sea-900 focus-visible:outline-2 focus-visible:outline-sea-700 [&::-webkit-details-marker]:hidden">
            <Info size={15} aria-hidden="true" />
            <span className="sr-only">A fotó módosításai</span>
          </summary>
          <p className="mt-0.5 px-1">{credit.changes}.</p>
        </details>
      )}
    </div>
  );
}
