export function scrollToHash(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  const lenis = window.__lenis;
  if (lenis) {
    lenis.scrollTo(el, { offset: 0, duration: 1.5 });
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function handleAnchorClick(e, hash, after) {
  if (!hash || !hash.startsWith('#')) return;
  e.preventDefault();
  scrollToHash(hash === '#' ? '#top' : hash);
  if (after) after();
}
