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
 .mca-splash{position:fixed;inset:0;z-index:100100;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,#304b91,#080e20 65%);color:#fff;animation:mca-splash-out .55s ease 1.15s forwards}.mca-splash div{text-align:center;animation:mca-pop .55s ease}.mca-splash strong{font-size:clamp(24px,7vw,42px);letter-spacing:2px}.mca-splash small{display:block;margin-top:9px;color:#c6d5ff}@keyframes mca-splash-out{to{opacity:0;visibility:hidden;pointer-events:none}}
 @media(max-width:560px){.mca-dock{right:6px;padding:6px;gap:6px}.mca-dock.left{left:6px}.mca-dock button{width:46px;height:46px;border-radius:15px;font-size:18px}.mca-grid{grid-template-columns:1fr}.mca-clock{top:6px;right:7px;font-size:11px}.mca-panel{padding:14px;border-radius:20px}.mca-appgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
 `;
 const style=document.createElement('style');style.id='mca-pro-style';style.textContent=css;document.head.appendChild(style);
 const apply=()=>{document.documentElement.style.setProperty('--mca-accent',cfg.accent);document.documentElement.style.setProperty('--mca-bright',cfg.brightness+'%');document.documentElement.style.setProperty('--mca-font',cfg.font+'%');document.documentElement.style.setProperty('--mca-contrast',cfg.contrast);document.documentElement.style.setProperty('--mca-dock-size',cfg.dockSize+'px');document.body.classList.toggle('mca-dark',cfg.theme==='dark'||(cfg.theme==='system'&&matchMedia('(prefers-color-scheme: dark)').matches));document.body.classList.toggle('mca-light',cfg.theme==='light');document.body.classList.toggle('mca-animate',!!cfg.animations);document.querySelectorAll('.mca-dock,.mca-reopen').forEach(x=>x.classList.toggle('left',cfg.dock==='left'));if(!cfg.clock&&clock)clock.hidden=true;else if(clock)clock.hidden=false;save()};
 // opening splash: once per tab, not on every internal page navigation
 if(!sessionStorage.getItem('mca-pro-splash')){sessionStorage.setItem('mca-pro-splash','1');const sp=document.createElement('div');sp.className='mca-splash';sp.innerHTML='<div><strong>MY CLOUD AI</strong><small>Smart tools. One workspace.</small></div>';document.body.appendChild(sp);setTimeout(()=>sp.remove(),1900)}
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
 dock.append(button('⌂','Home',()=>go('index.html')),button('↥','Scroll Up',()=>window.scrollTo({top:0,behavior:cfg.animations?'smooth':'auto'})),button('↧','Scroll Down',()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:cfg.animations?'smooth':'auto'})),button('▦','All Apps',apps),button('◉','Assistant',assistant),button('⚙','Settings',settings),button('←','Back',()=>history.length>1?history.back():go('index.html')),button('×','Hide',()=>{dock.style.display='none';reopen.classList.add('show')}));reopen.addEventListener('click',()=>{dock.style.display='flex';reopen.classList.remove('show')});
 function apps(){const o=overlay(`<section class="mca-panel" role="dialog" aria-modal="true"><div class="mca-head"><div><h2>MY CLOUD AI Apps</h2><div class="mca-sub">Website के सभी उपलब्ध pages</div></div><button class="mca-close">✕</button></div><div class="mca-appgrid">${pages.map(p=>`<a class="mca-app" href="${p[1]}"><b>${p[2]}</b><small>${esc(p[0])}</small></a>`).join('')}</div></section>`);$('.mca-close',o).onclick=()=>o.remove()}
 // Website-only knowledge: visible current page text + known page/tool directory. Never invent unsupported capabilities.
 const guide=[['chat','AI Chat Studio में उपलब्ध Chat पेज से बातचीत करें। पेज पर दिए गए मॉडल/इनपुट विकल्पों के अनुसार सवाल भेजें।'],['image','AI Image Studio खोलें। वहाँ उपलब्ध prompt और generate controls का उपयोग करें। उपलब्धता आपके configured service पर निर्भर है।'],['video','AI Video Studio में उपलब्ध video generation विकल्प देखें। यदि सेवा या model error दे, तो status/error message पढ़ें; हर browser में generation उपलब्ध होना जरूरी नहीं।'],['voice','AI Voice Studio में Text-to-Speech, Speech Recognition और audio tools पेज पर उपलब्ध controls के अनुसार उपयोग करें। आवाज़ों की उपलब्धता आपके browser/device पर निर्भर है।'],['file','My All Files में अपनी उपलब्ध cloud files देखें। Cloud storage के लिए login और सही Supabase configuration आवश्यक हो सकती है।'],['workspace','AI Workspace में उपलब्ध workspace tools और panels का उपयोग करें।'],['coding','AI Coding Studio code लिखने/समझने के लिए है; पेज पर उपलब्ध controls ही supported हैं।'],['prompt','AI Prompt Studio में prompt तैयार करें और उपलब्ध save/download विकल्प इस्तेमाल करें।'],['setting','Floating ⚙ Settings से theme, colour, brightness, font, contrast, navigation, animations, touch effects और assistant voice बदलें।'],['scroll','Floating ↥ से ऊपर और ↧ से नीचे जाएँ। ← से पिछले page पर लौटें। ▦ से apps खोलें।'],['login','Private cloud features के लिए Login/Signup page पर जाएँ। Cloud access project configuration और account permissions पर निर्भर करता है।'],['help','Help page और MY-CLOUD-AI-MANUAL में उपलब्ध निर्देश देखें।']];
 function answer(q){const question=q.toLowerCase();const match=guide.find(x=>x[0].split('|').some(k=>question.includes(k))||question.includes(x[0]));if(match)return match[1];const body=(document.body.innerText||'').replace(/\s+/g,' ').slice(0,6500);const terms=question.split(/\s+/).filter(w=>w.length>3);const relevant=terms.length?body.split(/(?<=[.!?।])\s+/).filter(s=>terms.some(t=>s.toLowerCase().includes(t))).slice(0,4):[];if(relevant.length)return 'इस पेज पर मिली जानकारी के अनुसार:\n'+relevant.join('\n');const page=pages.find(p=>p[1]===pageNow);return `मैं MY CLOUD AI का Website Guide हूँ। अभी आप ${page?page[0]:'इस page'} पर हैं। मैं वेबसाइट के Tools, Pages, Features और Settings के बारे में मदद कर सकता हूँ। कृपया किसी खास Tool या सुविधा का नाम पूछें। अगर जानकारी इस वेबसाइट में उपलब्ध नहीं है, तो मैं अनुमान नहीं लगाऊँगा।`}
 function assistant(){const o=overlay(`<section class="mca-panel" role="dialog" aria-modal="true" aria-label="MY CLOUD AI Assistant"><div class="mca-head"><div><h2>✨ MY CLOUD AI Assistant</h2><div class="mca-sub">पूरी वेबसाइट का Guide • Hindi / English / Hinglish</div></div><button class="mca-close">✕</button></div><div class="mca-chatlog" id="mca-log"><div class="mca-msg bot">नमस्ते! मैं MY CLOUD AI का Website Assistant हूँ। Tools, Pages, Features, Buttons और Settings के बारे में पूछें। मैं केवल वेबसाइट से जुड़ी जानकारी दूँगा।</div></div><div class="mca-chatrow"><input id="mca-question" type="text" maxlength="600" placeholder="अपना सवाल लिखें…"><button class="mca-action" id="mca-send">Send</button></div><div class="mca-actions"><button class="mca-action alt" id="mca-mic">🎙️ बोलकर पूछें</button><button class="mca-action alt" id="mca-stop">■ Stop Voice</button></div><div class="mca-small">Voice features आपके browser की Speech Recognition और Speech Synthesis support पर निर्भर हैं। यह site guide है, बाहरी Google Assistant या AI server नहीं।</div></section>`);
 const log=$('#mca-log',o),inp=$('#mca-question',o);$('.mca-close',o).onclick=()=>{if(window.speechSynthesis) speechSynthesis.cancel();o.remove()};const add=(t,who)=>{const d=document.createElement('div');d.className='mca-msg '+who;d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight};const send=()=>{const q=inp.value.trim();if(!q)r
eturn;
inp.value='';
add(q,'user');
const a=answer(q);
add(a,'bot');
if(cfg.voice&&window.speechSynthesis){
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(a);
 u.lang=/[\u0900-\u097F]/.test(a)||cfg.lang==='hi-IN'?'hi-IN':cfg.lang;
 u.rate=cfg.rate;
 const vs=speechSynthesis.getVoices();
 const v=vs.find(x=>x.lang.toLowerCase().startsWith(u.lang.toLowerCase().slice(0,2)));
 if(v)u.voice=v;
 speechSynthesis.speak(u);
}
};
$('#mca-send',o).onclick=send;
inp.addEventListener('keydown',e=>{if(e.key==='Enter')send()});
$('#mca-stop',o).onclick=()=>{if(window.speechSynthesis)speechSynthesis.cancel()};
$('#mca-mic',o).onclick=()=>{
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){
  add('इस browser में Voice Input उपलब्ध नहीं है। कृपया सवाल टाइप करें।','bot');
  return;
 }
 const rec=new SR();
 rec.lang=cfg.lang;
 rec.interimResults=false;
 rec.maxAlternatives=1;
 $('#mca-mic',o).disabled=true;
 rec.onresult=e=>{
  inp.value=e.results[0][0].transcript;
  send();
 };
 rec.onerror=e=>add('Voice Input समस्या: '+e.error+'. सवाल टाइप करके पूछ सकते हैं।','bot');
 rec.onend=()=>$('#mca-mic',o).disabled=false;
 rec.start();
};
setTimeout(()=>inp.focus(),100);
}
// keyboard Escape closes the topmost overlay
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  const o=$('.mca-overlay');
  if(o)o.remove();
 }
});
// simple page transition for same-site navigation
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a||!cfg.animations||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 const u=new URL(a.href,location.href);
 if(u.origin!==location.origin||u.hash||a.target==='_blank'||a.hasAttribute('download'))return;
 document.body.style.transition='opacity .16s ease';
 document.body.style.opacity='.72';
},true);
apply();
window.MYCloudSettings={
 open:settings,
 setTheme:t=>{cfg.theme=t;apply()},
 setTextScale:v=>{cfg.font=+v;apply()},
 getSettings:()=>({...cfg}),
 reset:()=>{cfg={...defaults};apply()}
};
document.addEventListener('mycloud:open-settings',settings);
})();
