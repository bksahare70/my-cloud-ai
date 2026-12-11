/* MY CLOUD AI ambient garden — isolated, defensive, no dependency on site scripts */
(() => {
  'use strict';
  if (document.getElementById('mc-garden-background')) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobileQuery = window.matchMedia('(max-width: 768px)');
  let userEnabled = true;
  try { userEnabled = localStorage.getItem('mcGardenEnabled') !== '0'; } catch (_) {}
  // Data Saver: keep the poster only, unless the person turned the garden on themselves.
  try {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && conn.saveData && localStorage.getItem('mcGardenEnabled') === null) userEnabled = false;
  } catch (_) {}

  const video = document.createElement('video');
  video.id = 'mc-garden-background';
  video.setAttribute('aria-hidden', 'true');
  video.setAttribute('tabindex', '-1');
  video.setAttribute('muted', ''); video.muted = true;
  video.setAttribute('autoplay', ''); video.setAttribute('loop', '');
  video.setAttribute('playsinline', ''); video.playsInline = true;
  video.setAttribute('preload', 'none');
  video.poster = 'garden-poster.jpg';
  video.disablePictureInPicture = true;
  video.controls = false;

  const overlay = document.createElement('div'); overlay.id = 'mc-garden-overlay'; overlay.setAttribute('aria-hidden','true');
  const toggle = document.createElement('button'); toggle.id = 'mc-garden-toggle'; toggle.type = 'button';
  toggle.setAttribute('aria-label','Garden background on/off');
  toggle.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21c-4.5-2.2-7-6-7-10 4.2 0 7 2 7 6 0-6 3.1-10 8-11-1 6-3.4 10-8 11"/><path d="M12 21v-5"/></svg><span>Garden</span>';
  document.body.insertBefore(video, document.body.firstChild);
  document.body.insertBefore(overlay, video.nextSibling);
  document.body.appendChild(toggle);

  let activeSrc = '';
  function chooseSource() {
    if (mobileQuery.matches) return 'flower-garden-mobile-360.mp4';
    if (video.canPlayType('video/webm; codecs="vp9"')) return 'flower-garden-desktop-720.webm';
    return 'flower-garden-desktop-720.mp4';
  }
  function updateButton() {
    const enabled = userEnabled && !reduceMotion.matches;
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.querySelector('span').textContent = enabled ? 'Garden On' : 'Garden Off';
    toggle.title = enabled ? 'Turn off animated garden background' : 'Turn on garden background';
  }
  function applyState() {
    updateButton();
    if (!userEnabled || reduceMotion.matches || document.visibilityState !== 'visible') {
      video.pause(); return;
    }
    const src = chooseSource();
    if (src !== activeSrc) {
      activeSrc = src; video.src = src; video.load();
    }
    const playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === 'function') playAttempt.catch(() => { /* poster remains as fallback */ });
  }
  toggle.addEventListener('click', () => {
    userEnabled = !userEnabled;
    try { localStorage.setItem('mcGardenEnabled', userEnabled ? '1' : '0'); } catch (_) {}
    applyState();
  }, { passive: true });
  document.addEventListener('visibilitychange', applyState, { passive: true });
  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', applyState);
  else if (mobileQuery.addListener) mobileQuery.addListener(applyState);
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', applyState);
  else if (reduceMotion.addListener) reduceMotion.addListener(applyState);
  window.addEventListener('pagehide', () => video.pause(), { passive: true });
  applyState();
})();
