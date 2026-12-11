/* MY CLOUD AI — Professional UI + All-in-One Settings + Text-only Website Guide Assistant
 * Standalone enhancement. No API key, no paid service, no changes to cloud/storage files.
 * Assistant answers only from the built-in MY CLOUD AI guide and current page content.
 */
(() => {
  'use strict';
  if (window.__MCA_PRO_UI__) return;
  window.__MCA_PRO_UI__ = true;

  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const defaults = {
    theme: 'system', accent: '#5b7cfa', brightness: 100, font: 100,
    contrast: 1, animations: true, touch: true, dock: 'right',
    dockSize: 54, lang: 'hi-IN', clock: true, intro: true
  };
  let cfg = {...defaults};
  try { cfg = {...cfg, ...JSON.parse(localStorage.getItem('mca-pro-settings') || '{}')}; } catch (_) {}
  const pages = [
    ['Home','index.html','⌂'], ['AI Chat Studio','AI-Chat-Studio.html','💬'],
    ['AI Image Studio','AI-Image-Studio.html','🎨'], ['AI Video Studio','AI-Video-Studio.html','🎬'],
    ['AI Voice Studio','AI-Voice-Studio.html','🎙️'], ['AI Workspace','AI-Workspace.html','🧠'],
    ['AI Coding Studio','AI-Coding-Studio.html','💻'], ['AI Prompt Studio','AI-Prompt-Studio.html','✍️'],
    ['AI Design Studio','AI-Design-Studio.html','🪄'], ['AI Audio Studio','AI-Audio-Studio.html','🔊'],
    ['My All Files','My-Files.html','📁'], ['Settings','Settings.html','⚙️'],
    ['Help','Help.html','❔'], ['About','About.html','ℹ️']
  ];
  const saveCfg = () => { try { localStorage.setItem('mca-pro-settings', JSON.stringify(cfg)); } catch (_) {} };
  const style = document.createElement('style');
  style.id = 'mca-pro-style';
  style.textContent = `
  :root{--mca-accent:${cfg.accent};--mca-bright:${cfg.brightness}%;--mca-font:${cfg.font};--mca-contrast:${cfg.contrast};--mca-dock-size:${cfg.dockSize}px}
  html{font-size:calc(1% * var(--mca-font,100))}
  body{transition:background-color .35s,color .35s;background-image:radial-gradient(ellipse at 12% 18%,rgba(70,120,255,.16),transparent 38%),radial-gradient(ellipse at 88% 76%,rgba(0,210,190,.11),transparent 40%),linear-gradient(135deg,#f3f6fc,#e8efff,#f7f9ff)}
  body{position:relative;isolation:isolate}
  #mca-animated-backdrop{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;opacity:.9;background:radial-gradient(ellipse at 18% 25%,rgba(70,120,255,.22),transparent 34%),radial-gradient(ellipse at 78% 70%,rgba(0,210,190,.17),transparent 36%),radial-gradient(ellipse at 52% 48%,rgba(155,90,255,.12),transparent 42%)}
  body.mca-dark #mca-animated-backdrop{opacity:.7;background:radial-gradient(ellipse at 18% 25%,rgba(55,105,255,.28),transparent 34%),radial-gradient(ellipse at 78% 70%,rgba(0,210,190,.18),transparent 36%),radial-gradient(ellipse at 52% 48%,rgba(155,90,255,.16),transparent 42%)}
  @media(max-width:600px){#mca-animated-backdrop{opacity:.72}}
  body.mca-dark{background-image:radial-gradient(ellipse at 12% 18%,rgba(70,120,255,.22),transparent 38%),radial-gradient(ellipse at 88% 76%,rgba(0,210,190,.13),transparent 40%),linear-gradient(135deg,#080e20,#101b35,#080e20)!important}
  body.mca-dark{background:#0b1020!important;color:#eef2ff!important;color-scheme:dark}
  body.mca-light{color-scheme:light}
  html.mca-filter{filter:brightness(var(--mca-bright,100%)) contrast(var(--mca-contrast,1))}
  button,a,[role=button],input,select,textarea{-webkit-tap-highlight-color:transparent}
  .mca-ripple{position:relative;overflow:hidden!important;isolation:isolate}
  .mca-ripple-wave{position:absolute;border-radius:50%;transform:scale(0);animation:mca-ripple .65s ease-out;background:rgba(145,185,255,.42);pointer-events:none;z-index:9999}
  @keyframes mca-ripple{to{transform:scale(1);opacity:0}}
  @keyframes mca-enter{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
  @keyframes mca-pop{0%{opacity:0;transform:scale(.94)}100%{opacity:1;transform:scale(1)}}
  body.mca-animate main,body.mca-animate .container,body.mca-animate .app-container{animation:mca-enter .45s ease both}
  body.mca-no-motion{animation:none!important}
  .mca-dock{position:fixed;z-index:99990;left:var(--mca-nav-x,auto);right:var(--mca-nav-r,12px);top:var(--mca-nav-y,50%);transform:translateY(-50%);display:flex;flex-direction:column;gap:6px;padding:7px;border:1px solid #ffffff30;border-radius:19px;background:rgba(13,20,42,.88);backdrop-filter:blur(18px);box-shadow:0 12px 40px #0005;max-height:78vh;overflow:auto}
  .mca-dock button,.mca-reopen{width:42px;height:42px;min-width:42px;border:1px solid #ffffff26;border-radius:13px;background:linear-gradient(145deg,#344d83,#141e3d);color:white;font-size:18px;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;transition:transform .18s,box-shadow .2s;position:relative}
  .mca-dock button:active{transform:scale(.92)}.mca-dock button span{font-size:8px;line-height:1.05;position:absolute;bottom:2px;opacity:.9}.mca-dock button i{font-style:normal;transform:translateY(-4px)}
  .mca-clock{position:fixed;z-index:99980;top:10px;right:12px;padding:7px 12px;border-radius:14px;background:#101a36e8;color:#fff;font:600 13px system-ui;backdrop-filter:blur(12px);pointer-events:none}
  .mca-reopen{position:fixed;z-index:99995;right:12px;top:50%;transform:none;display:grid;background:#263e82;border-radius:50%;width:48px;height:48px;font-size:22px;box-shadow:0 8px 28px #0006;touch-action:none;user-select:none}.mca-reopen.show{display:grid;animation:mca-pop .25s ease}.mca-dock[hidden]{display:none!important}
  .mca-overlay{position:fixed;inset:0;z-index:100000;background:#050914c7;backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:14px;animation:mca-pop .2s ease}
  .mca-panel{width:min(680px,100%);max-height:90dvh;overflow:auto;background:#101a32;color:#f5f7ff;border:1px solid #ffffff26;border-radius:25px;padding:18px;box-shadow:0 24px 80px #0009;font:14px system-ui}
  .mca-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.mca-panel h2{font-size:21px;margin:0 0 5px}.mca-sub{color:#bac7e8;font-size:12px;margin-bottom:15px}.mca-close{border:0;border-radius:12px;background:#ffffff20;color:white;padding:9px 13px;font-size:18px;cursor:pointer}
  .mca-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.mca-field{background:#ffffff0c;border:1px solid #ffffff16;border-radius:15px;padding:11px;min-width:0}.mca-field label{display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;font-weight:600}.mca-field input,.mca-field select{width:100%;box-sizing:border-box;accent-color:var(--mca-accent);color:#f6f8ff;background:#1c2948;border:1px solid #ffffff30;border-radius:10px;padding:9px}.mca-field input[type=color]{height:40px;padding:3px}.mca-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.mca-action{border:0;border-radius:12px;padding:11px 14px;background:var(--mca-accent);color:white;font-weight:700;cursor:pointer}.mca-action.alt{background:#ffffff20;color:#fff}
  .mca-chatlog{height:min(42dvh,330px);overflow:auto;background:#070e20;border-radius:15px;padding:12px;margin:12px 0}.mca-msg{max-width:92%;padding:10px 12px;border-radius:14px;margin:8px 0;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}.mca-msg.user{margin-left:auto;background:#334e9d}.mca-msg.bot{background:#1b2a49}.mca-chatrow{display:flex;gap:7px}.mca-chatrow input{min-width:0;flex:1;border:1px solid #ffffff2b;border-radius:12px;padding:12px;background:#fff;color:#111;font-size:16px}.mca-small{font-size:11px;color:#bac7e8;margin-top:8px;line-height:1.5}
  .mca-appgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.mca-app{display:flex;flex-direction:column;align-items:center;gap:5px;padding:13px 6px;border-radius:15px;text-decoration:none;color:white;background:#ffffff12;border:1px solid #ffffff16}.mca-app b{font-size:24px}.mca-app small{text-align:center;font-size:11px}
  .mca-toast{position:fixed;z-index:100200;bottom:18px;left:50%;transform:translateX(-50%);padding:11px 16px;border-radius:14px;background:#17264a;color:#fff;box-shadow:0 8px 25px #0005;font:13px system-ui;max-width:90vw;text-align:center}
  .mca-splash{position:fixed;inset:0;z-index:100100;overflow:hidden;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 42%,#304f91 0%,#101b38 45%,#02050d 100%);color:#fff;perspective:1100px;isolation:isolate}
  .mca-splash:before{content:'';position:absolute;inset:-35%;background:conic-gradient(from 0deg,transparent,#9ccaff24,transparent,#d9e8ff18,transparent);animation:mca-light-spin 8s linear infinite;pointer-events:none}
  .mca-splash:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 22%,#000b 100%);pointer-events:none}
  .mca-intro-scene{position:relative;z-index:2;width:min(92vw,560px);height:min(82vh,580px);display:flex;flex-direction:column;align-items:center;justify-content:center;transform-style:preserve-3d}
  .mca-fan{position:relative;width:190px;height:230px;transform-style:preserve-3d;filter:drop-shadow(0 22px 25px #000b);animation:mca-fan-charge 1.1s cubic-bezier(.16,.78,.18,1) forwards}
  .mca-fan-head{position:absolute;top:0;left:15px;width:160px;height:160px;border-radius:50%;border:7px solid #c5d6f2;background:radial-gradient(circle,#17294b 0 45%,#9bb0d2 46% 48%,#17243d 50% 100%);box-shadow:inset 0 0 18px #d6e5ff66,0 0 32px #9dc3ff88;display:grid;place-items:center}
  .mca-fan-head:before,.mca-fan-head:after{content:'';position:absolute;inset:8px;border:2px solid #e3efff99;border-radius:50%}.mca-fan-head:after{inset:17px;border-color:#d8e5fa66}
  .mca-fan-rotor{position:relative;width:112px;height:112px;border-radius:50%;animation:mca-rotor-spin .105s linear infinite;transform-style:preserve-3d}
  .mca-fan-rotor i{position:absolute;left:45px;top:4px;width:23px;height:53px;border-radius:85% 15% 70% 30%;transform-origin:50% 52px;background:linear-gradient(90deg,#607ba6,#f2f7ff 45%,#7189b0);box-shadow:0 0 10px #dceaff99}
  .mca-fan-rotor i:nth-child(2){transform:rotate(120deg)}.mca-fan-rotor i:nth-child(3){transform:rotate(240deg)}
  .mca-fan-hub{position:absolute;left:48px;top:48px;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#8ca6ce 45%,#263b60 80%);box-shadow:0 0 12px #fff}
  .mca-fan-neck{position:absolute;top:151px;left:86px;width:18px;height:47px;border-radius:10px;background:linear-gradient(90deg,#344967,#e0eaff,#526a8e)}.mca-fan-base{position:absolute;bottom:0;left:42px;width:106px;height:17px;border-radius:50%;background:linear-gradient(#e8f0ff,#516987 55%,#172640);box-shadow:0 10px 22px #0009}
  .mca-air{position:absolute;top:45px;width:250px;height:125px;border-top:2px solid #d8edffbb;border-radius:50%;filter:blur(1px);opacity:0;animation:mca-air-blast .6s ease .55s both}.mca-air.a{transform:rotate(12deg)}.mca-air.b{transform:rotate(-12deg);animation-delay:.63s}
  .mca-welcome{position:absolute;top:69%;width:100%;text-align:center;opacity:0;transform:translateY(22px) scale(.92);animation:mca-welcome-in .7s cubic-bezier(.2,.8,.2,1) .95s forwards;text-shadow:0 4px 25px #8dbbff99}
  .mca-welcome strong{display:block;font:900 clamp(24px,7vw,48px)/1.15 system-ui,sans-serif;letter-spacing:clamp(1px,.8vw,5px);background:linear-gradient(100deg,#fff,#a9caff 35%,#fff 65%,#85aaff);background-size:220% auto;background-clip:text;-webkit-background-clip:text;color:transparent;animation:mca-title-shine 1.2s linear 1.5s 1}
  .mca-welcome small{display:block;margin-top:12px;color:#d5e4ff;font:600 11px system-ui;letter-spacing:3px;text-transform:uppercase}
  @keyframes mca-rotor-spin{to{transform:rotate(360deg)}}@keyframes mca-light-spin{to{transform:rotate(360deg)}}
  @keyframes mca-fan-charge{0%{opacity:0;transform:translateZ(-900px) translateY(90px) scale(.08) rotateX(18deg)}32%{opacity:1;transform:translateZ(80px) translateY(0) scale(1.08)}57%{transform:translateZ(160px) scale(1.2)}100%{opacity:0;transform:translateZ(1100px) scale(4.8) rotateX(-8deg);filter:blur(12px)}}
  @keyframes mca-air-blast{0%{opacity:0;transform:scaleX(.15) translateY(0)}38%{opacity:.9}100%{opacity:0;transform:scaleX(1.9) translateY(-25px)}}
  @keyframes mca-welcome-in{0%{opacity:0;transform:translateY(22px) scale(.92);filter:blur(12px)}65%{opacity:1;filter:blur(0)}100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes mca-title-shine{to{background-position:220% center}}
  .mca-splash{cursor:pointer}.mca-splash.mca-splash-exit{animation:mca-splash-out .75s ease forwards}@keyframes mca-splash-out{to{opacity:0;visibility:hidden;pointer-events:none}}
  @media(max-width:560px){.mca-dock{right:6px;padding:6px;gap:6px}.mca-dock.left{left:6px}.mca-dock button{width:46px;height:46px;border-radius:15px;font-size:18px}.mca-grid{grid-template-columns:1fr}.mca-clock{top:auto;bottom:max(10px,env(safe-area-inset-bottom));right:8px;font-size:11px}.mca-panel{padding:14px;border-radius:20px}.mca-appgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
  @media(prefers-reduced-motion:reduce){body{animation:none!important}body.mca-animate main,body.mca-animate .container,body.mca-animate .app-container{animation:none!important}.mca-fan,.mca-fan-rotor,.mca-air,.mca-welcome,.mca-welcome strong,.mca-splash:before{animation:none!important}.mca-fan{opacity:0}.mca-welcome{opacity:1;transform:none}}
  @media(max-width:600px){.mca-dock{gap:5px;padding:6px}.mca-dock button{width:39px;height:39px;min-width:39px}.mca-reopen{width:46px;height:46px}}
  `;
  document.head.appendChild(style);

  // Dedicated low-cost animated layer: independent from page content and page-specific backgrounds.
  if (!document.getElementById('mca-animated-backdrop')) {
    const backdrop = document.createElement('div');
    backdrop.id = 'mca-animated-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.prepend(backdrop);
  }

  let clockEl = null;
  // ---- Shared theme: pages own html[data-theme] / body.dark / localStorage 'mycloud-theme'; this script follows them ----
  const rootEl = document.documentElement;
  const sysDark = () => !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  const storedSiteTheme = () => { try { const v = localStorage.getItem('mycloud-theme'); return (v === 'dark' || v === 'light') ? v : null; } catch (_) { return null; } };
  const pageTheme = () => {
    const dt = rootEl.dataset.theme;
    if (dt === 'dark' || dt === 'light') return dt;
    if (document.body.classList.contains('dark')) return 'dark';
    return storedSiteTheme();
  };
  const effectiveTheme = () => pageTheme() || (cfg.theme === 'system' ? (sysDark() ? 'dark' : 'light') : cfg.theme);
  const paintTheme = () => {
    const t = effectiveTheme();
    document.body.classList.toggle('mca-dark', t === 'dark');
    document.body.classList.toggle('mca-light', t === 'light');
    if (!rootEl.dataset.theme) rootEl.dataset.theme = t;
  };
  const setSiteTheme = v => {
    if (v === 'system') v = sysDark() ? 'dark' : 'light';
    if (v !== 'dark' && v !== 'light') return;
    try { localStorage.setItem('mycloud-theme', v); } catch (_) {}
    rootEl.dataset.theme = v;
    document.body.classList.toggle('dark', v === 'dark');
    paintTheme();
  };
  const toast = message => {
    let n = $('#mca-toast');
    if (!n) { n = document.createElement('div'); n.id = 'mca-toast'; n.className = 'mca-toast'; document.body.appendChild(n); }
    n.textContent = message; n.hidden = false;
    clearTimeout(n._timer); n._timer = setTimeout(() => { n.hidden = true; }, 2600);
  };
  const apply = () => {
    const root = document.documentElement;
    root.style.setProperty('--mca-accent', cfg.accent);
    root.style.setProperty('--mca-bright', cfg.brightness + '%');
    root.style.setProperty('--mca-font', String(cfg.font));
    root.style.setProperty('--mca-contrast', cfg.contrast);
    root.style.setProperty('--mca-dock-size', cfg.dockSize + 'px');
    root.classList.toggle('mca-filter', Number(cfg.brightness) !== 100 || Number(cfg.contrast) !== 1);
    paintTheme();
    document.body.classList.toggle('mca-animate', !!cfg.animations);
    document.body.classList.toggle('mca-no-motion', !cfg.animations);
    document.querySelectorAll('.mca-dock,.mca-reopen').forEach(el => el.classList.toggle('left', cfg.dock === 'left'));
    if (clockEl) { clockEl.hidden = !cfg.clock; cfg.clock ? startClock() : stopClock(); }
    saveCfg();
  };

  // Intro: once per tab session, ~2.4s, tap to skip, never shown with reduced-motion.
  try {
    const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (cfg.intro && cfg.animations && !reduced && !sessionStorage.getItem('mca-pro-splash')) {
      sessionStorage.setItem('mca-pro-splash', '1');
      const splash = document.createElement('div');
      splash.className = 'mca-splash';
      splash.setAttribute('aria-hidden', 'true');
      splash.innerHTML = '<div class="mca-intro-scene"><div class="mca-air a"></div><div class="mca-air b"></div><div class="mca-fan"><div class="mca-fan-head"><div class="mca-fan-rotor"><i></i><i></i><i></i><b class="mca-fan-hub"></b></div></div><div class="mca-fan-neck"></div><div class="mca-fan-base"></div></div><div class="mca-welcome"><strong>WELCOME TO MY CLOUD AI</strong><small>YOUR AI WORKSPACE</small></div></div>';
      document.body.appendChild(splash);
      let t1, t2;
      const finish = fast => {
        clearTimeout(t1); clearTimeout(t2);
        splash.classList.add('mca-splash-exit');
        t2 = setTimeout(() => splash.remove(), fast ? 300 : 750);
      };
      t1 = setTimeout(() => finish(false), 1650);
      splash.addEventListener('click', () => finish(true), { once: true });
    }
  } catch (_) {}

  clockEl = document.createElement('div'); clockEl.className = 'mca-clock'; document.body.appendChild(clockEl);
  const updateClock = () => { try { clockEl.textContent = new Intl.DateTimeFormat(cfg.lang || 'en-IN', {hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(new Date()); } catch (_) { clockEl.textContent = new Date().toLocaleTimeString(); } };
  let clockTimer = null;
  function startClock() { if (clockTimer || document.hidden || !cfg.clock) return; updateClock(); clockTimer = setInterval(updateClock, 1000); }
  function stopClock() { clearInterval(clockTimer); clockTimer = null; }
  document.addEventListener('visibilitychange', () => { document.hidden ? stopClock() : startClock(); });
  startClock();

  document.addEventListener('pointerdown', e => {
    if (!cfg.touch) return;
    const el = e.target.closest('button,a,[role=button],input[type=submit]');
    if (!el) return;
    el.classList.add('mca-ripple');
    const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) * 1.6;
    const wave = document.createElement('span'); wave.className = 'mca-ripple-wave';
    wave.style.width = wave.style.height = d + 'px';
    wave.style.left = (e.clientX - r.left - d/2) + 'px'; wave.style.top = (e.clientY - r.top - d/2) + 'px';
    el.appendChild(wave); setTimeout(() => wave.remove(), 700);
  }, {passive:true});

  const overlay = html => {
    const node = document.createElement('div'); node.className = 'mca-overlay'; node.innerHTML = html;
    node.addEventListener('click', e => { if (e.target === node) node.remove(); });
    document.body.appendChild(node); return node;
  };
  const closeOnEscape = e => { if (e.key === 'Escape') document.querySelectorAll('.mca-overlay').forEach(x => x.remove()); };
  document.addEventListener('keydown', closeOnEscape);

  const settings = () => {
    const o = overlay(`<section class="mca-panel" role="dialog" aria-modal="true" aria-label="Advanced Settings">
      <div class="mca-head"><div><h2>⚙️ All-in-One Settings</h2><div class="mca-sub">एक ही जगह से वेबसाइट का अनुभव नियंत्रित करें</div></div><button type="button" class="mca-close" data-close aria-label="Close">✕</button></div>
      <div class="mca-grid">
      <div class="mca-field"><label for="m-theme">Theme</label><select id="m-theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div>
      <div class="mca-field"><label for="m-accent">Accent Colour</label><input id="m-accent" type="color"></div>
      <div class="mca-field"><label for="m-bright">Brightness <output id="m-bright-v"></output></label><input id="m-bright" type="range" min="70" max="120"></div>
      <div class="mca-field"><label for="m-font">Font Size <output id="m-font-v"></output></label><input id="m-font" type="range" min="85" max="125"></div>
      <div class="mca-field"><label for="m-contrast">Text Contrast</label><select id="m-contrast"><option value="1">Normal</option><option value="1.12">High</option><option value="1.25">Extra High</option></select></div>
      <div class="mca-field"><label for="m-dock">Navigation Position</label><select id="m-dock"><option value="right">Right</option><option value="left">Left</option></select></div>
      <div class="mca-field"><label for="m-size">Floating Button Size</label><input id="m-size" type="range" min="44" max="64"></div>
      <div class="mca-field"><label for="m-lang">Clock Language</label><select id="m-lang"><option value="hi-IN">Hindi</option><option value="en-IN">English (India)</option><option value="en-US">English (US)</option></select></div>
      <div class="mca-field"><label for="m-anim">Animations</label><select id="m-anim"><option value="on">ON</option><option value="off">OFF</option></select></div>
      <div class="mca-field"><label for="m-touch">Touch Effects</label><select id="m-touch"><option value="on">ON</option><option value="off">OFF</option></select></div>
      <div class="mca-field"><label for="m-clock">Clock</label><select id="m-clock"><option value="on">Show</option><option value="off">Hide</option></select></div>
      <div class="mca-field"><label for="m-intro">Welcome Intro</label><select id="m-intro"><option value="on">Show once per tab</option><option value="off">Off</option></select></div>
      </div>
      <div class="mca-actions"><button type="button" class="mca-action" id="m-save">Save Settings</button><button type="button" class="mca-action alt" id="m-reset">Reset Defaults</button></div>
      <div class="mca-small">Save दबाने पर सेटिंग इसी browser/device में सेव होगी। Voice assistant controls हटा दिए गए हैं।</div>
    </section>`);
    const q = id => $('#' + id, o);
    q('m-theme').value = pageTheme() || cfg.theme; q('m-accent').value = cfg.accent; q('m-bright').value = cfg.brightness;
    q('m-font').value = cfg.font; q('m-contrast').value = String(cfg.contrast); q('m-dock').value = cfg.dock;
    q('m-size').value = cfg.dockSize; q('m-lang').value = cfg.lang; q('m-anim').value = cfg.animations ? 'on' : 'off';
    q('m-touch').value = cfg.touch ? 'on' : 'off'; q('m-clock').value = cfg.clock ? 'on' : 'off'; q('m-intro').value = cfg.intro ? 'on' : 'off';
    const outputs = () => { q('m-bright-v').textContent = q('m-bright').value + '%'; q('m-font-v').textContent = q('m-font').value + '%'; };
    ['m-bright','m-font'].forEach(id => q(id).addEventListener('input', outputs)); outputs();
    // Delegated click handlers avoid fragile inline handlers and reliably support mobile taps.
    o.addEventListener('click', e => {
      const target = e.target.closest('[data-close],#m-save,#m-reset'); if (!target) return;
      e.preventDefault(); e.stopPropagation();
      if (target.hasAttribute('data-close')) { o.remove(); return; }
      if (target.id === 'm-save') {
        cfg = {
          theme:q('m-theme').value, accent:q('m-accent').value, brightness:Number(q('m-bright').value),
          font:Number(q('m-font').value), contrast:Number(q('m-contrast').value), dock:q('m-dock').value,
          dockSize:Number(q('m-size').value), lang:q('m-lang').value,
          animations:q('m-anim').value === 'on', touch:q('m-touch').value ===
'on', touch:q('m-touch').value === 'on',
clock:q('m-clock').value === 'on', intro:q('m-intro').value === 'on'
};
setSiteTheme(cfg.theme); apply(); o.remove(); toast('Settings सेव और लागू हो गईं।'); return;
}
if (target.id === 'm-reset') {
  cfg = {...defaults}; cfg.theme = 'light';
  setSiteTheme('light'); apply(); o.remove(); toast('Default settings लागू हो गईं।'); settings();
}
});
};

const apps = () => {
  const html = `<section class="mca-panel" role="dialog" aria-modal="true" aria-label="All Apps"><div class="mca-head"><div><h2>▦ All MY CLOUD AI Apps</h2><div class="mca-sub">अपना टूल चुनें</div></div><button type="button" class="mca-close" data-close>✕</button></div><div class="mca-appgrid">${pages.map(p => `<a class="mca-app" href="${esc(p[1])}"><b>${esc(p[2])}</b><small>${esc(p[0])}</small></a>`).join('')}</div></section>`;
  const o = overlay(html);
  o.addEventListener('click', e => { if (e.target.closest('[data-close]')) o.remove(); });
};

const guide = [
  {keys:['my all files','files','file','storage','upload','download'], answer:'My All Files में उपलब्ध upload और download विकल्पों से अपनी फाइलें संभालें। फाइलें private storage में तभी सेव होंगी जब इस वेबसाइट का login और storage setup सही तरह configured हो। किसी upload error पर file size, internet connection और login status जाँचें।'},
  {keys:['chat','message','प्रश्न','सवाल'], answer:'AI Chat Studio खोलें, अपना सवाल लिखें और Send दबाएँ। जवाब न मिले तो internet connection और Chat service configuration जाँचें।'},
  {keys:['image','photo','चित्र'], answer:'AI Image Studio में image prompt लिखकर उपलब्ध Generate विकल्प इस्तेमाल करें। Generation सुविधा की उपलब्धता आपके पेज के मौजूदा setup पर निर्भर है।'},
  {keys:['video','वीडियो'], answer:'AI Video Studio में उपलब्ध prompt और upload controls इस्तेमाल करें। वीडियो upload अटकने पर network, file size और browser compatibility जाँचें।'},
  {keys:['voice','audio','आवाज','आवाज़'], answer:'AI Voice Studio में उपलब्ध text-to-speech, speech recognition और recording controls इस्तेमाल करें। Voice सुविधाएँ browser और device support पर निर्भर करती हैं।'},
  {keys:['workspace','काम'], answer:'AI Workspace में उपलब्ध workspace tools और file options इस्तेमाल करें। किसी खास control का नाम बताएँ तो मैं उपलब्ध guide के आधार पर समझा सकता हूँ।'},
  {keys:['coding','code','कोड'], answer:'AI Coding Studio में code लिखने या समझने के लिए उपलब्ध editor और actions इस्तेमाल करें। Code save/export के विकल्प पेज पर उपलब्ध controls के अनुसार होंगे।'},
  {keys:['prompt','प्रॉम्प्ट'], answer:'AI Prompt Studio में category चुनें, main idea और अतिरिक्त जानकारी भरें, फिर Build Prompt दबाएँ।'},
  {keys:['setting','settings','सेटिंग'], answer:'Floating ⚙ Settings बटन से theme, accent colour, brightness, font size, contrast, navigation position, button size, animations, touch effects, clock और Welcome Intro नियंत्रित करें। Save Settings दबाना जरूरी है।'},
  {keys:['button','काम नहीं','काम nhi','not working','error','समस्या'], answer:'पहले पेज refresh करें। फिर internet connection और browser update जाँचें। अगर कोई खास button काम नहीं कर रहा, उसका नाम और पेज बताइए—मैं उसी के हिसाब से मदद करूँगा।'},
  {keys:['help','मदद','कैसे'], answer:'मैं MY CLOUD AI वेबसाइट के उपलब्ध tools और इस built-in guide के बारे में मदद कर सकता हूँ। अपना सवाल किसी पेज या फीचर के नाम के साथ पूछें।'}
];

const pageText = () => {
  const title = document.title || '';
  const headings = [...document.querySelectorAll('h1,h2,h3')].slice(0,25).map(x => x.innerText.trim()).filter(Boolean);
  const buttons = [...document.querySelectorAll('button')].slice(0,40).map(x => (x.innerText || x.getAttribute('aria-label') || x.title || '').trim()).filter(Boolean);
  return `वर्तमान पेज: ${title}. headings: ${headings.join(', ')}. buttons: ${buttons.join(', ')}.`;
};

const answerQuestion = question => {
  const q = question.toLowerCase();
  for (const item of guide) if (item.keys.some(k => q.includes(k))) return item.answer;
  if (/hello|hi|नमस्ते|हेलो|हाय/.test(q)) return 'नमस्ते! मैं MY CLOUD AI Website Guide हूँ। वेबसाइट के किसी tool, page, button या setting के बारे में पूछिए।';
  if (/which page|कौन सा पेज|इस पेज|current page|यहां क्या/.test(q)) return pageText();
  return 'इस सवाल का सही जवाब मेरी उपलब्ध MY CLOUD AI guide में नहीं है। मैं अनुमान लगाकर गलत जानकारी नहीं दूँगा। कृपया वेबसाइट के tool या page का नाम बताकर पूछें।';
};

const assistant = () => {
  const o = overlay(`<section class="mca-panel" role="dialog" aria-modal="true" aria-label="MY CLOUD AI Website Assistant"><div class="mca-head"><div><h2>◉ MY CLOUD AI Assistant</h2><div class="mca-sub">Website guide · केवल हिंदी / English text replies</div></div><button type="button" class="mca-close" data-close>✕</button></div><div class="mca-chatlog" id="mca-chatlog"><div class="mca-msg bot">नमस्ते! मैं MY CLOUD AI वेबसाइट के tools, pages, settings और उपलब्ध सुविधाओं के बारे में मदद कर सकता हूँ। अपना सवाल लिखें।</div></div><form class="mca-chatrow" id="mca-chatform"><input id="mca-question" type="text" autocomplete="off" placeholder="अपना सवाल लिखें..." aria-label="अपना सवाल लिखें" required><button class="mca-action" type="submit" id="mca-send">Send</button><button class="mca-action alt" type="button" id="mca-mic" aria-label="बोलकर पूछें">🎙️</button></form><div class="mca-actions"><button class="mca-action alt" type="button" id="mca-stop-voice">🔇 आवाज़ रोकें</button></div><div class="mca-small">बोलकर पूछने और जवाब सुनने के लिए आपके ब्राउज़र की Speech सुविधाओं का उपयोग होगा।</section>`);
  const log = $('#mca-chatlog', o), input = $('#mca-question', o), form = $('#mca-chatform', o), send = $('#mca-send', o);
  const speak = text => { if (!('speechSynthesis' in window)) { add('इस browser में बोलकर जवाब सुनने की सुविधा उपलब्ध नहीं है।','bot'); return; } speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(text); u.lang=/[\u0900-\u097F]/.test(text)?'hi-IN':'en-IN'; speechSynthesis.speak(u); };
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  const mic=$('#mca-mic',o);
  if(!SR){mic.disabled=true;mic.title='इस browser में Speech Recognition उपलब्ध नहीं है';}
  else mic.addEventListener('click',()=>{try{const r=new SR();r.lang='hi-IN';r.interimResults=false;r.onresult=e=>{input.value=e.results[0][0].transcript;input.focus();};r.onerror=()=>toast('Microphone अनुमति और browser support जाँचें।');r.start();}catch(e){toast('Microphone शुरू नहीं हो पाया।');}});
  $('#mca-stop-voice',o).addEventListener('click',()=>{if('speechSynthesis'in window)speechSynthesis.cancel();});
  const add = (text, type) => { const m = document.createElement('div'); m.className = 'mca-msg ' + type; m.textContent = text; log.appendChild(m); log.scrollTop = log.scrollHeight; };
  form.addEventListener('submit', e => {
    e.preventDefault(); e.stopPropagation();
    const value = input.value.trim(); if (!value) { input.focus(); return; }
    add(value, 'user'); input.value = ''; send.disabled = true; send.textContent = '...';
    setTimeout(() => { const answer=answerQuestion(value); add(answer, 'bot'); speak(answer); send.disabled = false; send.textContent = 'Send'; input.focus(); }, 120);
  });
  o.addEventListener('click', e => { if (e.target.closest('[data-close]')) o.remove(); });
  setTimeout(() => input.focus(), 80);
};

const makeButton = (icon, label, fn) => {
  const b = document.createElement('button'); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label);
  b.innerHTML = `<i>${esc(icon)}</i><span>${esc(label)}</span>`;
  b.addEventListener('click', fn);
  return b;
};

const dock = document.createElement('nav');
dock.className = 'mca-dock';
dock.hidden = true;
dock.setAttribute('aria-label','MY CLOUD AI quick controls');
const reopen = document.createElement('button');
reopen.type = 'button'; reopen.className = 'mca-reopen'; reopen.textContent = '☰';
reopen.title = 'खींचकर कहीं भी रखें · टैप करके मेन्यू खोलें';
reopen.setAttribute('aria-label','Move or open navigation');
const go = url => { if (url) location.href = url; };
dock.append(
  makeButton('↑','Scroll Up',() => window.scrollTo({top:0,behavior:cfg.animations?'smooth':'auto'})),
  makeButton('↓','Scroll Down',() => window.scrollTo({top:document.documentElement.scrollHeight,behavior:cfg.animations?'smooth':'auto'})),
  makeButton('▦','All Apps',apps), makeButton('◉','Assistant',assistant),
  makeButton('⚙','Settings',settings), makeButton('←','Back',() => history.length > 1 ? history.back() : go('index.html'))
);
const savedPos=(()=>{try{return JSON.parse(localStorage.getItem('mca-nav-position')||'null')}catch(_){return null}})();
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function setNavPos(x,y){const w=48,h=48; x=clamp(x,4,innerWidth-w-4); y=clamp(y,4,innerHeight-h-4); reopen.style.left=x+'px';reopen.style.right='auto';reopen.style.top=y+'px';dock.style.left=(x<innerWidth/2?x:x-52)+'px';dock.style.right='auto';dock.style.top=clamp(y,8,innerHeight-320)+'px';dock.style.transform='none';try{localStorage.setItem('mca-nav-position',JSON.stringify({x,y}))}catch(_){}}
if(savedPos&&Number.isFinite(savedPos.x)&&Number.isFinite(savedPos.y))setNavPos(savedPos.x,savedPos.y);
let drag=null, moved=false;
reopen.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,ox:reopen.getBoundingClientRect().left,oy:reopen.getBoundingClientRect().top};moved=false;reopen.setPointerCapture(e.pointerId);});
reopen.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>7)moved=true;if(moved)setNavPos(drag.ox+dx,drag.oy+dy);});
reopen.addEventListener('pointerup',()=>{if(!moved){dock.hidden=!dock.hidden;reopen.classList.toggle('show',!dock.hidden);}drag=null;});
reopen.addEventListener('pointercancel',()=>{drag=null;});
document.body.append(dock,reopen);
const hideDock=makeButton('×','Hide Menu',()=>{dock.hidden=true;reopen.classList.add('show');});dock.appendChild(hideDock);
apply();

// Follow theme changes made by the page's own toggle or by another tab.
try {
  const mo = new MutationObserver(paintTheme);
  mo.observe(rootEl, { attributes: true, attributeFilter: ['data-theme'] });
  mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
} catch (_) {}
window.addEventListener('storage', e => { if (e.key === 'mycloud-theme') { const v = storedSiteTheme(); if (v) { rootEl.dataset.theme = v; document.body.classList.toggle('dark', v === 'dark'); paintTheme(); } } });
if (window.matchMedia) {
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const onSys = () => { if (!pageTheme()) paintTheme(); };
  mq.addEventListener ? mq.addEventListener('change', onSys) : mq.addListener && mq.addListener(onSys);
}

// Public API used by Settings.html (it checks window.MYCloudSettings).
window.MYCloudSettings = {
  setTheme(v) { if (v === 'system' || v === 'light' || v === 'dark') { cfg.theme = v; setSiteTheme(v); saveCfg(); } },
  setTextScale(v) { const n = Number(v); if (Number.isFinite(n) && n >= 70 && n <= 160) { cfg.font = n; apply(); } },
  open: settings,
  openAssistant: assistant,
  getConfig: () => ({ ...cfg })
};
document.addEventListener('mycloud:open-settings', settings);
})();
