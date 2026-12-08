// Sensus compass mark next to the SENSUS wordmark, in several stylings.
// Pick one with ?logo=<key> or the "Logo mark" menu in the grey bar. The choice is remembered.
(function () {
  // Simplified, drawn version of the compass star (viewBox -50 -50 100 100).
  // Each point is split into a "light" and a "dark" half, like the original.
  const r = (pts, deg) => pts.map(([x, y]) => {
    const a = deg * Math.PI / 180;
    return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
  });
  const poly = (pts, cls) => `<polygon class="${cls}" points="${pts.map(p => p.map(n => n.toFixed(2)).join(',')).join(' ')}"/>`;
  function starSVG() {
    let s = '';
    for (const deg of [45, 135, 225, 315]) {           // short diagonal points (behind)
      s += poly(r([[0, -30], [-6.5, -6.5], [0, 0]], deg), 'm-light');
      s += poly(r([[0, -30], [6.5, -6.5], [0, 0]], deg), 'm-dark');
    }
    for (const deg of [0, 90, 180, 270]) {              // long cardinal points
      s += poly(r([[0, -48], [-6, -6], [0, 0]], deg), 'm-light');
      s += poly(r([[0, -48], [6, -6], [0, 0]], deg), 'm-dark');
    }
    s += '<circle class="m-ring" r="13"/><circle class="m-core" r="7"/><circle class="m-dot" r="2.6"/>';
    return `<svg viewBox="-50 -50 100 100" aria-hidden="true">${s}</svg>`;
  }

  const MARKS = {
    twotone:  { name: 'Two-tone (white + accent)' },
    original: { name: 'Original (full colour, default)' },
    flat:     { name: 'Flat colour' },
    white:    { name: 'Solid white' },
    accent:   { name: 'Solid accent colour' },
    outline:  { name: 'Outline' },
    none:     { name: 'No mark (wordmark only)' }
  };
  const param = new URLSearchParams(location.search).get('logo');
  const inFrame = window.top !== window;
  if (param && MARKS[param] && !inFrame) localStorage.setItem('logoMarkV2', param);
  let current = (param && MARKS[param]) ? param : (localStorage.getItem('logoMarkV2') || 'original');

  function markHTML(key) {
    if (key === 'none') return '';
    if (key === 'original') return '<span class="logo-mark mark-original"><img src="images/sensus-mark.png" alt=""></span>';
    return `<span class="logo-mark mark-${key}">${starSVG()}</span>`;
  }
  function render(key) {
    current = MARKS[key] ? key : 'original';
    document.querySelectorAll('.logo:not([data-static])').forEach(a => {
      a.querySelector('.logo-mark')?.remove();
      a.insertAdjacentHTML('afterbegin', markHTML(current));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    render(current);
    const bar = document.querySelector('.guide-bar .wrap');
    if (!bar || document.body.dataset.noLogoMenu) return;
    const label = document.createElement('label');
    label.className = 'theme-pick';
    label.textContent = 'Mark: ';
    const sel = document.createElement('select');
    Object.entries(MARKS).forEach(([k, m]) => { const o = new Option(m.name, k); if (k === current) o.selected = true; sel.add(o); });
    sel.addEventListener('change', () => { localStorage.setItem('logoMarkV2', sel.value); render(sel.value); });
    label.appendChild(sel);
    const link = document.createElement('a'); link.href = 'logos.html'; link.textContent = '↗'; link.title = 'Compare logo marks'; link.style.marginLeft = '6px'; link.style.color = 'var(--navy)';
    label.appendChild(link);
    bar.insertBefore(label, bar.lastElementChild);
  });

  window.SENSUS_LOGO = { MARKS, markHTML, starSVG, get current() { return current; } };
})();
