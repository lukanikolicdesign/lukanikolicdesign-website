{
const root = document.getElementById('recon-demo');
if (root) {

const I = {
  today: '<path d="M12 3v2M12 19v2M5 12H3M21 12h-2M6.3 6.3 4.9 4.9M19.1 19.1l-1.4-1.4M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/><circle cx="12" cy="12" r="4"/>',
  ads: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
  budget: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>',
  chart: '<path d="M4 19V5M4 19h16"/><path d="m7 14 4-4 3 3 5-6"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  hash: '<path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/>',
};
const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const cad = n => 'CAD ' + Math.round(n).toLocaleString('en-CA');
const $ = (s, el = root) => el.querySelector(s);
const $$ = (s, el = root) => [...el.querySelectorAll(s)];

/* ---------- State ---------- */
const S = {
  view: 'today',
  recs: { budget: 'open', ad: 'open', pause: 'open' },
  camps: [
    { id: 'brand', name: 'Search · Brand', type: 'Search', budget: 11000, roas: 4.1, c: '#527afd', on: true },
    { id: 'bedroom', name: 'PMax · Bedroom', type: 'Performance Max', budget: 9000, roas: 9.8, c: '#2fa37a', on: true },
    { id: 'linen', name: 'Search · Linen sale', type: 'Search', budget: 10000, roas: 6.5, c: '#e59a3c', on: true },
    { id: 'pillows', name: 'Search · Throw pillows', type: 'Search', budget: 30, roas: 0, c: '#9aa3b5', on: true },
  ],
  cap: 32000,
  budgetSaved: false,
  ad: { h1: 'Linen bedding sale', h2: 'Shop now today', h3: 'Free shipping over CAD 75', d: 'Stonewashed linen sheets and duvet covers in 12 colours. Breathable, soft, made to last.', img: 0, h2flag: 'low' },
  cmp: 'prior',
  dim: 'country',
  prev: {}, at: {}, adFrom: 'Shop now today', justRec: null, doneIn: null, seenDone: false,
};
const pick = () => JSON.stringify({ recs: S.recs, camps: S.camps, budgetSaved: S.budgetSaved, ad: S.ad, prev: S.prev, at: S.at, doneIn: S.doneIn, seenDone: S.seenDone });
const INIT = pick();
const UI = { started: false, guided: true, t0: 0 };
let lastSnap = null;
const snap = () => { lastSnap = pick(); };
const clock = () => '8:' + String(Math.min(59, 1 + Math.floor((Date.now() - (UI.t0 || Date.now())) / 60000))).padStart(2, '0');
const fmtTime = ms => { const t = Math.max(1, Math.round(ms / 1000)); return t < 60 ? `${t} seconds` : `${Math.floor(t / 60)} min ${t % 60} s`; };

/* ---------- Shell ---------- */
const tabs = [
  ['today', 'Today', 'today'], ['ads', 'Ads', 'ads'], ['budgets', 'Budgets', 'budget'], ['analytics', 'Analytics', 'chart'],
];
root.innerHTML = `
<div class="rx-tasks" id="rx-tasks" aria-label="Demo tasks"></div>
<div class="rx-window">
  <div class="rx-top">
    <span class="rx-logo"><i>${ic('chart')}</i>Recon</span>
    <span class="rx-account"><span class="rx-av">NH</span>Northstar Home · Main <span class="rx-tag rx-tag--ok">Fresh</span></span>
    <span class="rx-date">Wed, Aug 12 · 8:00</span>
  </div>
  <div class="rx-body">
    <div class="rx-side" role="tablist" aria-label="Recon sections">
      ${tabs.map(([id, label, icon]) => `<button class="rx-tab" role="tab" id="rx-tab-${id}" aria-controls="rx-view-${id}" data-view="${id}">${ic(icon)}<span>${label}</span>${id === 'today' ? '<span class="rx-count" id="rx-count">3</span>' : ''}</button>`).join('')}
    </div>
    <div class="rx-main">
      <section class="rx-view" role="tabpanel" id="rx-view-today" aria-labelledby="rx-tab-today"></section>
      <section class="rx-view" role="tabpanel" id="rx-view-ads" aria-labelledby="rx-tab-ads" hidden></section>
      <section class="rx-view" role="tabpanel" id="rx-view-budgets" aria-labelledby="rx-tab-budgets" hidden></section>
      <section class="rx-view" role="tabpanel" id="rx-view-analytics" aria-labelledby="rx-tab-analytics" hidden></section>
    </div>
  </div>
  <div class="rx-toast" id="rx-toast" role="status" aria-live="polite"></div>
  <div class="rx-coach" id="rx-coach" hidden></div>
  <div class="rx-intro" id="rx-intro">
    <div class="rx-intro-card">
      <p class="rx-kicker">Interactive demo</p>
      <h3 class="rx-h">Run this morning’s review</h3>
      <p class="rx-sub">Recon sent three changes to Slack overnight. Review them the way the team does: move budget, fix an ad, pause a campaign. It takes about a minute.</p>
      <div class="rx-intro-actions"><button class="rx-btn rx-btn--primary rx-btn--lg" id="rx-start">Start the demo ${ic('arrow')}</button><button class="rx-btn rx-btn--transparent" id="rx-explore">Explore on my own</button></div>
      <p class="rx-intro-note">Northstar Home and all figures are fictional.</p>
    </div>
  </div>
</div>`;

let toastT;
const toast = (msg, undo = false) => {
  const t = $('#rx-toast'); t.innerHTML = `<span>${msg}</span>${undo ? '<button class="rx-toast-undo" type="button">Undo</button>' : ''}`;
  t.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('is-on'), undo ? 5000 : 2400);
};
const undo = () => {
  if (!lastSnap) return; Object.assign(S, JSON.parse(lastSnap)); lastSnap = null; S.justRec = null;
  go(S.view); toast('Change undone');
};
$('#rx-toast').addEventListener('click', e => { if (e.target.closest('.rx-toast-undo')) undo(); });

const go = view => {
  S.view = view;
  $$('.rx-tab').forEach(t => { const on = t.dataset.view === view; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
  $$('.rx-view').forEach(v => { v.hidden = v.id !== 'rx-view-' + view; });
  render[view]();
  if (view === 'today' && S.doneIn) S.seenDone = true;
  after();
};
$('.rx-side').addEventListener('click', e => { const t = e.target.closest('.rx-tab'); if (t) go(t.dataset.view); });
$('.rx-side').addEventListener('keydown', e => {
  if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  const ids = tabs.map(t => t[0]); let i = ids.indexOf(S.view);
  i = (i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) + ids.length) % ids.length;
  go(ids[i]); $('#rx-tab-' + ids[i]).focus();
});

/* ---------- Actions shared across views ---------- */
const applyBudgetRec = () => {
  S.budgetSaved = true;
  const b = S.camps.find(c => c.id === 'brand'), p = S.camps.find(c => c.id === 'bedroom');
  S.prev = { brand: b.budget, bedroom: p.budget };
  b.budget -= 1500; p.budget += 1500; S.recs.budget = 'applied'; S.at.budget = clock(); S.justRec = 'budget';
};
const applyPause = () => { const c = S.camps.find(c => c.id === 'pillows'); c.on = false; S.recs.pause = 'applied'; S.at.pause = clock(); S.justRec = 'pause'; };
const pending = () => Object.values(S.recs).filter(v => v === 'open').length;
const updateCount = () => { const n = pending(), el = $('#rx-count'); if (el) { el.textContent = n; el.hidden = n === 0; } };

/* ---------- Today ---------- */
const recTag = (st, k) => st === 'applied' ? `<span class="rx-tag rx-tag--ok">${ic('checkc')}Applied by you · ${S.at[k]}</span>`
  : st === 'edited' ? `<span class="rx-tag rx-tag--ok">${ic('checkc')}Sent for review · ${S.at[k]}</span>`
  : st === 'skipped' ? '<span class="rx-tag rx-tag--dis">Skipped</span>' : '<span class="rx-tag rx-tag--warn">Needs review</span>';
const diff = k => {
  const st = S.recs[k]; if (st === 'open' || st === 'skipped') return '';
  const row = (name, a, b) => `<span class="rx-diff-row"><span>${name}</span><del>${a}</del>${ic('arrow', 'rx-diff-ar')}<b>${b}</b></span>`;
  if (k === 'budget') return `<div class="rx-diff">${row('Search · Brand', cad(S.prev.brand), cad(S.prev.brand - 1500))}${row('PMax · Bedroom', cad(S.prev.bedroom), cad(S.prev.bedroom + 1500))}</div>`;
  if (k === 'ad') return `<div class="rx-diff">${row('Headline 2', S.adFrom, S.ad.h2.replace(/</g, '&lt;'))}</div>`;
  return `<div class="rx-diff">${row('Search · Throw pillows', 'Active', 'Paused')}</div>`;
};
const recCls = k => `rx-rec ${S.recs[k] !== 'open' ? 'is-done' : ''} ${S.recs[k] === 'applied' || S.recs[k] === 'edited' ? 'is-ok' : ''} ${S.justRec === k ? 'is-just' : ''}`;
let shownDone = 0;

const render = {};
render.today = () => {
  const done = 3 - pending();
  const head = S.doneIn ? `<div class="rx-done">
      <span class="rx-done-ic">${ic('check')}</span>
      <div class="rx-done-txt"><p class="rx-kicker">Morning review done</p><h3 class="rx-h">3 changes reviewed in ${S.doneIn}</h3><p class="rx-sub">Before Recon, this took a 30-minute meeting with 20 people, every day.</p></div>
      <div class="rx-done-actions"><button class="rx-btn rx-btn--primary rx-btn--sm" data-go="analytics">See what caused the drop</button><button class="rx-btn rx-btn--outline rx-btn--sm" id="rx-reset">Start over</button></div>
    </div>`
    : `<div class="rx-head"><div><p class="rx-kicker">Daily update</p><h3 class="rx-h">Good morning</h3><p class="rx-sub">Recon checked every campaign overnight and sent three changes to Slack.</p></div></div>`;
  $('#rx-view-today').innerHTML = `
  ${head}
  <div class="rx-today">
    <div class="rx-chat">
      <div class="rx-chat-head">${ic('hash', '')}<b>marketing-northstar</b><span>· Slack</span></div>
      <div class="rx-msg">
        <span class="rx-av rx-av--bot">${ic('chart')}</span>
        <div>
          <div class="rx-msg-meta"><b>Recon</b><small>8:00 AM</small></div>
          <p>Value fell 9.8% last week while spend fell 8.4%. Here’s what I’d change today:</p>
          <div class="${recCls('budget')}">
            <div class="rx-rec-top"><h4>Move CAD 1,500/day from Search · Brand to PMax · Bedroom</h4>${recTag(S.recs.budget, 'budget')}</div>
            <p>Brand search is capped by impressions. Bedroom returns 9.8x against 4.1x.</p>${diff('budget')}
            ${S.recs.budget === 'open' ? `<div class="rx-rec-actions"><button class="rx-btn rx-btn--primary rx-btn--sm" data-act="apply-budget">Apply</button><button class="rx-btn rx-btn--outline rx-btn--sm" data-go="budgets">Review in Budgets</button><button class="rx-btn rx-btn--transparent rx-btn--sm" data-act="skip" data-rec="budget">Skip</button></div>` : ''}
          </div>
          <div class="${recCls('ad')}">
            <div class="rx-rec-top"><h4>Rewrite a weak headline in Linen sale</h4>${recTag(S.recs.ad, 'ad')}</div>
            <p>“Shop now today” gets 1.2% CTR against 3.4% for the account.</p>${diff('ad')}
            ${S.recs.ad === 'open' ? `<div class="rx-rec-actions"><button class="rx-btn rx-btn--primary rx-btn--sm" data-go="ads">Open in Ads</button><button class="rx-btn rx-btn--transparent rx-btn--sm" data-act="skip" data-rec="ad">Skip</button></div>` : ''}
          </div>
          <div class="${recCls('pause')}">
            <div class="rx-rec-top"><h4>Pause Search · Throw pillows</h4>${recTag(S.recs.pause, 'pause')}</div>
            <p>CAD 412 spent and no conversions in 14 days.</p>${diff('pause')}
            ${S.recs.pause === 'open' ? `<div class="rx-rec-actions"><button class="rx-btn rx-btn--primary rx-btn--sm" data-act="apply-pause">${ic('pause')}Pause campaign</button><button class="rx-btn rx-btn--transparent rx-btn--sm" data-act="skip" data-rec="pause">Skip</button></div>` : ''}
          </div>
        </div>
      </div>
    </div>
    <div>
      <div class="rx-card">
        <p class="rx-card-title">Reviewed today</p>
        <div class="rx-kv"><span>${done} of 3 changes</span><b>${done === 3 ? 'All done' : 3 - done + ' left'}</b></div>
        <div class="rx-progress" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${done}" aria-label="Changes reviewed"><i style="width:${shownDone / 3 * 100}%"></i></div>
      </div>
      <div class="rx-card">
        <p class="rx-kicker">Primary driver</p>
        <p class="rx-card-title" style="margin-bottom:4px">Canada explains most of the decline</p>
        <p style="margin:0 0 8px;font-size:26px;font-weight:700;color:var(--rx-err)">−CAD 121,040</p>
        <div class="rx-kv"><span>Share of total decline</span><b>78%</b></div>
        <div class="rx-kv"><span>Confidence</span><span class="rx-tag rx-tag--ok">Measured</span></div>
        <button class="rx-btn rx-btn--ghost" style="width:100%;margin-top:8px" data-go="analytics">See the breakdown</button>
      </div>
    </div>
  </div>`;
  updateCount();
  const bar = $('#rx-view-today .rx-progress i');
  requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = done / 3 * 100 + '%'; }));
  shownDone = done; S.justRec = null;
};
$('#rx-view-today').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) return go(b.dataset.go);
  if (b.id === 'rx-reset') { Object.assign(S, JSON.parse(INIT)); lastSnap = null; shownDone = 0; UI.t0 = Date.now(); return go('today'); }
  if (b.dataset.act === 'apply-budget') { snap(); applyBudgetRec(); toast('CAD 1,500/day moved to PMax · Bedroom', true); }
  if (b.dataset.act === 'apply-pause') { snap(); applyPause(); toast('Search · Throw pillows paused', true); }
  if (b.dataset.act === 'skip') { snap(); S.recs[b.dataset.rec] = 'skipped'; S.at[b.dataset.rec] = clock(); S.justRec = b.dataset.rec; toast('Skipped. Recon will check again tomorrow.', true); }
  checkDone(); render.today(); after();
});

