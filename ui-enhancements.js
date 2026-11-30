/* MY CLOUD AI — Ultimate UI Upgrade
   Safe, dependency-free enhancement layer. Works with the existing HTML pages. */
(() => {
  'use strict';
  if (window.__MCA_ULTIMATE_UI__) return;
  window.__MCA_ULTIMATE_UI__ = true;

  const $ = (s, root = document) => root.querySelector(s);
  const make = (tag, attrs = {}, parent) => {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else el.setAttribute(k, v);
    });
    if (parent) parent.appendChild(el);
    return el;
  };
  const get = (k, d) => { try { const v = localStorage.getItem('mca_' + k); return v === null ? d : v; } catch (_) { return d; } };
  const set = (k, v) => { try { localStorage.setItem('mca_' + k, String(v)); } catch (_) {} };
  const pages = [
    ['⌂','Home','index.html'],['💬','AI Chat','AI-Chat-Studio.html'],['🖼️','AI Image','AI-Image-Studio.html'],
    ['🎬','AI Video','AI-Video-Studio.html'],['🎙️','AI Voice','AI-Voice-Studio.html'],['🧠','Workspace','AI-Workspace.html'],
    ['✨','Prompt Studio','AI-Prompt-Studio.html'],['💻','Coding','AI-Coding-Studio.html'],['📁','My Files','My-Files.html'],
    ['🎨','Design','AI-Design-Studio.html'],['🔊','Audio','AI-Audio-Studio.html'],['⚡','Productivity','AI-Productivity.html'],
    ['☁️','Storage','Storage-Cloud.html'],['📓','Notebook','Cloud-Notebook.html'],['🧰','Automation','Automation-Hub.html'],
    ['🔗','Integrations','Integration-Center.html'],['👤','Profile','Profile.html'],['⚙️','Settings','Settings.html'],['❔','Help','Help.html'],['ℹ️','About','About.html']
  ];

  const css = `
  :root{--mca-accent:${get('accent','#6d5dfc')};--mca-bg:${get('bg','#0d1428')};--mca-text:${get('text','#f4f6ff')};--mca-scale:${get('font','16')}px}
  body.mca-ultimate{font-size:var(--mca-scale);transition:background .25s,color .25s}
  #mca-clock{position:fixed;z-index:9997;top:10px;right:12px;padding:7px 11px;border:1px solid #ffffff30;border-radius:14px;background:#111a2ddd;color:#fff;font:600 12px/1.3 system-ui;backdrop-filter:blur(12px);box-shadow:0 5px 20px #0003}
  #mca-dock{position:fixed;z-index:9998;right:10px;bottom:82px;display:flex;flex-direction:column;gap:7px;padding:8px;border:1px solid #ffffff2b;border-radius:22px;background:#10182deF;box-shadow:0 10px 35px #0006;backdrop-filter:blur(16px);max-height:72vh;overflow:auto;transition:transform .25s,opacity .25s}
  #mca-dock button{width:47px;min-height:43px;border:0;border-radius:14px;background:#ffffff12;color:#fff;font:600 18px system-ui;cursor:pointer;display:grid;place-items:center;gap:0}
  #mca-dock button small{font:10px system-ui;color:#e9eaff}
  #mca-dock button:active,.mca-app:active{transform:scale(.92)}
  #mca-dock .mca-primary{background:var(--mca-accent);color:#fff}
  #mca-reopen{position:fixed;z-index:9999;right:10px;bottom:92px;width:48px;height:48px;border:0;border-radius:50%;background:var(--mca-accent);color:#fff;font-size:22px;box-shadow:0 6px 22px #0005;display:none}
  #mca-reopen.show{display:block}
  #mca-apps,#mca-settings,#mca-assistant{position:fixed;z-index:10000;inset:0;background:#050914bF;backdrop-filter:blur(9px);display:none;align-items:center;justify-content:center;padding:16px}
  .mca-panel{width:min(680px,100%);max-height:88vh;overflow:auto;border:1px solid #ffffff25;border-radius:25px;padding:19px;background:#111a30;color:#f5f6ff;box-shadow:0 20px 70px #0008;font:14px system-ui}
  .mca-panel h2{margin:0 0 14px;font-size:21px}.mca-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}
  .mca-close{border:0;border-radius:12px;padding:8px 12px;background:#ffffff18;color:#fff;font-size:18px}
  .mca-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(105px,1fr));gap:10px}
  .mca-app{border:1px solid #ffffff1d;border-radius:17px;padding:13px 7px;background:#ffffff0d;color:#fff;text-decoration:none;text-align:center;display:flex;flex-direction:column;gap:7px;align-items:center;transition:transform .18s,background .18s}
  .mca-app b{font-size:25px}.mca-app span{font-size:12px}
  .mca-field{display:grid;gap:6px;margin:12px 0}.mca-field label{color:#dce2ff;font-weight:600}.mca-field input,.mca-field select,.mca-field textarea{width:100%;box-sizing:border-box;border:1px solid #ffffff30;border-radius:12px;padding:11px;background:#091126;color:#fff;font:inherit}
  .mca-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:15px}.mca-action{border:0;border-radius:13px;padding:10px 14px;background:var(--mca-accent);color:#fff;font-weight:700;cursor:pointer}.mca-action.alt{background:#ffffff18}
  #mca-assistant-log{min-height:130px;max-height:42vh;overflow:auto;padding:10px;border-radius:14px;background:#080f20;margin:10px 0}
  .mca-msg{padding:9px 11px;border-radius:12px;margin:7px 0;white-space:pre-wrap;line-height:1.45}.mca-msg.bot{background:#ffffff12}.mca-msg.user{background:#6556e8;margin-left:12%}
  #mca-bottom-apps{position:fixed;z-index:9996;left:50%;bottom:9px;transform:translateX(-50%);display:flex;gap:5px;padding:7px;border:1px solid #ffffff2b;border-radius:20px;background:#10182deF;backdrop-filter:blur(15px);box-shadow:0 8px 28px #0006;max-width:calc(100vw - 20px);overflow-x:auto}
  #mca-bottom-apps a{min-width:49px;padding:5px 7px;border-radius:13px;color:#fff;text-decoration:none;text-align:center;font:11px system-ui;display:grid;gap:2px}
  #mca-bottom-apps a b{font-size:19px}#mca-bottom-apps a.active{background:var(--mca-accent)}
  body{padding-bottom:65px!important}
  .mca-ripple{position:relative;overflow:hidden}.mca-ripple-effect{position:absolute;border-radius:50%;pointer-events:none;background:#ffffff55;transform:scale(0);animation:mcaRipple .55s ease-out forwards}
  @keyframes mcaRipple{to{transform:scale(1);opacity:0}}
  #mca-splash{position:fixed;z-index:10001;inset:0;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 35%,#283d78,#080d1c 70%);color:#fff;font:700 25px system-ui;letter-spacing:1px;transition:opacity .5s}
  #mca-splash span{display:block;text-align:center;animation:mcaPop .8s ease both}#mca-splash small{display:block;font-size:11px;letter-spacing:3px;margin-top:10px;color:#b9c8ff}
  @keyframes mcaPop{from{opacity:0;transform:translateY(15px) scale(.94)}to{opacity:1;transform:none}}
  @media(max-width:520px){#mca-dock{right:7px;bottom:78px;padding:6px}#mca-dock button{width:42px;min-height:40px}#mca-clock{top:7px;right:7px;font-size:11px} .mca-panel{padding:15px}}
  @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
  `;
  make('style',{id:'mca-ultimate-style',text:css},document.head);
  document.body.classList.add('mca-ultimate');

  // Opening animation: once per browser tab/session.
  if (!sessionStorage.getItem('mca_splash_seen')) {
    const splash = make('div',{id:'mca-splash'},document.body);
    make('div',{html:'<span>MY CLOUD AI<small>YOUR SMART DIGITAL WORKSPACE</small></span>'},splash);
    sessionStorage.setItem('mca_splash_seen','1');
    setTimeout(()=>{splash.style.opacity='0';setTimeout(()=>splash.remove(),550)},1050);
  }

  const clock = make('div',{id:'mca-clock','aria-live':'off'},document.body);
  const updateClock = () => { const d=new Date(); clock.textContent=d.toLocaleDateString(undefined,{weekday:'short',day:'2-digit',month:'short'})+' · '+d.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}); };
  updateClock();setInterval(updateClock,1000);

  const appsLayer=make('div',{id:'mca-apps'},document.body);
  const appsPanel=make('section',{class:'mca-panel','aria-label':'Apps'},appsLayer);
  const appsHead=make('div',{class:'mca-head'},appsPanel);make('h2',{text:'🚀 MY CLOUD AI Apps'},appsHead);
  make('button',{class:'mca-close',text:'✕','aria-label':'Close apps',onclick:()=>appsLayer.style.display='none'},appsHead);
  const appGrid=make('div',{class:'mca-grid'},appsPanel);
  pages.forEach(([ico,label,url])=>{const a=make('a',{class:'mca-app',href:url},appGrid);make('b',{text:ico},a);make('span',{text:label},a)});
  appsLayer.addEventListener('click',e=>{if(e.target===appsLayer)appsLayer.style.display='none'});

  const settingsLayer=make('div',{id:'mca-settings'},document.body);
  const settingsPanel=make('section',{class:'mca-panel'},settingsLayer);
  const settingsHead=make('div',{class:'mca-head'},settingsPanel);make('h2',{text:'⚙️ Advanced Settings'},settingsHead);
  make('button',{class:'mca-close',text:'✕',onclick:()=>settingsLayer.style.display='none'},settingsHead);
  const field=(label,control)=>{const w=make('div',{class:'mca-field'},settingsPanel);make('label',{text:label},w);w.appendChild(control);return control};
  const accent=make('input',{type:'color',value:get('accent','#6d5dfc')});field('Theme / Accent Colour',accent);
  const bg=make('select',{});[['Dark','dark'],['Light','light'],['Midnight Blue','blue']].forEach(([n,v])=>make('option',{value:v,text:n},bg));bg.value=get('theme','dark');field('Appearance',bg);
  const font=make('input',{type:'range',min:'13',max:'22',value:get('font','16')});field('Font Size',font);
  const brightness=make('input',{type:'range',min:'70',max:'120',value:get('brightness','100')});field('Brightness',brightness);
  const motion=make('select',{});[['On','on'],['Off','off']].forEach(([n,v])=>make('option',{value:v,text:n},motion));motion.value=get('motion','on');field('Animations',motion);
  const touch=make('select',{});[['On','on'],['Off','off']].forEach(([n,v])=>make('option',{value:v,text:n},touch));touch.value=get('touch','on');field('Touch Ripple Effects',touch);
  const speech=make('select',{});[['Speak assistant replies','on'],['Text only','off']].forEach(([n,v])=>make('option',{value:v,text:n},speech));speech.value=get('speech','on');field('Assistant Voice',speech);
  const settingActions=make('div',{class:'mca-actions'},settingsPanel);
  const applySettings=()=>{
    set('accent',accent.value);set('theme',bg.value);set('font',font.value);set('brightness',brightness.value);set('motion',motion.value);set('touch',touch.value);set('speech',speech.value);
    document.documentElement.style.setProperty('--mca-accent',accent.value);document.documentElement.style.setProperty('--mca-scale',font.value+'px');document.body.style.filter='brightness('+brightness.value+'%)';
    document.body.classList.toggle('mca-no-motion',motion.value==='off');
    if(bg.value==='light'){document.body.style.background='#f3f5fb';document.body.style.color='#172039'}else if(bg.value==='blue'){document.body.style.background='#0b1732';document.body.style.color='#f4f6ff'}else{document.body.style.background='';document.body.style.color=''}
    settingsLayer.style.display='none';toast('Settings applied');
  };
  make('button',{class:'mca-action',text:'Save & Apply',onclick:applySettings},settingActions);
  make('button',{class:'mca-action alt',text:'Reset',onclick:()=>{['accent','theme','font','brightness','motion','touch','speech'].forEach(k=>{try{localStorage.removeItem('mca_'+k)}catch(_){}});location.reload()}},settingActions);
  settingsLayer.addEventListener('click',e=>{if(e.target===settingsLayer)settingsLayer.style.display='none'});
  // Apply saved settings on each page.
  document.documentElement.style.setProperty('--mca-accent',get('accent','#6d5dfc'));
  document.documentElement.style.setProperty('--mca-scale',get('font','16')+'px');
  document.body.style.filter='brightness('+get('brightness','100')+'%)';
  if(get('theme','dark')==='light'){document.body.style.background='#f3f5fb';document.body.style.color='#172039'}
  if(get('theme','dark')==='blue')document.body.style.background='#0b1732';

  const dock=make('nav',{id:'mca-dock','aria-label':'Quick controls'},document.body);
  const reopen=make('button',{id:'mca-reopen',text:'☰','aria-label':'Show controls',onclick:()=>{dock.style.display='flex';reopen.classList.remove('show')}},document.body);
  const scroll=(where)=>window.scrollTo({top:where==='top'?0:document.documentElement.scrollHeight,behavior:get('motion','on')==='off'?'auto':'smooth'});
  const dockButton=(ico,label,fn)=>{const b=make('button',{'aria-label':label,title:label},dock);make('span',{text:ico},b);make('small',{text:label},b);b.addEventListener('click',fn);return b};
  dockButton('⌂','Home',()=>location.href='index.html');
  dockButton('‹','Back',()=>{if(history.length>1)history.back();else location.href='index.html'});
  dockButton('▦','Apps',()=>appsLayer.style.display='flex');
  dockButton('↑','Top',()=>scroll('top'));dockButton('↓','Bottom',()=>scroll('bottom'));
  dockButton('↶','Undo',()=>historyEdit('undo'));dockButton('↷','Redo',()=>historyEdit('redo'));
  dockButton('⚙','Settings',()=>settingsLayer.style.display='flex');
  dockButton('🤖','Guide',()=>assistantLayer.style.display='flex');
  dockButton('×','Hide',()=>{dock.style.display='none';reopen.classList.add('show')});

  const bottom=make('nav',{id:'mca-bottom-apps','aria-label':'App shortcuts'},document.body);
  pages.slice(0,5).forEach(([ico,label,url])=>{const a=make('a',{href:url,class:location.pathname.toLowerCase().endsWith(url.toLowerCase())?'active':''},bottom);make('b',{text:ico},a);make('span',{text:label},a)});

  function toast(message){let t=$('#mca-toast');if(!t){t=make('div',{id:'mca-toast',style:'position:fixed;z-index:10003;left:50%;bottom:80px;transform:translateX(-50%);background:#151d35;color:white;padding:10px 16px;border-radius:14px;box-shadow:0 5px 20px #0006;font:13px system-ui'},document.body)}t.textContent=message;t.style.display='block';clearTimeout(t._timer);t._timer=setTimeout(()=>t.style.display='none',2200)}

  // Local guide assistant: feature help only, not a cloud AI model.
  const assistantLayer=make('div',{id:'mca-assistant'},document.body);
  const assistantPanel=make('section',{class:'mca-panel'},assistantLayer);
  const assistantHead=make('div',{class:'mca-head'},assistantPanel);make('h2',{text:'🤖 MY CLOUD AI Guide'},assistantHead);
  make('button',{class:'mca-close',text:'✕',onclick:()=>assistantLayer.style.display='none'},assistantHead);
  make('p',{text:'Website ke features ke baare mein Hindi, English ya Hinglish mein poochhein.'},assistantPanel);
  const log=make('div',{id:'mca-assistant-log','aria-live':'polite'},assistantPanel);
  const askRow=make('div',{style:'display:flex;gap:8px;flex-wrap:wrap'},assistantPanel);
  const ask=make('input',{type:'text',placeholder:'Jaise: Prompt kaise banayein?',style:'flex:1;min-width:180px;border:1px solid #ffffff30;border-radius:12px;padding:12px;background:#091126;color:white'} ,askRow);
  const send=make('button',{class:'mca-action',text:'Send'},askRow);
  const mic=make('button',{class:'mca-action alt',text:'🎤 Speak'},askRow);
  function addMessage(text,who){make('div',{class:'mca-msg '+who,text},log);log.scrollTop=log.scrollHeight}
  function guideAnswer(q){const s=q.toLowerCase();
    if(/prompt|प्रॉम्प्ट/.test(s))return 'AI Prompt Studio खोलें → Category चुनें → Main Idea लिखें → Style और Additional Details भरें → Build Prompt दबाएँ।';
    if(/file|storage|upload|download|फाइल/.test(s))return 'My Files खोलें। वहाँ उपलब्ध upload/download controls से अपनी फाइलें manage करें। Cloud saving के लिए सही login और Supabase configuration जरूरी हो सकती है।';
    if(/voice|आवाज|speech| बोल/.test(s))return 'AI Voice Studio में Text-to-Speech, voice/language और speed चुनें। Browser की voice availability आपके फोन और browser पर निर्भर करती है।';
    if(/image|फोटो|चित्र/.test(s))return 'AI Image Studio खोलें, अपना image prompt लिखें और उपलब्ध Generate/Download controls इस्तेमाल करें।';
    if(/video|वीडियो/.test(s))return 'AI Video Studio खोलें। Prompt और उपलब्ध settings भरकर generation शुरू करें। Video generation सेवा की availability पर निर्भर है।';
    if(/chat|बात|प्रश्न/.test(s))return 'AI Chat Studio खोलें और message भेजें। जवाब के लिए configured AI service और internet connection जरूरी है।';
    if(/setting|रंग|font|brightness|theme/.test(s))return 'Floating dock में ⚙ Settings दबाएँ। Theme, accent colour, font size, brightness, animations, touch effects और assistant voice बदल सकते हैं।';
    if(/home|वापस|back|navigation/.test(s))return 'Floating controls में Home, Back, Apps, Top और Bottom buttons हैं। Apps से किसी भी उपलब्ध page पर जा सकते हैं।';
    if(/help|मदद|कैसे/.test(s))return 'Main tools: Chat, Image, Video, Voice, Workspace, Prompt Studio, Coding और My Files. Floating dock से Apps खोलें या specific tool ka naam poochhein.';
    return 'Main website guide hoon. Prompt Studio, Chat, Image, Video, Voice, My Files, Settings ya navigation ke baare mein poochhein. Main external AI ki tarah general internet answers nahi deta.';
  }
  function speak(text){if(get('speech','on')==='off'||!('speechSynthesis'in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=/[\u0900-\u097F]/.test(text)?'hi-IN':'en-IN';u.rate=1; speechSynthesis.speak(u)}catch(_){}}
  function submitQuestion(){const q=ask.value.trim();if(!q)return;addMessage(q,'user');ask.value='';const a=guideAnswer(q);addMessage(a,'bot');speak(a)}
  send.addEventListener('click',submitQuestion);ask.addEventListener('keydown',e=>{if(e.key==='Enter')submitQuestion()});
  mic.addEventListener('click',()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('Speech recognition is not supported in this browser');return}const r=new SR();r.lang='hi-IN';r.onresult=e=>{ask.value=e.results[0][0].transcript;submitQuestion()};r.onerror=()=>toast('Mic permission ya speech recognition unavailable');r.start()});
  assistantLayer.addEventListener('click',e=>{if(e.target===assistantLayer)assistantLayer.style.display='none'});
  addMessage('Namaste! Main MY CLOUD AI website guide hoon. Aap kis feature ke baare mein jaana chahte hain?','bot');

  // Simple undo/redo for text fields and contenteditable areas; does not interfere with forms.
  const undoMap=new WeakMap();let lastField=null;
  const editable=el=>el&&(el.matches('input:not([type]),input[type="text"],input[type="search"],input[type="email"],input[type="url"],textarea,[contenteditable="true"]'));
  document.addEventListener('focusin',e=>{if(editable(e.target)){lastField=e.target;if(!undoMap.has(e.target))undoMap.set(e.target,{undo:[],redo:[],value:e.target.value??e.target.innerHTML})}});
  document.addEventListener('input',e=>{const el=e.target;if(!editable(el))return;let st=undoMap.get(el)||{undo:[],redo:[],value:''};const v=el.value??el.innerHTML;if(v!==st.value){st.undo.push(st.value);if(st.undo.length>50)st.undo.shift();st.redo=[];st.value=v;undoMap.set(el,st);lastField=el}},true);
  function historyEdit(mode){const el=lastField;if(!el||!editable(el)){toast('Pehle kisi text field mein type karein');return}const st=undoMap.get(el);if(!st)return;const current=el.value??el.innerHTML;const from=mode==='undo'?st.undo:st.redo;const to=mode==='undo'?st.redo:st.undo;if(!from.length){toast(mode==='undo'?'Nothing to undo':'Nothing to redo');return}to.push(current);const v=from.pop();if('value'in el)el.value=v;else el.innerHTML=v;st.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));undoMap.set(el,st);el.focus()}

  // Touch ripple toggle.
  document.addEventListener('pointerdown',e=>{if(get('touch','on')==='off')return;const target=e.target.closest('button,a,[role="button"]');if(!target)return;const rect=target.getBoundingClientRect();const size=Math.max(rect.width,rect.height)*1.5;const ripple=make('span',{class:'mca-ripple-effect',style:`width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`},target);target.classList.add('mca-ripple');setTimeout(()=>ripple.remove(),600)},true);
  if(get('motion','on')==='off'){const st=$('#mca-ultimate-style');if(st)st.textContent+=`*{scroll-behavior:auto!important;animation:none!important;transition:none!important}`}
})();
