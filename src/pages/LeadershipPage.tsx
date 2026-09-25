import { leadership } from '../data/leadership';
import ScrollReveal from '../components/shared/ScrollReveal';
import ImageWithFallback from '../components/shared/ImageWithFallback';
import ExternalLink from '../components/shared/ExternalLink';
import './LeadershipPage.css';

export default function LeadershipPage() {
  const featuredRole = leadership[0]; // VMEDHA Founder & President
  const secondaryRoles = leadership.slice(1); // CBIT MUN, HackitOn, WPC

  return (
    <div className="leadership-page">
      {/* Header Section */}
      <section className="lead-hero section-sm">
        <div className="container">
          <ScrollReveal>
            <div className="lead-hero__header">
              <span className="text-label text-accent margin-bottom-2 display-block">Organization & Initiatives</span>
              <h1 className="display-lg text-primary">
                Leadership Roles
              </h1>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* ── 1. PRIMARY FEATURED LEADERSHIP ITEM (VMEDHA) ── */}
          <ScrollReveal>
            <div className="lead-featured-card margin-bottom-10">
              <div className="lead-featured-card__bg">
                <ImageWithFallback
                  src={featuredRole.image || '/images/Leadership_1.jpg'}
                  alt={featuredRole.org}
                  fallbackText="[ VMEDHA Banner ]"
                  className="lead-featured-card__img"
                  objectFit="cover"
                />
                <div className="lead-featured-card__overlay" />
              </div>

              <div className="lead-featured-card__content">
                <h2 className="display-md text-invert margin-bottom-1">
                  {featuredRole.role} — {featuredRole.org}
                </h2>
                <p className="body-sm text-copper font-weight-semibold margin-bottom-3">
                  {featuredRole.dates}
                </p>

                <p className="body-md text-invert margin-bottom-4 lead-featured-card__desc">
                  {featuredRole.description}
                </p>

                {featuredRole.link && (
                  <ExternalLink
                    href={featuredRole.link}
                    className="lead-compact-link text-caption"
                  >
                    Visit Organization →
                  </ExternalLink>
                )}
              </div>
            </div>
          </ScrollReveal>

          {/* ── 2. THREE SECONDARY LEADERSHIP ROLES IN SEQUENCE ── */}
          <div className="lead-secondary-grid">
            {secondaryRoles.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.08}>
                <div className="lead-secondary-card">
                  <div className="lead-secondary-card__bg">
                    <ImageWithFallback
                      src={item.image || `/images/Leadership_${idx + 2}.jpg`}
                      alt={item.org}
                      fallbackText={`[ ${item.org} Image ]`}
                      className="lead-secondary-card__img"
                      objectFit="cover"
                    />
                    <div className="lead-secondary-card__overlay" />
                  </div>

                  <div className="lead-secondary-card__content">
                    <span className="text-mono text-caption text-copper margin-bottom-1 display-block">
                      {item.dates}
                    </span>
                    <h3 className="heading-md text-invert margin-bottom-1">{item.role}</h3>
                    <p className="body-xs text-invert font-weight-semibold margin-bottom-2 opacity-90">
                      {item.org}
                    </p>
                    <p className="body-xs text-invert opacity-85 lead-secondary-card__desc">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