/* ---------- Ads ---------- */
const scenes = [
  ['#dfe6f6', '#9fb2e6', '#f6efe4', 'Bed with linen sheets'],
  ['#f3e8dc', '#d9b48f', '#fffaf3', 'Folded linen stack'],
  ['#e3efe8', '#8fbfa6', '#f9fbf7', 'Bedroom with plants'],
];
const sceneSvg = i => { const [bg, a, b] = scenes[i];
  if (i === 0) return `<svg viewBox="0 0 191 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="191" height="100" fill="${bg}"/><rect x="30" y="34" width="12" height="40" rx="3" fill="${a}"/><rect x="36" y="52" width="128" height="26" rx="5" fill="${b}"/><rect x="36" y="58" width="128" height="20" rx="5" fill="${a}" opacity=".55"/><rect x="48" y="44" width="34" height="14" rx="6" fill="#fff"/><rect x="88" y="44" width="34" height="14" rx="6" fill="#fff"/><rect x="40" y="78" width="4" height="8" fill="${a}"/><rect x="156" y="78" width="4" height="8" fill="${a}"/><circle cx="160" cy="24" r="10" fill="#fff" opacity=".7"/></svg>`;
  if (i === 1) return `<svg viewBox="0 0 191 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="191" height="100" fill="${bg}"/><rect x="58" y="70" width="76" height="12" rx="3" fill="${a}"/><rect x="62" y="58" width="68" height="12" rx="3" fill="${b}"/><rect x="60" y="46" width="72" height="12" rx="3" fill="${a}" opacity=".75"/><rect x="64" y="34" width="64" height="12" rx="3" fill="${b}"/><rect x="40" y="82" width="112" height="4" rx="2" fill="${a}" opacity=".5"/></svg>`;
  return `<svg viewBox="0 0 191 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="191" height="100" fill="${bg}"/><rect x="0" y="74" width="191" height="26" fill="${b}"/><rect x="70" y="50" width="96" height="26" rx="5" fill="#fff"/><rect x="70" y="58" width="96" height="18" rx="5" fill="${a}" opacity=".6"/><rect x="26" y="56" width="16" height="20" rx="3" fill="#c9a27e"/><path d="M34 56c-10-10-6-26 0-30 6 4 10 20 0 30Z" fill="${a}"/><path d="M34 56c-14-4-18-14-14-20 8 2 14 10 14 20Z" fill="${a}" opacity=".7"/><rect x="128" y="18" width="30" height="22" rx="2" fill="#fff" opacity=".8"/></svg>`;
};
const LIM = { h1: 30, h2: 30, h3: 30, d: 90 };
const suggestions = ['Stonewashed linen, 30% off', 'Sleep cooler in pure linen', 'Linen sheets from CAD 89'];
const fieldHtml = (k, label, multi) => { const v = S.ad[k]; const over = v.length > LIM[k];
  const flag = k === 'h2' ? (S.ad.h2flag === 'low' ? '<span class="rx-tag rx-tag--warn">Low CTR</span>' : S.ad.h2flag === 'new' ? '<span class="rx-tag rx-tag--info">New</span>' : '') : '';
  const tag = multi ? 'textarea' : 'input';
  return `<div class="rx-field"><label class="rx-label" for="rx-${k}"><span class="rx-label-l">${label} ${flag}</span><span class="rx-n" id="rx-${k}-n">${v.length}/${LIM[k]}</span></label>
  <${tag} class="rx-input" id="rx-${k}" data-k="${k}" ${over ? 'aria-invalid="true"' : ''} aria-describedby="rx-${k}-h" ${multi ? 'rows="3"' : ''}${multi ? '' : ` value="${v.replace(/"/g, '&quot;')}"`}>${multi ? v.replace(/</g, '&lt;') + '</textarea>' : ''}
  <span class="rx-hint ${over ? 'is-error' : ''}" id="rx-${k}-h">${over ? `Too long by ${v.length - LIM[k]} characters` : k === 'd' ? 'Shown under the headlines' : ''}</span></div>`; };
render.ads = () => {
  $('#rx-view-ads').innerHTML = `
  <div class="rx-head"><div><p class="rx-kicker">Ads · Linen sale</p><h3 class="rx-h">Edit responsive search ad</h3><p class="rx-sub">Change copy or the image and see the ad update as you type.</p></div></div>
  <div class="rx-ads">
    <div class="rx-card">
      ${fieldHtml('h1', 'Headline 1')}
      ${fieldHtml('h2', 'Headline 2')}
      <div class="rx-suggest" id="rx-sugg">${S.ad.h2flag === 'low' ? `<button class="rx-btn rx-btn--outline rx-btn--sm" id="rx-rewrite">${ic('pen')}Suggest rewrites</button>` : ''}</div>
      ${fieldHtml('h3', 'Headline 3')}
      ${fieldHtml('d', 'Description', true)}
      <div class="rx-field"><span class="rx-label">Image</span>
        <div class="rx-thumbs" role="group" aria-label="Choose image">${scenes.map((s, i) => `<button class="rx-thumb" data-img="${i}" aria-pressed="${S.ad.img === i}" aria-label="${s[3]}">${sceneSvg(i)}</button>`).join('')}</div></div>
      <div class="rx-foot"><span class="rx-hint" id="rx-ad-status">${S.recs.ad === 'edited' ? 'Sent for review' : 'Draft'}</span><button class="rx-btn rx-btn--primary" id="rx-ad-save">Save and send for review</button></div>
    </div>
    <div>
      <p class="rx-label" style="margin:0 0 8px">Preview</p>
      <div class="rx-preview">
        <div class="rx-preview-img" id="rx-prev-img">${sceneSvg(S.ad.img)}</div>
        <div class="rx-preview-body">
          <div class="rx-preview-spons">Sponsored</div>
          <div class="rx-preview-url">northstarhome.test › linen</div>
          <p class="rx-preview-h" id="rx-prev-h"></p>
          <p class="rx-preview-d" id="rx-prev-d"></p>
        </div>
      </div>
      <div class="rx-card" style="margin-top:12px">
        <div class="rx-kv"><span>Clicks, last 7 days</span><b>2,184</b></div>
        <div class="rx-kv"><span>CTR</span><b>${S.ad.h2flag === 'low' ? '<span class="rx-down">1.2%</span>' : '1.2% <span class="rx-tag rx-tag--info">Testing new copy</span>'}</b></div>
      </div>
    </div>
  </div>`;
  syncPreview();
};
const syncPreview = () => {
  const pv = $('#rx-view-ads .rx-preview'); if (pv) { pv.classList.remove('is-flash'); void pv.offsetWidth; pv.classList.add('is-flash'); }
  $('#rx-prev-h').textContent = [S.ad.h1, S.ad.h2, S.ad.h3].filter(Boolean).join(' | ');
  $('#rx-prev-d').textContent = S.ad.d;
  const bad = Object.keys(LIM).some(k => S.ad[k].length > LIM[k]) || !S.ad.h1.trim();
  $('#rx-ad-save').disabled = bad;
};
$('#rx-view-ads').addEventListener('input', e => {
  const k = e.target.dataset.k; if (!k) return;
  S.ad[k] = e.target.value;
  if (k === 'h2' && S.ad.h2flag === 'low') S.ad.h2flag = 'edited';
  const over = S.ad[k].length > LIM[k];
  $('#rx-' + k + '-n').textContent = `${S.ad[k].length}/${LIM[k]}`;
  if (k === 'h2') after();
  e.target.setAttribute('aria-invalid', over);
  const h = $('#rx-' + k + '-h'); h.classList.toggle('is-error', over);
  h.textContent = over ? `Too long by ${S.ad[k].length - LIM[k]} characters` : k === 'd' ? 'Shown under the headlines' : '';
  syncPreview();
});
$('#rx-view-ads').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'rx-rewrite') {
    b.disabled = true; b.innerHTML = '<span class="rx-spin" aria-hidden="true"></span>Writing…';
    setTimeout(() => { $('#rx-sugg').innerHTML = suggestions.map(s => `<button class="rx-chip" data-s="${s}">${s}</button>`).join(''); after(); }, 900);
  }
  if (b.dataset.s) { S.ad.h2 = b.dataset.s; S.ad.h2flag = 'new'; render.ads(); $('#rx-h2').focus(); }
  if (b.dataset.img) { S.ad.img = +b.dataset.img; $$('.rx-thumb').forEach(t => t.setAttribute('aria-pressed', t === b)); $('#rx-prev-img').innerHTML = sceneSvg(S.ad.img); }
  if (b.id === 'rx-ad-save') {
    if (S.ad.h2.trim().toLowerCase() === 'shop now today') {
      const h = $('#rx-h2-h'); h.classList.add('is-error'); h.textContent = 'This headline still gets 1.2% CTR. Change it or use a suggested rewrite.';
      $('#rx-h2').setAttribute('aria-invalid', 'true'); $('#rx-h2').focus();
      $('#rx-ad-status').textContent = 'Not saved'; return;
    }
    snap(); S.recs.ad = 'edited'; S.at.ad = clock(); S.justRec = 'ad'; updateCount(); $('#rx-ad-status').textContent = 'Saved · sent to Google for review'; toast('Ad saved and sent for review', true); checkDone();
  }
  after();
});

/* ---------- Budgets ---------- */
const total = () => S.camps.reduce((s, c) => s + (c.on ? c.budget : 0), 0);
render.budgets = () => {
  const t = total(), over = t - S.cap;
  $('#rx-view-budgets').innerHTML = `
  <div class="rx-head"><div><p class="rx-kicker">Budgets</p><h3 class="rx-h">Daily budgets</h3><p class="rx-sub">Drag or type a budget. The account cap is ${cad(S.cap)} a day.</p></div></div>
  ${S.recs.budget === 'open' ? `<div class="rx-banner"><span>Recon suggests moving <b>CAD 1,500/day</b> from Search · Brand to PMax · Bedroom.</span><button class="rx-btn rx-btn--primary rx-btn--sm" data-act="apply-budget">Apply suggestion</button></div>` : ''}
  <div class="rx-banner is-ok" id="rx-saved" ${S.budgetSaved ? '' : 'hidden'}><span><b>Budgets saved.</b> Google Ads applies them within a few minutes.</span><button class="rx-btn rx-btn--outline rx-btn--sm" data-go="today">Back to Today</button></div>
  <div class="rx-banner is-err" id="rx-over" ${over > 0 ? '' : 'hidden'}><span>Over the account cap by <b id="rx-over-n">${cad(over)}</b>. Lower a budget to save.</span></div>
  <div class="rx-card">
    <div class="rx-total">Allocated <b id="rx-tot">${cad(t)}</b> of ${cad(S.cap)}</div>
    <div class="rx-alloc" id="rx-alloc">${S.camps.map(c => `<i data-c="${c.id}" style="background:${c.c};width:${(c.on ? c.budget : 0) / Math.max(S.cap, t) * 100}%"></i>`).join('')}</div>
    <div class="rx-legend">${S.camps.map(c => `<span style="--c:${c.c}">${c.name}</span>`).join('')}</div>
    <table class="rx-camps">
      <thead><tr><th>Campaign</th><th class="rx-td-type">Type</th><th>Daily budget</th><th class="num">ROAS</th><th class="num">Value / day</th></tr></thead>
      <tbody>${S.camps.map(c => `<tr class="${S.prev[c.id] !== undefined && S.recs.budget === 'applied' ? 'is-changed' : ''}">
        <td><span class="rx-camp-name" style="--c:${c.c}">${c.name}</span></td>
        <td class="rx-td-type">${c.on ? `<span class="rx-tag">${c.type}</span>` : '<span class="rx-tag rx-tag--dis">Paused</span>'}</td>
        <td class="rx-td-budget"><div class="rx-budget"><input type="range" min="0" max="15000" step="100" value="${c.budget}" data-id="${c.id}" aria-label="${c.name} daily budget" ${c.on ? '' : 'disabled'}><input class="rx-input" type="number" min="0" max="15000" step="100" value="${c.budget}" data-id="${c.id}" aria-label="${c.name} daily budget in CAD" ${c.on ? '' : 'disabled'}></div>${S.prev[c.id] !== undefined && S.recs.budget === 'applied' ? `<small class="rx-was">was <del>${cad(S.prev[c.id])}</del></small>` : ''}</td>
        <td class="num">${c.roas ? c.roas.toFixed(1) + 'x' : '<span class="rx-down">0.0x</span>'}</td>
        <td class="num" data-v="${c.id}">${c.on ? cad(c.budget * c.roas) : '—'}</td></tr>`).join('')}</tbody>
    </table>
    <div class="rx-foot"><span class="rx-total">Projected value at today’s ROAS <b id="rx-val">${cad(S.camps.reduce((s, c) => s + (c.on ? c.budget * c.roas : 0), 0))}</b> a day</span><button class="rx-btn rx-btn--primary" id="rx-save" ${over > 0 || S.budgetSaved ? 'disabled' : ''}>${S.budgetSaved ? 'Saved' : 'Save budgets'}</button></div>
  </div>`;
};
const syncBudgets = () => {
  const t = total(), over = t - S.cap;
  $('#rx-tot').textContent = cad(t);
  $('#rx-over').hidden = over <= 0; $('#rx-over-n').textContent = cad(over);
  $('#rx-save').disabled = over > 0; $('#rx-save').textContent = 'Save budgets'; $('#rx-saved').hidden = true;
  S.camps.forEach(c => {
    $(`#rx-alloc [data-c="${c.id}"]`).style.width = (c.on ? c.budget : 0) / Math.max(S.cap, t) * 100 + '%';
    $(`[data-v="${c.id}"]`).textContent = c.on ? cad(c.budget * c.roas) : '—';
  });
  $('#rx-val').textContent = cad(S.camps.reduce((s, c) => s + (c.on ? c.budget * c.roas : 0), 0));
};
$('#rx-view-budgets').addEventListener('input', e => {
  const id = e.target.dataset.id; if (!id) return;
  const c = S.camps.find(c => c.id === id); c.budget = Math.max(0, Math.min(15000, +e.target.value || 0)); S.budgetSaved = false;
  $$(`[data-id="${id}"]`).forEach(el => { if (el !== e.target) el.value = c.budget; });
  syncBudgets();
});
$('#rx-view-budgets').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.act === 'apply-budget') { snap(); applyBudgetRec(); S.justRec = null; updateCount(); render.budgets(); toast('CAD 1,500/day moved to PMax · Bedroom', true); checkDone(); }
  if (b.dataset.go) return go(b.dataset.go);
  if (b.id === 'rx-save') { S.budgetSaved = true; render.budgets(); $('#rx-saved .rx-btn').focus(); }
  after();
});

