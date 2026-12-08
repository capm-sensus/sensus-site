// Click-to-play YouTube videos: show a poster, load the player only when pressed.
// Markup: <div class="video has-poster" data-yt="VIDEO_ID" data-title="..."> <img class="poster"> <button class="play"> ...
//
// YouTube only plays embedded videos on a real website (it checks which site is
// showing the player). When the page is opened as a file from disk, there is no
// website, so the video opens on YouTube in a new tab instead.
(function () {
  let proto = location.protocol;
  try { proto = window.top.location.protocol; } catch (e) {}
  const fromDisk = proto === 'file:';

  document.querySelectorAll('.video[data-yt]').forEach(v => {
    const watchUrl = 'https://www.youtube.com/watch?v=' + v.dataset.yt;
    if (fromDisk) {
      v.classList.add('opens-youtube');
      const note = document.createElement('span');
      note.className = 'yt-note';
      note.textContent = 'Plays on YouTube ↗';
      v.appendChild(note);
    }
    v.addEventListener('click', () => {
      if (fromDisk) { window.open(watchUrl, '_blank', 'noopener'); return; }
      if (v.querySelector('iframe')) return;
      const f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + v.dataset.yt + '?autoplay=1&rel=0&modestbranding=1';
      f.title = v.dataset.title || 'Sensus video';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      f.allowFullscreen = true;
      v.innerHTML = ''; v.appendChild(f); v.classList.add('playing');
    });
  });

  // "Watch the overview" buttons: scroll to the video and start it.
  document.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', e => {
    const v = document.getElementById(b.dataset.play);
    if (!v) return;
    e.preventDefault();
    if (!fromDisk) v.scrollIntoView({ behavior: 'smooth', block: 'center' });
    v.click();
  }));
})();
