// Industries dropdown: opens on hover (with a short grace period so it doesn't
// snap shut when the pointer drifts), on click/tap, and from the keyboard.
document.querySelectorAll('.has-menu').forEach(item => {
  const btn = item.querySelector('.menu-toggle');
  const menu = item.querySelector('.menu');
  if (!btn || !menu) return;
  let closeTimer;

  const open = () => { clearTimeout(closeTimer); item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); };
  const close = () => { clearTimeout(closeTimer); item.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
  const closeSoon = () => { clearTimeout(closeTimer); closeTimer = setTimeout(close, 300); };

  // Hover (mouse only; touch devices use tap)
  item.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') open(); });
  item.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') closeSoon(); });

  // Click / tap: with a mouse the hover has already opened it, so a click keeps it open;
  // touch and keyboard toggle it.
  let lastPointer = '';
  btn.addEventListener('pointerdown', e => { lastPointer = e.pointerType; });
  btn.addEventListener('click', e => {
    e.stopPropagation();
    if (lastPointer === 'mouse') open();
    else item.classList.contains('open') ? close() : open();
    lastPointer = '';
  });

  // Keyboard: Escape closes, ArrowDown moves into the menu
  item.addEventListener('keydown', e => {
    if (e.key === 'Escape') { close(); btn.focus(); }
    if (e.key === 'ArrowDown' && document.activeElement === btn) { e.preventDefault(); open(); menu.querySelector('a')?.focus(); }
  });
  item.addEventListener('focusout', e => { if (!item.contains(e.relatedTarget)) closeSoon(); });

  // Click anywhere else closes
  document.addEventListener('click', e => { if (!item.contains(e.target)) close(); });
});