/* ---------- Analytics ---------- */
const days = ['Aug 5', 'Aug 6', 'Aug 7', 'Aug 8', 'Aug 9', 'Aug 10', 'Aug 11'];
const val = [232700, 223600, 226100, 194500, 199200, 169900, 180920];
const lastYear = [218900, 210300, 212700, 183000, 187400, 159800, 170252];
const spend = [32100, 31200, 33000, 29800, 30900, 28100, 29660];
const KPI = { prior: [['Spend', 'CAD 214,760', -8.4], ['Conversions', '1,486', -11.2], ['Conversion value', 'CAD 1,426,920', -9.8], ['ROAS', '6.64x', -1.5]],
              year: [['Spend', 'CAD 214,760', 12.1], ['Conversions', '1,486', 4.0], ['Conversion value', 'CAD 1,426,920', 6.3], ['ROAS', '6.64x', -5.2]] };
const DIM = { prior: { country: [['Canada', 78], ['United States', 15], ['United Kingdom', 7]], type: [['Search', 63], ['Performance Max', 29], ['Display', 8]], device: [['Mobile', 54], ['Desktop', 38], ['Tablet', 8]] },
              year: { country: [['Canada', 52], ['United States', 38], ['United Kingdom', 10]], type: [['Performance Max', 61], ['Search', 34], ['Display', 5]], device: [['Mobile', 66], ['Desktop', 30], ['Tablet', 4]] } };
