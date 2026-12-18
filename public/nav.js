/* Mobile menu: turns the header links into a full-screen menu on small screens.
   Without JS the links stay inline. Keyboard: Escape closes, Tab stays inside, focus returns to the button. */
(() => {
  const bar = document.querySelector('.nav');
  const list = bar && bar.querySelector('.nav__links');
  if (!bar || !list) return;
  const mq = matchMedia('(max-width: 640px)');
  const host = bar.closest('header') || bar;
  host.classList.add('nav-host');
  list.id = list.id || 'site-menu';
  [...list.children].forEach((li, i) => li.style.setProperty('--i', i));
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'nav__toggle';
  btn.setAttribute('aria-controls', list.id); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '<span class="nav__label">Menu</span><span class="nav__bars" aria-hidden="true"></span>';
  bar.querySelector('nav').after(btn);
  bar.classList.add('nav--js');
  const outside = () => [...document.body.children].filter(el => el !== host && !el.contains(host) && el.tagName !== 'SCRIPT');
  const set = open => {
    bar.classList.toggle('nav--open', open);
    document.documentElement.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.nav__label').textContent = open ? 'Close' : 'Menu';
    outside().forEach(el => { el.inert = open; });
  };
  const close = (focus = true) => { if (!bar.classList.contains('nav--open')) return; set(false); if (focus) btn.focus(); };
  btn.addEventListener('click', () => {
    const open = !bar.classList.contains('nav--open');
    set(open);
    if (open) list.querySelector('a').focus();
  });
  list.addEventListener('click', e => { if (e.target.closest('a')) close(false); });
  document.addEventListener('keydown', e => {
    if (!bar.classList.contains('nav--open')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const items = [btn, ...list.querySelectorAll('a')];
    const i = items.indexOf(document.activeElement);
    e.preventDefault();
    items[(i + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus();
  });
  mq.addEventListener('change', () => { if (!mq.matches) close(false); });
})();
