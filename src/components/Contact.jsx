import { useEffect, useRef, useState } from 'react';
import { content } from '../data/content.js';
import { handleAnchorClick } from '../lib/scroll.js';
import SectionHeader from './SectionHeader.jsx';

export default function Contact() {
  const { meta, socials } = content;
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const copyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(meta.email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = meta.email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${meta.email}`;
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeader num="05" label="Get in touch" />

        <div className="contact__center">
          <p className="contact__eyebrow mono" data-reveal>
            Have a project in mind?
          </p>
          <h2 className="contact__title" data-reveal style={{ '--d': '80ms' }}>
            Let&apos;s make
            <br />
            <span className="grad-text">something great.</span>
          </h2>

          <div className="contact__actions" data-reveal style={{ '--d': '160ms' }}>
            <a className="btn btn--primary contact__email" href={`mailto:${meta.email}`}>
              {meta.email}
              <span className="arr" aria-hidden="true">
                ↗
              </span>
            </a>
            <button
              type="button"
              className={`btn btn--ghost contact__copy ${copied ? 'is-copied' : ''}`}
              onClick={copyEmail}
              aria-live="polite"
            >
              {copied ? 'Copied ✓' : 'Copy email'}
            </button>
          </div>
        </div>

        <div className="contact__meta" data-reveal>
          <div>
            <span className="label mono">Location</span>
            <p>{meta.location}</p>
          </div>
          <div>
            <span className="label mono">Availability</span>
            <p className="contact__avail">
              <i aria-hidden="true" />
              {meta.availability}
            </p>
          </div>
          <div>
            <span className="label mono">Socials</span>
            <div className="contact__socials">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <a className="footer__logo" href="#top" onClick={(e) => handleAnchorClick(e, '#top')}>
            <span className="logo__mark" aria-hidden="true" />
            {meta.logo}.dev
          </a>
          <span>
            © {new Date().getFullYear()} {meta.name}. All rights reserved.
          </span>
          <span className="footer__made">
            Designed &amp; developed by <span className="accent">{meta.name}</span>
          </span>
          <a className="footer__top" href="#top" onClick={(e) => handleAnchorClick(e, '#top')}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </section>
  );
}
