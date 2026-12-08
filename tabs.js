// Feature tabs: topics stacked on the left, one highlighted at a time, with the
// matching visual on the right. Advances on its own until someone picks a topic.
document.querySelectorAll('[data-ftabs]').forEach(root => {
  const tabs = [...root.querySelectorAll('.ftab')];
  const panels = [...root.querySelectorAll('.ftab-panel')];
  const ms = 7000;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer = null, auto = !reduce;
  root.style.setProperty('--ftab-ms', ms + 'ms');

  function show(n, focus) {
    i = (n + tabs.length) % tabs.length;
    // Anything clicked in the visual (e.g. playing a video) stops the rotation
  root.querySelector('.ftabs-stage')?.addEventListener('click', stop);

  tabs.forEach((t, k) => { const on = k === i; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    panels.forEach((p, k) => { p.classList.toggle('is-active', k === i); p.hidden = k !== i; });
    if (focus) tabs[i].focus();
    // restart the progress line
    const bar = tabs[i].querySelector('.ftab-progress');
    if (bar) { bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (auto && !paused) timer = setTimeout(() => show(i + 1), ms);
  }
  function stop() { auto = false; root.classList.remove('autoplay'); clearTimeout(timer); }

  // Pause while the pointer is over it or it is off screen
  let paused = false;
  root.addEventListener('pointerenter', () => { paused = true; clearTimeout(timer); root.classList.remove('autoplay'); });
  root.addEventListener('pointerleave', () => { paused = false; if (auto) { root.classList.add('autoplay'); show(i); } });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting && auto && !paused) { root.classList.add('autoplay'); show(i); } else clearTimeout(timer); }, { threshold: .35 }).observe(root);
  }

  tabs.forEach((t, k) => {
    t.addEventListener('click', () => { stop(); show(k); });
    t.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); stop(); show(i + d, true); }
      if (e.key === 'Home') { e.preventDefault(); stop(); show(0, true); }
      if (e.key === 'End') { e.preventDefault(); stop(); show(tabs.length - 1, true); }
    });
  });
  show(0);
  clearTimeout(timer); // start only once it scrolls into view
});
