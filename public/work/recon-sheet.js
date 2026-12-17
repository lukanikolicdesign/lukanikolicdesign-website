/* Recon design system sheet: an HTML rebuild of the Figma component overview (1672 x 941 canvas). */
{
const el = document.getElementById('recon-sheet');
if (el) {
const P = {
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5Z"/>',
  right: '<path d="m9 6 6 6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
  checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4.5 4.5-7 8-7s6.5 2.5 8 7"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01"/>',
  dl: '<path d="m11 6-6 6 6 6M19 6l-6 6 6 6"/>', l: '<path d="m15 6-6 6 6 6"/>', dr: '<path d="m13 6 6 6-6 6M5 6l6 6-6 6"/>',
  check: '<path d="m6 12 4 4 8-9"/>', dash: '<path d="M7 12h10"/>',
};
const ic = (n, sw = 1.8) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;
const at = (x, y, html, cls = '', style = '', attrs = '') => `<div class="fs-at ${cls}" style="left:${x}px;top:${y}px;${style}" ${attrs}>${html}</div>`;
const chip = (t, x, y, big) => at(x, y, t, big ? 'fs-chip fs-chip--b' : 'fs-chip');
const frame = (x1, y1, x2, y2, cls = '') => `<div class="fs-frame ${cls}" style="left:${x1}px;top:${y1}px;width:${x2 - x1}px;height:${y2 - y1}px"></div>`;
const AV = '../img/recon-avatar.jpg';
let h = '';

/* Frames */
/* One grid: 32px outer margin, 24px gutters, shared row edges */
h += frame(32, 31, 496, 449) + frame(520, 31, 920, 449) + frame(944, 31, 1640, 270) + frame(944, 294, 1640, 449)
  + frame(32, 473, 264, 910) + frame(288, 473, 546, 910) + frame(570, 473, 892, 719)
  + frame(916, 473, 1440, 719) + frame(1464, 473, 1640, 719) + frame(570, 743, 1640, 910);

/* Tree items */
h += chip('Default', 160, 55) + chip('Hover', 278, 57) + chip('Focus', 408, 57);
[[90, 'Unselected'], [140, 'Selected'], [221, 'Unselected'], [271, 'Selected'], [353, 'Unselected'], [403, 'Selected']].forEach(([y, t]) => { h += chip(t, 52, y, false).replace('fs-chip"', 'fs-chip fs-chip--l"'); });
const tree = (y, sel, g) => {
  const cls = sel ? 'fs-tree is-sel' : 'fs-tree';
  const chev = sel ? 'down' : 'right';
  const C = [[126, 146, 241, 262, 370, 391, 355, 461], [134, 154, 249, 270, 378, 399, 355, 469], [0, 160, 0, 268, 0, 410, 355, 480]][g];
  let s = '';
  if (C[0]) s += at(C[0], y, ic(chev), 'fs-tchev ' + (sel ? 'is-sel' : ''));
  s += at(C[1], y, `${ic('folder', 1.6)}Tree item`, cls);
  if (C[2]) s += at(C[2], y, ic(chev), 'fs-tchev fs-tchev--hov');
  s += at(C[3], y, `${ic('folder', 1.6)}Tree item`, cls);
  s += `<div class="fs-tfocus" style="left:350px;top:${y - 15}px;padding-left:${10 + g * 8}px">${g < 2 ? `<span class="fs-tchev ${sel ? 'is-sel' : ''}">${ic(chev)}</span>` : '<span class="fs-tsp"></span>'}<span class="${cls}">${ic('folder', 1.6)}Tree item</span></div>`;
  return s;
};
h += tree(89, 0, 0) + tree(140, 1, 0) + tree(220, 0, 1) + tree(271, 1, 1) + tree(352, 0, 2) + tree(403, 1, 2);

/* Avatar sizes */
h += chip('Large', 657, 80, 1) + chip('Medium', 761, 80, 1) + chip('Small', 857, 80, 1);
h += chip('Icon', 565, 155, 1) + chip('Initial', 567, 254, 1) + chip('Image', 570, 348, 1);
[[657, 74], [761, 48], [854, 36]].forEach(([x, d]) => {
  h += at(x, 159, ic('user', 0), 'fs-av fs-av--icon', `width:${d}px;height:${d}px`);
  h += at(x, 254, 'LN', 'fs-av', `width:${d}px;height:${d}px;font-size:${Math.round(d * 0.34)}px`);
  h += at(x, 348, `<img src="${AV}" alt="">`, 'fs-av fs-av--img', `width:${d}px;height:${d}px`);
});

/* Buttons */
h += chip('Default', 1097, 68) + chip('Hover', 1232, 68) + chip('Disabled', 1391, 68) + chip('Focus', 1532, 68);
h += chip('Primary', 994, 109) + chip('Transparent', 994, 164) + chip('Outline', 994, 219);
const cols = [1097, 1243, 1389, 1536], states = ['def', 'hov', 'dis', 'foc'];
['pri', 'tra', 'out'].forEach((v, r) => states.forEach((s, c) => {
  h += at(cols[c], [109, 164, 219][r], `${ic('heart')}Button${ic('heart')}`, `fs-btn fs-btn--${v} is-${s}${c === 0 ? ' fs-live' : ''}`, c === 0 ? `animation-delay:${r * 0.5}s` : '');
}));

/* Tags */
const tx = [1012, 1119, 1229, 1337, 1446, 1555];
['Neutral', 'Information', 'Success', 'Warning', 'Error', 'Disabled'].forEach((t, i) => {
  h += chip(t, tx[i], 348, 1);
  h += at(tx[i], 401, `${ic('checkc', 1.8)}Tag`, `fs-tag fs-tag--${t.toLowerCase()}`);
});

/* Date input and calendar */
const fld = y => at(48, y, '<b>Label</b>' + `<span class="fs-help">${ic('help', 1.8)}</span>`, 'fs-lbl') + at(48, y + 26, 'Hint copy', 'fs-hint')
  + `<div class="fs-date" style="left:48px;top:${y + 43}px"><span>Placeholder</span><i>${ic('cal', 1.8)}</i></div>`;
h += fld(497) + fld(600);
h += `<div class="fs-cal" style="left:48px;top:683px"></div>`;
h += at(68, 703, ic('dl', 2), 'fs-cnav') + at(92, 703, ic('l', 2), 'fs-cnav') + at(141, 703, 'Sept 2026', 'fs-cmon') + at(191, 703, ic('right', 2), 'fs-cnav') + at(215, 703, ic('dr', 2), 'fs-cnav');
const cx = [68, 95, 121, 148, 175, 201, 228];
['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].forEach((d, i) => { h += at(cx[i], 735, d, 'fs-cd'); });
const days = [null, null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 1, 2, 3];
const days2 = ['', '', '', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 1, 2, 3];
days.forEach((d, i) => { if (d === null) return; const r = Math.floor(i / 7), c = i % 7; const cls = d === 8 && r === 1 ? 'fs-cd fs-cd--sel' : i >= 32 ? 'fs-cd fs-cd--out' : 'fs-cd fs-cd--n';
  h += at(cx[c], 766 + r * 26.6, d, cls + (i < 32 ? ' fs-day' : ''), '', `data-d="${d}"`); });

/* Progress rings */
const ring = (cy, r, w) => { const C = 2 * Math.PI * r; const s = 2 * r + w;
  return `<svg class="fs-ring" style="left:${417 - s / 2}px;top:${cy - s / 2}px;width:${s}px;height:${s}px" viewBox="0 0 ${s} ${s}"><circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="none" stroke="#ececec" stroke-width="${w}"/><circle cx="${s / 2}" cy="${s / 2}" r="${r}" fill="none" stroke="#527afd" stroke-width="${w}" stroke-linecap="round" class="fs-arc" data-c="${C}" stroke-dasharray="${C}" stroke-dashoffset="${C * 0.2}" transform="translate(${s} 0) scale(-1 1) rotate(-90 ${s / 2} ${s / 2})"/></svg>` + at(417, cy, '80%', 'fs-ringt', `font-size:${Math.round(r * 0.33)}px`); };
h += ring(598, 92, 11) + ring(802, 72, 11);

/* Avatar stacks */
const stack = (y, d, xs, px) => xs.map(x => at(x, y, `<img src="${AV}" alt="">`, 'fs-av fs-av--img fs-av--stk', `width:${d}px;height:${d}px`)).join('') + at(px, y, '+3', 'fs-av fs-av--more', `width:${d}px;height:${d}px;font-size:${Math.round(d * 0.3)}px`);
h += stack(533, 82, [632, 682, 732, 782], 830) + stack(616, 52, [616, 648, 680, 712], 756) + stack(682, 40, [608, 632, 656, 680], 708);

/* Checkboxes */
const kx = [1076, 1150, 1224, 1300, 1376];
['Default', 'Hover', 'Focus', 'Disabled', 'Error'].forEach((t, i) => { h += chip(t, kx[i], 516, 1); });
h += chip('Default', 966, 562, 1) + chip('Selected', 971, 618, 1) + chip('Indeterminate', 988, 674, 1);
['off', 'on', 'ind'].forEach((k, r) => ['def', 'hov', 'foc', 'dis', 'err'].forEach((s, c) => {
  h += at(kx[c], [562, 618, 674][r], k === 'off' ? (c === 0 ? ic('check', 2.2) : '') : ic(k === 'on' ? 'check' : 'dash', 2.2), `fs-cb fs-cb--${k} is-${s}${k === 'off' && c === 0 ? ' fs-toggle' : ''}`);
}));

/* Dot spinners */
h += chip('Primary', 1542, 497) + chip('Secondary', 1596, 497);
[[539, 'Large', 13, 5.6], [588, 'Medium', 10.5, 4.6], [637, 'Small', 8, 3.4], [686, 'X-small', 6, 2.4]].forEach(([y, t, R, d]) => {
  h += chip(t, 1503, y);
  [[1542, '#527afd'], [1596, '#6b6b6b']].forEach(([x, c]) => {
    h += `<svg class="fs-dots" style="left:${x - 20}px;top:${y - 20}px" viewBox="-20 -20 40 40">${[...Array(8)].map((_, i) => { const a = i / 8 * Math.PI * 2; return `<circle cx="${(Math.cos(a) * R).toFixed(2)}" cy="${(Math.sin(a) * R).toFixed(2)}" r="${d / 2}" fill="${c}" opacity="${(0.25 + 0.75 * i / 7).toFixed(2)}"/>`; }).join('')}</svg>`;
  });
});

/* Inputs */
const ix = [685, 858, 1030, 1202, 1375, 1548];
['Default', 'Hover', 'Focus', 'Error', 'Success', 'Disabled'].forEach((t, i) => { h += chip(t, ix[i], 766); });
h += chip('Filled', 606, 824) + `<div class="fs-rule" style="left:630px;top:824px;width:992px"></div>`;
[798, 850].forEach((y, r) => ['def', 'hov', 'foc', 'err', 'suc', 'dis'].forEach((s, i) => {
  h += at(ix[i], y, `${ic('user', 1.6)}<span${!r && s === 'foc' ? ' class="fs-type"' : ''}>Placeholder</span>${ic('eye', 1.6)}`, `fs-in is-${s} ${r ? 'is-filled' : ''}`);
}));

el.innerHTML = h;

/* ---------- Motion: draws the eye without getting in the way ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  let on = false, raf = 0, t0 = 0;
  const arcs = [...el.querySelectorAll('.fs-arc')], nums = [...el.querySelectorAll('.fs-ringt')];
  const ease = x => 1 - Math.pow(1 - x, 3);
  const tick = now => {
    if (!on) return;
    arcs.forEach((a, i) => {
      const C = +a.dataset.c, cyc = 4200, t = ((now - t0 - i * 350) % cyc + cyc) % cyc;
      let p = t < 1600 ? ease(t / 1600) * 0.8 : t < 3600 ? 0.8 : 0.8 * (1 - (t - 3600) / 600);
      a.setAttribute('stroke-dashoffset', (C * (1 - p)).toFixed(1));
      nums[i].textContent = Math.round(p * 100) + '%';
    });
    raf = requestAnimationFrame(tick);
  };
  /* Calendar: the selected day hops around, and the date field follows. */
  const days = [8, 15, 22, 17, 10, 24, 3];
  const field = el.querySelector('.fs-date span');
  let di = 0;
  const pick = () => {
    di = (di + 1) % days.length; const d = days[di];
    el.querySelectorAll('.fs-day').forEach(x => x.classList.toggle('fs-cd--sel', +x.dataset.d === d));
    field.textContent = `Sep ${d}, 2026`; field.classList.add('is-val');
  };
  /* Checkbox toggles on and off. */
  const cb = el.querySelector('.fs-toggle');
  const flip = () => cb.classList.toggle('is-checked');
  /* Focus input types and clears a value. */
  const ty = el.querySelector('.fs-type'); const word = 'Linen sale';
  let ti = 0, dir = 1;
  const type = () => {
    ti += dir; if (ti > word.length + 6) dir = -1; if (ti <= 0) { dir = 1; ti = 0; }
    const n = Math.min(ti, word.length);
    ty.textContent = n ? word.slice(0, n) : 'Placeholder'; ty.classList.toggle('is-val', n > 0);
  };
  let timers = [];
  const start = () => { if (on) return; on = true; t0 = performance.now(); raf = requestAnimationFrame(tick); el.classList.add('is-live');
    timers = [setInterval(pick, 1400), setInterval(flip, 1600), setInterval(type, 140)]; };
  const stop = () => { on = false; cancelAnimationFrame(raf); el.classList.remove('is-live'); timers.forEach(clearInterval); };
  new IntersectionObserver(es => es[0].isIntersecting ? start() : stop(), { threshold: 0.2 }).observe(el.closest('.sc-frame') || el);
}
}
}
