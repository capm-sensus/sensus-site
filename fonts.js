// Heading font options. Pick one with ?font=<key>, or with the "Heading font"
// menu in the grey bar at the top of every page. The choice is remembered.
(function () {
  const FONTS = {
    'inter-light':   { name: 'Inter Light', family: '"Inter"',             gf: null,                                 w: [300, 300, 500], track: '-.02em',  note: 'Calm and airy. The earlier drafts used this.' },
    'inter-tight':   { name: 'Inter Tight Bold',      family: '"Inter Tight"',       gf: 'Inter+Tight:wght@600;700',           w: [700, 600, 600], track: '-.035em', note: 'Same family as the body text, condensed and heavy. Safest bold step.' },
    'manrope':       { name: 'Manrope Bold',          family: '"Manrope"',           gf: 'Manrope:wght@600;700;800',           w: [800, 700, 700], track: '-.03em',  note: 'Rounded, modern, confident. Feels like a tech product.' },
    'plus-jakarta':  { name: 'Plus Jakarta Sans Bold',family: '"Plus Jakarta Sans"', gf: 'Plus+Jakarta+Sans:wght@600;700;800', w: [800, 700, 700], track: '-.03em',  note: 'Crisp and friendly, slightly geometric. Very legible.' },
    'sora':          { name: 'Sora Semibold',         family: '"Sora"',              gf: 'Sora:wght@500;600;700',              w: [600, 600, 600], track: '-.035em', note: 'Wide geometric shapes. Distinctive, a little futuristic.' },
    'space-grotesk': { name: 'Space Grotesk Bold',    family: '"Space Grotesk"',     gf: 'Space+Grotesk:wght@500;600;700',     w: [700, 600, 600], track: '-.035em', note: 'Technical character with quirky details. Most "engineered".' },
    'archivo':       { name: 'Archivo Extra Bold',    family: '"Archivo"',           gf: 'Archivo:wght@600;700;800',           w: [800, 700, 700], track: '-.025em', note: 'Strong grotesk, newspaper-like authority. The boldest option.' },
    'dm-sans':       { name: 'DM Sans Bold (default)',        family: '"DM Sans"',           gf: 'DM+Sans:ital,opsz,wght@0,9..40,600;0,9..40,700;1,9..40,700', w: [700, 700, 600], track: '-.04em', note: 'Clean and compact. Bold without shouting.' }
  };
  const DEFAULT = 'dm-sans';

  function load(key) {
    const f = FONTS[key];
    if (!f || !f.gf || document.getElementById('gf-' + key)) return;
    const l = document.createElement('link');
    l.id = 'gf-' + key; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + f.gf + '&display=swap';
    document.head.appendChild(l);
  }
  function apply(key) {
    const f = FONTS[key] || FONTS[DEFAULT];
    load(key);
    const s = document.documentElement.style;
    s.setProperty('--display', f.family + ', "Inter", system-ui, sans-serif');
    s.setProperty('--h1-weight', f.w[0]); s.setProperty('--h2-weight', f.w[1]); s.setProperty('--h3-weight', f.w[2]);
    s.setProperty('--h-track', f.track);
  }

  const param = new URLSearchParams(location.search).get('font');
  if (param && FONTS[param]) localStorage.setItem('headFontV2', param);
  const current = (param && FONTS[param]) ? param : (localStorage.getItem('headFontV2') || DEFAULT);
  apply(current);

  // "Heading font" menu in the grey bar
  document.addEventListener('DOMContentLoaded', () => {
    const bar = document.querySelector('.guide-bar .wrap');
    if (!bar || document.body.dataset.noFontMenu) return;
    const label = document.createElement('label');
    label.className = 'font-pick';
    label.innerHTML = 'Font: ';
    const sel = document.createElement('select');
    Object.entries(FONTS).forEach(([k, f]) => { const o = new Option(f.name, k); if (k === current) o.selected = true; sel.add(o); });
    sel.addEventListener('change', () => { localStorage.setItem('headFontV2', sel.value); apply(sel.value); });
    label.appendChild(sel);
    const link = document.createElement('a'); link.href = 'fonts.html'; link.textContent = ' ↗'; link.title = 'Compare fonts';
    label.appendChild(link);
    bar.insertBefore(label, bar.lastElementChild);
  });

  window.SENSUS_FONTS = { FONTS, load, apply, current };
})();
