import { useEffect, useState } from 'react';
import { content } from '../data/content.js';
import { handleAnchorClick } from '../lib/scroll.js';
import HeroScene from './HeroScene.jsx';

function RoleRoller({ roles }) {
  const [idx, setIdx] = useState(0);
  const prev = (idx - 1 + roles.length) % roles.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % roles.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [roles.length]);

  return (
    <div className="roller" aria-live="polite">
      <span className="sr-only">{roles.join(', ')}</span>
      {roles.map((role, i) => (
        <span
          key={role}
          aria-hidden="true"
          className={`roller__item ${i === idx ? 'is-active' : ''} ${i === prev ? 'is-prev' : ''}`}
        >
          {role}
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  const { meta, hero } = content;
  return (
    <section id="top" className="hero">
      <div className="hero__glow hero__glow--a" aria-hidden="true" />
      <div className="hero__glow hero__glow--b" aria-hidden="true" />
      <div className="hero__glow hero__glow--c" aria-hidden="true" />
      <div className="hero__scene">
        <HeroScene />
      </div>

      <div className="container hero__inner">
        <div className="hero__intro">
          <p className="hero__hello">{hero.greeting}</p>
          <h1 className="hero__name">
            <span className="line">
              <span style={{ '--delay': '0.15s' }}>{meta.firstName}</span>
            </span>
            <span className="line line--grad">
              <span style={{ '--delay': '0.28s' }}>{meta.lastName}</span>
            </span>
          </h1>
          <p className="hero__blurb">{hero.blurb}</p>
        </div>

        <div className="hero__bottom">
          <a
            className="hero__scroll"
            href="#about"
            onClick={(e) => handleAnchorClick(e, '#about')}
          >
            <span className="hero__scroll-line" aria-hidden="true" />
            <span>Scroll to explore</span>
          </a>

          <div className="hero__creative">
            <span className="hero__creative-lead">{hero.lead}</span>
            <RoleRoller roles={hero.roles} />
          </div>

          <div className="hero__meta">
            <span className="hero__status">
              <i aria-hidden="true" />
              {meta.availability}
            </span>
            <span className="hero__loc">{meta.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
