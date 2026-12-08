// Site versions (colour theme + hero). Pick one with ?theme=<key>, or with the
// "Version" menu in the grey bar at the top of every page. The choice is remembered.
(function () {
  const THEMES = {
    classic:  { name: 'Navy & gold — dot funnel',  note: 'Calm, premium. Gold dots narrowing into one point.' },
    spectrum: { name: 'Spectrum — gradient',       note: 'Your grain gradient, rotated. Indigo base, amber accent.' },
    ember:    { name: 'Ember — dot funnel',        note: 'The dot funnel in warm orange on deep plum.' },
    skyline:  { name: 'Skyline — photo, teal',     note: 'Glass towers photo hero. Deep slate with a teal accent.' },
    convergence: { name: 'Convergence — lines',    note: 'Fine lines meeting at one point. Steel blue and sage green.' },
    beacon:   { name: 'Beacon — cyan light',       note: 'A beam of cyan light focused to one point, right of the headline.' }
  };
  const root = document.documentElement;
  const inFrame = window.top !== window;
  const param = new URLSearchParams(location.search).get('theme');
  if (param && THEMES[param] && !inFrame) localStorage.setItem('siteTheme', param);
  let current = (param && THEMES[param]) ? param : (localStorage.getItem('siteTheme') || 'convergence');

  function apply(key) {
    current = THEMES[key] ? key : 'classic';
    if (current === 'classic') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', current);
    document.dispatchEvent(new Event('themechange'));
  }
  apply(current);

  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.querySelector('.guide-bar .wrap');
    if (!bar || document.body.dataset.noThemeMenu) return;
    const label = document.createElement('label');
    label.className = 'theme-pick';
    label.textContent = 'Version: ';
    const sel = document.createElement('select');
    Object.entries(THEMES).forEach(([k, t]) => { const o = new Option(t.name, k); if (k === current) o.selected = true; sel.add(o); });
    sel.addEventListener('change', () => { localStorage.setItem('siteTheme', sel.value); apply(sel.value); });
    label.appendChild(sel);
    const link = document.createElement('a'); link.href = 'versions.html'; link.textContent = '↗'; link.title = 'Compare versions'; link.style.marginLeft = '6px'; link.style.color = 'var(--navy)';
    label.appendChild(link);
    bar.insertBefore(label, bar.children[1] || null);
  });

  window.SENSUS_THEMES = { THEMES, apply, get current() { return current; } };
})();
