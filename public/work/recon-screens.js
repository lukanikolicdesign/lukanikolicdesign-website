{
/* ---------- Design system specimen ---------- */
const spec = document.getElementById('recon-specimen');
const IC = {
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4.5 4.5-7 8-7s6.5 2.5 8 7"/>',
  folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5Z"/>',
  chev: '<path d="m9 6 6 6-6 6"/>', down: '<path d="m6 9 6 6 6-6"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  dbl: '<path d="m11 6-6 6 6 6M19 6l-6 6 6 6"/>', l: '<path d="m15 6-6 6 6 6"/>', dblr: '<path d="m13 6 6 6-6 6M5 6l6 6-6 6"/>',
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
if (spec) {
  const states = ['Default', 'Hover', 'Disabled', 'Focus'];
  const cls = { Default: '', Hover: 'is-hover', Disabled: 'is-disabled', Focus: 'is-focus' };
  const btn = v => states.map(s => `<span><button class="rx-btn rx-btn--${v} ${cls[s]}" tabindex="-1" ${s === 'Disabled' ? 'disabled' : ''}>${ic('heart')}Button${ic('heart')}</button></span>`).join('');
  const cb = (st, kind) => { const c = kind === 'Selected' ? 'checked' : ''; const dis = st === 'Disabled' ? 'disabled' : ''; const extra = st === 'Error' ? 'is-error' : '';
    const style = st === 'Hover' ? 'style="border-color:var(--rx-primary);background:var(--rx-primary-soft)"' : st === 'Focus' ? 'style="outline:2px solid var(--rx-primary);outline-offset:2px"' : '';
    const hov = (st === 'Hover' && kind !== 'Default') ? 'style="background:var(--rx-primary-hover);border-color:var(--rx-primary-hover)"' : style;
    return `<span><input type="checkbox" class="rx-check ${extra}" tabindex="-1" aria-label="${kind} ${st}" ${c} ${dis} ${kind === 'Indeterminate' ? 'data-ind' : ''} ${hov}></span>`; };
  const cbStates = ['Default', 'Hover', 'Focus', 'Disabled', 'Error'];
  const inp = [['Default', ''], ['Hover', 'is-hover'], ['Focus', 'is-focus'], ['Error', 'is-error'], ['Success', 'is-success'], ['Disabled', 'is-disabled']];
  const ring = (p, w) => { const C = 2 * Math.PI * 40; return `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke="#ecedef" stroke-width="${w}"/><circle cx="50" cy="50" r="40" fill="none" stroke="#527afd" stroke-width="${w}" stroke-linecap="round" transform="rotate(-90 50 50)" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p / 100)}"/><text x="50" y="56" text-anchor="middle" font-size="18" fill="#2f55d4" font-family="IBM Plex Sans, sans-serif">${p}%</text></svg>`; };
  const days = [['', '', '', '', 1, 2, 3, 4], 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
  spec.innerHTML = `<div class="spec">
    <div class="spec-g">
      <p class="spec-t">Buttons</p>
      <div class="spec-tbl" style="grid-template-columns:90px repeat(4,auto)"><span></span>${states.map(s => `<span class="h">${s}</span>`).join('')}
        <span class="h">Primary</span>${btn('primary')}<span class="h">Transparent</span>${btn('transparent')}<span class="h">Outline</span>${btn('outline')}</div>
    </div>
    <div class="spec-g">
      <p class="spec-t">Checkboxes</p>
      <div class="spec-tbl" style="grid-template-columns:110px repeat(5,auto)"><span></span>${cbStates.map(s => `<span class="h">${s}</span>`).join('')}
        ${['Default', 'Selected', 'Indeterminate'].map(k => `<span class="h">${k}</span>${cbStates.map(s => cb(s, k)).join('')}`).join('')}</div>
    </div>
    <div class="spec-g">
      <p class="spec-t">Inputs</p>
      <div class="spec-tbl" style="grid-template-columns:repeat(3,minmax(0,1fr))">${inp.map(([l, c]) => `<label style="display:grid;gap:4px"><span class="h">${l}</span><span style="position:relative;display:block"><input class="rx-input ${c}" tabindex="-1" placeholder="Placeholder" ${l === 'Disabled' ? 'disabled' : ''} style="padding-left:32px;padding-right:32px"><span style="position:absolute;left:10px;top:10px;width:16px;height:16px;color:var(--rx-faint)">${ic('user')}</span><span style="position:absolute;right:10px;top:10px;width:16px;height:16px;color:var(--rx-faint)">${ic('eye')}</span></span></label>`).join('')}</div>
    </div>
    <div class="spec-g">
      <p class="spec-t">Tags</p>
      <div class="spec-row"><span class="rx-tag">${ic('checkc')}Neutral</span><span class="rx-tag rx-tag--info">${ic('checkc')}Information</span><span class="rx-tag rx-tag--ok">${ic('checkc')}Success</span><span class="rx-tag rx-tag--warn">${ic('checkc')}Warning</span><span class="rx-tag rx-tag--err">${ic('checkc')}Error</span><span class="rx-tag rx-tag--dis">${ic('checkc')}Disabled</span></div>
      <p class="spec-t" style="margin-top:28px">Avatars</p>
      <div class="spec-row"><span class="rx-av rx-av--lg rx-av--icon">${ic('user')}</span><span class="rx-av rx-av--md rx-av--icon">${ic('user')}</span><span class="rx-av rx-av--icon">${ic('user')}</span><span style="width:12px"></span><span class="rx-av rx-av--lg">LN</span><span class="rx-av rx-av--md">LN</span><span class="rx-av">LN</span><span style="width:12px"></span><span class="rx-stack"><span class="rx-av rx-av--md">LN</span><span class="rx-av rx-av--md" style="background:#e7f5e5;color:#1f6f3a">AM</span><span class="rx-av rx-av--md" style="background:#fdf0e3;color:#8a4a10">JK</span><span class="rx-av rx-av--md" style="background:#fff;color:#1d2230;border-color:#e3e6ec">+3</span></span></div>
    </div>
    <div class="spec-g--third">
      <p class="spec-t">Date picker</p>
      <div class="rx-field" style="width:252px;margin-bottom:10px"><span class="rx-label">Start date</span><span style="display:flex"><input class="rx-input" tabindex="-1" value="Sep 8, 2026" style="border-radius:4px 0 0 4px"><span style="width:40px;display:grid;place-items:center;background:var(--rx-primary);color:#fff;border-radius:0 4px 4px 0"><span style="width:18px;height:18px">${ic('cal')}</span></span></span></div>
      <div class="spec-cal" aria-hidden="true"><div class="spec-cal-h"><span style="width:16px">${ic('dbl')}</span><span style="width:16px">${ic('l')}</span><span>Sept 2026</span><span style="width:16px">${ic('chev')}</span><span style="width:16px">${ic('dblr')}</span></div>
        <div class="spec-cal-g">${['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => `<span class="d">${d}</span>`).join('')}${['', '', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30].map(d => `<span class="${d === 8 ? 'sel' : ''}">${d}</span>`).join('')}<span class="out">1</span><span class="out">2</span><span class="out">3</span></div></div>
    </div>
    <div class="spec-g--third">
      <p class="spec-t">Tree items</p>
      <div class="spec-tree" aria-hidden="true">
        <span><span style="width:14px;color:var(--rx-faint)">${ic('chev')}</span>${ic('folder')}Campaigns</span>
        <span class="hov"><span style="width:14px;color:var(--rx-faint)">${ic('chev')}</span>${ic('folder')}Ad groups</span>
        <span class="on foc"><span style="width:14px">${ic('down')}</span>${ic('folder')}Linen sale</span>
        <span class="on" style="padding-left:44px">${ic('folder')}Headlines</span>
        <span style="padding-left:44px">${ic('folder')}Images</span>
      </div>
    </div>
    <div class="spec-g--third">
      <p class="spec-t">Progress and loading</p>
      <div class="spec-rings">${ring(80, 8)}${ring(80, 5)}</div>
      <div class="spec-spin" style="margin-top:20px"><span class="rx-spin"></span><span class="rx-spin s"></span><span class="rx-spin xs"></span><span class="rx-spin grey"></span><span class="rx-spin s grey"></span></div>
    </div>
    <div class="spec-g--x" data-a="sw">
      <p class="spec-t">Switches</p>
      <div class="spec-tbl" style="grid-template-columns:44px repeat(3,auto)"><span></span><span class="h">Default</span><span class="h">Hover</span><span class="h">Disabled</span>
        <span class="h">Off</span><span class="sp-sw"><i></i></span><span class="sp-sw hov"><i></i></span><span class="sp-sw dis"><i></i></span>
        <span class="h">On</span><span class="sp-sw on"><i></i></span><span class="sp-sw on hov"><i></i></span><span class="sp-sw on dis"><i></i></span></div>
    </div>
    <div class="spec-g--x" data-a="seg">
      <p class="spec-t">Segmented control</p>
      <div style="display:grid;gap:12px;justify-items:start"><span class="rx-seg"><button aria-pressed="true" tabindex="-1">vs prior 7 days</button><button tabindex="-1">vs last year</button></span>
      <span class="rx-seg"><button tabindex="-1">Country</button><button aria-pressed="true" tabindex="-1">Campaign type</button><button tabindex="-1">Device</button></span></div>
    </div>
    <div class="spec-g--x" data-a="ban">
      <p class="spec-t">Banners and toasts</p>
      <div style="display:grid;gap:10px">
        <div class="rx-banner" style="margin:0"><span>Recon suggests moving <b>CAD 1,500/day</b> to PMax · Bedroom.</span><span class="rx-btn rx-btn--primary rx-btn--sm">Apply</span></div>
        <div class="rx-banner is-ok" style="margin:0"><span><b>Budgets saved.</b> Google Ads applies them in a few minutes.</span></div>
        <div class="rx-banner is-err" style="margin:0"><span>Over the account cap by <b>CAD 1,200</b>.</span></div>
        <div style="display:flex;gap:10px;align-items:center"><span class="sp-toast">CAD 1,500/day moved <b>Undo</b></span><span class="sp-tip">Start here: apply the suggestion</span></div>
      </div>
    </div>
  </div>`;
  const AREAS = ['btn', 'chk', 'inp', 'tag', 'cal', 'tre', 'prg'];
  [...spec.querySelector('.spec').children].forEach((el, i) => { if (!el.dataset.a) el.dataset.a = AREAS[i]; });
  spec.querySelectorAll('[data-ind]').forEach(el => { el.indeterminate = true; });
}

/* ---------- Screens ---------- */
const frames = [...document.querySelectorAll('.sc-frame[data-screen]')];
if (frames.length) {
const D = ['Aug 5', 'Aug 6', 'Aug 7', 'Aug 8', 'Aug 9', 'Aug 10', 'Aug 11'];
const line = (a, w, h, lo, hi) => a.map((v, i) => `${i ? 'L' : 'M'}${(i * w / (a.length - 1)).toFixed(1)},${(h - (v - lo) / (hi - lo) * h).toFixed(1)}`).join('');
const chart = (series, opt = {}) => { const w = 1000, h = 200; const lo = opt.lo ?? 0, hi = opt.hi ?? 100;
  return `<svg viewBox="0 0 ${w} ${h + 24}" preserveAspectRatio="none" aria-hidden="true">${[0, .5, 1].map(f => `<line x1="0" x2="${w}" y1="${h * f}" y2="${h * f}" stroke="var(--line)"/>`).join('')}
  ${series.map((s, k) => `${s.area ? `<path d="${line(s.d, w, h, lo, hi)}L${w},${h}L0,${h}Z" fill="${s.c}" opacity=".12"/>` : ''}<path d="${line(s.d, w, h, lo, hi)}" fill="none" stroke="${s.c}" stroke-width="${s.dash ? 1.5 : 2.5}" ${s.dash ? 'stroke-dasharray="6 5"' : ''} vector-effect="non-scaling-stroke"/>`).join('')}
  ${(opt.labels || []).map((l, i, all) => `<text x="${i * w / (all.length - 1)}" y="${h + 18}" font-size="11" fill="var(--fa)" text-anchor="${i === 0 ? 'start' : i === all.length - 1 ? 'end' : 'middle'}">${l}</text>`).join('')}</svg>`; };
const top = (q = 'Your domain - the site this workspace runs', loc = false) => `<div class="sc-top"><span class="sc-search"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg>${q}<i>/</i></span>${loc ? '<span class="sc-sel">US / en ▾</span>' : ''}<span class="sc-run">Run</span></div>`;
const banner = n => `<div class="sc-banner"><b>${n} synthetic dataset</b><span>Northstar Home · fictional local preview data</span><span class="sc-btn sc-btn--s">Back to Today</span></div>`;
const kpi = (l, v, d, s, pos) => `<div class="sc-card sc-kpi"><b>${l}</b><strong>${v}</strong>${d ? `<em class="${pos ? 'pos' : ''}">${d}</em>` : ''}${s ? `<small>${s}</small>` : ''}</div>`;
const valD = [228, 219, 222, 190, 195, 166, 177], spD = [150, 146, 156, 140, 145, 128, 134];
const sess = [33, 40, 31, 26, 29, 33, 28, 26, 22, 23, 22, 23, 24, 23, 22, 21, 22, 22, 23, 23, 21, 20, 19, 19, 20, 19, 20, 21];

const S = {
  morning: (v, t) => v === 'new' ? `${top()}<div class="sc-in">${banner('Google Ads')}
    <div class="sc-pill"><b>Northstar Home - Main</b><span class="sc-tag sc-tag--ok">Fresh</span><span>Synthetic data through 2026-08-11</span><a>Data basis ›</a></div>
    <div class="sc-head"><div><p class="sc-kick">Account briefing</p><h3 class="sc-h1">Morning</h3><p class="sc-desc">See what changed, what caused most of the movement, and where to investigate first.</p><p class="sc-meta">northstarhome.test · Aug 5 to Aug 11 vs Jul 29 to Aug 4</p></div><div class="sc-btns"><span class="sc-btn">Last 7 complete days</span><span class="sc-btn sc-btn--p">Open work queue</span></div></div>
    <div class="sc-card sc-row" style="margin-top:20px;padding:10px 12px"><span class="sc-segs"><span class="on">vs prior 7</span><span>vs last year</span></span><span style="color:var(--mu);font-size:12px"><span class="sc-tag sc-tag--warn">Maturing data</span> Values can continue attributing</span></div>
    <div class="sc-grid" style="grid-template-columns:repeat(5,1fr)">${kpi('Spend', 'CAD 214,760', '-8.4%', '-CAD 19,690')}${kpi('Conversions', '1,486', '-11.2%', '187 fewer · maturing')}${kpi('Conversion value', 'CAD 1,426,920', '-9.8%', '-CAD 155,120 · maturing')}${kpi('ROAS', '6.64x', '-1.5%', '-0.10x · maturing')}${kpi('CPA', 'CAD 145', '+3.1%', '+CAD 4 · maturing')}</div>
    <div class="sc-grid" style="grid-template-columns:1.85fr 1fr"><div class="sc-card"><div class="sc-row"><div><p class="sc-kick">Performance trend</p><p class="sc-title">Value declined faster than spend</p></div><span class="sc-legend"><span style="--c:var(--a)">Value</span><span style="--c:var(--fa)">Spend</span></span></div><div class="sc-chart" style="margin-top:12px">${chart([{ d: valD, c: 'var(--a)', area: 1 }, { d: spD, c: 'var(--fa)', dash: 1 }], { lo: 100, hi: 240, labels: ['Aug 5', 'Aug 7', 'Aug 9', 'Aug 11'] })}</div></div>
      <div class="sc-card"><p class="sc-kick">Primary driver</p><p class="sc-title">Canada explains most of the decline</p><p class="sc-big">-CAD 121,040</p><p class="sc-meta" style="margin:0 0 14px">conversion value vs prior period</p><div class="sc-row" style="font-size:12px;font-weight:600"><span>Share of total decline</span><b style="font-size:15px">78%</b></div><div class="sc-bar"><i style="width:78%"></i></div><div class="sc-kv"><span>Spend movement</span><b>-CAD 14,880</b></div><div class="sc-kv"><span>Spend share</span><b>+0.6 pts</b></div><div class="sc-kv"><span>Confidence</span><span class="sc-tag sc-tag--ok">Measured</span></div><span class="sc-btn" style="margin-top:8px">Inspect Canada campaigns</span></div></div>
    <div class="sc-card" style="margin-top:12px"><div class="sc-row"><div><p class="sc-kick">Signals to investigate</p><p class="sc-title">Three movements explain most of the period</p></div><span style="color:var(--mu);font-size:12px">Observation, not proof of cause</span></div>
      <div class="sc-sig"><div><p class="sc-kick">Campaign type</p><b>Search value fell CAD 97,140</b><p>63% of the account decline, while spend fell CAD 11,220.</p></div><div><p class="sc-kick">Brand mix</p><b>Non-brand lost 3.8 share points</b><p>Conversion value fell CAD 41,620 across the same window.</p></div><div><p class="sc-kick">Business line</p><b>Bedroom value fell CAD 74,880</b><p>48% of the account decline is associated with this line.</p></div></div></div>
  </div>`
  : `${top()}<div class="sc-in">${banner('Google Ads')}
    <div class="sc-pill"><b>Northstar Home - Main</b><span class="sc-tag sc-tag--ok">Fresh</span><span>Synthetic data through 2026-08-11</span><a>Data basis ›</a></div>
    <div class="sc-head"><div><h3 class="sc-h1">Morning</h3><p class="sc-desc">Read what changed in account performance by meaningful segment, whether the numbers can be trusted yet, and where attention belongs.</p><p class="sc-meta">northstarhome.test · Aug 5 to Aug 11 vs Jul 29 to Aug 4</p></div><span class="sc-btn">Last 7 complete days</span></div>
    <div class="sc-chips" style="margin-top:20px"><span class="on">vs prior 7</span><span>vs last year</span></div>
    <div class="sc-card" style="margin-top:14px;padding:10px"><div class="sc-grid" style="margin:0;grid-template-columns:repeat(5,1fr)">${kpi('Spend', 'CAD 214,760', '-8.4% (-CAD 19,690)')}${kpi('Conversions · maturing', '1,486', '-11.2% (-187)')}${kpi('Conversion value · maturing', 'CAD 1,426,920', '-9.8% (-CAD 155,120)')}${kpi('ROAS · maturing', '6.64x', '-1.5% (-0.10x)')}${kpi('CPA · maturing', 'CAD 145', '+3.1% (+CAD 4)')}</div><p class="sc-note"><b style="color:var(--a)">What does maturing mean?</b> Conversions keep attributing for up to the account horizon; marked numbers are floors, not finals.</p></div>
    <div class="sc-card" style="margin-top:12px"><p class="sc-title">What moved</p>
      <div class="sc-acc open">▾ CA’s value fell CAD 121,040, about 78% of the account’s CAD 155,120 decline.<p>Window Aug 5 to Aug 11 vs Jul 29 to Aug 4.<br>This segment’s value moved -CAD 121,040; spend moved -CAD 14,880.<br>The account’s value moved -CAD 155,120; this segment is about 78% of that move.<br>Spend share moved +0.6 points.</p></div>
      <div class="sc-acc">▸ Search’s value fell CAD 97,140, about 63% of the account’s CAD 155,120 decline.</div>
      <div class="sc-acc">▸ Non-brand lost 3.8 spend-share points while its value fell CAD 41,620.</div>
      <div class="sc-acc">▸ Bedroom’s value fell CAD 74,880, about 48% of the account’s CAD 155,120 decline.</div>
      <p class="sc-note">Observation, not cause. Each fact expands its arithmetic; it never recommends a Google Ads change.</p></div>
    <div class="sc-card" style="margin-top:12px"><p class="sc-title" style="margin-bottom:12px">Break down by</p><div class="sc-chips"><span class="on">Campaign type · Ready</span><span>Campaign · Ready</span><span>Brand / non-brand · Inferred</span><span>Business line · Inferred</span><span>Market · Inferred</span><span>Device · Limited</span><span>Network · Limited</span><span>Product / SKU · Limited</span></div></div>
  </div>`,

  analytics: v => v === 'new' ? `${top(undefined, true)}<div class="sc-in">${banner('Analytics')}
    <div class="sc-pill"><b>northstarhome.test</b><span class="sc-tag sc-tag--ok">Fresh</span><span>Synthetic data through 2026-08-11</span><a>Data basis ›</a></div>
    <div class="sc-head"><div><p class="sc-kick">Measurement briefing</p><h3 class="sc-h1">Analytics</h3><p class="sc-desc">Track business performance, understand what changed, and separate measurement problems from real movement.</p></div><div class="sc-btns"><span class="sc-btn">Jul 15 - Aug 11</span><span class="sc-btn sc-btn--p">Run engine now</span></div></div>
    <div class="sc-card sc-row" style="margin-top:20px;padding:10px 12px"><span style="font-size:12px;color:var(--mu)"><span class="sc-tag sc-tag--ok">Measurement gate holds</span> Synthetic GA4 fixture · 112 open / 63 verified</span><a style="color:var(--a);font-size:12px;font-weight:600">View source details ›</a></div>
    <div class="sc-grid" style="grid-template-columns:repeat(4,1fr)">${kpi('Sessions', '742.3K', '-3.5% vs prior', '+10.2% vs last year')}${kpi('Conversions', '10,840', '-1.6% vs prior', '+6.8% vs last year')}${kpi('Revenue', '$11.28M', '-1.9% vs prior', '+2.4% vs last year')}${kpi('Average order value', '$1,041', '-0.3% vs prior', 'Synthetic revenue fixture')}</div>
    <div class="sc-grid" style="grid-template-columns:1.85fr 1fr"><div class="sc-card"><div class="sc-row"><div><p class="sc-kick">28-day performance</p><p class="sc-title">Sessions are softening, but conversion rate is holding</p></div><span class="sc-segs"><span class="on">Sessions</span><span>Revenue</span><span>Conversions</span></span></div><div class="sc-chart" style="margin-top:12px">${chart([{ d: sess, c: 'var(--a)', area: 1 }, { d: sess.map((x, i) => 13 + (i % 3) * 0.4), c: 'var(--pos)', dash: 1 }], { lo: 0, hi: 44, labels: ['Jul 15', 'Jul 22', 'Jul 29', 'Aug 5', 'Aug 11'] })}</div>
      <div class="sc-sig" style="margin-top:4px"><div><p class="sc-meta" style="margin:0">Period change</p><b style="color:var(--neg)">-3.5%</b></div><div><p class="sc-meta" style="margin:0">Conversion rate</p><b>1.46%</b></div><div><p class="sc-meta" style="margin:0">Best day</p><b>Jul 16 · 41.9K</b></div></div></div>
      <div class="sc-card"><p class="sc-kick">Measurement health</p><p class="sc-title">Trust the trend, fix the gaps</p><div class="sc-score" style="margin:16px 0"><strong>82</strong><span><b>Good foundation</b><br><small style="color:var(--mu)">4 checks need attention</small></span><span class="sc-tag sc-tag--ok" style="margin-left:auto">Gate holds</span></div>
        ${[['Collection coverage', 92, ''], ['Consent signals', 68, 'alt'], ['Landing page data', 94, ''], ['Ecommerce events', 74, 'alt']].map(([l, p, c]) => `<div class="sc-row" style="font-size:11px"><span>${l}</span><b>${p}%</b></div><div class="sc-bar"><i class="${c}" style="width:${p}%"></i></div>`).join('')}<span class="sc-btn">Review tracking health</span></div></div>
    <div class="sc-card" style="margin-top:12px;background:var(--a-soft);border-color:var(--a-line)"><p class="sc-kick">Executive read</p><p class="sc-title">Revenue is down $221.6K, but most signals remain ahead of last year</p><p class="sc-desc" style="font-size:13px">742,300 visits produced 10,840 conversions and $11,284,600 in fictional revenue. The current priority is measurement quality.</p></div>
  </div>`
  : `${top(undefined, true)}<div class="sc-in">${banner('Analytics')}
    <div class="sc-pill"><b>northstarhome.test</b><span class="sc-tag sc-tag--ok">Fresh</span><span>Synthetic data through 2026-08-11</span><a>Data basis ›</a></div>
    <div class="sc-head"><div><h3 class="sc-h1">Briefing</h3><p class="sc-desc">What your site’s measurement says: traffic, conversions and revenue, and the findings that move money.</p></div><span class="sc-btn">Run engine now</span></div>
    <div class="sc-cells" style="grid-template-columns:repeat(6,1fr)">${[['Successful GA4 window', '2026-07-15 to 2026-08-11'], ['Compared with', '2026-06-17 to 2026-07-14'], ['Same weeks last year', '2025-07-15 to 2025-08-11'], ['Source', 'Synthetic GA4 fixture'], ['Measurement gate', 'Synthetic measurement gate holds'], ['Work and history', '112 open / 63 verified']].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
    <div class="sc-card" style="margin-top:12px;display:grid;grid-template-columns:1fr 120px;gap:20px;align-items:center"><div><p style="margin:0 0 10px;color:var(--a);font-weight:700">● 44 worth doing now</p><p style="margin:0;font-size:14px">Your site had <b>742,300 visits</b> in the last 28 days, down from 768,900. Those visits produced <b>10,840 conversions</b> and <b>$11,284,600 in revenue</b>.</p><p class="sc-note">Fictional measurement data generated for this local preview.</p></div><div style="background:var(--a-soft);padding:24px 16px;border-radius:4px"><strong style="font-size:28px">112</strong><br><small>current findings</small></div></div>
    <div class="sc-grid" style="grid-template-columns:repeat(4,1fr)">${kpi('Sessions, 28 days', '742.3K', '', '▼3.5% vs prior · ▲10.2% vs last year')}${kpi('Conversions', '10,840', '', '▼1.6% vs prior · ▲6.8% vs last year')}${kpi('Revenue', '$11,284,600', '', '▼1.9% vs prior · ▲2.4% vs last year')}${kpi('Average order value', '$1,041', '', 'synthetic data')}</div>
    <div class="sc-card" style="margin-top:12px"><div class="sc-row"><p class="sc-title">Sessions and conversions per day</p><span class="sc-chips"><span>sessions</span><span>conversions</span></span></div><div class="sc-chart" style="margin-top:12px;background:var(--track);padding:10px">${chart([{ d: sess, c: '#1e4fa3' }, { d: sess.map(() => 2), c: '#1f6b4a' }], { lo: 0, hi: 44, labels: ['07-15', '07-28', '08-11'] })}</div></div>
  </div>`,

  explorer: v => v === 'new' ? `${top('Any domain or keyword', true)}<div class="sc-in">${banner('Site Explorer')}
    <div class="sc-pill"><b>northstarhome.test</b><span class="sc-tag sc-tag--warn">Estimates</span><span>Synthetic dates shown per table · Fictional provider index</span></div>
    <div class="sc-head"><div><p class="sc-kick">Domain overview</p><h3 class="sc-h1">northstarhome.test</h3><p class="sc-desc">Understand visibility, authority, and the search channels driving this fictional domain.</p></div><div class="sc-btns"><span class="sc-btn">US / en</span><span class="sc-btn sc-btn--p">Export report ↗</span></div></div>
    <div class="sc-card sc-row" style="margin-top:20px;padding:10px 12px"><span style="font-size:12px;color:var(--mu)"><span class="sc-tag sc-tag--warn">Synthetic sample</span> Provider estimates · confidence bands shown where available</span><a style="color:var(--a);font-size:12px;font-weight:600">How estimates work ›</a></div>
    <div class="sc-grid" style="grid-template-columns:repeat(4,1fr)">${kpi('Estimated visits / mo', '48,200', '+8.4%', 'vs prior month', 1)}${kpi('Organic keywords', '6,310', '+96 new', '41 lost · 284 in top 3', 1)}${kpi('Referring domains', '6,420', '+3.2%', '782K total backlinks', 1)}${kpi('Paid keywords', '184', '-12.0%', '3,760 est. paid visits')}</div>
    <div class="sc-grid" style="grid-template-columns:1.85fr 1fr"><div class="sc-card"><div class="sc-row"><div><p class="sc-kick">Search visibility</p><p class="sc-title">Organic traffic is growing while paid visibility softens</p></div><span class="sc-legend"><span style="--c:var(--a)">Organic traffic</span><span style="--c:var(--fa)">Paid traffic</span></span></div><div class="sc-chart" style="margin-top:12px">${chart([{ d: [20, 21, 22, 23, 25, 24, 28, 30, 32, 31, 35, 37, 39], c: 'var(--a)', area: 1 }, { d: [14, 14, 13, 14, 14, 13, 13, 13, 12, 12, 11, 11, 11], c: 'var(--fa)', dash: 1 }], { lo: 0, hi: 50, labels: ['Sep', 'Dec', 'Mar', 'Jun', 'Aug'] })}</div>
      <div class="sc-sig" style="margin-top:4px"><div><p class="sc-meta" style="margin:0">12-month growth</p><b>+26.8%</b></div><div><p class="sc-meta" style="margin:0">Top-3 keywords</p><b>284</b></div><div><p class="sc-meta" style="margin:0">Traffic value</p><b>CAD 186K</b></div></div></div>
      <div class="sc-card"><p class="sc-kick">Authority snapshot</p><p class="sc-title">Healthy profile with cleanup opportunity</p><div class="sc-score" style="margin:16px 0"><svg viewBox="0 0 60 60" width="60" height="60"><circle cx="30" cy="30" r="24" fill="none" stroke="var(--line)" stroke-width="5"/><circle cx="30" cy="30" r="24" fill="none" stroke="var(--a)" stroke-width="5" stroke-dasharray="151" stroke-dashoffset="92" transform="rotate(-90 30 30)" stroke-linecap="round"/><text x="30" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="var(--tx)">39</text></svg><span><small style="color:var(--mu)">Domain rating</small><br><span class="sc-tag sc-tag--warn">Sample</span></span></div>
        <div class="sc-kv"><span>Provider DR</span><b>41</b></div><div class="sc-kv"><span>Backlinks</span><b>782K</b></div><div class="sc-kv"><span>Broken links</span><b style="color:var(--neg)">814</b></div><div class="sc-kv"><span>Nofollow domains</span><b>1,906</b></div><span class="sc-btn" style="margin-top:6px">Open backlink profile</span></div></div>
    <div class="sc-tabs"><span class="on">Overview</span><span>Backlink profile</span><span>Organic search</span><span>Paid search</span></div>
    <div class="sc-grid" style="grid-template-columns:1fr 1fr"><div class="sc-card"><div class="sc-row"><div><p class="sc-kick">Ranking distribution</p><p class="sc-title">Most keywords still sit outside the top 20</p></div><span class="sc-tag sc-tag--a">6,310 total</span></div>${[['1-3', 284, 12], ['4-10', 716, 31], ['11-20', 1080, 47], ['21-50', 1910, 83], ['51+', 2320, 100]].map(([r, n, p]) => `<div class="sc-rank"><span>${r}</span><span class="sc-bar"><i style="width:${p}%;${r === '51+' ? 'background:var(--fa)' : ''}"></i></span><b>${n.toLocaleString('en')}</b></div>`).join('')}</div>
      <div class="sc-card"><p class="sc-kick">Traffic by market</p><p class="sc-title">United States drives two-thirds of visits</p>${[['United States', '2,940 keywords', 31700, 66], ['Canada', '1,180 keywords', 8900, 19], ['United Kingdom', '760 keywords', 5100, 11], ['Australia', '430 keywords', 2600, 5]].map(([m, k, n, p]) => `<div class="sc-mkt"><span><b>${m}</b><small>${k}</small></span><span class="sc-bar"><i style="width:${p}%"></i></span><b>${n.toLocaleString('en')}</b></div>`).join('')}</div></div>
  </div>`
  : `${top('Any domain or keyword', true)}<div class="sc-in">${banner('Site Explorer')}
    <div class="sc-pill"><b>northstarhome.test</b><span class="sc-tag sc-tag--a">Estimates</span><span>synthetic dates shown per table · fictional provider index</span></div>
    <div class="sc-banner" style="margin-top:12px"><b>SYNTHETIC SAMPLE</b><span>All market and backlink metrics are fictional.</span></div>
    <div class="sc-head"><div><h3 class="sc-h1">northstarhome.test</h3><p class="sc-desc">The research dossier: the whole fictional domain on one page, then four lenses in.</p></div><span class="sc-btn sc-btn--p">White-label report ↗</span></div>
    <div class="sc-cells" style="grid-template-columns:repeat(3,1fr)">${[['Target', 'northstarhome.test'], ['Market', 'US / en'], ['Basis', 'Provider index']].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
    <div class="sc-card" style="margin-top:12px;display:grid;grid-template-columns:1.4fr repeat(4,auto);gap:24px;align-items:center"><div><p style="margin:0 0 8px;color:var(--a);font-weight:700">● Synthetic sample</p><p style="margin:0">This page demonstrates populated, partial, and unavailable interface states without customer data.</p></div>${[['est. visits / mo', '48,200'], ['organic keywords', '6,310'], ['ref. domains', '6,420'], ['paid keywords', '184']].map(([a, b]) => `<div style="border-left:1px solid var(--line);padding-left:16px"><small style="color:var(--mu)">${a}</small><br><strong style="font-size:20px">${b}</strong></div>`).join('')}</div>
    <div class="sc-grid" style="grid-template-columns:repeat(3,1fr)"><div class="sc-card"><p class="sc-title">AI presence <span class="sc-tag sc-tag--a">new index</span></p><table class="sc-tbl" style="margin-top:10px"><tr><th>Surface</th><th>Presence</th></tr><tr><td>Google AI Overviews</td><td>no SERP reads yet</td></tr><tr><td>ChatGPT / Gemini / Claude / Perplexity</td><td style="color:var(--a)">run read ›</td></tr></table></div>
      <div class="sc-card"><p class="sc-title">Backlink profile <span class="sc-tag sc-tag--a">sample</span></p><div style="display:flex;gap:10px;align-items:center;margin-top:14px"><svg viewBox="0 0 60 60" width="64" height="64"><circle cx="30" cy="30" r="25" fill="none" stroke="var(--a)" stroke-width="4"/><text x="30" y="35" text-anchor="middle" font-size="14" font-weight="700" fill="var(--tx)">39</text></svg><svg viewBox="0 0 60 60" width="64" height="64"><circle cx="30" cy="30" r="25" fill="none" stroke="var(--line)" stroke-width="4"/><text x="30" y="35" text-anchor="middle" font-size="14" font-weight="700" fill="var(--tx)">41</text></svg><div style="flex:1;font-size:11px">${[['Backlinks', '782K'], ['Ref. domains', '6,420'], ['Broken', '814'], ['Nofollow domains', '1,906']].map(([a, b]) => `<div class="sc-row" style="padding:3px 0"><span>${a}</span><b>${b}</b></div>`).join('')}</div></div></div>
      <div class="sc-card"><p class="sc-title">Search</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:14px">${[['Organic keywords', '6,310'], ['Organic traffic', '48,200'], ['Paid keywords', '184'], ['Paid traffic', '3,760']].map(([a, b]) => `<div><small style="color:var(--a);font-weight:700;font-size:10px;text-transform:uppercase">${a}</small><br><b>${b}</b></div>`).join('')}</div></div></div>
    <div class="sc-tabs"><span class="on">General</span><span>Backlink profile</span><span>Organic search</span><span>Paid search</span></div>
    <div class="sc-grid" style="grid-template-columns:1.8fr 1fr"><div class="sc-card" style="min-height:160px"><p class="sc-title">Performance</p></div><div class="sc-card"><p class="sc-title">Traffic by location</p><table class="sc-tbl" style="margin-top:8px"><tr><td>United States</td><td>31,700</td><td>65.8%</td></tr><tr><td>Canada</td><td>8,900</td><td>18.5%</td></tr></table></div></div>
  </div>`,
};

const BG = { 'new-light': '#ffffff', 'new-dark': '#10151f', 'old-light': '#f3efe9', 'old-dark': '#1c1a18' };
const render = f => {
  const key = `${f.dataset.v}-${f.dataset.t}`;
  f.style.setProperty('--sc-bg', BG[key]);
  f.innerHTML = `<div class="sc-scale" aria-hidden="true"><div class="sc sc--${key}">${S[f.dataset.screen](f.dataset.v, f.dataset.t)}</div></div>`;
  f.setAttribute('role', 'img');
  fitOne(f);
};
frames.forEach(render);
window.reconScreens = { render };
}
/* Every frame is drawn at 1200px and scaled to fit, so it behaves like an image at any size. */
function fitOne(f) {
  const el = f.firstElementChild; if (!el) return;
  const W = +f.dataset.w || 1200;
  const crop = f.dataset.cropM && innerWidth <= 600 ? f.dataset.cropM.split(',').map(Number) : null;
  if (crop) {
    /* Phones: show one region at a readable size instead of the whole sheet as a texture. */
    const [x, y, w, h] = crop, s = f.clientWidth / w;
    el.style.transform = `translate(${-x * s}px, ${-y * s}px) scale(${s})`;
    f.style.height = Math.round(h * s) + 'px'; return;
  }
  if (f.hasAttribute('data-fill')) {
    /* Show the whole screen: fit by height, centre it, and let the frame's background fill the sides. */
    const H = +f.dataset.h || 1050, s = Math.min(f.clientWidth / W, f.clientHeight / H);
    el.style.transform = `translateX(${(f.clientWidth - W * s) / 2}px) scale(${s})`; return;
  }
  const s = f.clientWidth / W; el.style.transform = `scale(${s})`;
  f.style.height = Math.round((+f.dataset.h || el.offsetHeight) * s) + 'px';
}
const fitAll = () => document.querySelectorAll('.sc-frame').forEach(fitOne);
fitAll();
new ResizeObserver(fitAll).observe(document.body);
if (document.fonts) document.fonts.ready.then(fitAll);
}
