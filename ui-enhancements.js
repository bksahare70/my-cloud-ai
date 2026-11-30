/* MY CLOUD AI — Professional UI + All-in-One Settings + Website Guide Assistant
 * Standalone enhancement. No API key, no paid service, no changes to cloud/storage files.
 * Assistant answers from the current website's visible content and the built-in site guide.
 */
(() => {
 'use strict';
 if (window.__MCA_PRO_UI__) return; window.__MCA_PRO_UI__ = true;
 const $ = (s, r=document) => r.querySelector(s);
 const esc = s => String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const defaults={theme:'system',accent:'#5b7cfa',brightness:100,font:100,contrast:1,animations:true,touch:true,dock:'right',dockSize:54,voice:true,lang:'hi-IN',rate:1,clock:true};
 let cfg={...defaults};
 try{cfg={...cfg,...JSON.parse(localStorage.getItem('mca-pro-settings')||'{}')}}catch(_){}
 const pages=[
  ['Home','index.html','⌂'],['AI Chat Studio','AI-Chat-Studio.html','💬'],['AI Image Studio','AI-Image-Studio.html','🎨'],['AI Video Studio','AI-Video-Studio.html','🎬'],['AI Voice Studio','AI-Voice-Studio.html','🎙️'],['AI Workspace','AI-Workspace.html','🧠'],['AI Coding Studio','AI-Coding-Studio.html','💻'],['AI Prompt Studio','AI-Prompt-Studio.html','✍️'],['AI Design Studio','AI-Design-Studio.html','🪄'],['AI Audio Studio','AI-Audio-Studio.html','🔊'],['My All Files','My-Files.html','📁'],['Settings','Settings.html','⚙️'],['Help','Help.html','❔'],['About','About.html','ℹ️']
 ];
 const pageNow=location.pathname.split('/').pop()||'index.html';
 const save=()=>{try{localStorage.setItem('mca-pro-settings',JSON.stringify(cfg))}catch(_){}};
 const css=`
 #mca-pro-style{display:none} :root{--mca-accent:${cfg.accent};--mca-bright:${cfg.brightness}%;--mca-font:${cfg.font}%;--mca-contrast:${cfg.contrast}}
 html{font-size:calc(100% * var(--mca-font,100)/100);filter:brightness(var(--mca-bright,100%)) contrast(var(--mca-contrast,1))}
 body{transition:background-color .35s,color .35s,filter .35s} body.mca-dark{background:#0b1020!important;color:#eef2ff!important;color-scheme:dark} body.mca-light{color-scheme:light}
 button,a,[role=button],input,select,textarea{ -webkit-tap-highlight-color:transparent }
 .mca-ripple{position:relative;overflow:hidden!important;isolation:isolate}.mca-ripple-wave{position:absolute;border-radius:50%;transform:scale(0);animation:mca-ripple .65s ease-out;background:rgba(110,160,255,.42);pointer-events:none;z-index:9999}
 @keyframes mca-ripple{to{transform:scale(1);opacity:0}}
 @keyframes mca-enter{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
 @keyframes mca-pop{0%{opacity:0;transform:scale(.86)}100%{opacity:1;transform:scale(1)}}
 @keyframes mca-glow{0%,100%{box-shadow:0 0 0 rgba(91,124,250,0)}50%{box-shadow:0 0 22px rgba(91,124,250,.35)}}
 body.mca-animate main,body.mca-animate .container,body.mca-animate .app-container{animation:mca-enter .45s ease both}
 .mca-dock{position:fixed;z-index:99990;right:12px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:8px;padding:9px;border:1px solid #ffffff30;border-radius:24px;background:rgba(13,20,42,.88);backdrop-filter:blur(16px);box-shadow:0 12px 40px #0004;max-height:80vh;overflow:auto}
 .mca-dock.left{right:auto;left:12px}.mca-dock button,.mca-reopen{width:var(--mca-dock-size,54px);height:var(--mca-dock-size,54px);min-width:44px;border:1px solid #ffffff26;border-radius:17px;background:linear-gradient(145deg,#293a69,#141e3d);color:white;font-size:21px;display:grid;place-items:center;cursor:pointer;touch-action:manipulation;transition:transform .18s,box-shadow .2s,background .2s;position:relative}
 .mca-dock button:active{transform:scale(.88)}.mca-dock button span{font-size:9px;line-height:1.1;position:absolute;bottom:3px;opacity:.88}.mca-dock button i{font-style:normal;transform:translateY(-4px)}
 .mca-clock{position:fixed;z-index:99980;top:10px;right:12px;padding:7px 12px;border-radius:14px;background:#101a36d9;color:#fff;font:600 13px system-ui;backdrop-filter:blur(12px);box-shadow:0 5px 18px #0002;pointer-events:none}
 .mca-reopen{position:fixed;z-index:99991;right:10px;top:50%;transform:translateY(-50%);display:none;background:#263e82}.mca-reopen.left{right:auto;left:10px}.mca-reopen.show{display:grid;animation:mca-pop .25s ease}
 .mca-overlay{position:fixed;inset:0;z-index:100000;background:#050914b8;backdrop-filter:blur(7px);display:flex;align-items:center;justify-content:center;padding:14px;animation:mca-pop .2s ease}
 .mca-panel{width:min(680px,100%);max-height:90dvh;overflow:auto;background:#101a32;color:#f5f7ff;border:1px solid #ffffff26;border-radius:25px;padding:18px;box-shadow:0 24px 80px #0008;font:14px system-ui}
 .mca-panel h2{font-size:21px;margin:0 0 5px}.mca-sub{color:#bac7e8;font-size:12px;margin-bottom:15px}.mca-head{display:flex;align-items:center;justify-content:space-between;gap:12px}.mca-close{border:0;border-radius:12px;background:#ffffff18;color:white;padding:9px 13px;font-size:18px}
 .mca-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.mca-field{background:#ffffff0c;border:1px solid #ffffff16;border-radius:15px;padding:11px;min-width:0}.mca-field label{display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;font-weight:600}.mca-field input,.mca-field select{width:100%;accent-color:var(--mca-accent);color:#f6f8ff;background:#1c2948;border:1px solid #ffffff30;border-radius:10px;padding:9px}.mca-field input[type=color]{height:40px;padding:3px}.mca-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.mca-action{border:0;border-radius:12px;padding:11px 14px;background:var(--mca-accent);color:white;font-weight:700}.mca-action.alt{background:#ffffff19;color:#fff}
 .mca-chatlog{height:min(42dvh,330px);overflow:auto;background:#070e20;border-radius:15px;padding:12px;margin:12px 0}.mca-msg{max-width:92%;padding:10px 12px;border-radius:14px;margin:8px 0;line-height:1.45;white-space:pre-wrap}.mca-msg.user{margin-left:auto;background:#334e9d}.mca-msg.bot{background:#1b2a49}.mca-chatrow{display:flex;gap:7px}.mca-chatrow input{min-width:0;flex:1;border:1px solid #ffffff2b;border-radius:12px;padding:12px;background:#fff;color:#111}.mca-small{font-size:11px;color:#bac7e8;margin-top:8px}
 .mca-appgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}.mca-app{display:flex;flex-direction:column;align-items:center;gap:5px;padding:13px 6px;border-radius:15px;text-decoration:none;color:white;background:#ffffff12;border:1px solid #ffffff16}.mca-app b{font-size:24px}.mca-app small{text-align:center;font-size:11px}
 .mca-splash{position:fixed;inset:0;z-index:100100;overflow:hidden;display:grid;place-items:center;background:radial-gradient(ellipse at 50% 43%,#253e78 0%,#101b38 42%,#030712 100%);color:#fff;perspective:1000px;isolation:isolate}
 .mca-splash:before{content:'';position:absolute;inset:-30%;background:conic-gradient(from 0deg,transparent,#8db7ff18,transparent,#d9e8ff12,transparent);animation:mca-light-spin 8s linear infinite;pointer-events:none}
 .mca-splash:after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 25%,#0009 100%);pointer-events:none}
 .mca-intro-scene{position:relative;z-index:2;width:min(90vw,520px);height:min(78vh,540px);display:flex;flex-direction:column;align-items:center;justify-content:center;transform-style:preserve-3d}
 .mca-fan{position:relative;width:190px;height:230px;transform-style:preserve-3d;filter:drop-shadow(0 22px 25px #0009);animation:mca-fan-charge 2.05s cubic-bezier(.16,.78,.18,1) forwards}
 .mca-fan-head{position:absolute;top:0;left:15px;width:160px;height:160px;border-radius:50%;border:7px solid #b8c8e5;background:radial-gradient(circle,#17294b 0 45%,#8298bb 46% 48%,#17243d 50% 100%);box-shadow:inset 0 0 18px #d6e5ff55,0 0 28px #9dc3ff66;display:grid;place-items:center}
 .mca-fan-head:before,.mca-fan-head:after{content:'';position:absolute;inset:8px;border:2px solid #d8e5fa88;border-radius:50%}.mca-fan-head:after{inset:17px;border-color:#d8e5fa55}
 .mca-fan-rotor{position:relative;width:112px;height:112px;border-radius:50%;animation:mca-rotor-spin .13s linear infinite;transform-style:preserve-3d}
 .mca-fan-rotor i{position:absolute;left:45px;top:4px;width:23px;height:53px;border-radius:85% 15% 70% 30%;transform-origin:50% 52px;background:linear-gradient(90deg,#607ba6,#e4efff 45%,#7189b0);box-shadow:0 0 8px #dceaff88}
 .mca-fan-rotor i:nth-child(2){transform:rotate(120deg)}.mca-fan-rotor i:nth-child(3){transform:rotate(240deg)}
 .mca-fan-hub{position:absolute;left:48px;top:48px;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#8ca6ce 45%,#263b60 80%);box-shadow:0 0 12px #fff}
 .mca-fan-neck{position:absolute;top:151px;left:86px;width:18px;height:47px;border-radius:10px;background:linear-gradient(90deg,#344967,#d4e0f4,#526a8e)}.mca-fan-base{position:absolute;bottom:0;left:42px;width:106px;height:17px;border-radius:50%;background:linear-gradient(#dbe7fa,#516987 55%,#172640);box-shadow:0 10px 22px #0008}
 .mca-air{position:absolute;top:55px;width:230px;height:110px;border-top:2px solid #c9e5ff99;border-radius:50%;filter:blur(1px);opacity:0;animation:mca-air-blast .9s ease 1.25s both}.mca-air.a{transform:rotate(12deg)}.mca-air.b{transform:rotate(-12deg);animation-delay:1.32s}
 .mca-welcome{position:absolute;top:68%;width:100%;text-align:center;opacity:0;transform:translateY(22px) scale(.92);animation:mca-welcome-in .95s cubic-bezier(.2,.8,.2,1) 2.25s forwards;text-shadow:0 4px 25px #8dbbff88}
 .mca-welcome strong{display:block;font:900 clamp(25px,7vw,48px)/1.15 system-ui,sans-serif;letter-spacing:clamp(1px,.8vw,5px);background:linear-gradient(100deg,#fff,#a9caff 35%,#fff 65%,#85aaff);background-size:220% auto;background-clip:text;-webkit-background-clip:text;color:transparent;animation:mca-title-shine 2.2s linear 3s infinite}
 .mca-welcome small{display:block;margin-top:12px;color:#c9dcff;font:500 12px system-ui;letter-spacing:3px;text-transform:uppercase}
 @keyframes mca-rotor-spin{to{transform:rotate(360deg)}}@keyframes mca-light-spin{to{transform:rotate(360deg)}}
 @keyframes mca-fan-charge{0%{opacity:0;transform:translateZ(-900px) translateY(90px) scale(.08) rotateX(18deg)}35%{opacity:1;transform:translateZ(90px) translateY(0) scale(1.08)}62%{transform:translateZ(170px) scale(1.22)}100%{opacity:0;transform:translateZ(1100px) scale(4.8) rotateX(-8deg);filter:blur(12px)}}
 @keyframes mca-air-blast{0%{opacity:0;transform:scaleX(.2) translateY(0)}40%{opacity:.8}100%{opacity:0;transform:scaleX(1.8) translateY(-22px)}}
 @keyframes mca-welcome-in{0%{opacity:0;transform:translateY(22px) scale(.92);filter:blur(12px)}65%{opacity:1;filter:blur(0)}100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes mca-title-shine{to{background-position:220% center}}
 .mca-splash.mca-splash-exit{animation:mca-splash-out .7s ease forwards}@keyframes mca-splash-out{to{opacity:0;visibility:hidden;pointer-events:none}}
 @media(prefers-reduced-motion:reduce){.mca-fan,.mca-fan-rotor,.mca-air,.mca-welcome,.mca-welcome strong,.mca-splash:before{animation:none!important}.mca-fan{opacity:0}.mca-welcome{opacity:1;transform:none}}
 @media(max-width:560px){.mca-dock{right:6px;padding:6px;gap:6px}.mca-dock.left{left:6px}.mca-dock button{width:46px;height:46px;border-radius:15px;font-size:18px}.mca-grid{grid-template-columns:1fr}.mca-clock{top:6px;right:7px;font-size:11px}.mca-panel{padding:14px;border-radius:20px}.mca-appgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
 `;
 const style=document.createElement('style');style.id='mca-pro-style';style.textContent=css;document.head.appendChild(style);
 const apply=()=>{document.documentElement.style.setProperty('--mca-accent',cfg.accent);document.documentElement.style.setProperty('--mca-bright',cfg.brightness+'%');document.documentElement.style.setProperty('--mca-font',cfg.font+'%');document.documentElement.style.setProperty('--mca-contrast',cfg.contrast);document.documentElement.style.setProperty('--mca-dock-size',cfg.dockSize+'px');document.body.classList.toggle('mca-dark',cfg.theme==='dark'||(cfg.theme==='system'&&matchMedia('(prefers-color-scheme: dark)').matches));document.body.classList.toggle('mca-light',cfg.theme==='light');document.body.classList.toggle('mca-animate',!!cfg.animations);document.querySelectorAll('.mca-dock,.mca-reopen').forEach(x=>x.classList.toggle('left',cfg.dock==='left'));if(!cfg.clock&&clock)clock.hidden=true;else if(clock)clock.hidden=false;save()};
 // Cinematic welcome intro: once per tab. Respects the animation setting.
 if(cfg.animations && !sessionStorage.getItem('mca-pro-splash')){
  sessionStorage.setItem('mca-pro-splash','1');
  const sp=document.createElement('div');sp.className='mca-splash';
  sp.innerHTML='<div class="mca-intro-scene"><div class="mca-air a"></div><div class="mca-air b"></div><div class="mca-fan"><div class="mca-fan-head"><div class="mca-fan-rotor"><i></i><i></i><i></i><b class="mca-fan-hub"></b></div></div><div class="mca-fan-neck"></div><div class="mca-fan-base"></div></div><div class="mca-welcome"><strong>WELCOME TO MY CLOUD AI</strong><small>YOUR AI WORKSPACE</small></div></div>';
  document.body.appendChild(sp);setTimeout(()=>sp.classList.add('mca-splash-exit'),4700);setTimeout(()=>sp.remove(),5450);
 }
 const clock=document.createElement('div');clock.className='mca-clock';document.body.appendChild(clock);const tick=()=>{clock.textContent=new Intl.DateTimeFormat(cfg.lang||'en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(new Date())};tick();setInterval(tick,1000);
 // Ripple/touch effect on interactive elements
 document.addEventListener('pointerdown',e=>{if(!cfg.touch)return;const el=e.target.closest('button,a,[role=button],input[type=submit]');if(!el)return;el.classList.add('mca-ripple');const r=el.getBoundingClientRect(),d=Math.max(r.width,r.height)*1.6,w=document.createElement('span');w.className='mca-ripple-wave';w.style.width=w.style.height=d+'px';w.style.left=(e.clientX-r.left-d/2)+'px';w.style.top=(e.clientY-r.top-d/2)+'px';el.appendChild(w);setTimeout(()=>w.remove(),700)}, {passive:true});
 const overlay=(html)=>{const o=document.createElement('div');o.className='mca-overlay';o.innerHTML=html;o.addEventListener('click',e=>{if(e.target===o)o.remove()});document.body.appendChild(o);return o};
 const settings=()=>{const o=overlay(`<section class="mca-panel" role="dialog" aria-modal="true" aria-label="Advanced Settings"><div class="mca-head"><div><h2>⚙️ All-in-One Settings</h2><div class="mca-sub">एक ही जगह से पूरी वेबसाइट का अनुभव नियंत्रित करें</div></div><button class="mca-close" aria-label="Close">✕</button></div><div class="mca-grid">
 <div class="mca-field"><label>Theme</label><select id="m-theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div>
 <div class="mca-field"><label>Accent Colour</label><input id="m-accent" type="color"></div>
 <div class="mca-field"><label>Brightness <output id="m-bright-v"></output></label><input id="m-bright" type="range" min="70" max="120"></div>
 <div class="mca-field"><label>Font Size <output id="m-font-v"></output></label><input id="m-font" type="range" min="85" max="125"></div>
 <div class="mca-field"><label>Text Contrast</label><select id="m-contrast"><option value="1">Normal</option><option value="1.12">High</option><option value="1.25">Extra High</option></select></div>
 <div class="mca-field"><label>Navigation Position</label><select id="m-dock"><option value="right">Right</option><option value="left">Left</option></select></div>
 <div class="mca-field"><label>Floating Button Size</label><input id="m-size" type="range" min="44" max="64"></div>
 <div class="mca-field"><label>Assistant Language</label><select id="m-lang"><option value="hi-IN">Hindi</option><option value="en-IN">English (India)</option><option value="en-US">English (US)</option></select></div>
 <div class="mca-field"><label>Assistant Speech Speed <output id="m-rate-v"></output></label><input id="m-rate" type="range" min="0.7" max="1.3" step="0.1"></div>
 <div class="mca-field"><label>Animations</label><select id="m-anim"><option value="on">ON</option><option value="off">OFF</option></select></div>
 <div class="mca-field"><label>Touch Effects</label><select id="m-touch"><option value="on">ON</option><option value="off">OFF</option></select></div>
 <div class="mca-field"><label>Clock</label><select id="m-clock"><option value="on">Show</option><option value="off">Hide</option></select></div>
 <div class="mca-field"><label>Assistant Voice</label><select id="m-voice"><option value="on">Speak replies</option><option value="off">Text only</option></select></div>
 </div><div class="mca-actions"><button class="mca-action" id="m-save">Save Settings</button><button class="mca-action alt" id="m-reset">Reset Defaults</button></div><div class="mca-small">Settings इसी browser/device में सेव होती हैं। कुछ सुविधाएँ browser/device support पर निर्भर हैं।</div></section>`);
 const q=id=>$('#'+id,o);q('m-theme').value=cfg.theme;q('m-accent').value=cfg.accent;q('m-bright').value=cfg.brightness;q('m-font').value=cfg.font;q('m-contrast').value=cfg.contrast;q('m-dock').value=cfg.dock;q('m-size').value=cfg.dockSize;q('m-lang').value=cfg.lang;q('m-rate').value=cfg.rate;q('m-anim').value=cfg.animations?'on':'off';q('m-touch').value=cfg.touch?'on':'off';q('m-clock').value=cfg.clock?'on':'off';q('m-voice').value=cfg.voice?'on':'off';
 const outputs=()=>{q('m-bright-v').textContent=q('m-bright').value+'%';q('m-font-v').textContent=q('m-font').value+'%';q('m-rate-v').textContent=Number(q('m-rate').value).toFixed(1)+'×'};['m-bright','m-font','m-rate'].forEach(id=>q(id).addEventListener('input',outputs));outputs();q('m-close').onclick=()=>o.remove();q('m-save').onclick=()=>{cfg={theme:q('m-theme').value,accent:q('m-accent').value,brightness:+q('m-bright').value,font:+q('m-font').value,contrast:+q('m-contrast').value,dock:q('m-dock').value,dockSize:+q('m-size').value,lang:q('m-lang').value,rate:+q('m-rate').value,animations:q('m-anim').value==='on',touch:q('m-touch').value==='on',clock:q('m-clock').value==='on',voice:q('m-voice').value==='on'};apply();o.remove();toast('Settings पूरी वेबसाइट पर लागू हो गईं।')};q('m-reset').onclick=()=>{cfg={...defaults};apply();o.remove();settings();toast('Default settings लागू हो गईं।')};};
 const toast=t=>{let n=$('#mca-toast');if(!n){n=document.createElement('div');n.id='mca-toast';Object.assign(n.style,{position:'fixed',zIndex:100200,bottom:'18px',left:'50%',transform:'translateX(-50%)',padding:'11px 16px',borderRadius:'14px',background:'#17264a',color:'#fff',boxShadow:'0 8px 25px #0005',font:'13px system-ui',maxWidth:'90vw',textAlign:'center'});document.body.appendChild(n)}n.textContent=t;n.hidden=false;clearTimeout(n._t);n._t=setTimeout(()=>n.hidden=true,2600)};
 const button=(icon,label,fn)=>{const b=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);b.innerHTML=`<i>${icon}</i><span>${esc(label)}</span>`;b.addEventListener('click',fn);return b};
 const dock=document.createElement('nav');dock.className='mca-dock';dock.setAttribute('aria-label','MY CLOUD AI quick controls');const reopen=document.createElement('button');reopen.className='mca-reopen';reopen.textContent='☰';reopen.title='Open controls';document.body.append(dock,reopen);
 const go=url=>{if(url)location.href=url};
 dock.append(button('⌂','Home',()=>go('index.html')),button('↥','Scroll Up',()=>window.scrollTo({top:0,behavior:cfg.animations?'smooth':'auto'})),button('↧','Scroll Down',()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:cfg.animations?'smooth':'auto'})),button('▦','All Apps',apps),button('◉','Assistant',assistant),button('⚙','Settings',settings),button('←','Back',()=>history.leng
  // Complete remaining initialization and safety checks
  function startApp(){
    try{
      apply();

      // Ensure navigation dock is visible and correctly positioned
      dock.style.display='flex';
      reopen.classList.remove('show');

      // Close overlay when Escape is pressed
      document.addEventListener('keydown',e=>{
        if(e.key==='Escape'){
          const active=$('.mca-overlay');
          if(active) active.remove();
        }
      });

      // Prevent duplicate initialization
      window.MYCloudSettings={
        open:settings,
        openAssistant:assistant,
        openApps:apps,
        setTheme:t=>{
          if(!['system','light','dark'].includes(t))return;
          cfg.theme=t;
          apply();
        },
        setTextScale:v=>{
          cfg.font=Math.min(125,Math.max(85,Number(v)||100));
          apply();
        },
        getSettings:()=>({...cfg}),
        reset:()=>{
          cfg={...defaults};
          apply();
          toast('Default settings लागू हो गईं।');
        }
      };

      document.dispatchEvent(new CustomEvent('mycloud:ready'));
    }catch(error){
      console.error('MY CLOUD AI initialization error:',error);
      toast('कुछ सुविधाएँ शुरू नहीं हो सकीं। Page refresh करें।');
    }
  }

  startApp();

})();
