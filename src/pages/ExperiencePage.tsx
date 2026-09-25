import { experience, education } from '../data/experience';
import ScrollReveal from '../components/shared/ScrollReveal';
import ImageWithFallback from '../components/shared/ImageWithFallback';
import './ExperiencePage.css';

export default function ExperiencePage() {
  return (
    <div className="experience-page">
      {/* Header Section */}
      <section className="exp-hero section-sm">
        <div className="container">
          <ScrollReveal>
            <div className="exp-hero__header">
              <span className="text-label text-accent margin-bottom-2 display-block">Professional & Academic Pathway</span>
              <h1 className="display-lg text-primary">
                Experience & Education
              </h1>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* ── 1. PROFESSIONAL EXPERIENCE SECTION ── */}
          <div className="exp-section-group">
            <ScrollReveal>
              <div className="section-title-wrap margin-bottom-6">
                <span className="text-label text-accent">Professional Experience</span>
                <h2 className="display-md text-primary">Industry & Research Internships</h2>
              </div>
            </ScrollReveal>

            <div className="exp-list">
              {experience.map((exp, idx: number) => (
                <ScrollReveal key={exp.id} delay={idx * 0.05}>
                  <div className="exp-card">
                    <div className="exp-card__logo-wrap">
                      <ImageWithFallback
                        src={exp.image || `/images/Experience_${idx + 1}.jpg`}
                        alt={exp.org}
                        fallbackText={exp.org.slice(0, 4)}
                        className="exp-card__logo"
                        objectFit="contain"
                      />
                    </div>
                    <div className="exp-card__body">
                      <div className="exp-card__header">
                        <div>
                          <h3 className="heading-md text-primary">{exp.org}</h3>
                          <span className="body-sm text-accent font-weight-semibold">
                            {exp.role} · {exp.location}
                          </span>
                        </div>
                        <span className="text-mono text-caption text-tertiary exp-card__dates">{exp.dates}</span>
                      </div>
                      <p className="body-sm text-secondary margin-top-2">{exp.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* ── 2. ACADEMIC FOUNDATION & EDUCATION SECTION (STRONG VISUAL SEPARATION) ── */}
          <div className="edu-section-group">
            <ScrollReveal>
              <div className="section-title-wrap margin-bottom-6">
                <span className="text-label text-copper">Academic Foundation</span>
                <h2 className="display-md text-primary">Education History</h2>
              </div>
            </ScrollReveal>

            <div className="edu-list">
              {education.map((edu, idx: number) => (
                <ScrollReveal key={edu.id} delay={idx * 0.05}>
                  <div className="edu-card">
                    <div className="edu-card__logo-wrap">
                      <ImageWithFallback
                        src={edu.image || `/images/Education_${idx + 1}.jpg`}
                        alt={edu.institution}
                        fallbackText={edu.institution.slice(0, 4)}
                        className="edu-card__logo"
                        objectFit="contain"
                      />
                    </div>
                    <div className="edu-card__body">
                      <div className="edu-card__header">
                        <div>
                          <h3 className="heading-md text-primary">{edu.institution}</h3>
                          <p className="body-sm text-secondary">{edu.program} {edu.location ? `· ${edu.location}` : ''}</p>
                        </div>
                        <span className="text-mono text-caption text-tertiary">{edu.dates}</span>
                      </div>
                      <p className="body-sm text-accent font-weight-semibold margin-top-1">{edu.detail}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