const COPY = { prior: { h: 'Value declined faster than spend', sub: 'Aug 5 to Aug 11, compared with Jul 29 to Aug 4', bars: 'Share of the decline', cmp: 'Spend', aria: 'Line chart: conversion value fell from CAD 232,700 on Aug 5 to CAD 180,920 on Aug 11, while spend fell less.' },
               year: { h: 'Spend grew faster than value', sub: 'Aug 5 to Aug 11, compared with the same week last year', bars: 'Where the growth came from', cmp: 'Last year', aria: 'Line chart: conversion value was above last year on every day from Aug 5 to Aug 11.' } };
render.analytics = () => {
  $('#rx-view-analytics').innerHTML = `
  <div class="rx-head"><div><p class="rx-kicker">Analytics</p><h3 class="rx-h">${COPY[S.cmp].h}</h3><p class="rx-sub">${COPY[S.cmp].sub}</p></div>
    <div class="rx-seg" role="group" aria-label="Compare to"><button data-cmp="prior" aria-pressed="${S.cmp === 'prior'}">vs prior 7 days</button><button data-cmp="year" aria-pressed="${S.cmp === 'year'}">vs last year</button></div></div>
  <dl class="rx-kpis">${KPI[S.cmp].map(([k, v, d]) => `<div class="rx-kpi"><dt>${k}</dt><dd>${v}<span class="rx-delta ${d >= 0 ? 'rx-up' : 'rx-down'}">${d > 0 ? '+' : ''}${d.toFixed(1)}%</span></dd></div>`).join('')}</dl>
  <div class="rx-an">
    <div class="rx-card">
      <div class="rx-head" style="margin-bottom:8px"><p class="rx-card-title" style="margin:0">Performance trend</p><div class="rx-chart-legend"><span style="--c:#527afd">Value</span><span style="--c:#8a90a0">${COPY[S.cmp].cmp}</span></div></div>
      <div class="rx-chart" id="rx-chart"><svg id="rx-svg" role="img" aria-label="${COPY[S.cmp].aria}"></svg><div class="rx-tip" id="rx-tip" hidden></div></div>
    </div>
    <div class="rx-card">
      <p class="rx-card-title">${COPY[S.cmp].bars}</p>
      <div class="rx-seg" role="group" aria-label="Break down by"><button data-dim="country" aria-pressed="${S.dim === 'country'}">Country</button><button data-dim="type" aria-pressed="${S.dim === 'type'}">Campaign type</button><button data-dim="device" aria-pressed="${S.dim === 'device'}">Device</button></div>
      <ul class="rx-bars" id="rx-bars"></ul>
    </div>
  </div>`;
  drawBars(); drawChart();
};
const drawBars = () => { $('#rx-bars').innerHTML = DIM[S.cmp][S.dim].map(([k, v]) => `<li><span class="rx-bar-top"><b>${k}</b><span>${v}%</span></span><span class="rx-bar"><i style="width:0"></i></span></li>`).join('');
  requestAnimationFrame(() => requestAnimationFrame(() => $$('#rx-bars i').forEach((el, i) => { el.style.width = DIM[S.cmp][S.dim][i][1] + '%'; }))); };
