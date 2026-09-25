import { projects } from '../data/projects';
import { certifications } from '../data/credentials';
import ScrollReveal from '../components/shared/ScrollReveal';
import ExternalLink from '../components/shared/ExternalLink';
import './ProjectsPage.css';

export default function ProjectsPage() {
  return (
    <div className="projects-page">
      {/* Header Section */}
      <section className="proj-hero section-sm">
        <div className="container">
          <ScrollReveal>
            <div className="proj-hero__header">
              <span className="text-label text-accent margin-bottom-2 display-block">Built Systems & Industry Credentials</span>
              <h1 className="display-lg text-primary margin-bottom-2">
                Projects & Certifications
              </h1>
              <p className="body-md text-secondary">
                Production-grade multi-agent platform, financial analytics engine, and verified technical credentials.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* ── SECTION 1: PROJECTS (SIBLING HIERARCHY) ── */}
          <ScrollReveal>
            <div className="section-title-wrap margin-bottom-6">
              <span className="text-label text-accent">Software & AI Engineering</span>
              <h2 className="heading-lg text-primary">Projects</h2>
            </div>
          </ScrollReveal>

          <div className="projects-list margin-bottom-16">
            {projects.map((project, idx: number) => (
              <ScrollReveal key={project.id} delay={idx * 0.05}>
                <div className="proj-entry-card">
                  <div className="proj-entry-card__header">
                    <h3 className="heading-md text-primary">{project.title}</h3>
                    <div className="proj-entry-card__links">
                      {project.links.code && (
                        <ExternalLink href={project.links.code} className="text-link">
                          GitHub →
                        </ExternalLink>
                      )}
                      {project.links.demo && (
                        <ExternalLink href={project.links.demo} className="text-link">
                          Demo →
                        </ExternalLink>
                      )}
                    </div>
                  </div>

                  <p className="body-sm text-secondary margin-bottom-3">{project.description}</p>

                  {project.highlights && project.highlights.length > 0 && (
                    <ul className="proj-entry-card__bullets body-sm text-secondary margin-bottom-4">
                      {project.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}

                  <div className="proj-entry-card__stack text-mono text-caption text-tertiary">
                    {project.stack.join(' · ')}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* ── SECTION 2: CERTIFICATIONS (CLEAR SIBLING HIERARCHY) ── */}
          <ScrollReveal>
            <div className="section-title-wrap margin-bottom-6">
              <span className="text-label text-copper">Verified Credentials</span>
              <h2 className="heading-lg text-primary">Certifications</h2>
            </div>
          </ScrollReveal>

          <div className="certs-grid">
            {certifications.map((cert, idx: number) => (
              <ScrollReveal key={cert.name} delay={idx * 0.04}>
                <div className="cert-card">
                  <div className="cert-card__top">
                    <h3 className="heading-xs text-primary cert-card__title">{cert.name}</h3>
                    {cert.verifyUrl && (
                      <ExternalLink
                        href={cert.verifyUrl}
                        className="text-link text-caption cert-card__verify-link"
                      >
                        Certificate →
                      </ExternalLink>
                    )}
                  </div>
                  <span className="body-xs text-secondary margin-top-2 display-block">
                    {cert.issuer}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
