import { useEffect, useState } from 'react';
import { content } from '../data/content.js';
import { handleAnchorClick } from '../lib/scroll.js';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { meta, nav, socials } = content;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock the page while the mobile menu is open */
  useEffect(() => {
    const lenis = window.__lenis;
    if (open) {
      document.body.classList.add('menu-open');
      if (lenis) lenis.stop();
    } else {
      document.body.classList.remove('menu-open');
      if (lenis) lenis.start();
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  /* Make sure the page can scroll again if Nav unmounts */
  useEffect(
    () => () => {
      document.body.classList.remove('menu-open');
      const lenis = window.__lenis;
      if (lenis) lenis.start();
    },
    [],
  );

  const go = (e, href) => {
    if (open) {
      setOpen(false);
      /* wait for the menu to release scroll before moving */
      window.setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    handleAnchorClick(e, href);
  };

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav__inner">
          <a
            className="logo"
            href="#top"
            aria-label={`${meta.logo}.dev — back to top`}
            onClick={(e) => go(e, '#top')}
          >
            <span className="logo__mark" aria-hidden="true" />
            <span className="logo__text">
              {meta.logo}
              <span className="logo__dot">.dev</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {nav.map((item, i) => (
              <a
                key={item.href}
                className="nav__link"
                href={item.href}
                onClick={(e) => go(e, item.href)}
              >
                {item.label}
                <sup>0{i + 1}</sup>
              </a>
            ))}
          </nav>

          <div className="nav__right">
            <a
              className="nav__cta"
              href="#contact"
              onClick={(e) => go(e, '#contact')}
            >
              Let&apos;s talk <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              className={`nav__burger ${open ? 'is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <nav className="menu__nav" aria-label="Mobile">
          {nav.map((item, i) => (
            <a
              key={item.href}
              className="menu__link"
              href={item.href}
              style={{ '--i': i }}
              tabIndex={open ? 0 : -1}
              onClick={(e) => go(e, item.href)}
            >
              <span>0{i + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={`mailto:${meta.email}`}>{meta.email}</a>
          <span>{meta.location}</span>
          <div className="menu__socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
