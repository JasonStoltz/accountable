// Sample data and helpers shared by the three mockups, so every figure is the same in each.
// All totals are worked out from the deals below. "Today" is fixed so the screenshots don't change.
const TODAY = '2026-12-18';
const STAGES = [
  { id: 'new', name: 'New', p: 10 }, { id: 'qualified', name: 'Qualified', p: 25 },
  { id: 'proposal', name: 'Proposal', p: 50 }, { id: 'negotiation', name: 'Negotiation', p: 75 },
  { id: 'won', name: 'Won', p: 100 }, { id: 'lost', name: 'Lost', p: 0 },
];

// name | organization | main contact | stage | value | close date | probability set by hand, or the stage a lost deal reached
const DEALS = `
Patient portal upgrade|Orrin Valley Clinics|Priya Raman|new|86000|2027-02-26
Warehouse scanning pilot|Pellworth Logistics|Tom Aldous|new|24000|2027-02-12
Donor records migration|Quillstone College|Grace Whitlock|new|38500|2027-03-05
Store analytics starter|Marrow Bay Outfitters|Leo Santana|new|18000|2027-01-29
Payroll integration|Kestrel Packaging|Nadia Boyle|new|31000|2027-03-12
Branch reporting suite|Fairmoor Credit Union|Samuel Okoro|new|112000|2027-03-19
Recipe costing tool|Vantry Foods|Helen Marsh|new|14500|2027-01-22|20
Meter data platform|Sable Creek Energy|Victor Lindqvist|new|145000|2027-03-26
Staff training portal|Bramwell Health|Amara Diallo|new|27000|2027-02-19
Analytics platform rollout|Harrow & Pine Retail|Julia Brandt|qualified|128000|2027-02-05
Route planning software|Calder Freight|Owen Pryce|qualified|74000|2027-01-29
Support contract renewal|Northwind Labs|Dana Whitfield|qualified|42000|2026-12-11|40
Student records system|Lumen Ridge Schools|Marcus Hale|qualified|96000|2027-02-19
Supplier portal|Ostrand Manufacturing|Ingrid Voss|qualified|58000|2027-01-22
Client onboarding workflow|Dunmere Wealth|Rachel Stein|qualified|67500|2027-02-12
Cold chain monitoring|Vantry Foods|Helen Marsh|qualified|49000|2027-01-15
Identity and access review|Fairmoor Credit Union|Samuel Okoro|qualified|22000|2027-01-08
Production scheduling suite|Ostrand Manufacturing|Ingrid Voss|proposal|184000|2027-01-29
Clinic booking system|Orrin Valley Clinics|Priya Raman|proposal|76000|2027-01-15
Fleet tracking rollout|Pellworth Logistics|Tom Aldous|proposal|118000|2026-12-15
Online store rebuild|Marrow Bay Outfitters|Leo Santana|proposal|54000|2027-01-08
Grant reporting tool|Quillstone College|Grace Whitlock|proposal|29500|2027-01-22|60
Document archive|Dunmere Wealth|Rachel Stein|proposal|36000|2026-12-09
Field service app|Sable Creek Energy|Victor Lindqvist|proposal|92000|2027-02-05
Data warehouse build|Bramwell Health|Amara Diallo|negotiation|236000|2027-01-15
Lab inventory system|Northwind Labs|Dana Whitfield|negotiation|88000|2026-12-22
Freight billing automation|Calder Freight|Owen Pryce|negotiation|64000|2026-12-30|85
Point of sale refresh|Harrow & Pine Retail|Julia Brandt|negotiation|142000|2027-01-08
Network security package|Lumen Ridge Schools|Marcus Hale|negotiation|47500|2026-12-16
Quality control dashboards|Kestrel Packaging|Nadia Boyle|negotiation|39000|2026-12-23
Managed hosting, two years|Fairmoor Credit Union|Samuel Okoro|won|96000|2026-12-16
Returns processing tool|Harrow & Pine Retail|Julia Brandt|won|58000|2026-12-10
Compliance reporting|Dunmere Wealth|Rachel Stein|won|72500|2026-12-04
Dispatch console|Calder Freight|Owen Pryce|won|84000|2026-11-24
Email archive|Quillstone College|Grace Whitlock|won|19500|2026-11-06
Imaging storage|Bramwell Health|Amara Diallo|won|134000|2026-10-21
Timekeeping setup|Kestrel Packaging|Nadia Boyle|won|27500|2026-10-08
Sample tracking|Northwind Labs|Dana Whitfield|won|61000|2026-09-24
Classroom device management|Lumen Ridge Schools|Marcus Hale|won|78000|2026-09-03
Loyalty program platform|Marrow Bay Outfitters|Leo Santana|won|46000|2026-08-18
Machine maintenance system|Ostrand Manufacturing|Ingrid Voss|won|152000|2026-07-28
Support contract, first year|Pellworth Logistics|Tom Aldous|won|24000|2026-07-09
Outage reporting|Sable Creek Energy|Victor Lindqvist|won|88000|2026-06-23
Menu planning service|Vantry Foods|Helen Marsh|won|16500|2026-06-11
Loan document workflow|Fairmoor Credit Union|Samuel Okoro|won|69000|2026-04-29
Referral management|Orrin Valley Clinics|Priya Raman|won|52000|2026-04-14
Inventory sync|Harrow & Pine Retail|Julia Brandt|won|37500|2026-03-19
Driver app|Calder Freight|Owen Pryce|won|48000|2026-02-25
Research data backup|Northwind Labs|Dana Whitfield|won|22000|2026-02-10
Safety training portal|Ostrand Manufacturing|Ingrid Voss|won|31000|2026-01-22
Customer portal|Pellworth Logistics|Tom Aldous|lost|66000|2026-12-11|proposal
Alumni directory|Quillstone College|Grace Whitlock|lost|21000|2026-11-27|qualified
Label design system|Kestrel Packaging|Nadia Boyle|lost|33000|2026-10-30|new
Portfolio dashboards|Dunmere Wealth|Rachel Stein|lost|94000|2026-09-17|negotiation
Delivery scheduling|Vantry Foods|Helen Marsh|lost|41000|2026-08-05|proposal
Telehealth kiosks|Bramwell Health|Amara Diallo|lost|118000|2026-07-14|qualified
Bus route planner|Lumen Ridge Schools|Marcus Hale|lost|28000|2026-05-26|new
Gift card system|Marrow Bay Outfitters|Leo Santana|lost|17500|2026-05-07|proposal
Asset register|Sable Creek Energy|Victor Lindqvist|lost|73000|2026-03-31|qualified
Pharmacy stock control|Orrin Valley Clinics|Priya Raman|lost|57000|2026-02-18|negotiation`
  .trim().split('\n').map(row => {
    const [name, org, contact, stage, value, close, extra] = row.split('|');
    const p = stage !== 'lost' && extra ? +extra : STAGES.find(s => s.id === stage).p;
    const open = stage !== 'won' && stage !== 'lost';
    return { name, org, contact, stage, value: +value, close, p, open, expected: value * p / 100,
      late: open && close < TODAY, furthest: stage === 'lost' ? extra : stage,
      initials: contact.split(' ').map(w => w[0]).join('') };
  });

