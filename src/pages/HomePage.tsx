import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { publications } from '../data/publications';
import { experience, education } from '../data/experience';
import ScrollReveal from '../components/shared/ScrollReveal';
import ImageWithFallback from '../components/shared/ImageWithFallback';
import ExternalLink from '../components/shared/ExternalLink';
import './HomePage.css';

// Show exactly THREE research papers on Home page
const featuredResearchIds = [
  'llm-reasoning-string-rewriting',
  'tracer',
  'fairness-distribution-shift',
];
const homeResearch = featuredResearchIds
  .map((id) => publications.find((p) => p.id === id))
  .filter((p): p is NonNullable<typeof p> => Boolean(p));

// Show only main CBIT degree on Home page
const cbitEducation = education.find((e) => e.id === 'cbit') || education[0];

export default function HomePage() {
  return (
    <div className="home-page">
      {/* ── 1. HERO SECTION ── */}
      <section className="home-hero section" aria-label="Introduction">
        <div className="container home-hero__inner">
          <div className="home-hero__content">
            <ScrollReveal>
              <h1 className="home-hero__name display-xl margin-bottom-2">
                Mohammed Abdul <br className="home-hero__name-br-mobile" />
                Rafe Sajid
              </h1>
              <p className="home-hero__subtitle heading-md text-accent margin-bottom-4">
                Undergraduate Researcher · Software Engineer
              </p>
            </ScrollReveal>

            <div className="home-hero__photo-mobile-slot">
              <ScrollReveal delay={0.05}>
                <div className="hero-portrait-frame">
                  <ImageWithFallback
                    src="/images/Home_1.jpg"
                    alt="Mohammed Abdul Rafe Sajid"
                    fallbackText="[ Personal Portrait ]"
                    aspectRatio="4/5"
                  />
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={0.1}>
              <p className="home-hero__focus body-lg text-primary margin-bottom-4">
                I work on trustworthy AI, reasoning, and reliable intelligent systems, with a focus on understanding how AI systems behave under distribution shift and constrained environments.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <p className="home-hero__affiliation text-mono body-sm text-secondary margin-bottom-6">
                B.E. Information Technology, CBIT · Software Engineer Intern, The Hartford India
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="home-hero__ctas">
                <Link to="/research" className="btn btn--primary">
                  Explore Research
                </Link>
                <a
                  href={profile.cvFileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Mohammed_Abdul_Rafe_Sajid_CV.pdf"
                  className="btn btn--outline"
                >
                  Download CV
                </a>
              </div>
            </ScrollReveal>
          </div>

          <div className="home-hero__photo-area">
            <ScrollReveal delay={0.1}>
              <div className="hero-portrait-frame">
                <ImageWithFallback
                  src="/images/Home_1.jpg"
                  alt="Mohammed Abdul Rafe Sajid"
                  fallbackText="[ Personal Portrait ]"
                  aspectRatio="4/5"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── 2. RESEARCH SNAPSHOT (EXACTLY 3 PAPERS) ── */}
      <section className="section bg-surface-subtle" aria-label="Selected Research">
        <div className="container">
          <ScrollReveal>
            <div className="home-section-header margin-bottom-6">
              <span className="text-label text-accent">Selected Research</span>
              <p className="body-md text-secondary margin-top-1">
                Trustworthy AI, reasoning, fairness under distribution shift, and transparent architectures.
              </p>
            </div>
          </ScrollReveal>

          <div className="home-research-list margin-bottom-6">
            {homeResearch.map((pub, idx: number) => (
              <ScrollReveal key={pub.id} delay={idx * 0.05}>
                <div className="home-pub-card">
                  <div className="home-pub-card__meta text-mono text-caption margin-bottom-2">
                    <strong className="pub-status-red">{pub.status}</strong> · {pub.venueStatus}
                  </div>
                  <h3 className="heading-sm text-primary margin-bottom-2">
                    <Link to={`/research/${pub.id}`}>"{pub.title}"</Link>
                  </h3>
                  <div className="home-pub-card__links">
                    {pub.links.paper && (
                      <ExternalLink href={pub.links.paper} className="text-link">
                        Paper →
                      </ExternalLink>
                    )}
                    {pub.links.code && (
                      <ExternalLink href={pub.links.code} className="text-link">
                        Code →
                      </ExternalLink>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.2}>
            <Link to="/research" className="text-link body-md">
              View all research papers →
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 3. EDUCATION SNAPSHOT (BEFORE EXPERIENCE) ── */}
      <section className="section" aria-label="Education Snapshot">
        <div className="container">
          <ScrollReveal>
            <div className="home-section-header margin-bottom-6">
              <span className="text-label text-copper">Education</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <div className="home-edu-card margin-bottom-6">
              <div className="home-edu-card__left">
                <ImageWithFallback
                  src={cbitEducation.image || '/images/Education_1.jpg'}
                  alt={cbitEducation.institution}
                  fallbackText="CBIT Logo"
                  className="home-edu-card__logo"
                  objectFit="contain"
                />
              </div>
              <div className="home-edu-card__right">
                <h3 className="heading-md text-primary">{cbitEducation.program}, CBIT</h3>
                <p className="body-sm text-secondary font-weight-medium">{cbitEducation.dates}</p>
                <p className="body-sm text-accent font-weight-semibold">{cbitEducation.detail}</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 4. EXPERIENCE SNAPSHOT (MINIMAL WITH LEFT LOGO AREA) ── */}
      <section className="section bg-surface-subtle" aria-label="Experience Snapshot">
        <div className="container">
          <ScrollReveal>
            <div className="home-section-header margin-bottom-6">
              <span className="text-label text-accent">Experience</span>
            </div>
          </ScrollReveal>

          <div className="home-exp-list margin-bottom-6">
            {experience.map((exp, idx: number) => (
              <ScrollReveal key={exp.id} delay={idx * 0.05}>
                <div className="home-exp-card">
                  <div className="home-exp-card__logo-wrap">
                    <ImageWithFallback
                      src={exp.image || `/images/Experience_${idx + 1}.jpg`}
                      alt={exp.org}
                      fallbackText={exp.org.slice(0, 4)}
                      className="home-exp-card__logo"
                      objectFit="contain"
                    />
                  </div>
                  <div className="home-exp-card__content">
                    <div className="home-exp-card__top">
                      <h3 className="heading-sm text-primary">{exp.org}</h3>
                      <span className="text-mono text-caption text-tertiary">{exp.dates}</span>
                    </div>
                    <p className="body-sm text-secondary font-weight-medium">{exp.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.15}>
            <Link to="/experience" className="text-link body-md">
              View detailed experience & education →
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 5. CLOSING CONTACT SNAPSHOT ── */}
      <section className="section-sm" aria-label="Contact">
        <div className="container">
          <ScrollReveal>
            <div className="home-closing-box">
              <h2 className="heading-lg text-primary margin-bottom-2">
                Interested in research, collaboration, or intelligent systems?
              </h2>
              <p className="body-md text-secondary margin-bottom-4">
                Feel free to reach out directly regarding research preprints, MS graduate program applications, or technical discussions.
              </p>
              <Link to="/contact" className="btn btn--primary">
                Contact & Profiles →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
