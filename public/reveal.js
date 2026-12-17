/* Section links scroll without adding #section to the address bar. */
(() => {
  const strip = () => { if (location.hash) history.replaceState(history.state, '', location.pathname + location.search); };
  const go = id => {
    const el = id === 'top' ? document.body : document.getElementById(id);
    if (!el) return false;
    if (id === 'top') window.scrollTo({ top: 0 }); else el.scrollIntoView();
    if (!el.matches('a, button, input, select, textarea, [tabindex]')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
    return true;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank') return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname !== location.pathname || !u.hash) return;
    if (go(decodeURIComponent(u.hash.slice(1)))) { e.preventDefault(); strip(); }
  });
  // Arriving from another page (e.g. /#work): the browser has already scrolled; tidy the address.
  if (location.hash) addEventListener('load', () => setTimeout(strip, 50), { once: true });
  addEventListener('hashchange', () => setTimeout(strip, 50));
})();
/* Scroll-in reveal. Content stays visible without JS or with reduced motion. */
(() => {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const q = (s, r = document) => [...r.querySelectorAll(s)];
  const items = [];
  const add = (el, i = 0, kind = '') => { if (!el || el.closest('.hero, .field, .zoom')) return; el.classList.add('rv'); if (kind) el.classList.add('rv--' + kind); el.style.setProperty('--rd', Math.min(i, 5) * 90 + 'ms'); items.push(el); };
  // home
  q('.section__head').forEach(e => add(e));
  q('.bento').forEach(ul => q(':scope > li', ul).forEach((li, i) => add(li, i % 3, 'card')));
  q('.about').forEach(a => q(':scope > *', a).forEach((e, i) => add(e, i)));
  // case studies and resume
  q('.block').forEach(b => {
    const t = b.querySelector(':scope > .block__title'); add(t);
    const p = b.querySelector(':scope > .prose');
    if (p) q(':scope > *', p).forEach((e, i) => add(e, i + 1, e.matches('figure, .shots, .phones, .sm, .compare, .wf-pair') ? 'media' : ''));
  });
  q('.next').forEach(e => add(e, 0, 'media'));
  // footer
  add(document.querySelector('.footer__cta'));
  q('.socials > li').forEach((e, i) => add(e, i + 1));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target;
    el.classList.add('in');
    const done = () => { el.classList.remove('rv', 'in', 'rv--card', 'rv--media'); el.style.removeProperty('--rd'); window.dispatchEvent(new Event('resize')); };
    setTimeout(done, 1400 + Math.min(5, 5) * 90);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.documentElement.classList.add('js-reveal');
  items.forEach(el => io.observe(el));
})();