const FOLLOW_UPS = [
  ['Send revised pricing for the archive', 'Document archive', '2026-12-10'],
  ['Chase the signed support terms', 'Support contract renewal', '2026-12-14'],
  ['Call back about the firewall quote', 'Network security package', '2026-12-16'],
  ['Share the fleet case study', 'Tom Aldous', '2026-12-17'],
  ['Confirm the go-live date', 'Lab inventory system', '2026-12-18'],
  ['Send the final contract for signature', 'Freight billing automation', '2026-12-21'],
  ['Check in on the quality dashboards', 'Quality control dashboards', '2026-12-21'],
  ['Book the January site visit', 'Ingrid Voss', '2026-12-22'],
  ['Answer security questions from IT', 'Data warehouse build', '2026-12-23'],
  ['Send the holiday support schedule', 'Samuel Okoro', '2026-12-24'],
].map(([text, about, date]) => ({ text, about, date, overdue: date < TODAY }));

const RECENT = [
  ['call', 'Agreed the scope for the second warehouse', 'Data warehouse build', 'Dec 18, 2026, 9:10 AM'],
  ['stage', 'Moved from Proposal to Negotiation', 'Point of sale refresh', 'Dec 17, 2026, 4:42 PM'],
  ['email', 'Sent the updated proposal and timeline', 'Production scheduling suite', 'Dec 17, 2026, 2:15 PM'],
  ['note', 'Prefers a phased rollout, starting in February', 'Julia Brandt', 'Dec 17, 2026, 11:30 AM'],
  ['stage', 'Moved from Negotiation to Won', 'Managed hosting, two years', 'Dec 16, 2026, 3:05 PM'],
  ['call', 'Talked through hosting options and support hours', 'Samuel Okoro', 'Dec 16, 2026, 10:20 AM'],
  ['stage', 'Moved from New to Qualified', 'Cold chain monitoring', 'Dec 15, 2026, 4:48 PM'],
  ['email', 'Asked for the list of clinics to include', 'Clinic booking system', 'Dec 15, 2026, 1:35 PM'],
  ['note', 'Budget approved for next quarter', 'Route planning software', 'Dec 14, 2026, 3:50 PM'],
  ['call', 'Introduced the meter data platform', 'Victor Lindqvist', 'Dec 14, 2026, 9:45 AM'],
].map(([type, text, about, when]) => ({ type, text, about, when }));

