import { publications } from '../data/publications';
import PublicationCard from '../components/publication/PublicationCard';
import ScrollReveal from '../components/shared/ScrollReveal';
import './ResearchPage.css';

export default function ResearchPage() {
  return (
    <div className="research-page">
      {/* Header Section */}
      <section className="research-hero section-sm">
        <div className="container">
          <ScrollReveal>
            <div className="research-hero__header">
              <span className="text-label text-accent margin-bottom-2 display-block">Research Portfolio</span>
              <h1 className="display-lg text-primary margin-bottom-2">
                Publications & Manuscripts
              </h1>
              <p className="body-md text-secondary">
                Peer-reviewed papers in trustworthy AI, structured reasoning evaluation, fairness under distribution shift, and medical imaging.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Paper Archive Entries */}
      <section className="section">
        <div className="container">
          <div className="pub-list">
            {publications.map((pub, idx: number) => (
              <ScrollReveal key={pub.id} delay={idx * 0.05}>
                <PublicationCard publication={pub} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

