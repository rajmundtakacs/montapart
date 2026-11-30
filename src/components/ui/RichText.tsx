import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import type { TextRun } from '../../data/richText';

const linkClass = 'text-sea-700 underline decoration-sea-300 underline-offset-4 hover:text-sea-900';

export default function RichText({ runs }: { runs: TextRun[] }) {
  return runs.map((run, index) => {
    const content = run.bold
      ? <strong className="font-semibold text-midnight">{run.text}</strong>
      : run.text;

    if (!run.href) return <Fragment key={index}>{content}</Fragment>;
    if (run.href.startsWith('/') && !run.href.startsWith('//')) {
      return <Link key={index} to={run.href} className={linkClass}>{content}</Link>;
    }
    return (
      <a key={index} href={run.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {content}
      </a>
    );
  });
}