// Figures
const sum = (list, key) => list.reduce((t, d) => t + d[key], 0);
const totals = list => ({ n: list.length, value: sum(list, 'value'), expected: sum(list, 'expected') });
const openDeals = DEALS.filter(d => d.open);
const OPEN = { ...totals(openDeals), late: openDeals.filter(d => d.late).length };
const OPEN_BY_STAGE = STAGES.slice(0, 4).map(s => ({ ...s, ...totals(DEALS.filter(d => d.stage === s.id)) }));
const MONTHS = Array.from({ length: 12 }, (_, i) => {
  const won = DEALS.filter(d => d.stage === 'won' && +d.close.slice(5, 7) === i + 1);
  const date = new Date(2026, i, 1);
  return { short: date.toLocaleString('en-US', { month: 'short' }), n: won.length, value: sum(won, 'value'),
    long: date.toLocaleString('en-US', { month: 'long', year: 'numeric' }) + (i === 11 ? ', so far' : '') };
});
const WON_YEAR = { n: sum(MONTHS, 'n'), value: sum(MONTHS, 'value') };
const [LAST_MONTH, THIS_MONTH] = MONTHS.slice(-2);
const FUNNEL = STAGES.slice(0, 5).map((s, i) => ({ ...s,
  ...totals(DEALS.filter(d => STAGES.findIndex(x => x.id === d.furthest) >= i)) }));
FUNNEL.forEach((s, i) => { s.share = i ? Math.round(s.n / FUNNEL[i - 1].n * 100) : null; });
const COLUMNS = STAGES.map(s => {
  const cards = DEALS.filter(d => d.stage === s.id && (d.open || d.close >= '2026-11-18'));
  return { ...s, cards, ...totals(cards) };
});
const OVERDUE = FOLLOW_UPS.filter(f => f.overdue), UPCOMING = FOLLOW_UPS.filter(f => !f.overdue);

