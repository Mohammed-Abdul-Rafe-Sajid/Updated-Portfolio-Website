import { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import './MarginNote.css';

interface MarginNoteProps {
  items: string[];
  type?: 'limitation' | 'caveat' | 'evidence' | 'context';
}

const typeLabels: Record<string, string> = {
  limitation: 'Limitations',
  caveat: 'Caveats',
  evidence: 'Evidence',
  context: 'Context',
};

export default function MarginNote({ items, type = 'limitation' }: MarginNoteProps) {
  const [expanded, setExpanded] = useState(false);

  if (!items.length) return null;

  return (
    <>
      {/* Desktop: rail */}
      <aside className="margin-note margin-note--desktop" aria-label={typeLabels[type]}>
        <div className="margin-note__header">
          <AlertTriangle size={12} aria-hidden="true" />
          <span className="label">{typeLabels[type]}</span>
        </div>
        <ul className="margin-note__list">
          {items.map((item, i) => (
            <li key={i} className="margin-note__item annotation">{item}</li>
          ))}
        </ul>
      </aside>

      {/* Mobile: inline collapsible */}
      <div className="margin-note margin-note--mobile">
        <button
          className="margin-note__toggle"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          type="button"
        >
          <AlertTriangle size={12} aria-hidden="true" />
          <span className="label">{typeLabels[type]}</span>
          <span className="margin-note__chevron" aria-hidden="true">
            {expanded ? '−' : '+'}
          </span>
        </button>
        {expanded && (
          <ul className="margin-note__list">
            {items.map((item, i) => (
              <li key={i} className="margin-note__item annotation">{item}</li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
