import { Info } from 'lucide-react';
import type { PhotoCredit } from '../../data/attractionDetails';

export default function ImageCredit({ credit }: { credit: PhotoCredit }) {
  return (
    <details className="relative mt-1 min-h-8 text-xs leading-relaxed text-midnight/60">
      <summary title="Fotó jóváírása" className="absolute top-0 left-0 flex size-8 cursor-pointer list-none items-center justify-center rounded text-sea-700 hover:text-sea-800 focus-visible:outline-2 focus-visible:outline-sea-700 [&::-webkit-details-marker]:hidden">
        <Info size={16} aria-hidden="true" />
        <span className="sr-only">Fotó jóváírása</span>
      </summary>
      <p className="py-1.5 pl-9">
        Fotó: <a href={credit.sourceUrl} className="underline underline-offset-2 hover:text-sea-800">{credit.author}</a>
        {' · '}<a href={credit.licenseUrl} className="underline underline-offset-2 hover:text-sea-800">{credit.license}</a>
        {credit.changes && <> · {credit.changes}</>}
      </p>
    </details>
  );
}
