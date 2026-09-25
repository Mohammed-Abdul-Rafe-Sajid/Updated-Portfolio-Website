import { academicAwards, munAwards } from '../data/awardsData';
import type { AwardEntry } from '../types/content';
import ScrollReveal from '../components/shared/ScrollReveal';
import ImageWithFallback from '../components/shared/ImageWithFallback';
import './AwardsPage.css';

export default function AwardsPage() {
  // Duplicated arrays for seamless 100% continuous infinite loop
  const academicLoop = [...academicAwards, ...academicAwards];

  const munRow1 = munAwards.filter((_, idx) => idx % 2 === 0);
  const munRow2 = munAwards.filter((_, idx) => idx % 2 === 1);

  const munRow1Loop = [...munRow1, ...munRow1];
  const munRow2Loop = [...munRow2, ...munRow2];

  const renderAwardCard = (award: AwardEntry, keySuffix: string | number) => (
    <div key={`${award.id}-${keySuffix}`} className="award-card-marquee">
      <div className="award-card-marquee__image-area">
        <ImageWithFallback
          src={award.image || `/images/Awards_1.jpg`}
          alt={award.title}
          fallbackText={`[ Award: ${award.title.slice(0, 15)}... ]`}
          aspectRatio="16/9"
        />
      </div>
      <div className="award-card-marquee__body">
        <div className="award-card-marquee__header margin-bottom-1">
          <h3 className="heading-sm text-primary award-card-marquee__title">{award.title}</h3>
          <span className="text-mono text-caption text-copper">{award.date}</span>
        </div>
        <p className="body-xs text-secondary font-weight-semibold margin-bottom-1">
          {award.org}
        </p>
        <p className="body-xs text-tertiary">{award.description}</p>
      </div>
    </div>
  );

  return (
    <div className="awards-page">
      {/* Header Section */}
      <section className="awards-hero section-sm">
        <div className="container">
          <ScrollReveal>
            <div className="awards-hero__header">
              <span className="text-label text-accent margin-bottom-2 display-block">Recognition & Distinction</span>
              <h1 className="display-lg text-primary">
                Honors & Awards
              </h1>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section overflow-hidden">
        <div className="container">
          {/* ── 1. ACADEMIC & RESEARCH HONORS (1 ROW x 3 COLS VISIBLE, SEAMLESS AUTO-SCROLL) ── */}
          <div className="awards-section-group margin-bottom-16">
            <ScrollReveal>
              <div className="section-title-wrap margin-bottom-6">
                <span className="text-label text-accent">Academic & Research</span>
                <h2 className="display-md text-primary">Academic Awards</h2>
              </div>
            </ScrollReveal>

            <div className="awards-marquee-container">
              <div className="awards-marquee-track awards-marquee-track--academic">
                {academicLoop.map((award, idx) => renderAwardCard(award, idx))}
              </div>
            </div>
          </div>

          {/* ── 2. MUN & OPEN MIC HONORS (2 ROWS x 3 COLS VISIBLE, SEAMLESS AUTO-SCROLL) ── */}
          <div className="awards-section-group">
            <ScrollReveal>
              <div className="section-title-wrap margin-bottom-6">
                <span className="text-label text-copper">Extra-Curricular Activities</span>
                <h2 className="display-md text-primary">MUN and OpenMics</h2>
              </div>
            </ScrollReveal>

            {/* Dual Synchronized Auto-Scroll Rows */}
            <div className="awards-marquee-container margin-bottom-4">
              <div className="awards-marquee-track awards-marquee-track--mun-1">
                {munRow1Loop.map((award, idx) => renderAwardCard(award, `r1-${idx}`))}
              </div>
            </div>

            <div className="awards-marquee-container">
              <div className="awards-marquee-track awards-marquee-track--mun-2">
                {munRow2Loop.map((award, idx) => renderAwardCard(award, `r2-${idx}`))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

