/* MY CLOUD AI — Global Advanced Display Settings */
(() => {
  'use strict';
  if (window.MYCloudSettings) return;

  const KEY = 'mycloud-advanced-';
  const defaults = {
    brightness: '100', font: 'system', gallery: 'default',
    accent: '#2563eb', navigation: 'floating', iconSize: '22', animations: 'on'
  };
  const read = key => {
    try { return localStorage.getItem(KEY + key) || defaults[key]; }
    catch (_) { return defaults[key]; }
  };
  const save = (key, value) => {
    try { localStorage.setItem(KEY + key, value); } catch (_) {}
  };

  const style = document.createElement('style');
  style.textContent = `
    :root { --mycloud-accent:#2563eb; --mycloud-icon-size:22px; }
    body { font-family:var(--mycloud-font,inherit)!important; }
    button.primary,.primary { background-color:var(--mycloud-accent)!important; }
    .mycloud-advanced-dock { position:fixed;z-index:99998;right:14px;bottom:14px; }
    .mycloud-advanced-dock.inline { position:static;display:flex;justify-content:flex-end;margin:12px; }
    .mycloud-advanced-dock button { border:0;border-radius:999px;padding:12px 15px;color:#fff;background:#173b80;box-shadow:0 5px 22px #0004;font:600 15px system-ui;cursor:pointer; }
    .mycloud-advanced-dock.inline button { border-radius:12px; }
    .mycloud-advanced-overlay { position:fixed;inset:0;z-index:99999;display:none;align-items:center;justify-content:center;padding:14px;background:#071225aa; }
    .mycloud-advanced-overlay.open { display:flex; }
    .mycloud-advanced-box { width:min(560px,100%);max-height:88vh;overflow:auto;background:var(--panel,#fff);color:var(--ink,#17233d);border:1px solid var(--line,#dce5f2);border-radius:18px;padding:18px;box-shadow:0 18px 60px #0005;font:15px/1.5 system-ui; }
    .mycloud-advanced-box h2 { margin:0 0 12px;font-size:21px; }
    .mycloud-advanced-row { display:grid;grid-template-columns:1fr minmax(125px,45%);align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid var(--line,#dce5f2); }
    .mycloud-advanced-row label { font-weight:600; }
    .mycloud-advanced-row input,.mycloud-advanced-row select { width:100%;min-width:0;padding:9px;border:1px solid var(--line,#dce5f2);border-radius:9px;background:var(--bg,#fff);color:var(--ink,#17233d);font:inherit; }
    .mycloud-advanced-actions { display:flex;gap:9px;justify-content:flex-end;flex-wrap:wrap;margin-top:16px; }
    .mycloud-advanced-actions button { padding:10px 14px;border:0;border-radius:10px;background:var(--mycloud-accent,#2563eb);color:#fff;font:600 14px system-ui; }
    .mycloud-advanced-actions .secondary { background:#64748b; }
    html.mycloud-no-animations *,html.mycloud-no-animations *::before,html.mycloud-no-animations *::after { animation:none!important;transition:none!important;scroll-behavior:auto!important; }
    html.mycloud-large-icons .emoji,html.mycloud-large-icons .icon,html.mycloud-large-icons [class*="icon"] { font-size:var(--mycloud-icon-size)!important; }
    @media(max-width:520px) { .mycloud-advanced-row{grid-template-columns:1fr;gap:5px}.mycloud-advanced-box{padding:15px} }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.className = 'mycloud-advanced-overlay';
  overlay.innerHTML = `
    <section class="mycloud-advanced-box" role="dialog" aria-modal="true" aria-labelledby="mca-title">
      <h2 id="mca-title">🛠️ Advanced Display & Navigation</h2>
      <div class="mycloud-advanced-row"><label for="mca-brightness">Brightness</label><input id="mca-brightness" type="range" min="70" max="130" step="5"></div>
      <div class="mycloud-advanced-row"><label for="mca-font">Font Style</label><select id="mca-font"><option value="system">System</option><option value="sans">Arial</option><option value="serif">Serif</option><option value="mono">Monospace</option></select></div>
      <div class="mycloud-advanced-row"><label for="mca-gallery">Gallery Background</label><select id="mca-gallery"><option value="default">Default</option><option value="soft">Soft Light</option><option value="dark">Deep Dark</option></select></div>
      <div class="mycloud-advanced-row"><label for="mca-accent">Accent Colour</label><input id="mca-accent" type="color"></div>
      <div class="mycloud-advanced-row"><label for="mca-navigation">Settings Dock</label><select id="mca-navigation"><option value="floating">Floating (screen bottom)</option><option value="inline">Inline (page bottom)</option></select></div>
      <div class="mycloud-advanced-row"><label for="mca-icons">Icon Size</label><select id="mca-icons"><option value="18">Small</option><option value="22">Normal</option><option value="26">Large</option><option value="30">Extra Large</option></select></div>
      <div class="mycloud-advanced-row"><label for="mca-animations">Animations</label><select id="mca-animations"><option value="on">On</option><option value="off">Off</option></select></div>
      <div class="mycloud-advanced-actions"><button type="button" class="secondary" id="mca-reset">Reset</button><button type="button" class="secondary" id="mca-close">Close</button><button type="button" id="mca-save">Save Settings</button></div>
      <p id="mca-status" role="status" aria-live="polite"></p>
    </section>`;
  document.body.appendChild(overlay);

  const ids = {
    brightness:'mca-brightness', font:'mca-font', gallery:'mca-gallery',
    accent:'mca-accent', navigation:'mca-navigation',
    iconSize:'mca-icons', animations:'mca-animations'
  };
  const dock = document.createElement('div');
  dock.className = 'mycloud-advanced-dock';
  dock.innerHTML = '<button type="button" aria-label="Open display settings">⚙ Settings</button>';
  document.body.appendChild(dock);

  function apply() {
    const brightness = Math.max(70, Math.min(130, Number(read('brightness')) || 100));
    const fonts = {system:'system-ui,Arial,sans-serif',sans:'Arial,sans-serif',serif:'Georgia,serif',mono:'monospace'};
    const root = document.documentElement;
    root.style.setProperty('--mycloud-font', fonts[read('font')] || fonts.system);
    root.style.setProperty('--mycloud-accent', read('accent'));
    root.style.setProperty('--mycloud-icon-size', read('iconSize') + 'px');
    root.style.filter = brightness === 100 ? '' : 'brightness(' + brightness + '%)';
    root.classList.toggle('mycloud-no-animations', read('animations') === 'off');
    root.classList.toggle('mycloud-large-icons', Number(read('iconSize')) > 22);
    const gallery = read('gallery');
    const galleryColor = gallery === 'soft' ? '#e8eef8' : gallery === 'dark' ? '#17233d' : 'transparent';
    document.querySelectorAll('.gallery,.image-gallery,.media-gallery').forEach(el => el.style.background = galleryColor);
    dock.classList.toggle('inline', read('navigation') === 'inline');
  }

  function open() {
    Object.entries(ids).forEach(([key,id]) => { overlay.querySelector('#'+id).value = read(key); });
    overlay.classList.add('open');
  }
  function close() { overlay.classList.remove('open'); }

  dock.querySelector('button').addEventListener('click', open);
  overlay.querySelector('#mca-close').addEventListener('click', close);
  overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
  overlay.querySelector('#mca-save').addEventListener('click', () => {
    Object.entries(ids).forEach(([key,id]) => save(key, overlay.querySelector('#'+id).value));
    apply();
    overlay.querySelector('#mca-status').textContent = 'Advanced settings saved on this device.';
  });
  overlay.querySelector('#mca-reset').addEventListener('click', () => {
    Object.entries(defaults).forEach(([key,value]) => {
      save(key,value);
      overlay.querySelector('#'+ids[key]).value = value;
    });
    apply();
    overlay.querySelector('#mca-status').textContent = 'Advanced settings reset.';
  });

  window.MYCloudSettings = { open, close, apply };
  document.addEventListener('mycloud:open-settings', open);
  apply();
})();
