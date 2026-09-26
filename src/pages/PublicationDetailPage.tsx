import { useParams, Link } from 'react-router-dom';
import { publications } from '../data/publications';
import Tag from '../components/shared/Tag';
import ScrollReveal from '../components/shared/ScrollReveal';
import ExternalLink from '../components/shared/ExternalLink';
import './PublicationDetailPage.css';

export default function PublicationDetailPage() {
  const { id } = useParams<{ id: string }>();
  const p = publications.find((item) => item.id === id);

  if (!p) {
    return (
      <div className="container section text-center">
        <h1 className="heading-lg">Publication Not Found</h1>
        <p className="body-md text-secondary margin-bottom-4">The requested paper record could not be found.</p>
        <Link to="/research" className="text-link">Back to Research Archive →</Link>
      </div>
    );
  }

  return (
    <div className="pub-detail-page">
      <section className="pub-detail-hero section">
        <div className="container container-narrow">
          <ScrollReveal>
            <div className="pub-detail-nav margin-bottom-4">
              <Link to="/research" className="text-link text-caption">← Back to Research Archive</Link>
            </div>

            <div className="pub-detail-meta margin-bottom-3">
              <Tag>{p.researchArea}</Tag>
              <span className="text-mono text-caption text-secondary">
                <strong className="pub-status-red">{p.status}</strong> · {p.venueStatus}
              </span>
            </div>

            <h1 className="display-md text-primary margin-bottom-4">{p.title}</h1>

            <p className="body-md text-secondary margin-bottom-6">
              {p.authors.join(', ')}
            </p>

            <div className="pub-detail-summary-card margin-bottom-6">
              <span className="text-label text-accent margin-bottom-2 display-block">Overview & Research Question</span>
              <p className="body-md text-primary margin-bottom-3">{p.researchQuestion || p.problemExplanation}</p>
              <span className="text-label text-copper margin-bottom-2 display-block">Key Takeaway</span>
              <p className="body-sm text-secondary">{p.keyResult}</p>
            </div>

            {/* External Links */}
            <div className="pub-detail-links">
              {p.links.paper && (
                <ExternalLink href={p.links.paper} className="btn btn--primary">
                  Read Manuscript →
                </ExternalLink>
              )}
              {p.links.doi && (
                <ExternalLink href={`https://doi.org/${p.links.doi}`} className="btn btn--outline">
                  DOI / Publisher Link
                </ExternalLink>
              )}
              {p.links.code && (
                <ExternalLink href={p.links.code} className="btn btn--outline">
                  Code Repository
                </ExternalLink>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
