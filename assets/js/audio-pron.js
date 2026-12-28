// Play/pause for the pronunciation buttons (layouts/partials/audio-pron.html).
// In the bundle, not inline: `hugo server` dropped the once-per-page inline copy on rebuild.
(function () {
  if (window.__ddAud) return;
  window.__ddAud = true;
  function stopOthers(except) {
    document.querySelectorAll('.dd-aud__el').forEach(function (a) { if (a !== except) a.pause(); });
    document.querySelectorAll('.dd-aud.is-playing').forEach(function (b) {
      if (!except || b.closest('.dd-aud-wrap') !== except.closest('.dd-aud-wrap')) {
        b.classList.remove('is-playing'); b.setAttribute('aria-pressed', 'false');
      }
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.dd-aud');
    if (!btn) return;
    var wrap = btn.closest('.dd-aud-wrap');
    var audio = wrap && wrap.querySelector('.dd-aud__el');
    if (!audio) return;
    if (audio.paused) {
      stopOthers(audio);
      if (typeof window.gtag === 'function') {
        var src = (audio.querySelector('source') || {}).src || '';
        window.gtag('event', 'audio_play', {
          audio_file: src.split('/').pop(),
          page_path: window.location.pathname
        });
      }
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
      btn.classList.add('is-playing');
      btn.setAttribute('aria-pressed', 'true');
    } else {
      audio.pause();
      btn.classList.remove('is-playing');
      btn.setAttribute('aria-pressed', 'false');
    }
  });
  document.addEventListener('ended', function (e) {
    var el = e.target;
    if (!el.classList || !el.classList.contains('dd-aud__el')) return;
    var wrap = el.closest('.dd-aud-wrap');
    var btn = wrap && wrap.querySelector('.dd-aud');
    if (btn) { btn.classList.remove('is-playing'); btn.setAttribute('aria-pressed', 'false'); }
  }, true);
})();
