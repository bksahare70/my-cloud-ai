/* MY CLOUD AI — Universal Mobile App UI, Navigation, Assistant & Settings */
(() => {
  'use strict';
  if (window.__MYCLOUD_UNIVERSAL_UI__) return;
  window.__MYCLOUD_UNIVERSAL_UI__ = true;

  const KEY = 'mycloud-universal-ui-v1';
  const defaults = {
    theme: 'system', accent: '#3978f6', brightness: 100, textScale: 100,
    font: 'system', contrast: 'auto', animations: 'on', touch: 'on',
    iconSize: 26, dockPosition: 'bottom', dockLayout: 'horizontal',
    clock: 'on', assistant: 'on', compact: 'off'
  };
  const appLinks = [
    ['🏠','Home','index.html','Dashboard and all studios'],
    ['🧠','Workspace','AI-Workspace.html','Your workspace'],
    ['💬','Chat','AI-Chat-Studio.html','Chat and research'],
    ['🎨','Image','AI-Image-Studio.html','Image tools'],
    ['🎬','Video','AI-Video-Studio.html','Video tools'],
    ['🎙️','Voice','AI-Voice-Studio.html','Voice and speech'],
    ['🎵','Audio','AI-Audio-Studio.html','Audio tools'],
    ['💻','Coding','AI-Coding-Studio.html','Coding studio'],
    ['✍️','Prompt','AI-Prompt-Studio.html','Create and save prompts'],
    ['📁','My Files','My-Files.html','Private file storage'],
    ['⬇️','Downloads','Downloads.html','Downloaded files'],
    ['☁️','Storage','Storage-Cloud.html','Cloud storage'],
    ['⚡','GPU Cloud','GPU-Cloud.html','External compute tools'],
    ['📓','Notebook','Cloud-Notebook.html','Cloud notebook'],
    ['🔁','Automation','Automation-Hub.html','Workflow planner'],
    ['🔌','Integrations','Integration-Center.html','Connections'],
    ['⚙️','Settings','Settings.html','Preferences'],
    ['👤','Profile','Profile.html','Account profile'],
    ['❓','Help','Help.html','Help and support']
  ];
  const $ = (sel, root=document) => root.querySelector(sel);
  const safeGet = (key) => { try { const v=JSON.parse(localStorage.getItem(KEY)||'{}'); return v[key] ?? defaults[key]; } catch (_) { return defaults[key]; } };
  const allSettings = () => {
    try {
      const saved=JSON.parse(localStorage.getItem(KEY)||'{}');
      if(!saved.theme){const legacy=localStorage.getItem('mycloud-theme');if(legacy==='light'||legacy==='dark')saved.theme=legacy;}
      if(!saved.textScale){const legacySize=localStorage.getItem('mycloud-text-size');if(legacySize)saved.textScale=legacySize;}
      return {...defaults,...saved};
    } catch (_) { return {...defaults}; }
  };
  const saveSettings = obj => { try { localStorage.setItem(KEY, JSON.stringify(obj)); } catch (_) {} };
  const root = document.documentElement;
  const style = document.createElement('style');
  style.id = 'mycloud-universal-style';
  style.textContent = `
    :root{--mca-accent:#3978f6;--mca-icon:26px;--mca-scale:1;--mca-font:system-ui,-apple-system,Segoe UI,Arial,sans-serif}
    body{font-family:var(--mca-font)!important;font-size:calc(16px * var(--mca-scale))}
    a,button,input,select,textarea{-webkit-tap-highlight-color:transparent}
    button,a,.card,.quick-card,.action,.action-btn{transition:transform .18s ease,box-shadow .18s ease,filter .18s ease}
    button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid var(--mca-accent)!important;outline-offset:2px}
    button:active,.mca-tap{transform:scale(.97)!important}
    .card,.quick-card{border-radius:18px!important}
    .card .emoji{width:52px;height:52px;display:grid;place-items:center;border-radius:16px;background:linear-gradient(145deg,var(--mca-accent),#7849c8);color:#fff;box-shadow:0 6px 16px #0002;margin-bottom:9px}
    .card:hover,.quick-card:hover{box-shadow:0 12px 30px #0002}
    .emoji,.app-icon,.icon{font-size:var(--mca-icon)}
    .mca-clock{position:fixed;top:10px;right:10px;z-index:99980;display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid #ffffff40;border-radius:14px;background:#101f38eF;color:#fff;box-shadow:0 5px 20px #0003;backdrop-filter:blur(12px);font:600 13px/1.25 system-ui;pointer-events:none}
    .mca-clock strong{font-size:15px;font-variant-numeric:tabular-nums}
    .mca-clock span{opacity:.85;font-size:11px}
    .mca-dock{position:fixed;z-index:99985;display:flex;gap:6px;align-items:center;padding:7px;border:1px solid #ffffff30;border-radius:18px;background:#0b1730ed;color:#fff;box-shadow:0 8px 30px #0004;backdrop-filter:blur(14px);max-width:calc(100vw - 16px);overflow-x:auto;scrollbar-width:none}
    .mca-dock::-webkit-scrollbar{display:none}
    .mca-dock[data-position="left"],.mca-dock[data-position="right"]{flex-direction:column}
    .mca-dock[data-layout="vertical"]{flex-direction:column}
    .mca-dock[data-position="bottom"]{bottom:12px;left:50%;transform:translateX(-50%)}
    .mca-dock[data-position="top"]{top:54px;left:50%;transform:translateX(-50%)}
    .mca-dock[data-position="left"]{left:8px;top:50%;transform:translateY(-50%)}
    .mca-dock[data-position="right"]{right:8px;top:50%;transform:translateY(-50%)}
    .mca-dock button,.mca-reopen{border:0!important;background:#1d355c!important;color:#fff!important;border-radius:12px!important;min-width:39px;min-height:39px;padding:8px!important;margin:0!important;font:600 12px/1.1 system-ui!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;box-shadow:none!important}
    .mca-dock button span{font-size:17px;line-height:1.1}
    .mca-dock button small{font-size:9px;color:#e6efff!important;white-space:nowrap}
    .mca-dock button.mca-primary{background:var(--mca-accent)!important}
    .mca-dock.mca-hidden{display:none}
    .mca-reopen{position:fixed;z-index:99985;right:12px;bottom:12px;display:none;border-radius:50%!important;width:48px;height:48px;font-size:19px!important}
    .mca-reopen.show{display:flex}
    .mca-bottom-apps{position:fixed;z-index:99970;left:50%;bottom:0;transform:translateX(-50%);display:none;gap:8px;padding:7px 12px calc(7px + env(safe-area-inset-bottom));border-radius:17px 17px 0 0;background:#0b1730ed;box-shadow:0 -4px 20px #0002}
    .mca-bottom-apps a{color:#fff;text-decoration:none;font:12px system-ui;display:grid;justify-items:center;gap:2px;min-width:48px}
    .mca-bottom-apps b{font-size:19px}
    .mca-modal{position:fixed;inset:0;z-index:100010;display:none;align-items:center;justify-content:center;padding:14px;background:#020817b8;backdrop-filter:blur(8px)}
    .mca-modal.open{display:flex;animation:mcaFade .18s ease}
    .mca-dialog{width:min(680px,100%);max-height:88vh;overflow:auto;background:var(--mca-panel,#fff);color:var(--mca-ink,#14213b);border:1px solid #94a3b855;border-radius:22px;padding:18px;box-shadow:0 20px 70px #0006;animation:mcaRise .22s ease}
    .mca-dialog h2{margin:0 0 8px;font-size:21px}
    .mca-dialog p{line-height:1.5}
    .mca-modal-head{display:flex;justify-content:space-between;align-items:center;gap:10px;position:sticky;top:-18px;padding:2px 0 12px;background:inherit;z-index:1}
    .mca-close{border:0!important;border-radius:11px!important;background:#64748b!important;color:#fff!important;padding:8px 12px!important}
    .mca-app-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
    .mca-app{display:flex;flex-direction:column;align-items:center;gap:5px;padding:14px 8px;border:1px solid #94a3b844;border-radius:17px;background:#64748b12;color:inherit;text-decoration:none;text-align:center;min-width:0}
    .mca-app:hover{transform:translateY(-3px);border-color:var(--mca-accent)}
    .mca-app b{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:linear-gradient(145deg,var(--mca-accent),#7949c7);color:#fff;font-size:25px;box-shadow:0 6px 15px #0002}
    .mca-app span{font-weight:700;font-size:13px}
    .mca-app small{font-size:10px;opacity:.75}
    .mca-settings-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .mca-setting{padding:10px;border:1px solid #94a3b844;border-radius:13px;min-width:0}
    .mca-setting label{display:block;font-weight:650;font-size:13px;margin-bottom:6px}
    .mca-setting input,.mca-setting select{width:100%;max-width:100%;padding:9px;border-radius:9px;border:1px solid #94a3b866;background:var(--mca-field,#fff);color:var(--mca-ink,#14213b);font:inherit}
    .mca-setting input[type="checkbox"]{width:20px;height:20px;accent-color:var(--mca-accent)}
    .mca-actions{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px}
    .mca-actions button,.mca-chat-send{border:0!important;border-radius:11px!important;padding:10px 14px!important;background:var(--mca-accent)!important;color:white!important;font-weight:700!important}
    .mca-actions .secondary{background:#64748b!important}
    .mca-chat-log{height:min(42vh,340px);overflow:auto;padding:10px;background:#64748b12;border-radius:14px}
    .mca-msg{max-width:92%;padding:10px 12px;margin:7px 0;border-radius:13px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px;line-height:1.45}
    .mca-msg.bot{background:#64748b20;border:1px solid #94a3b833}
    .mca-msg.user{margin-left:auto;background:var(--mca-accent);color:white}
    .mca-chat-row{display:flex;gap:7px;margin-top:10px}
    .mca-chat-row input{flex:1;min-width:0;padding:12px;border-radius:11px;border:1px solid #94a3b866;background:var(--mca-field,#fff);color:var(--mca-ink,#14213b)}
    .mca-chat-row select{max-width:94px;min-width:75px;padding:8px;border-radius:10px;border:1px solid #94a3b866;background:var(--mca-field,#fff);color:var(--mca-ink,#14213b);font-size:12px}
    .mca-chat-row button{border:0;border-radius:11px;padding:10px;background:var(--mca-accent);color:#fff}
    .mca-splash{position:fixed;inset:0;z-index:100020;display:grid;place-items:center;background:radial-gradient(circle at 20% 20%,#3269bb,#101a3a 52%,#080f21);color:white;transition:opacity .45s ease,visibility .45s ease}
    .mca-splash.hide{opacity:0;visibility:hidden;pointer-events:none}
    .mca-splash-inner{text-align:center;padding:24px;animation:mcaRise .65s ease}
    .mca-splash-logo{width:90px;height:90px;margin:0 auto 16px;border-radius:27px;display:grid;place-items:center;background:linear-gradient(145deg,#5aa5ff,#7a4ce0);font-size:42px;box-shadow:0 0 0 10px #ffffff12,0 18px 50px #0005;animation:mcaPulse 1.4s ease-in-out infinite}
    .mca-splash h1{font-size:clamp(24px,6vw,36px);margin:0 0 6px;letter-spacing:.4px}
    .mca-splash p{margin:0;color:#dbeafe;font-size:13px}
    .mca-splash-bar{width:180px;height:4px;background:#ffffff30;border-radius:9px;margin:20px auto 0;overflow:hidden}
    .mca-splash-bar i{display:block;height:100%;width:40%;background:#fff;border-radius:9px;animation:mcaLoad 1.2s ease-in-out infinite}
    .mca-brightness{position:fixed;inset:0;z-index:99960;pointer-events:none;display:none}
    html.mca-high-contrast[data-theme="light"] body{color:#111827!important}
    html.mca-high-contrast[data-theme="dark"] body{color:#f8fafc!important}
    html.mca-high-contrast[data-theme="light"] body :is(p,li,label,small,.small,.muted){color:#1f2937!important}
    html.mca-high-contrast[data-theme="dark"] body :is(p,li,label,small,.small,.muted){color:#f1f5f9!important}
    html.mca-high-contrast body :is(p,li,label,small,span,div,h1,h2,h3,h4,td,th){text-shadow:0 0 .01px currentColor}
    html.mca-high-contrast body :is(input,textarea,select){border:2px solid #64748b!important}
    body.mca-page-enter main{animation:mcaRise .28s ease both}
    body.mca-page-leave{opacity:.65;transform:translateY(4px);transition:opacity .16s ease,transform .16s ease}
    html.mca-compact main{padding-top:10px!important;padding-bottom:20px!important}
    html.mca-no-motion *,html.mca-no-motion *::before,html.mca-no-motion *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
    html.mca-no-touch .mca-tap{transform:none!important}
    body.mca-has-dock{padding-bottom:72px}
    body.mca-dock-left,body.mca-dock-right{padding-bottom:0}
    body.mca-has-bottom-apps{padding-bottom:76px}
    @keyframes mcaFade{from{opacity:0}to{opacity:1}}
    @keyframes mcaRise{from{opacity:0;transform:translateY(16px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes mcaPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
    @keyframes mcaLoad{0%{transform:translateX(-110%)}100%{transform:translateX(280%)}}
    @media(max-width:560px){
      .mca-clock{top:7px;right:7px;padding:6px 9px}.mca-clock span{display:none}
      .mca-dock{gap:4px;padding:5px;max-width:calc(100vw - 10px)}
      .mca-dock button{min-width:35px;min-height:36px;padding:6px!important}
      .mca-dock button small{font-size:8px}
      .mca-settings-grid{grid-template-columns:1fr 1fr}
      .mca-dialog{padding:14px;border-radius:18px}
      .mca-app-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
      .mca-app{padding:10px 4px}
      .mca-app b{width:44px;height:44px;font-size:22px}
      .mca-bottom-apps{display:flex}
      .mca-dock[data-position="bottom"]{bottom:70px}
    }
    @media(max-width:370px){.mca-dock button:nth-child(4),.mca-dock button:nth-child(5){display:none}.mca-settings-grid{grid-template-columns:1fr}}
    @media(prefers-reduced-motion:reduce){.mca-splash-logo,.mca-splash-bar i{animation:none}}
  `;
  document.head.appendChild(style);

  function create(tag, attrs={}, parent=document.body) {
    const el=document.createElement(tag);
    Object.entries(attrs).forEach(([k,v])=>{ if(k==='class')el.className=v; else if(k==='text')el.textContent=v; else el.setAttribute(k,v); });
    parent.appendChild(el); return el;
  }
  function applySettings() {
    const s=allSettings();
    root.style.setProperty('--mca-accent',s.accent);
    const darkMode=s.theme==='dark'||(s.theme==='system'&&matchMedia('(prefers-color-scheme: dark)').matches);
    root.style.setProperty('--mca-panel',darkMode?'#101d33':'#ffffff');
    root.style.setProperty('--mca-ink',darkMode?'#f2f6ff':'#14213b');
    root.style.setProperty('--mca-field',darkMode?'#0b1729':'#ffffff');
    root.style.setProperty('--mca-icon',Math.max(16,Math.min(42,+s.iconSize||26))+'px');
    root.style.setProperty('--mca-scale',(Math.max(85,Math.min(140,+s.textScale||100))/100).toString());
    const fonts={system:'system-ui,-apple-system,Segoe UI,Arial,sans-serif',arial:'Arial,sans-serif',verdana:'Verdana,sans-serif',serif:'Georgia,serif',mono:'ui-monospace,monospace'};
    root.style.setProperty('--mca-font',fonts[s.font]||fonts.system);
    root.classList.toggle('mca-high-contrast',s.contrast==='high');
    root.classList.toggle('mca-no-motion',s.animations==='off');
    root.classList.toggle('mca-no-touch',s.touch==='off');
    root.classList.toggle('mca-compact',s.compact==='on');
    const theme=s.theme==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):s.theme;
    root.setAttribute('data-theme',theme);
    document.body.classList.toggle('dark',theme==='dark');
    document.body.classList.toggle('mca-has-dock',s.dockPosition==='bottom');
    document.body.classList.toggle('mca-dock-left',s.dockPosition==='left');
    document.body.classList.toggle('mca-dock-right',s.dockPosition==='right');
    const brightness=Math.max(70,Math.min(130,+s.brightness||100));
    brightnessLayer.style.display=brightness===100?'none':'block';
    brightnessLayer.style.background=brightness<100?'rgba(0,0,0,'+((100-brightness)/100)+')':'rgba(255,255,255,'+((brightness-100)/150)+')';
    dock.dataset.position=s.dockPosition;
    dock.dataset.layout=s.dockLayout;
    dock.hidden=s.dockPosition==='hidden'||dockWasHidden;
    reopen.classList.toggle('show',s.dockPosition==='hidden'||dockWasHidden);
    clock.hidden=s.clock==='off';
    assistantButton.hidden=s.assistant==='off';
    try{localStorage.setItem('mycloud-theme',theme)}catch(_){}
  }

  const brightnessLayer=create('div',{class:'mca-brightness','aria-hidden':'true'});
  const clock=create('div',{class:'mca-clock',role:'timer','aria-live':'off'});
  clock.innerHTML='<strong id="mca-time">--:--:--</strong><span id="mca-date">MY CLOUD AI · LIVE</span>';
  function updateClock(){
    const now=new Date();
    const t=$('#mca-time'),d=$('#mca-date');
    if(t)t.textContent=now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'});
    if(d)d.textContent=now.toLocaleDateString([], {weekday:'short',day:'2-digit',month:'short',year:'numeric'});
  }
  updateClock(); setInterval(updateClock,1000);

  let dockWasHidden=false;
  const dock=create('div',{class:'mca-dock','aria-label':'MY CLOUD AI navigation'});
  const reopen=create('button',{class:'mca-reopen',type:'button','aria-label':'Open navigation',text:'☰'});
  let lastEditable=null, pendingEdit=null, suppressHistory=false;
  const editStacks=new WeakMap();
  function editable(el){
    if(!el)return false;
    const tag=(el.tagName||'').toLowerCase();
    return tag==='textarea'||(tag==='input'&&!['button','submit','reset','checkbox','radio','file','range','color'].includes((el.type||'').toLowerCase()))||el.isContentEditable;
  }
  function getEditState(el){
    if(el.isContentEditable)return {value:el.innerHTML,start:null,end:null};
    return {value:el.value,start:typeof el.selectionStart==='number'?el.selectionStart:null,end:typeof el.selectionEnd==='number'?el.selectionEnd:null};
  }
  function setEditState(el,state){
    if(el.isContentEditable)el.innerHTML=state.value;
    else{el.value=state.value;try{if(state.start!==null)el.setSelectionRange(state.start,state.end)}catch(_){}}
    el.dispatchEvent(new Event('input',{bubbles:true}));
  }
  function editHistory(direction){
    const el=lastEditable;
    if(!el||!editable(el)){return}
    const stacks=editStacks.get(el)||{undo:[],redo:[]};
    const from=direction==='undo'?stacks.undo:stacks.redo;
    const to=direction==='undo'?stacks.redo:stacks.undo;
    if(!from.length)return;
    to.push(getEditState(el));
    const state=from.pop();
    editStacks.set(el,stacks);
    suppressHistory=true;setEditState(el,state);suppressHistory=false;
    try{el.focus()}catch(_){}
  }
  document.addEventListener('focusin',e=>{if(editable(e.target))lastEditable=e.target});
  document.addEventListener('beforeinput',e=>{if(editable(e.target)&&!suppressHistory)pendingEdit={el:e.target,state:getEditState(e.target)}},true);
  document.addEventListener('input',e=>{
    if(!editable(e.target)||suppressHistory)return;
    const el=e.target,stacks=editStacks.get(el)||{undo:[],redo:[]};
    if(pendingEdit&&pendingEdit.el===el){stacks.undo.push(pendingEdit.state);if(stacks.undo.length>60)stacks.undo.shift();stacks.redo=[];pendingEdit=null;}
    editStacks.set(el,stacks);lastEditable=el;
  },true);
  const addDockButton=(icon,label,fn,cls='')=>{
    const b=create('button',{type:'button',class:cls,'aria-label':label},dock);
    const i=create('span',{text:icon},b); const sm=create('small',{text:label},b);
    b.addEventListener('click',fn); return b;
  };
  const goHome=()=>location.href='index.html';
  addDockButton('⌂','Home',goHome,'mca-primary');
  addDockButton('‹','Back',()=>{if(history.length>1)history.back();else goHome()});
  addDockButton('›','Next',()=>history.forward());
  addDockButton('▤','Apps',openApps);
  addDockButton('↑','Top',()=>window.scrollTo({top:0,behavior:safeGet('animations')==='off'?'auto':'smooth'}));
  addDockButton('↓','Bottom',()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:safeGet('animations')==='off'?'auto':'smooth'}));
  addDockButton('↶','Undo',()=>editHistory('undo'));
  addDockButton('↷','Redo',()=>editHistory('redo'));
  addDockButton('⚙','Settings',openSettings);
  addDockButton('✕','Hide',()=>{dockWasHidden=true;dock.classList.add('mca-hidden');reopen.classList.add('show')});
  reopen.addEventListener('click',()=>{dockWasHidden=false;dock.hidden=false;dock.classList.remove('mca-hidden');reopen.classList.remove('show')});

  const bottomApps=create('nav',{class:'mca-bottom-apps','aria-label':'Quick apps'});
  [['⌂','Home','index.html'],['💬','Chat','AI-Chat-Studio.html'],['🧠','Work','AI-Workspace.html'],['📁','Files','My-Files.html'],['⚙','Settings','Settings.html']].for