// Formatting
const usd = n => '$' + Math.round(n).toLocaleString('en-US');
const short = n => n >= 1e6 ? `$${(n / 1e6).toFixed(1)}M` : n ? `$${Math.round(n / 1e3)}K` : '$0';
const day = iso => new Date(iso + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const color = id => `--c:var(--${id})`;

// Icons: Lucide
const ICONS = {
  dashboard: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  organizations: '<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',
  contacts: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  deals: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  pipeline: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 7v7"/><path d="M12 7v4"/><path d="M16 7v9"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  call: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  email: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  note: '<path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/><path d="M15 3v5a1 1 0 0 0 1 1h5"/>',
  stage: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
};
const icon = name => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

// Parts with the same markup in every mockup; each one styles them its own way
const sidebar = () => `<aside class="side"><div class="wordmark">Accountable</div><nav aria-label="Sections">${
  ['Dashboard', 'Organizations', 'Contacts', 'Deals', 'Pipeline'].map(name => {
    const id = name.toLowerCase();
    return `<a href="#${id === 'dashboard' || id === 'pipeline' ? id : location.hash.slice(1) || 'dashboard'}" data-nav="${id}">${icon(id)}${name}</a>`;
  }).join('')}</nav></aside>`;
const addDeal = `<button class="primary">${icon('plus')}Add deal</button>`;
const stageSplit = () => `<div class="split" role="img" aria-label="${OPEN_BY_STAGE.map(s => `${s.name} ${usd(s.value)}`).join(', ')}">${
  OPEN_BY_STAGE.map(s => `<i style="${color(s.id)};flex:${s.value}"></i>`).join('')}</div>`;
const wonChange = () => {
  const diff = THIS_MONTH.value - LAST_MONTH.value;
  return `${usd(Math.abs(diff))} ${diff >= 0 ? 'more' : 'less'} than last month`;
};

// Charts
function frame(el, { h, max, step, format, left = 48 }) {
  const w = el.clientWidth, bottom = 26, top = 18, plot = h - top - bottom;
  const band = (w - left) / 12;
  const y = v => top + plot * (1 - v / max), x = i => left + band * (i + .5);
  let svg = '';
  for (let v = 0; v <= max; v += step) svg += `<line class="grid" x1="${left}" x2="${w}" y1="${y(v)}" y2="${y(v)}"/><text x="${left - 10}" y="${y(v) + 4}" text-anchor="end">${format(v)}</text>`;
  MONTHS.forEach((m, i) => { svg += `<text x="${x(i)}" y="${h - 5}" text-anchor="middle">${m.short}</text>`; });
  return { w, h, x, y, band, top, plot, svg };
}
const draw = (el, f, body, label) => { el.innerHTML = `<svg height="${f.h}" viewBox="0 0 ${f.w} ${f.h}" role="group" aria-label="${label}">${f.svg}${body}</svg>`; };
const hover = (f, i, text, inside) => `<g tabindex="0" role="img" aria-label="${MONTHS[i].long}: ${text}" data-tip="${MONTHS[i].long}|${text}"><rect class="hit" x="${f.x(i) - f.band / 2}" y="${f.top}" width="${f.band}" height="${f.plot}"/>${inside}</g>`;

function lineChart(el, { h = 260, smooth = false, width = 2, dots = false } = {}) {
  const f = frame(el, { h, max: 300000, step: 100000, format: short });
  const pts = MONTHS.map((m, i) => [f.x(i), f.y(m.value)]);
  // Flat tangents at each point, so the smooth line never dips below zero or past a real value
  const path = pts.map(([x, y], i) => {
    if (!i) return `M${x},${y}`;
    const [px, py] = pts[i - 1], mid = (px + x) / 2;
    return smooth ? `C${mid},${py} ${mid},${y} ${x},${y}` : `L${x},${y}`;
  }).join('');
  const best = MONTHS.reduce((b, m, i) => m.value > MONTHS[b].value ? i : b, 0);
  const dot = ([x, y], cls = '') => `<circle class="${cls}" cx="${x}" cy="${y}" r="4.5" fill="var(--green)" stroke="#fff" stroke-width="2"/>`;
  draw(el, f, `<defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#06D6A0" stop-opacity=".2"/><stop offset="1" stop-color="#06D6A0" stop-opacity="0"/></linearGradient></defs>
    <path d="${path}V${f.y(0)}H${pts[0][0]}Z" fill="url(#wash)"/>
    <path d="${path}" fill="none" stroke="var(--green)" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>
    ${pts.map((p, i) => dots || i === best || i === 11 ? dot(p) : '').join('')}
    ${[...new Set([best, 11])].map(i => `<text class="strong" x="${pts[i][0]}" y="${pts[i][1] - 13}" text-anchor="middle">${short(MONTHS[i].value)}</text>`).join('')}
    ${pts.map((p, i) => hover(f, i, usd(MONTHS[i].value), `<line class="mark" x1="${p[0]}" x2="${p[0]}" y1="${f.top}" y2="${f.y(0)}" stroke="var(--lost)"/>${dot(p, 'mark')}`)).join('')}`, 'Revenue won by month');
}
function barChart(el, { h = 260, thick = 18 } = {}) {
  const f = frame(el, { h, max: 4, step: 1, format: v => v, left: 22 });
  const bw = Math.min(thick, f.band - 6);
  draw(el, f, MONTHS.map((m, i) => {
    const x = f.x(i) - bw / 2, y = f.y(m.n), b = f.y(0);
    return hover(f, i, plural(m.n, 'deal'), m.n ? `<path d="M${x},${b}V${y + 4}q0,-4 4,-4h${bw - 8}q4,0 4,4V${b}Z" fill="var(--marigold)"/>` : '');
  }).join(''), 'Deals won by month');
}

// Screens: #dashboard and #pipeline. Each mockup defines render() and drawCharts().
function show() {
  const screen = location.hash === '#pipeline' ? 'pipeline' : 'dashboard';
  document.body.className = screen;
  document.querySelectorAll('[data-nav]').forEach(a => a.dataset.nav === screen ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (screen === 'dashboard') drawCharts();
  scrollTo(0, 0);
}
addEventListener('DOMContentLoaded', () => {
  document.body.innerHTML = render() + '<div id="tip" role="status"></div>';
  const tip = document.getElementById('tip');
  const point = e => {
    const g = e.target.closest?.('[data-tip]');
    tip.style.display = g ? 'block' : 'none';
    if (!g) return;
    const [label, value] = g.dataset.tip.split('|');
    tip.innerHTML = `${label}<b>${value}</b>`;
    const r = g.getBoundingClientRect(), mark = (g.querySelector('circle, path') || g).getBoundingClientRect();
    tip.style.left = r.left + r.width / 2 + 'px'; tip.style.top = mark.top + 'px';
  };
  addEventListener('mouseover', point); addEventListener('focusin', point);
  addEventListener('hashchange', show); addEventListener('resize', show);
  document.fonts.ready.then(show);
});
