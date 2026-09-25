import { Link } from 'react-router-dom';
import type { Publication } from '../../types/content';
import Tag from '../shared/Tag';
import ExternalLink from '../shared/ExternalLink';
import './PublicationCard.css';

interface PublicationCardProps {
  publication: Publication;
  compact?: boolean;
}

export default function PublicationCard({ publication, compact = false }: PublicationCardProps) {
  const p = publication;

  const renderAuthors = (authors: string[]) => {
    return authors.map((author, idx) => {
      const isSelf =
        author.toLowerCase().includes('mohammed abdul rafe sajid') ||
        author.toLowerCase().includes('abdul rafe sajid');

      return (
        <span key={idx}>
          {isSelf ? <strong className="pub-author-bold">{author}</strong> : author}
          {idx < authors.length - 1 ? ', ' : ''}
        </span>
      );
    });
  };

  return (
    <article className={`pub-entry ${compact ? 'pub-entry--compact' : ''}`}>
      <div className="pub-entry__header">
        <div className="pub-entry__meta">
          <Tag>{p.researchArea}</Tag>
          <span className="pub-entry__status text-mono text-caption">
            <strong className="pub-status-bold">{p.status}</strong> · {p.venueStatus}
          </span>
        </div>

        <h3 className="pub-entry__title heading-md text-primary">
          <Link to={`/research/${p.id}`}>"{p.title}"</Link>
        </h3>
      </div>

      {!compact && p.authors && p.authors.length > 0 && (
        <div className="pub-entry__authors body-sm text-secondary margin-bottom-2">
          {renderAuthors(p.authors)}
        </div>
      )}

      <p className="pub-entry__summary body-sm text-secondary margin-bottom-3">
        {p.researchQuestion || p.problemExplanation}
      </p>

      {/* Primary Links Only: Paper & Code */}
      <div className="pub-entry__links">
        {p.links.paper && (
          <ExternalLink href={p.links.paper} className="text-link">
            Paper →
          </ExternalLink>
        )}
        {p.links.code && (
          <ExternalLink href={p.links.code} className="text-link">
            Code →
          </ExternalLink>
        )}
      </div>
    </article>
  );
}