const drawChart = () => {
  const svg = $('#rx-svg'); if (!svg || !svg.clientWidth) return;
  const W = svg.clientWidth, H = 220, pl = 8, pr = 8, pt = 16, pb = 24;
  const x = i => pl + i * (W - pl - pr) / (days.length - 1);
  const yv = v => pt + (1 - (v - 140000) / (240000 - 140000)) * (H - pt - pb);
  const ys = v => pt + (1 - (v - 22000) / (36000 - 22000)) * (H - pt - pb) * 0.9 + 18;
  const line = (arr, f) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${f(v).toFixed(1)}`).join('');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = `
    ${[0, 1, 2].map(i => `<line x1="0" x2="${W}" y1="${pt + i * (H - pt - pb) / 2}" y2="${pt + i * (H - pt - pb) / 2}" stroke="#eef0f4"/>`).join('')}
    <path d="${line(val, yv)}L${x(6)},${H - pb}L${x(0)},${H - pb}Z" fill="#527afd" opacity=".1"/>
    <path d="${S.cmp === 'year' ? line(lastYear, yv) : line(spend, ys)}" fill="none" stroke="#8a90a0" stroke-width="1.5" stroke-dasharray="4 4"/>
    <path d="${line(val, yv)}" fill="none" stroke="#527afd" stroke-width="2.5" stroke-linejoin="round"/>
    ${val.map((v, i) => `<circle cx="${x(i)}" cy="${yv(v)}" r="4" fill="#fff" stroke="#527afd" stroke-width="2"/>`).join('')}
    ${days.map((d, i) => (i % 2 === 0 ? `<text x="${x(i)}" y="${H - 4}" font-size="11" fill="#8a90a0" text-anchor="${i === 0 ? 'start' : i === 6 ? 'end' : 'middle'}">${d}</text>` : '')).join('')}
    <line id="rx-hair" x1="0" x2="0" y1="${pt}" y2="${H - pb}" stroke="#1d2230" stroke-width="1" opacity="0"/>
    <rect x="0" y="0" width="${W}" height="${H}" fill="transparent" id="rx-hit"/>`;
  const tip = $('#rx-tip'), hair = $('#rx-hair');
  const show = clientX => {
    const r = svg.getBoundingClientRect(); const i = Math.max(0, Math.min(6, Math.round((clientX - r.left - pl) / ((W - pl - pr) / 6))));
    hair.setAttribute('x1', x(i)); hair.setAttribute('x2', x(i)); hair.setAttribute('opacity', .25);
    tip.hidden = false; tip.style.left = Math.max(70, Math.min(W - 70, x(i))) + 'px';
    tip.innerHTML = `<b>${days[i]}</b>Value ${cad(val[i])} · ${S.cmp === 'year' ? 'Last year ' + cad(lastYear[i]) : 'Spend ' + cad(spend[i])}`;
  };
  $('#rx-hit').addEventListener('pointermove', e => show(e.clientX));
  $('#rx-hit').addEventListener('pointerleave', () => { tip.hidden = true; hair.setAttribute('opacity', 0); });
};
$('#rx-view-analytics').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.cmp) { S.cmp = b.dataset.cmp; render.analytics(); }
  if (b.dataset.dim) { S.dim = b.dataset.dim; $$('[data-dim]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawBars(); }
});
const ro = new ResizeObserver(() => { if (S.view === 'analytics') drawChart(); coach(); });
{ let q = 0; const m = $('.rx-main'); if (m) m.addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; coach(); }); }, { passive: true }); }
ro.observe(root);

/* ---------- Guided demo: tasks, coach marks, completion ---------- */
const TASKS = [['budget', 'Move budget to what works'], ['ad', 'Fix a weak ad'], ['pause', 'Pause a wasted campaign']];
const checkDone = () => { if (!pending() && !S.doneIn) S.doneIn = fmtTime(Date.now() - (UI.t0 || Date.now())); };
const renderTasks = () => {
  const n = 3 - pending(), next = TASKS.find(([k]) => S.recs[k] === 'open');
  $('#rx-tasks').innerHTML = `<span class="rx-tasks-l">${S.doneIn ? `Done in ${S.doneIn}` : `Your tasks · ${n} of 3`}</span><ol>${TASKS.map(([k, t], i) => {
    const st = S.recs[k] === 'open' ? (UI.started && next && next[0] === k ? 'is-next' : '') : 'is-done';
    return `<li><button type="button" class="rx-task ${st}" data-task="${k}"><span class="rx-task-n">${S.recs[k] === 'open' ? i + 1 : ic('check')}</span>${t}</button></li>`; }).join('')}</ol>`;
};
const target = () => {
  const v = S.view;
  if (!pending()) return S.seenDone || v === 'today' ? null : ['#rx-tab-today', 'See your summary'];
  if (S.recs.budget === 'open') {
    if (v === 'today') return ['#rx-view-today [data-act="apply-budget"]', 'Start here: apply Recon’s budget suggestion'];
    if (v === 'budgets') return ['#rx-view-budgets [data-act="apply-budget"]', 'Apply the suggestion'];
    return ['#rx-tab-today', 'Back to the Slack update'];
  }
  if (S.recs.ad === 'open') {
    if (v === 'ads') {
      if ($('#rx-rewrite')) return ['#rx-rewrite', 'Let Recon suggest a better headline'];
      if ($('.rx-chip')) return ['.rx-chip', 'Pick a rewrite'];
      return ['#rx-ad-save', 'Save and send it for review'];
    }
    if (v === 'today') return ['#rx-view-today [data-go="ads"]', 'Next: fix the weak headline'];
    return ['#rx-tab-ads', 'Next: fix the weak headline'];
  }
  if (v === 'today') return ['#rx-view-today [data-act="apply-pause"]', 'Last one: pause this campaign'];
  return ['#rx-tab-today', 'One change left in Today'];
};
const coach = () => {
  const el = $('#rx-coach'); if (!el) return;
  $$('.rx-pulse').forEach(x => x.classList.remove('rx-pulse'));
  const t = UI.started && UI.guided ? target() : null;
  const node = t && $(t[0]);
  if (!node || !node.offsetParent) { el.hidden = true; return; }
  node.classList.add('rx-pulse');
  const main = $('.rx-main'), boxed = main && main.scrollHeight > main.clientHeight + 4 && main.contains(node);
  if (el.textContent !== t[1]) {
    el.textContent = t[1]; el.classList.remove('is-in'); void el.offsetWidth; el.classList.add('is-in');
    if (boxed) { const mr = main.getBoundingClientRect(), nr = node.getBoundingClientRect(); if (nr.top < mr.top + 8 || nr.bottom > mr.bottom - 60) main.scrollTo({ top: main.scrollTop + nr.top - mr.top - 72, behavior: 'smooth' }); }
  }
  if (boxed) { const mr = main.getBoundingClientRect(), nr = node.getBoundingClientRect(); if (nr.bottom < mr.top || nr.top > mr.bottom) { el.hidden = true; return; } }
  el.hidden = false;
  const w = $('.rx-window').getBoundingClientRect(), r = node.getBoundingClientRect();
  const tw = el.offsetWidth, side = node.classList.contains('rx-tab') && getComputedStyle($('.rx-side')).flexDirection === 'column';
  el.classList.toggle('is-right', side);
  if (side) { el.style.left = (r.right - w.left + 12) + 'px'; el.style.top = (r.top - w.top + (r.height - el.offsetHeight) / 2) + 'px'; return; }
  const left = Math.max(8, Math.min(w.width - tw - 8, r.left - w.left));
  let top = r.bottom - w.top + 10; const up = top + el.offsetHeight > w.height - 8;
  if (up) top = r.top - w.top - el.offsetHeight - 10;
  el.classList.toggle('is-up', up);
  el.style.left = left + 'px'; el.style.top = top + 'px';
  el.style.setProperty('--ax', Math.max(12, Math.min(tw - 12, r.left - w.left + Math.min(r.width / 2, 28) - left)) + 'px');
};
function after() { renderTasks(); coach(); }
const start = guided => {
  if (UI.started) return; UI.started = true; UI.guided = guided; UI.t0 = Date.now();
  const o = $('#rx-intro'); o.classList.add('is-out'); setTimeout(() => o.remove(), 300);
  after();
};
$('#rx-start').addEventListener('click', () => start(true));
$('#rx-explore').addEventListener('click', () => start(false));
$('#rx-tasks').addEventListener('click', e => {
  const b = e.target.closest('[data-task]'); if (!b) return;
  if (!UI.started) start(true);
  go(b.dataset.task === 'ad' && S.recs.ad === 'open' ? 'ads' : 'today');
});

go('today');
}
}
