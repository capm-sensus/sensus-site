// Pinned header: stays at the top while scrolling. Sits just below the grey
// working bar at first, then slides up to the very top; gains a solid, blurred
// background once the page has scrolled.
(function () {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const bar = document.querySelector('.guide-bar');
  const root = document.documentElement;

  function update() {
    const barH = bar ? bar.offsetHeight : 0;
    const y = window.scrollY;
    root.style.setProperty('--header-top', Math.max(0, barH - y) + 'px');
    root.style.setProperty('--header-h', header.offsetHeight + 'px');
    header.classList.toggle('scrolled', y > barH + 8);
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
