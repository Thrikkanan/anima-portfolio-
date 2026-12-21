import { content } from '../data/content.js';
import SectionHeader from './SectionHeader.jsx';

const clean = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');

export default function About() {
  const { about } = content;
  const highlights = new Set(about.highlight.map(clean));
  const words = about.statement.split(' ');
  const { card } = about;

  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeader num="01" label="About me" />

        <div className="about__grid">
          <div className="about__main">
            <h2 className="about__statement" data-reveal="words">
              {words.map((word, i) => (
                <span className="w" key={`${word}-${i}`}>
                  <span
                    className={highlights.has(clean(word)) ? 'accent' : ''}
                    style={{ '--i': i }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h2>

            <p className="about__copy" data-reveal style={{ '--d': '100ms' }}>
              {about.paragraph}
            </p>

            <div className="about__stats" data-reveal style={{ '--d': '180ms' }}>
              {about.stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <span className="stat__value">{stat.value}</span>
                  <span className="stat__label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <aside className="about__aside" data-reveal style={{ '--d': '160ms' }}>
            <div className="id-card">
              <div className="id-card__top">
                <span className="mono">Creative ID</span>
                <span className="id-card__status mono">
                  <i aria-hidden="true" />
                  {card.badge}
                </span>
              </div>

              <div className="id-card__avatar" aria-hidden="true">
                {card.initials}
              </div>
              <div className="id-card__name">{card.name}</div>
              <div className="id-card__role">{card.role}</div>

              <dl className="id-card__rows">
                {card.rows.map(([label, value]) => (
                  <div className="id-card__row" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="id-card__barcode" aria-hidden="true" />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
