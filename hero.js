// Dot-funnel hero: a field of dots that narrows into one bright point.
(function () {
  const PALETTES = {
    ember: { bg: [26, 8, 36],  low: [205, 48, 44],  high: [255, 140, 60],  glow: [255, 160, 90] },
    navy:  { bg: [8, 20, 48],  low: [120, 100, 70],  high: [246, 218, 170], glow: [255, 236, 200] }
  };
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const hero = canvas.parentElement;
  let palette = 'navy';   // set per theme via the --hero-dots CSS variable

  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;


  // Convergence: fine rays fanning out from one point, two colour fields split by a diagonal.
  const CONV = { cx: 0.63, cy: 0.42, edge: 23,             // focal point (fraction of hero) and diagonal angle (deg below horizontal)
    upper: { dark: [8, 16, 14],  light: [150, 190, 174] }, // sage field above the diagonal
    lower: { dark: [5, 9, 13],   light: [125, 160, 188] }, // steel-blue field below
    bg: [9, 20, 25] };
  function drawConvergence(ctx, W, H) {
    const F = { x: W * CONV.cx, y: H * CONV.cy };
    const R = Math.hypot(W, H) * 1.2;
    ctx.fillStyle = rgba(CONV.bg, 1); ctx.fillRect(0, 0, W, H);
    const step = 0.5 * Math.PI / 180, lit = 0.62;            // one ray every 0.5°, 62% lit / 38% gap
    const e = CONV.edge * Math.PI / 180;
    for (let a = 0; a < Math.PI * 2; a += step) {
      // which field, and how far across it (0 = just after the diagonal, 1 = just before it)
      let t = ((a - e) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const lower = t < Math.PI;                              // e .. e+180° sweeps the lower half
      const u = (lower ? t : t - Math.PI) / Math.PI;
      const f = lower ? CONV.lower : CONV.upper;
      const k = Math.pow(u, 1.8);
      const col = mix(f.dark, f.light, k);
      ctx.fillStyle = rgba(col, 1);
      ctx.beginPath(); ctx.moveTo(F.x, F.y);
      ctx.lineTo(F.x + R * Math.cos(a), F.y + R * Math.sin(a));
      ctx.lineTo(F.x + R * Math.cos(a + step * lit), F.y + R * Math.sin(a + step * lit));
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgba(mix(f.dark, col, 0.35), 1);         // the dark gap between rays
      ctx.beginPath(); ctx.moveTo(F.x, F.y);
      ctx.lineTo(F.x + R * Math.cos(a + step * lit), F.y + R * Math.sin(a + step * lit));
      ctx.lineTo(F.x + R * Math.cos(a + step + 0.0005), F.y + R * Math.sin(a + step + 0.0005));
      ctx.closePath(); ctx.fill();
    }
    // dark centre hides where the rays get too dense to draw cleanly
    const g = ctx.createRadialGradient(F.x, F.y, 0, F.x, F.y, Math.min(W, H) * 0.42);
    g.addColorStop(0, 'rgba(3,8,10,1)'); g.addColorStop(0.25, 'rgba(3,8,10,.85)'); g.addColorStop(1, 'rgba(3,8,10,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }

  function draw() {
    palette = getComputedStyle(document.documentElement).getPropertyValue('--hero-dots').trim() || 'navy';
    if (palette === 'conv') {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = hero.clientWidth, H = hero.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawConvergence(ctx, W, H); return;
    }
    const p = PALETTES[palette];
    if (!p) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = hero.clientWidth, H = hero.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // background with a faint warm haze toward the point
    ctx.fillStyle = rgba(p.bg, 1); ctx.fillRect(0, 0, W, H);
    const F = { x: W * 0.76, y: H * 0.10 };          // the fixed point
    let g = ctx.createRadialGradient(F.x, F.y, 0, F.x, F.y, H * 0.9);
    g.addColorStop(0, rgba(p.glow, 0.14)); g.addColorStop(1, rgba(p.glow, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // dot field: rows (u) from wide at the bottom to the point at the top.
    // Asymmetric like the reference: the right edge drops almost straight down,
    // the left side sweeps out wide in curved rows.
    const ROWS = 78, COLS = 110;
    for (let i = 0; i < ROWS; i++) {
      const u = Math.pow(i / (ROWS - 1), 0.75);        // rows bunch up near the point
      const k = 1 - u;
      const cx = F.x + W * 0.04 * k;
      const cy = F.y + (H * 1.05 - F.y) * Math.pow(k, 0.85);
      const halfL = W * 1.05 * Math.pow(k, 1.25) + 0.5;
      const halfR = W * 0.20 * Math.pow(k, 1.0) + 0.5;
      const drop = H * 0.55 * Math.pow(k, 1.1);       // how far the left end of a row falls
      const t = Math.pow(u, 1.2);                      // brightness toward the point
      const col = mix(p.low, p.high, t);
      const r = 0.8 + 1.8 * Math.pow(k, 0.7);
      for (let j = 0; j < COLS; j++) {
        const sx = (j / (COLS - 1)) * (halfL + halfR) - halfL;   // even spacing along the row
        const v = sx < 0 ? sx / halfL : sx / halfR;              // -1 far left … 1 right edge
        const x = cx + sx;
        const y = v < 0 ? cy + Math.pow(-v, 1.6) * drop : cy - v * H * 0.04 * k;
        if (x < -4 || x > W + 4 || y < -4 || y > H + 4) continue;
        const edge = v < 0 ? 1 - Math.pow(-v, 2.2) * 0.55 : 1 - v * 0.3;
        ctx.fillStyle = rgba(col, (0.6 + 0.4 * t) * edge);
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
    }
    // bright streak just below the point
    const sg = ctx.createLinearGradient(F.x, F.y, F.x, F.y + H * 0.25);
    sg.addColorStop(0, rgba(p.high, 0.9)); sg.addColorStop(1, rgba(p.high, 0));
    ctx.strokeStyle = sg; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(F.x, F.y); ctx.lineTo(F.x + W * 0.01, F.y + H * 0.25); ctx.stroke();
    // the point itself
    g = ctx.createRadialGradient(F.x, F.y, 0, F.x, F.y, 34);
    g.addColorStop(0, rgba([255, 255, 255], 0.95)); g.addColorStop(0.08, rgba(p.glow, 0.9)); g.addColorStop(1, rgba(p.glow, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(F.x, F.y, 34, 0, Math.PI * 2); ctx.fill();

  }

  document.addEventListener('themechange', draw);
  let t; window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(draw, 120); });
  draw();
})();
