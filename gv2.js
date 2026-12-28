/* Afreasy v2 — écrans partagés (Market + tontine) */
(function(){'use strict';
const API_=(typeof API!=='undefined')?API:'https://soncopaytontine.lapatience195.workers.dev/';
const tk=()=>{try{return localStorage.getItem('tg')||''}catch(e){return''}};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fF=n=>Number(n||0).toLocaleString('fr-FR')+' F';
const q=(s,r)=>(r||document).querySelector(s);
const tz={timeZone:'Africa/Porto-Novo'};
const fdt=t=>{try{return new Date(t).toLocaleString('fr-FR',Object.assign({dateStyle:'short',timeStyle:'short'},tz))}catch(e){return''}};
const fhm=t=>{try{return new Date(t).toLocaleTimeString('fr-FR',Object.assign({hour:'2-digit',minute:'2-digit'},tz))}catch(e){return''}};
const say=(t,k)=>{if(typeof toast==='function')toast(t,k);else alert(t)};
/* ---------- Mise à jour de l'application (réglages + Market) ---------- */
async function appUpdate(btn){
  if(btn&&btn.dataset.busy)return;if(btn){btn.dataset.busy='1';btn.style.opacity='.6'}
  say('Recherche de la dernière version…');
  let remote='';
  try{
    const t=await (await fetch('sw.js',{cache:'reload'})).text();const m=t.match(/VERSION\s*=\s*"([^"]+)"/);remote=m?m[1]:'';
    await Promise.all(['index.html','market.html','gv2.js'].map(u=>fetch(u,{cache:'reload'}).catch(()=>0)));
  }catch(e){}
  try{sessionStorage.setItem('tg_upd',remote||'ok')}catch(e){}
  try{const regs=await navigator.serviceWorker.getRegistrations();await Promise.all(regs.map(r=>r.unregister()))}catch(e){}
  try{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!=='tg-meta').map(k=>caches.delete(k)))}catch(e){}
  setTimeout(()=>location.reload(),350)}
window.appUpdate=appUpdate;
try{const u=sessionStorage.getItem('tg_upd');if(u){sessionStorage.removeItem('tg_upd');setTimeout(()=>say('✅ Application à jour'+(u!=='ok'?' · '+u.replace(/^tg-/,'').toUpperCase():''),'ok'),900)}}catch(e){}
async function gapi(a,d,quiet){
  try{const r=await fetch(API_,{method:'POST',body:JSON.stringify(Object.assign({a,token:tk()},d||{}))});const j=await r.json();if(!j.ok)throw new Error(j.error||'Erreur');return j}
  catch(e){const m=e.message==='Failed to fetch'?'Connexion impossible. Vérifiez votre réseau.':e.message;if(!quiet)say(m,'bad');throw new Error(m)}}
const spinStart_=btn=>{const h=btn.innerHTML,mk=btn.offsetWidth<96?'<span class="gsp" style="margin:0"></span>':'<span class="gsp"></span>'+(btn.dataset.wait||'Patientez…');btn.innerHTML=mk;return()=>{if(btn.innerHTML===mk)btn.innerHTML=h}};
async function busy(btn,fn){if(btn.dataset.gb)return;btn.dataset.gb=1;btn.disabled=true;const un=spinStart_(btn);try{await fn()}catch(e){}finally{delete btn.dataset.gb;btn.disabled=false;un()}}
window.spinStart_=spinStart_;

/* ---------- styles ---------- */
const css=`
.gvp{position:fixed;inset:0;z-index:80;background:var(--bg,#f1f5f2);color:var(--ink,#14261e);display:flex;flex-direction:column;font:16px/1.5 'Bricolage Grotesque',system-ui,sans-serif;--gp:var(--pri,#0a5a52);--gl:var(--line,#d9e2dc);--gc:var(--card,#fff);--gm:var(--mut,#5d7068);--gb:var(--bad,#c4361f);--go:var(--ok,#17874f)}
.gvp *{box-sizing:border-box}
.gvh{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--gc);border-bottom:1px solid var(--gl)}
.gvh b{flex:1;font-size:1.05rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gvb{border:0;background:var(--bg,#f1f5f2);width:38px;height:38px;border-radius:12px;font-size:1.2rem;cursor:pointer;color:inherit}
.gvc{flex:1;overflow:auto;padding:12px 14px 40px;-webkit-overflow-scrolling:touch}
.gvc h2{font-size:1.05rem;margin:16px 0 6px}
.gvx{background:var(--gc);border-radius:16px;padding:13px 14px;margin:10px 0;box-shadow:0 2px 12px rgba(10,60,50,.08)}
.gvx.ok{border-left:4px solid var(--go)}.gvx.w{border-left:4px solid #f0b52f}.gvx.d{border-left:4px solid var(--gb)}
.gvm{color:var(--gm);font-size:.88rem}
.gvbtn{display:block;width:100%;border:0;border-radius:14px;padding:13px 16px;margin:8px 0;font:inherit;font-weight:700;background:var(--gp);color:var(--on,#fff);cursor:pointer;text-align:center;text-decoration:none}
.gvbtn.g{background:transparent;color:var(--gp);border:1.5px solid var(--gp)}
.gvbtn.gold{background:#f0b52f;color:#2b2100}.gvbtn.wa{background:#1fa855;color:#fff}.gvbtn.bad{background:var(--gb);color:#fff}
.gvbtn.sm{display:inline-block;width:auto;padding:8px 13px;margin:4px 4px 0 0;font-size:.88rem}
.gvbtn:disabled{opacity:.55}
.gvc input,.gvc textarea,.gvc select,.gvs input,.gvs textarea,.gvs select{width:100%;font:inherit;padding:11px 12px;border-radius:12px;border:1.5px solid var(--gl);background:var(--gc);color:inherit;margin:4px 0 8px}
.gvl{display:block;font-weight:700;font-size:.86rem;margin-top:8px}.nav.gvsn{overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.nav.gvsn::-webkit-scrollbar{display:none}.nav.gvsn a{flex:0 0 18.4%;white-space:nowrap}.gvbd{position:absolute;top:-6px;right:calc(50% - 22px);min-width:17px;height:17px;border-radius:9px;background:#e53935;color:#fff;font-size:.68rem;font-style:normal;display:flex;align-items:center;justify-content:center;padding:0 4px;line-height:1}#sl .flt{display:none}.nav a i{position:relative}.mv{padding:12px 14px}.mvt{display:flex;align-items:center;gap:12px}.mvi{width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex:none}.mvb{flex:1;min-width:0}.mvd{font-size:.82rem}.mva{white-space:nowrap;font-variant-numeric:tabular-nums;font-size:1.05rem}.mvp{color:var(--ok)}.mvx{margin-top:10px;padding-top:8px;border-top:1px dashed var(--line,#d9e2de);font-size:.88rem}.mvl{display:flex;justify-content:space-between;gap:10px;padding:3px 0}.mvf{color:#6b7b75}.mvn{color:var(--ok);font-size:.98rem}.gvmore{margin-top:8px}.gvmore summary{cursor:pointer;color:var(--gp);font-weight:700;font-size:.88rem;padding:6px 0}.gvmore>div{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.oact{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.oact .b,.oact .g{margin:0}
.gvbtn:disabled[data-gb],button:disabled[data-gb]{opacity:1!important;filter:saturate(.85)}.gsp{display:inline-block;width:1.15em;height:1.15em;border:3px solid currentColor;border-right-color:transparent;border-radius:50%;margin-right:.5em;vertical-align:-.15em;animation:gsp .7s linear infinite}@keyframes gsp{to{transform:rotate(360deg)}}
.gvchip{display:inline-block;padding:2px 9px;border-radius:99px;font-size:.76rem;font-weight:700;background:#e6f3ee;color:#0a5a52}
.gvchip.w{background:#fff3d6;color:#8a5a00}.gvchip.d{background:#fde4df;color:#a42a16}.gvchip.ok{background:#dff5e8;color:#11683c}
.gvsh{display:inline-flex;align-items:center;gap:6px;background:#dff5e8;color:#11683c;font-weight:800;border-radius:99px;padding:3px 11px;font-size:.82rem}
.gvs{position:fixed;inset:0;z-index:90;background:rgba(10,30,24,.55);display:flex;align-items:flex-end}
.gvs>div{width:100%;max-height:92vh;overflow:auto;background:var(--bg,#f1f5f2);color:var(--ink,#14261e);border-radius:22px 22px 0 0;padding:16px 16px 28px;font:16px/1.5 'Bricolage Grotesque',system-ui,sans-serif;--gp:var(--pri,#0a5a52);--gl:var(--line,#d9e2dc);--gc:var(--card,#fff);--gm:var(--mut,#5d7068)}
.gvs h1{font-size:1.2rem;margin:0 0 6px}
.gvgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.gvk{background:var(--gc);border-radius:14px;padding:11px;text-align:center;box-shadow:0 2px 10px rgba(10,60,50,.07)}
.gvk b{display:block;font-size:1.15rem}.gvk span{font-size:.76rem;color:var(--gm)}
.gvk.big{background:linear-gradient(135deg,#0a5a52,#14907a);color:#fff}.gvk.big span{color:#d3efe7}
.gvpg{height:8px;background:var(--gl);border-radius:9px;overflow:hidden;margin:6px 0}.gvpg i{display:block;height:100%;background:linear-gradient(90deg,#14907a,#f0b52f)}
.gvch{display:flex;flex-direction:column;gap:6px;padding-bottom:6px}
.gvmsg{max-width:82%;padding:8px 11px;border-radius:16px;background:var(--gc);box-shadow:0 1px 4px rgba(0,0,0,.08);word-wrap:break-word;white-space:pre-wrap;align-self:flex-start}
.gvmsg.me{align-self:flex-end;background:#d6f1e6;color:#10261d}
#hb .gvmsg{max-width:94%}
.gvimg{display:block;width:100%;max-width:240px;border-radius:12px;margin-bottom:4px;min-height:70px;background:rgba(0,0,0,.08);cursor:zoom-in}.gvfile{display:block;width:100%;text-align:left;border:0;background:rgba(0,0,0,.07);border-radius:12px;padding:10px 12px;font:inherit;font-weight:700;color:inherit;cursor:pointer;margin-bottom:4px}.gvfile small{display:block;font-weight:400;opacity:.7;text-align:left;margin:0}
.gvmsg small{display:block;text-align:right;font-size:.7rem;opacity:.75;margin-top:2px}
.gvtick{letter-spacing:-3px;margin-left:3px}.gvtick.r{color:#1a73e8;font-weight:800}
.gvin{display:flex;gap:8px;padding:8px 10px;background:var(--gc);border-top:1px solid var(--gl)}
.gvin textarea{flex:1;margin:0;resize:none;max-height:110px}.gvin button{border:0;background:var(--gp);color:#fff;border-radius:14px;width:48px;font-size:1.2rem;cursor:pointer}
.gvstar{font-size:2rem;cursor:pointer;color:#c9d3cd;background:none;border:0;padding:0 2px}.gvstar.on{color:#f0b52f}
.gvpick{display:grid;gap:10px}.gvpick button{border:2px solid var(--gl);background:var(--gc);color:inherit;border-radius:18px;padding:16px;text-align:left;font:inherit;cursor:pointer}
.gvpick button b{display:block;font-size:1.1rem}.gvpick button:active{border-color:var(--gp)}
.gvopt{display:flex;gap:10px;align-items:flex-start;border:2px solid var(--gl);border-radius:14px;padding:10px 12px;margin:8px 0;background:var(--gc);cursor:pointer}
.gvopt.on{border-color:var(--gp);background:#e9f6f1}.gvopt input{width:auto;margin:4px 0 0}
.gvbx{display:flex;gap:8px;overflow:auto;padding:2px 2px 8px}.gvbc{flex:none;width:150px;background:var(--gc);border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(10,60,50,.12);cursor:pointer;border:1.5px solid #f0b52f}
.gvbc .im{height:110px;background:var(--gl) center/cover}.gvbc .bd{padding:8px}.gvbc b{display:block;font-size:.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gvbc .tg{position:absolute;margin:6px;background:#f0b52f;color:#2b2100;font-weight:800;font-size:.7rem;border-radius:99px;padding:2px 8px}
.gvcode{font-size:2.2rem;font-weight:800;letter-spacing:.3em;text-align:center;background:#fff7dd;border-radius:14px;padding:10px;color:#6b4a00}
@media(prefers-color-scheme:dark){.gvmsg.me{background:#1d4a3a;color:#eafaf3}.gvopt.on{background:#173a30}.gvchip{background:#173a30;color:#8ee0c6}.gvcode{background:#3a3010;color:#ffe08a}.gvsh{background:#14412c;color:#8be6b2}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- panneaux (pile + bouton retour du téléphone) ---------- */
let skip=0;const stack=[];
function panel(title,html,opts){opts=opts||{};
  const w=document.createElement('div');w.className='gvp';
  w.innerHTML=`<div class="gvh">${opts.noback?'':'<button class="gvb" aria-label="Retour" type="button">←</button>'}<b>${esc(title)}</b>${opts.right||''}</div><div class="gvc">${html}</div>${opts.foot||''}`;
  document.body.appendChild(w);document.body.style.overflow='hidden';stack.push(w);
  try{history.pushState({gv:1},'')}catch(e){}
  const done=()=>{const i=stack.indexOf(w);if(i>=0)stack.splice(i,1);w.remove();if(w._timer)clearInterval(w._timer);if(opts.onclose)opts.onclose();if(!stack.length)document.body.style.overflow=''};
  w.close=()=>{if(stack.indexOf(w)<0)return;skip++;done();try{history.back()}catch(e){}};
  w._done=done;
  const b=q('.gvb',w);if(b)b.onclick=()=>{try{history.back()}catch(e){w.close()}};
  return w}
window.addEventListener('popstate',e=>{if(skip>0){skip--;e.stopImmediatePropagation();return}
  if(stack.length){e.stopImmediatePropagation();stack[stack.length-1]._done()}},true);
function sheet(html){const s=document.createElement('div');s.className='gvs';s.innerHTML='<div>'+html+'</div>';document.body.appendChild(s);
  s.onclick=e=>{if(e.target===s)s.remove()};s.close=()=>s.remove();return s}

/* ---------- photos ---------- */
function shrinkImg(file,max,qual){return new Promise((ok,ko)=>{const im=new Image(),u=URL.createObjectURL(file);
  im.onerror=()=>{URL.revokeObjectURL(u);ko(new Error('Image illisible.'))};
  im.onload=()=>{URL.revokeObjectURL(u);let w=im.width,h=im.height,m=Math.max(w,h);if(m>max){w=Math.round(w*max/m);h=Math.round(h*max/m)}
    const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);
    let qq=qual||.72,d=c.toDataURL('image/jpeg',qq);while(d.length>410000&&qq>.3){qq-=.1;d=c.toDataURL('image/jpeg',qq)}
    if(d.length>410000){ko(new Error('Photo trop lourde.'));return}ok(d)};im.src=u})}
function pickPhoto(capture){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept='image/*';if(capture)i.setAttribute('capture',capture);
  i.onchange=async()=>{const f=i.files[0];if(!f)return res(null);try{res(await shrinkImg(f,1100,.72))}catch(e){say(e.message,'bad');res(null)}};i.click()})}
function pickPdf(){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept='application/pdf,.pdf';
  i.onchange=()=>{const f=i.files[0];if(!f)return res(null);if(f.size>900000){say('Le PDF est trop lourd (maximum environ 900 Ko). Réduisez-le puis réessayez.','bad');return res(null)}
    const r=new FileReader();r.onload=()=>res({name:f.name,data:String(r.result)});r.onerror=()=>res(null);r.readAsDataURL(f)};i.click()})}

/* ---------- session ---------- */
let CFG=null,MY=null;
async function boot(){if(CFG)return CFG;try{CFG=await gapi('v2Boot',{},true)}catch(e){CFG={cfg:{delivery:false,docs:true,boostPrice:1000,boostHours:72,aiMax:2,chatEdit:2,wdFee:1,commission:2},ai:false}}return CFG}
async function myId(){let id=null;try{id=localStorage.getItem('tguid')}catch(e){}if(id)return Number(id);try{const j=await gapi('me',{},true);id=j.user.id;try{localStorage.setItem('tguid',id)}catch(e){}return Number(id)}catch(e){return 0}}
async function myUser(){if(MY)return MY;try{MY=(await gapi('me',{},true)).user}catch(e){MY=null}return MY}
function needLogin(){if(tk())return false;say('Connectez-vous d’abord pour utiliser cette fonction.','bad');setTimeout(()=>{location.href='index.html'},900);return true}

/* ---------- messagerie privée ---------- */
const FCACHE={};
function reshrink(d,max,qual){return new Promise(ok=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);ok(c.toDataURL('image/jpeg',qual))};im.onerror=()=>ok(d);im.src=d})}
async function pickAttach(kind){ // kind : 'cam' | 'gal' | 'pdf'
  if(kind==='pdf'){const f=await pickPdf();return f?{kind:'pdf',name:f.name,data:f.data}:null}
  let d=await pickPhoto(kind==='cam'?'environment':'');if(!d)return null;
  if(d.length>400000)d=await reshrink(d,900,.6);if(d.length>400000)d=await reshrink(d,700,.5);
  if(d.length>410000){say('Cette photo est trop lourde. Choisissez-en une plus petite.','bad');return null}
  return{kind:'img',name:'photo.jpg',data:d}}
async function chatFileGet(thread,id){if(FCACHE[id])return FCACHE[id];const j=await gapi('chatFile',{thread,id},true);FCACHE[id]=j;return j}
function openChat(thread,title,opts){opts=opts||{};
  if(needLogin())return;
  const win=(CFG&&CFG.cfg&&CFG.cfg.chatEdit)||2;
  const w=panel(title||'Messages',`<div class="gvm" style="text-align:center;margin-bottom:8px">🔒 Conversation privée. Un message ne peut pas être supprimé ; vous pouvez le corriger pendant ${win} min.</div><div class="gvch" id="gvm"></div>`,{foot:`<form class="gvin" id="gvf"><button type="button" id="gva" aria-label="Joindre une photo ou un fichier" style="background:var(--gl);color:var(--gp);width:44px">📎</button><textarea id="gvt" rows="1" maxlength="1000" placeholder="Écrivez votre message…"></textarea><button type="submit" aria-label="Envoyer">➤</button></form>`});
  const box=q('#gvm',w),ta=q('#gvt',w);let sig='',stop=false,role='';
  const fileHtml=f=>f.kind==='pdf'?`<button type="button" class="gvfile" data-fid="${esc(f.id)}" data-k="pdf" data-n="${esc(f.name)}">📄 ${esc(f.name)}<small>Appuyer pour ouvrir</small></button>`:`<img class="gvimg" data-fid="${esc(f.id)}" data-k="img" alt="Photo envoyée" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==">`;
  const hydrate=()=>{box.querySelectorAll('img[data-fid]').forEach(im=>{if(im.dataset.ok)return;im.dataset.ok=1;chatFileGet(thread,im.dataset.fid).then(f=>{im.src=f.data;im.onclick=()=>{const sh=sheet(`<h1>Photo</h1><img src="${f.data}" alt="" style="width:100%;border-radius:12px"><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Fermer</button>`)}}).catch(()=>{im.alt='Photo indisponible'})});
    box.querySelectorAll('button[data-fid]').forEach(b=>{b.onclick=async()=>{try{const f=await chatFileGet(thread,b.dataset.fid),bin=atob(f.data.split(',')[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);const u=URL.createObjectURL(new Blob([a],{type:'application/pdf'})),l=document.createElement('a');l.href=u;l.target='_blank';l.download=b.dataset.n||'document.pdf';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}catch(e){say(e.message,'bad')}}})};
  const draw=list=>{const s=JSON.stringify(list);if(s===sig)return;sig=s;const atEnd=box.parentNode.scrollHeight-box.parentNode.scrollTop-box.parentNode.clientHeight<90;
    box.innerHTML=list.length?list.map(m=>`<div class="gvmsg ${m.mine?'me':''}" ${m.mine&&m.canEdit?`data-e="${m.id}"`:''}>${m.file?fileHtml(m.file):''}${m.body?esc(m.body):''}<small>${fhm(m.t)}${m.edited?' · modifié':''}${m.mine?`<span class="gvtick ${m.read?'r':''}">${m.read?'✓✓':'✓'}</span>`:''}</small></div>`).join(''):'<div class="gvm" style="text-align:center">Aucun message. Écrivez le premier 👋</div>';
    if(atEnd||!sig.length)box.parentNode.scrollTop=box.parentNode.scrollHeight;hydrate();
    box.querySelectorAll('[data-e]').forEach(e=>e.onclick=ev=>{if(ev.target.closest('[data-fid]'))return;const m=list.find(x=>x.id==e.dataset.e);if(!m)return;
      const sh=sheet(`<h1>Modifier mon message</h1><textarea id="gve" rows="3" maxlength="1000">${esc(m.body)}</textarea><button class="gvbtn" id="gvok">Enregistrer</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
      q('#gvok',sh).onclick=function(){busy(this,async()=>{await gapi('chatEdit',{id:m.id,text:q('#gve',sh).value});sh.remove();await load()})}})};
  async function load(){try{const j=await gapi('chatList',{thread},true);role=j.role;if(j.canCall&&!w.querySelector('.gvcb')&&window.gvCall){const cb=document.createElement('button');cb.type='button';cb.className='gvcb';cb.textContent='📞 Appeler';cb.onclick=()=>window.gvCall.start(thread,title||'Vendeur');w.querySelector('.gvh').appendChild(cb)}draw(j.msgs)}catch(e){if(!stop){box.innerHTML=`<div class="gvx d">${esc(e.message)}</div>`;stop=true}}}
  q('#gvf',w).onsubmit=async ev=>{ev.preventDefault();const t=ta.value.trim();if(!t)return;ta.value='';ta.style.height='auto';
    try{await gapi('chatSend',{thread,text:t,productId:opts.productId||0});await load()}catch(e){ta.value=t}};
  q('#gva',w).onclick=()=>{const m=sheet(`<h1>Joindre un fichier</h1><p class="gvm">Photo, capture d’écran ou document PDF.</p><button class="gvbtn" data-a="cam">📷 Prendre une photo</button><button class="gvbtn g" data-a="gal">🖼️ Photo ou capture d’écran de la galerie</button><button class="gvbtn g" data-a="pdf">📄 Document PDF</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
    m.querySelectorAll('[data-a]').forEach(b=>b.onclick=async()=>{const f=await pickAttach(b.dataset.a);if(!f)return;m.remove();
      const pv=f.kind==='img'?`<img src="${f.data}" alt="" style="width:100%;max-height:50vh;object-fit:contain;border-radius:12px;background:#000">`:`<div class="gvx">📄 <b>${esc(f.name)}</b></div>`;
      const sh=sheet(`<h1>Envoyer ce fichier ?</h1>${pv}<textarea id="gvc2" rows="2" maxlength="1000" placeholder="Ajouter un message (facultatif)"></textarea><button class="gvbtn" id="gvs2">Envoyer</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
      q('#gvs2',sh).onclick=function(){busy(this,async()=>{await gapi('chatSend',{thread,text:q('#gvc2',sh).value.trim(),productId:opts.productId||0,file:{data:f.data,name:f.name}});sh.remove();await load();box.parentNode.scrollTop=box.parentNode.scrollHeight})}})};
  ta.addEventListener('input',()=>{ta.style.height='auto';ta.style.height=Math.min(110,ta.scrollHeight)+'px'});
  load();w._timer=setInterval(()=>{if(!document.hidden&&!stop)load()},4000);return w}
async function openInbox(){if(needLogin())return;await boot();
  const w=panel('Mes messages','<div class="gvm">Chargement…</div>');
  try{const j=await gapi('chatInbox',{},true);
    q('.gvc',w).innerHTML=j.threads.length?j.threads.map((t,i)=>`<button class="gvx" data-i="${i}" style="display:block;width:100%;text-align:left;border:0;font:inherit;color:inherit;cursor:pointer"><b>${esc(t.who)}</b>${t.unread?` <span class="gvchip d">${t.unread} nouveau${t.unread>1?'x':''}</span>`:''}<div class="gvm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.last)}</div><div class="gvm">${fdt(t.at)}</div></button>`).join(''):'<div class="gvx" style="text-align:center">Aucune conversation pour le moment.<br><span class="gvm">Sur une annonce, touchez « Écrire au vendeur ».</span></div>';
    q('.gvc',w).querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>openChat(j.threads[b.dataset.i].thread,j.threads[b.dataset.i].who))}
  catch(e){q('.gvc',w).innerHTML=`<div class="gvx d">${esc(e.message)}</div>`}}

/* ---------- vérification d'identité : scan automatique + selfie vivant ---------- */
(function(){const st=document.createElement('style');st.textContent=`.gvst{display:flex;gap:4px;margin:2px 0 14px}.gvst i{flex:1;text-align:center;font-style:normal;font-size:.7rem;color:var(--gm);position:relative;padding-top:20px}.gvst i:before{content:attr(data-n);position:absolute;top:0;left:50%;transform:translateX(-50%);width:20px;height:20px;border-radius:50%;background:var(--gl);color:var(--gm);font-weight:800;font-size:.72rem;line-height:20px}.gvst i.on:before{background:var(--gp);color:#fff}.gvst i.ok:before{content:"✓";background:var(--go,#1f9d63);color:#fff}.gvst i.on,.gvst i.ok{color:var(--gt,#10261d);font-weight:700}
.gvdoc{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:2px solid var(--gl);background:var(--gc);border-radius:14px;padding:11px 12px;margin:7px 0;font:inherit;color:inherit;cursor:pointer}.gvdoc.on{border-color:var(--gp);background:#e9f6f1}.gvdoc b{display:block}.gvdoc span.i{font-size:1.7rem}.gvdoc small{color:var(--gm)}
.gvcam{position:relative;border-radius:16px;overflow:hidden;background:#0b1512;margin:8px 0}.gvcam.d{aspect-ratio:4/3}.gvcam.f{aspect-ratio:3/4;max-height:62vh;margin-left:auto;margin-right:auto}.gvcam video,.gvcam img.snap{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.gvcam video.mir{transform:scaleX(-1)}
.gvcam .frm{position:absolute;left:6%;right:6%;top:50%;transform:translateY(-50%);aspect-ratio:1.586;border:3px solid rgba(255,255,255,.9);border-radius:14px;box-shadow:0 0 0 999px rgba(0,0,0,.5);transition:border-color .2s}.gvcam .frm.go{border-color:#6fe0b5}
.gvcam .ov{position:absolute;left:14%;right:14%;top:7%;bottom:12%;border:3px dashed rgba(255,255,255,.9);border-radius:50%;box-shadow:0 0 0 999px rgba(0,0,0,.5);transition:border-color .2s}.gvcam .ov.go{border-color:#6fe0b5;border-style:solid}
.gvcam .hint{position:absolute;left:8px;right:8px;bottom:8px;text-align:center;color:#fff;background:rgba(0,0,0,.62);border-radius:12px;padding:8px 10px;font-weight:700;font-size:.95rem}.gvcam .arr{position:absolute;top:50%;transform:translateY(-50%);font-size:2.6rem;color:#6fe0b5;animation:gvp 1s infinite}.gvcam .arr.l{left:8px}.gvcam .arr.r{right:8px}@keyframes gvp{50%{opacity:.25}}
.gvtip{margin:6px 0;padding:0;list-style:none;font-size:.88rem}.gvtip li{padding:3px 0 3px 24px;position:relative}.gvtip li:before{content:"✔";position:absolute;left:0;color:var(--go,#1f9d63);font-weight:800}.gvtip li.no:before{content:"✖";color:#c0392b}
.gvtl{border-left:3px solid var(--gl);margin:10px 0 4px 8px;padding-left:14px}.gvtl div{position:relative;padding:6px 0;font-size:.92rem}.gvtl div:before{content:"";position:absolute;left:-21px;top:11px;width:11px;height:11px;border-radius:50%;background:var(--gl)}.gvtl div.ok:before{background:var(--go,#1f9d63)}.gvtl div.on:before{background:#f0b52f}.gvsm{display:flex;gap:10px;align-items:center;margin:8px 0}.gvsm img{width:74px;height:54px;object-fit:cover;border-radius:8px;background:#000}
.gvrow{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;font-size:.92rem}.gvrow span{color:var(--gm)}.gvspin{display:inline-block;width:18px;height:18px;border:3px solid var(--gl);border-top-color:var(--gp);border-radius:50%;animation:gvr .8s linear infinite;vertical-align:-3px;margin-right:8px}@keyframes gvr{to{transform:rotate(360deg)}}`;document.head.appendChild(st)})();
const ID_DOCS={cip:{i:'🪪',n:'CIP · Certificat d’identification personnelle',s:'Bénin · une seule face, pas de verso',back:0},cni:{i:'🪪',n:'Carte nationale d’identité',s:'Recto et verso',back:1},passport:{i:'📘',n:'Passeport',s:'Page avec votre photo',back:0},permis:{i:'🚗',n:'Permis de conduire',s:'Recto et verso',back:1}};
/* netteté (variance du laplacien) et luminosité d'une image du flux vidéo */
function camMetrics(src,w,h){const c=document.createElement('canvas'),W=320,H=Math.round(320*h/w);c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0,W,H);const d=x.getImageData(Math.round(W*.1),Math.round(H*.1),Math.round(W*.8),Math.round(H*.8)),n=d.width,m=d.height,g=new Float32Array(n*m);let lum=0;for(let i=0;i<n*m;i++){const v=.299*d.data[i*4]+.587*d.data[i*4+1]+.114*d.data[i*4+2];g[i]=v;lum+=v}lum/=n*m;let s=0,s2=0,k=0;for(let y=1;y<m-1;y++)for(let xx=1;xx<n-1;xx++){const i=y*n+xx,l=4*g[i]-g[i-1]-g[i+1]-g[i-n]-g[i+n];s+=l;s2+=l*l;k++}return{sharp:s2/k-(s/k)*(s/k),lum}}
window.camMetrics=camMetrics;
const CAM={stream:null};
function camStop(){if(CAM.stream){CAM.stream.getTracks().forEach(t=>t.stop());CAM.stream=null}if(CAM.timer){clearInterval(CAM.timer);CAM.timer=null}}
async function camStart(video,facing){camStop();if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('nocam');
  CAM.stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:facing},width:{ideal:1280},height:{ideal:960}}});video.srcObject=CAM.stream;video.setAttribute('playsinline','');video.muted=true;await video.play();return video}
function frameJpg(video,max,qual){const w=video.videoWidth,h=video.videoHeight,k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(video,0,0,c.width,c.height);let q=qual,d=c.toDataURL('image/jpeg',q);while(d.length>400000&&q>.35){q-=.1;d=c.toDataURL('image/jpeg',q)}return d}
function loadFace(){if(window._fa)return window._fa;return window._fa=new Promise((ok,ko)=>{const s=document.createElement('script');s.src='vendor/face-api.js';s.onload=async()=>{try{const f=window.faceapi;await f.nets.tinyFaceDetector.loadFromUri('vendor/models');await f.nets.faceLandmark68TinyNet.loadFromUri('vendor/models');ok(f)}catch(e){window._fa=null;ko(e)}};s.onerror=()=>{window._fa=null;ko(new Error('load'))};document.head.appendChild(s)})}
async function openId(){if(needLogin())return;
  const w=panel('Vérifier mon identité','<div class="gvm">Chargement…</div>',{onclose:camStop});const c=q('.gvc',w);
  let s;try{s=await gapi('idStatus',{},true)}catch(e){c.innerHTML=`<div class="gvx d">${esc(e.message)}</div>`;return}
  const dn=ID_DOCS[s.doc]?ID_DOCS[s.doc].n:'pièce d’identité';
  if(s.verified||s.status==='approved'){c.innerHTML=`<div class="gvx ok" style="text-align:center"><div style="font-size:3rem">🛡️</div><span class="gvsh">✔ Compte vérifié</span><p>Votre identité est confirmée${s.name?' au nom de <b>'+esc(s.name)+'</b>':''}.</p><p class="gvm">Vous pouvez retirer l’argent de vos ventes et booster vos annonces. Le badge vert « Compte vérifié » est visible sur votre boutique.</p></div>`;return}
  if(s.status==='pending'){c.innerHTML=`<div class="gvx w"><div style="text-align:center;font-size:2.4rem">⏳</div><h2 style="text-align:center;margin:4px 0">Dossier en cours d’examen</h2><div class="gvtl"><div class="ok">Contrôles automatiques terminés${s.at?' · '+esc(fdt(s.at)):''}</div><div class="on">Dernière vérification par l’équipe</div><div>Résultat par notification</div></div><p class="gvm">Délai habituel : moins de 24 heures. Vous n’avez rien d’autre à faire. Vos documents (${esc(dn)} et selfie) ne sont visibles que par l’équipe de vérification.</p></div>`;return}
  const S={doc:'',front:'',back:'',selfie:'',turns:[],nonce:'',info:null,manual:false,name:'',birth:'',step:0,backOk:false};
  const STEPS=['Pièce','Scan','Selfie','Envoi'];
  const bar=n=>`<div class="gvst">${STEPS.map((t,i)=>`<i data-n="${i+1}" class="${i<n?'ok':i===n?'on':''}">${t}</i>`).join('')}</div>`;
  const nav=()=>`<button class="gvbtn g" id="idb">← Retour</button>`;
  const ddate=v=>v?v.split('-').reverse().join('/'):'';
  const scanCall=(side,img)=>gapi('idScan',{side,image:img,doc:S.doc});
  /* --- étape 0 : choix de la pièce --- */
  function r0(){c.innerHTML=`${bar(0)}${s.status==='rejected'?`<div class="gvx d"><b>Dossier précédent refusé</b><div class="gvm">${esc(s.note||'Photos illisibles : recommencez.')}</div></div>`:''}
<h2 style="margin:0 0 4px">Quelle pièce voulez-vous scanner ?</h2><p class="gvm" style="margin:0 0 6px">Scannez-la avec la caméra : votre nom et votre date de naissance sont lus automatiquement. La pièce doit être <b>valide</b> (non expirée), <b>originale</b> et bien lisible.</p>
${Object.keys(ID_DOCS).map(k=>`<button type="button" class="gvdoc ${S.doc===k?'on':''}" data-k="${k}"><span class="i">${ID_DOCS[k].i}</span><span><b>${ID_DOCS[k].n}</b><small>${ID_DOCS[k].s}</small></span></button>`).join('')}
<button class="gvbtn" id="idnx">Commencer le scan</button>`;
    c.querySelectorAll('.gvdoc').forEach(b=>b.onclick=()=>{S.doc=b.dataset.k;r0()});
    q('#idnx',c).onclick=()=>{if(!S.doc)return say('Choisissez le type de pièce.','bad');S.front='';S.back='';S.info=null;S.step=1;rScan('front')}}
  /* --- étape 1 : scan recto / verso --- */
  function rScan(side){const dd=ID_DOCS[S.doc],lab=side==='front'?(dd.back?'le recto (côté photo)':S.doc==='cip'?'votre CIP (le côté avec votre photo)':'la page avec votre photo'):'le verso';
    c.innerHTML=`${bar(1)}<h2 style="margin:0 0 4px">Scannez ${lab}</h2><div class="gvcam d" id="cm"><video id="cv" autoplay playsinline muted></video><div class="frm" id="cf"></div><div class="hint" id="ch">Ouverture de la caméra…</div></div>
<button class="gvbtn" id="cs" style="display:none">📸 Prendre la photo</button><button class="gvbtn g" id="cg">🖼️ Utiliser une photo de la galerie</button>
<ul class="gvtip"><li>Posez la pièce à plat sur un fond uni</li>${S.doc==='cip'?'<li>La carte doit remplir presque tout le cadre : approchez-vous, sans bouger</li><li>Sortez-la de sa pochette plastique si elle brille</li>':''}<li>Les 4 coins visibles, texte net, sans reflet</li><li class="no">Pas d’écran, de photocopie ni de photo coupée</li></ul>${nav()}`;
    const back=()=>{camStop();if(side==='back'){S.step=1;rScan('front')}else{S.step=0;r0()}};q('#idb',c).onclick=back;
    let busyScan=false,good=0;const hint=q('#ch',c),frm=q('#cf',c),vid=q('#cv',c),snap=async(img)=>{if(busyScan)return;busyScan=true;camStop();analyse(side,img)};
    q('#cg',c).onclick=async()=>{const d=await pickPhoto('');if(d)snap(d)};
    camStart(vid,'environment').then(()=>{q('#cs',c).style.display='';q('#cs',c).onclick=()=>snap(frameJpg(vid,1280,.82));hint.textContent='Placez la pièce dans le cadre';
      CAM.timer=setInterval(()=>{if(busyScan||!vid.videoWidth)return;const m=camMetrics(vid,vid.videoWidth,vid.videoHeight);
        if(m.lum<45){good=0;frm.classList.remove('go');hint.textContent='Trop sombre : approchez-vous d’une lumière';return}if(m.lum>245){good=0;frm.classList.remove('go');hint.textContent='Trop de lumière ou de reflet : inclinez la pièce';return}
        if(m.sharp<45){good=0;frm.classList.remove('go');hint.textContent='Image floue : rapprochez la pièce et ne bougez plus';return}
        good++;frm.classList.add('go');hint.textContent=good<3?'Ne bougez plus…':'Photo en cours…';if(good>=4)snap(frameJpg(vid,1280,.82))},300)})
      .catch(()=>{hint.textContent='Caméra indisponible : utilisez le bouton ci-dessous';q('#cs',c).style.display='';q('#cs',c).textContent='📷 Prendre la photo avec l’appareil';q('#cs',c).onclick=async()=>{const d=await pickPhoto('environment');if(d)snap(d)}})}
  async function analyse(side,img){const dd=ID_DOCS[S.doc];
    c.innerHTML=`${bar(1)}<div class="gvcam d"><img class="snap" src="${img}" alt=""></div><div class="gvx"><span class="gvspin"></span><b>Analyse de la pièce…</b><div class="gvm">Lecture du texte, contrôle de la netteté et de la validité. Quelques secondes.</div></div>`;
    let r;try{r=await scanCall(side,img)}catch(e){r={accepted:false,reason:e.message}}
    if(!r.accepted){c.innerHTML=`${bar(1)}<div class="gvcam d"><img class="snap" src="${img}" alt=""></div><div class="gvx d"><b>❌ Pièce refusée</b><p style="margin:6px 0 0">${esc(r.reason||'Photo non valide.')}</p></div><button class="gvbtn" id="rt">Reprendre la photo</button>${nav()}`;q('#rt',c).onclick=()=>rScan(side);q('#idb',c).onclick=()=>{if(side==='back'){S.step=1;rScan('front')}else{S.step=0;r0()}};return}
    if(side==='front'){S.front=img;S.info=r;if(r.doc&&ID_DOCS[r.doc]&&!(S.doc==='cip'&&r.doc==='cni'))S.doc=r.doc;S.manual=!!r.manual||!r.name||!r.birth}else{S.back=img}
    const d2=ID_DOCS[S.doc];
    if(side==='front'){
      c.innerHTML=`${bar(1)}<div class="gvcam d"><img class="snap" src="${img}" alt=""></div><div class="gvx ok"><b>✅ Pièce lue avec succès</b>${S.manual?`<p class="gvm" style="margin:6px 0">La lecture automatique est limitée : complétez ces informations comme sur la pièce.</p><span class="gvl">Nom et prénom</span><input id="mn" value="${esc(r.name||'')}" maxlength="80"><span class="gvl">Date de naissance</span><input id="mb" type="date" value="${esc(r.birth||'')}">`:`<div class="gvrow" style="margin-top:8px"><span>Nom</span><b>${esc(r.name)}</b><span>Né(e) le</span><b>${esc(ddate(r.birth))}</b>${r.expiry?`<span>Valable jusqu’au</span><b>${esc(ddate(r.expiry))}</b>`:''}</div><p class="gvm" style="margin:8px 0 0">Ces informations sont enregistrées automatiquement : vous n’avez rien à écrire.</p>`}</div><button class="gvbtn" id="idnx">${d2.back?'Continuer : scanner le verso':'Continuer : le selfie'}</button><button class="gvbtn g" id="rt">Reprendre la photo</button>`;
      q('#rt',c).onclick=()=>rScan('front');
      q('#idnx',c).onclick=()=>{if(S.manual){S.name=q('#mn',c).value.trim();S.birth=q('#mb',c).value;if(S.name.length<3||!/\s/.test(S.name))return say('Écrivez votre nom et prénom comme sur la pièce.','bad');if(!S.birth)return say('Indiquez votre date de naissance.','bad')}if(d2.back)rScan('back');else{S.step=2;rSelfie()}}
    }else{S.step=2;rSelfie()}}
  /* --- étape 2 : selfie vivant --- */
  async function rSelfie(){S.selfie='';S.turns=[];S.nonce='';
    c.innerHTML=`${bar(2)}<h2 style="margin:0 0 4px">Selfie de vérification</h2><div class="gvx"><span class="gvspin"></span><b>Préparation du contrôle…</b><div class="gvm">Chargement de la détection du visage (une seule fois, moins de 2 Mo).</div></div>${nav()}`;
    q('#idb',c).onclick=()=>{camStop();S.step=1;S.front?(ID_DOCS[S.doc].back?rScan('back'):r0()):r0()};
    let fa=null,ch=null;try{[fa,ch]=await Promise.all([loadFace(),gapi('idChallenge',{})])}catch(e){fa=null}
    if(!fa||!ch)return selfieFallback();
    S.nonce=ch.nonce;const order=ch.order;
    c.innerHTML=`${bar(2)}<h2 style="margin:0 0 2px">Selfie de vérification</h2><p class="gvm" style="margin:0">Regardez la caméra, puis suivez les instructions à l’écran.</p><div class="gvcam f" id="cm"><video id="cv" class="mir" autoplay playsinline muted></video><div class="ov" id="co"></div><div class="arr l" id="al" style="display:none">⬅</div><div class="arr r" id="ar" style="display:none">➡</div><div class="hint" id="ch">Ouverture de la caméra…</div></div><div class="gvm" id="cp" style="text-align:center">Étape 1 sur 3 : regardez droit devant</div>${nav()}`;
    q('#idb',c).onclick=()=>{camStop();S.step=1;ID_DOCS[S.doc].back?rScan('back'):r0()};
    const vid=q('#cv',c),hint=q('#ch',c),ov=q('#co',c),prog=q('#cp',c);
    try{await camStart(vid,'user')}catch(e){return selfieFallback()}
    let phase=0,hold=0,lastFace=Date.now(),t0=Date.now(),busy2=false,done=false;
    const opt=new fa.TinyFaceDetectorOptions({inputSize:224,scoreThreshold:.5});
    const say2=(t,go)=>{hint.textContent=t;ov.classList.toggle('go',!!go)};
    CAM.timer=setInterval(async()=>{if(busy2||done||!vid.videoWidth)return;busy2=true;try{
      if(Date.now()-t0>75000){done=true;camStop();c.innerHTML=`${bar(2)}<div class="gvx d"><b>Le contrôle a pris trop de temps</b><p class="gvm">Vérifiez que votre visage est bien éclairé et réessayez.</p></div><button class="gvbtn" id="rt">Réessayer</button>${nav()}`;q('#rt',c).onclick=rSelfie;q('#idb',c).onclick=()=>{S.step=1;r0()};return}
      const det=await fa.detectSingleFace(vid,opt).withFaceLandmarks(true);
      if(!det){hold=0;if(Date.now()-lastFace>2500)say2('Visage non détecté : placez-vous face à la lumière');return}lastFace=Date.now();
      const b=det.detection.box,vw=vid.videoWidth,rel=b.width/vw,off=(b.x+b.width/2)/vw-.5,p=det.landmarks.positions,r=(p[30].x-p[0].x)/(p[16].x-p[0].x),yaw=1-r; // yaw>0.5 : visage tourné vers la droite de l'écran (miroir)
      const ctr=Math.abs(yaw-.5)<.09;
      const cap=(max,q2)=>frameJpg(vid,max,q2);
      if(phase===0||phase===2){ // visage de face
        if(rel<.3){hold=0;say2('Rapprochez votre visage de la caméra');return}if(rel>.75){hold=0;say2('Éloignez un peu votre visage');return}if(Math.abs(off)>.14){hold=0;say2('Centrez votre visage dans l’ovale');return}if(!ctr){hold=0;say2('Regardez droit devant vous');return}
        hold++;say2('Parfait, ne bougez plus…',true);
        if(hold>=4){hold=0;
          if(phase===0){const img=cap(960,.85);hint.textContent='Contrôle du selfie…';let rr;try{rr=await scanCall('selfie',img)}catch(e){rr={accepted:false,reason:e.message}}
            if(!rr.accepted){done=true;camStop();c.innerHTML=`${bar(2)}<div class="gvx d"><b>❌ Selfie refusé</b><p style="margin:6px 0 0">${esc(rr.reason)}</p></div><button class="gvbtn" id="rt">Refaire le selfie</button>${nav()}`;q('#rt',c).onclick=rSelfie;q('#idb',c).onclick=()=>{S.step=1;r0()};return}
            S.selfie=img;phase=1;return}
          phase=3}
        return}
      const want=phase===1?order[0]:order[1],al=q('#al',c),ar=q('#ar',c);al.style.display=want==='left'?'':'none';ar.style.display=want==='right'?'':'none';
      if(phase===1||phase===3){prog.textContent='Étape '+(phase===1?2:3)+' sur 3 : tournez lentement la tête vers la '+(want==='left'?'gauche':'droite');
        const turned=want==='left'?yaw<.34:yaw>.66;if(!turned){hold=0;say2('Tournez lentement la tête vers la '+(want==='left'?'gauche ⬅':'droite ➡'));return}
        hold++;say2('Gardez cette position…',true);
        if(hold>=2){S.turns.push(cap(640,.75));hold=0;al.style.display=ar.style.display='none';
          if(phase===1){phase=2;prog.textContent='Étape 2 réussie : revenez face à la caméra'}else{done=true;camStop();rReview()}}}
    }catch(e){}finally{busy2=false}},220)}
  function selfieFallback(){camStop();S.nonce='';
    c.innerHTML=`${bar(2)}<h2 style="margin:0 0 4px">Selfie de vérification</h2><div class="gvx w">Le contrôle en direct n’est pas disponible sur cet appareil. Prenez un selfie net, de face, bien éclairé. Votre dossier sera examiné avec plus d’attention.</div><div class="gvfr" id="sp"></div><button class="gvbtn" id="p3">🤳 Prendre mon selfie</button>${nav()}`;
    q('#idb',c).onclick=()=>{S.step=1;r0()};
    q('#p3',c).onclick=async()=>{const d=await pickPhoto('user');if(!d)return;c.innerHTML=`${bar(2)}<div class="gvx"><span class="gvspin"></span><b>Contrôle du selfie…</b></div>`;let rr;try{rr=await scanCall('selfie',d)}catch(e){rr={accepted:false,reason:e.message}}
      if(!rr.accepted){c.innerHTML=`${bar(2)}<div class="gvx d"><b>❌ Selfie refusé</b><p style="margin:6px 0 0">${esc(rr.reason)}</p></div><button class="gvbtn" id="rt">Refaire le selfie</button>`;q('#rt',c).onclick=selfieFallback;return}S.selfie=d;S.turns=[];rReview()}}
  /* --- étape 3 : récapitulatif --- */
  function rReview(){camStop();S.step=3;const dd=ID_DOCS[S.doc],nm=S.manual?S.name:(S.info&&S.info.name),bd=S.manual?S.birth:(S.info&&S.info.birth),sm=(d,l)=>`<div class="gvsm"><img src="${d}" alt=""><div style="flex:1"><b>${l}</b></div></div>`;
    c.innerHTML=`${bar(3)}<h2 style="margin:0 0 4px">Tout est prêt</h2>
<div class="gvx ok"><div class="gvrow"><span>Nom</span><b>${esc(nm||'')}</b><span>Né(e) le</span><b>${esc(ddate(bd))}</b><span>Pièce</span><b>${esc(dd.n)}</b>${S.info&&S.info.expiry?`<span>Valable jusqu’au</span><b>${esc(ddate(S.info.expiry))}</b>`:''}</div></div>
${sm(S.front,dd.back?'Pièce · recto':S.doc==='cip'?'CIP · face photo':'Pièce · page photo')}${S.back?sm(S.back,'Pièce · verso'):''}${sm(S.selfie,'Selfie'+(S.turns.length?' · contrôle de vivacité réussi':''))}
<div class="gvx" style="font-size:.86rem">🔒 Vos photos sont vues uniquement par l’équipe de vérification Afreasy, jamais par le public ni par les vendeurs. Si le dossier est refusé, elles sont supprimées.</div>
<label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" id="ic" style="width:auto;margin-top:5px"><span class="gvm">Je confirme que ces documents sont les miens. J’accepte que Afreasy les utilise pour vérifier mon identité.</span></label>
<button class="gvbtn" id="isd">Envoyer mon dossier</button><button class="gvbtn g" id="rs">Recommencer le scan</button>`;
    q('#rs',c).onclick=()=>{S.step=0;r0()};
    q('#isd',c).onclick=function(){if(!q('#ic',c).checked){say('Cochez la case pour confirmer.','bad');return}
      busy(this,async()=>{const p={front:S.front,back:S.back||'',selfie:S.selfie,docType:S.doc};if(S.manual){p.name=S.name;p.birth=S.birth}if(S.nonce&&S.turns.length)p.live={nonce:S.nonce,turns:S.turns};
        const j=await gapi('idSubmit',p);MY=null;
        c.innerHTML=j.auto?`<div class="gvx ok" style="text-align:center"><div style="font-size:3rem">🛡️</div><h2 style="margin:4px 0">Identité vérifiée</h2><p class="gvm">Tous les contrôles automatiques sont réussis. Votre compte est maintenant vérifié.</p><button class="gvbtn" id="idc">Fermer</button></div>`:`<div class="gvx ok" style="text-align:center"><div style="font-size:3rem">✅</div><h2 style="margin:4px 0">Dossier envoyé</h2><p class="gvm">Les contrôles automatiques sont terminés. L’équipe fait la dernière vérification, en général en moins de 24 heures. Vous recevrez une notification.</p><button class="gvbtn" id="idc">Fermer</button></div>`;q('#idc',c).onclick=()=>w.close()})}}
  r0()}

/* ---------- aide : assistant + réclamations ---------- */
function openHelp(ref0){if(needLogin())return;
  const lk='border:0;background:none;color:var(--gp);font:inherit;font-weight:700;padding:8px 2px;cursor:pointer';
  const w=panel('Aide',`<div class="gvx" style="padding:0;overflow:hidden">
<div style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--gl)"><span id="hG" style="width:34px;height:34px;border-radius:11px;background:var(--gp);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;flex:none">A</span><span style="flex:1"><b id="hN" style="display:block;line-height:1.2">Assistant Afreasy</b><span class="gvm" id="hS" style="font-size:.78rem"><i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#2bb673;margin-right:5px"></i>En ligne</span></span></div>
<div class="gvch" id="hb" style="padding:12px 14px;min-height:120px;max-height:48vh;overflow-y:auto"></div>
<div id="he"></div>
<div id="hq" style="display:flex;gap:6px;overflow-x:auto;padding:2px 14px 10px;scrollbar-width:none"></div>
<div id="hp" style="padding:0 14px"></div>
<form id="hf" style="display:flex;gap:8px;padding:8px 10px;border-top:1px solid var(--gl);align-items:center"><button type="button" id="hc" aria-label="Joindre une capture d’écran" style="border:0;background:none;color:var(--gm);width:38px;height:38px;flex:none;cursor:pointer;padding:0"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21.4 11.1l-9.2 9.2a6 6 0 01-8.5-8.5l9.2-9.2a4 4 0 015.7 5.7l-9.2 9.2a2 2 0 01-2.8-2.8l8.5-8.5"/></svg></button><input id="ht" placeholder="Écrivez votre message" maxlength="400" style="margin:0;flex:1;border-radius:99px"><button class="gvbtn" aria-label="Envoyer" style="width:42px;height:42px;margin:0;padding:0;border-radius:50%;flex:none">➤</button></form></div>
<div style="display:flex;gap:18px;margin:2px 4px 0"><button type="button" id="hn" style="${lk}">Parler à l’équipe</button><button type="button" id="hm" style="${lk}">Mes réclamations</button></div><div id="hl" hidden></div>`);
  const bx=q('#hb',w);let ref=ref0||'',hist=[],wait=false,pend='',nq=0,tk0=0;
  const ASK=['Comment fonctionne la tontine ?','Quels sont les frais ?','Comment vendre un article ?'];
  const chipCss='flex:none;border:1px solid var(--gl);background:var(--gc);color:var(--gp);border-radius:99px;padding:7px 12px;font:inherit;font-size:.84rem;font-weight:600;cursor:pointer;white-space:nowrap';
  const add=(t,me)=>{hist.push({me:!!me,t});bx.insertAdjacentHTML('beforeend',`<div class="gvmsg ${me?'me':''}">${esc(t)}</div>`);bx.scrollTop=bx.scrollHeight};
  const chips=l0=>{const l=(l0||[]).filter(t=>!/r[ée]clamation/i.test(t)).slice(0,3);const h=q('#hq',w);h.innerHTML=l.map(t=>`<button type="button" style="${chipCss}">${esc(t)}</button>`).join('');h.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>ask(l[i]))};
  const prev=()=>{q('#hp',w).innerHTML=pend?`<div class="gvm" style="display:flex;align-items:center;gap:8px;margin:0 0 8px"><img src="${pend}" alt="" style="width:40px;height:40px;object-fit:cover;border-radius:8px"><span style="flex:1">Capture jointe</span><button type="button" id="hx" style="${lk};padding:4px">Retirer</button></div>`:'';const x=q('#hx',w);if(x)x.onclick=()=>{pend='';prev()}};
  q('#hc',w).onclick=async()=>{const f=await pickPhoto();if(f){pend=f;prev()}};
  const info=()=>({name:(typeof S!=='undefined'&&S&&S.me&&S.me.name)||(typeof ME!=='undefined'&&ME&&ME.shop&&ME.shop.name)||'',resume:hist.map(m=>(m.me?'Client : ':'Assistant : ')+m.t).join('\n')});
  /* ---- discussion en direct avec l’équipe, dans la même fenêtre ---- */
  let liveId=0,agent='',joined=false,seen={},poll=0,lastAt=Date.now(),sending=0;
  const sysLine=t=>{bx.insertAdjacentHTML('beforeend',`<div class="gvm" style="text-align:center;font-size:.8rem;margin:10px 0">${esc(t)}</div>`);bx.scrollTop=bx.scrollHeight};
  const head=(name,st,on)=>{q('#hN',w).textContent=name;q('#hS',w).innerHTML=`<i style="display:inline-block;width:7px;height:7px;border-radius:50%;background:${on?'#2bb673':'#d9a406'};margin-right:5px"></i>`+esc(st);q('#hG',w).textContent=name.charAt(0).toUpperCase()};
  const liveMsg=(t,me,who)=>{bx.insertAdjacentHTML('beforeend',`<div class="gvmsg ${me?'me':''}">${me?'':`<b style="display:block;font-size:.76rem;opacity:.7;margin-bottom:2px">${esc(who||agent)}</b>`}${esc(t)}</div>`);bx.scrollTop=bx.scrollHeight};
  const endLive=()=>{liveId=0;clearTimeout(poll);head('Assistant Afreasy','En ligne',1);q('#hc',w).style.display='';q('#hn',w).style.display='';q('#ht',w).placeholder='Écrivez votre message';chips(ASK)};
  let warned=0;const paint=j=>{agent=j.agent||agent;if(j.online===false&&!joined&&!warned&&liveId){warned=1;sysLine('Aucun conseiller n’est disponible pour le moment. Votre message est enregistré : la réponse arrivera aussi dans « Mes réclamations ».')}if(j.online&&!joined)warned=0;(j.msgs||[]).forEach(m=>{if(seen[m.id])return;seen[m.id]=1;if(m.w==='agent'&&!joined){joined=true;sysLine(agent+' a rejoint la discussion');head(agent,'En ligne',1)}liveMsg(m.t,m.w==='me',m.who)});
    if(j.status==='closed'&&liveId){sysLine('La discussion est terminée. Merci de votre patience.');endLive()}};
  const tick=async()=>{poll=0;if(!liveId||!document.body.contains(w))return;
    if(!document.hidden&&!sending){try{paint(await gapi('ticketThread',{id:liveId},true))}catch(e){}}
    if(liveId&&document.body.contains(w))poll=setTimeout(tick,Date.now()-lastAt<120000?3500:8000)};
  const goLive=async()=>{if(liveId){q('#ht',w).focus();return}
    const qs=hist.filter(m=>m.me).map(m=>m.t),tr=hist.map(m=>(m.me?'Client : ':'Assistant : ')+m.t).join('\n').slice(-950);
    const j=await gapi('ticketLive',{ref,subject:qs[0]||'demande d’aide',body:tr});
    if(j.unavailable){sysLine('Nos conseillers ne sont pas disponibles pour le moment.');esc2(true);return}
    liveId=j.id;agent=j.agent;joined=false;seen={};lastAt=Date.now();
    q('#he',w).innerHTML='';q('#hq',w).innerHTML='';q('#hc',w).style.display='none';q('#hn',w).style.display='none';q('#ht',w).placeholder='Écrivez à l’équipe';
    head('Équipe Afreasy','En attente d’un conseiller',0);
    if(!j.existing){sysLine('Votre conversation est transmise à l’équipe. Un conseiller va vous rejoindre ici dans quelques instants. Cette discussion peut être enregistrée pour améliorer le service.')}
    tick()};
  const sendLive=async t=>{if(sending)return;sending=1;lastAt=Date.now();liveMsg(t,1);
    try{const j=await gapi('ticketSay',{id:liveId,text:t});seen[j.note]=1}catch(e){sysLine('Message non envoyé : '+e.message);if(/termin/i.test(e.message))endLive()}finally{sending=0}};
  const team=()=>{const b=q('#hn',w);busy(b,goLive)};
  let escBusy=0;
  const esc2=async force=>{const h=q('#he',w);if(liveId||escBusy)return;if(h.firstChild&&!force)return;escBusy=1;
    let on=false;if(!force){try{on=!!(await gapi('ticketAvail',{},true)).live}catch(e){}}
    escBusy=0;if(liveId)return;
    const msg=async function(){busy(this,async()=>{const qs=hist.filter(m=>m.me).map(m=>m.t),sub='Aide : '+(qs[0]||'conversation').slice(0,60),body=hist.map(m=>(m.me?'Client : ':'Assistant : ')+m.t).join('\n').slice(-950);
      await gapi('ticketNew',{ref,subject:sub,body:body.length<10?body+' (conversation avec l’assistant)':body});say('Envoyé à l’équipe. Réponse dans « Mes réclamations ».','ok');q('#he',w).innerHTML='';if(w._reload)w._reload()})};
    h.innerHTML=on?`<div style="margin:2px 14px 10px;padding:12px;border-radius:14px;background:var(--gs,#eef6f2)"><b>Une personne peut vous aider</b><div class="gvm" style="margin:2px 0 10px">Discutez directement avec l’équipe Afreasy : elle voit votre conversation avec l’assistant.</div><button type="button" class="gvbtn" id="he2" style="margin:0" data-wait="Connexion à l’équipe…">Discuter avec l’équipe</button><button type="button" id="he1" style="${lk};display:block;margin:6px auto 0">Ou laisser un message</button></div>`
      :`<div style="margin:2px 14px 10px;padding:12px;border-radius:14px;background:var(--gs,#eef6f2)"><b>Nos conseillers ne sont pas disponibles</b><div class="gvm" style="margin:2px 0 10px">Laissez-nous un message avec cette conversation : un conseiller vous répond dès son retour, dans « Mes réclamations ».</div><button type="button" class="gvbtn" id="he1" style="margin:0">Laisser un message à l’équipe</button></div>`;
    q('#he1',w).onclick=msg;const b2=q('#he2',w);if(b2)b2.onclick=function(){busy(this,goLive)};bx.scrollTop=bx.scrollHeight};
  async function ask(t,im){if(wait)return;wait=true;add(im?(t?t+' · ':'')+'Capture jointe':t,1);nq++;const m=/\b(?:MKT|CRD|PAY|BST)-[A-Za-z0-9]{4,}\b/i.exec(t);if(m)ref=m[0].toUpperCase();
    q('#hq',w).innerHTML='';bx.insertAdjacentHTML('beforeend','<div class="gvmsg" id="hty" style="opacity:.6">…</div>');bx.scrollTop=bx.scrollHeight;
    try{const j=await gapi('assist',{q:t,ref,hist:hist.slice(-7,-1),img:im||'',n:nq},true);q('#hty',w).remove();add(j.reply);chips(j.suggest);if(nq>=5)esc2()}catch(e){const y=q('#hty',w);if(y)y.remove();add(e.message);chips(ASK)}finally{wait=false}}
  add('Bonjour, comment puis-je vous aider ? Vous pouvez aussi joindre une capture d’écran.');chips(ASK);
  q('#hf',w).onsubmit=e=>{e.preventDefault();const t=q('#ht',w).value.trim();if(liveId){if(t){q('#ht',w).value='';sendLive(t)}return}if(t||pend){q('#ht',w).value='';const im=pend;pend='';prev();ask(t,im)}};
  if(ref0)ask(ref0);
  q('#hn',w).onclick=team;
  q('#hm',w).onclick=()=>{const l=q('#hl',w);l.hidden=!l.hidden;if(!l.hidden)l.scrollIntoView({block:'nearest'})};
  const lt=async()=>{try{const j=await gapi('ticketMine',{},true),op=j.tickets.filter(t=>t.status!=='closed').length;q('#hm',w).textContent='Mes réclamations'+(j.tickets.length?' ('+j.tickets.length+')':'');q('#hl',w).innerHTML=j.tickets.length?j.tickets.map(t=>`<div class="gvx ${t.status==='closed'?'':'w'}"><b>${esc(t.subject)}</b> <span class="gvchip ${t.status==='closed'?'ok':'w'}">${t.status==='closed'?'Résolue':'En cours'}</span><div class="gvm">${fdt(t.created)}</div>${t.replies.map(r=>`<div class="gvmsg" style="max-width:100%;margin-top:6px"><b>Afreasy :</b> ${esc(r.body)}<small>${fdt(r.created)}</small></div>`).join('')}</div>`).join(''):'<div class="gvm" style="padding:6px 2px">Aucune réclamation.</div>';if(op&&q('#hl',w).hidden&&!tk0){tk0=1}}catch(e){q('#hl',w).innerHTML=`<div class="gvx d">${esc(e.message)}</div>`}};
  lt();w._reload=lt}
function newTicket(ref){const sh=sheet(`<h1>Ouvrir une réclamation</h1><p class="gvm">Une personne de l’équipe vous répond ici, dans « Aide et réclamations ».</p>
<label class="gvl">Code de l’achat (si vous l’avez)</label><input id="tr" value="${esc(ref||'')}" placeholder="MKT-…" autocapitalize="characters">
<label class="gvl">Sujet</label><input id="ts" maxlength="80" placeholder="Ex. Colis non reçu">
<label class="gvl">Que s’est-il passé ?</label><textarea id="tb" rows="4" maxlength="1000"></textarea>
<button class="gvbtn" id="tg">Envoyer</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
  q('#tg',sh).onclick=function(){busy(this,async()=>{await gapi('ticketNew',{ref:q('#tr',sh).value,subject:q('#ts',sh).value,body:q('#tb',sh).value});sh.remove();say('Réclamation envoyée. Nous vous répondons vite.','ok');const w=stack[stack.length-1];if(w&&w._reload)w._reload()})}}

/* ---------- avis après achat ---------- */
async function maybeConsent(){try{await boot()}catch(e){}if(!CFG||CFG.addwaAsked||CFG.addwa===undefined)return;
  await new Promise(done=>{const sh=sheet(`<h1>ADD WHATSAPP</h1><p class="gvm">Voulez-vous que votre numéro soit ajouté aux listes ADD WHATSAPP ? Des vendeurs vérifiés du Market pourront l’enregistrer dans leurs contacts, afin que vous voyiez leurs statuts WhatsApp (nouveautés, promotions). Seuls votre prénom et votre numéro sont partagés. Vous pouvez changer d’avis à tout moment dans Moi.</p><button class="gvbtn gold" id="aw1">Oui, j’accepte</button><button class="gvbtn g" id="aw0">Non merci</button>`);
    const go=on=>async()=>{try{await gapi('addwaSet',{on});CFG.addwa=on;CFG.addwaAsked=true;say(on?'Merci, votre numéro est ajouté.':'D’accord, votre numéro reste privé.','ok')}catch(e){say(e.message,'bad')}sh.remove();done()};
    q('#aw1',sh).onclick=go(true);q('#aw0',sh).onclick=go(false)})}
async function maybeSurvey(){if(!tk()||sessionStorage.getItem('gvsv'))return;sessionStorage.setItem('gvsv','1');await maybeConsent();
  let j;try{j=await gapi('surveyPending',{},true)}catch(e){return}if(!j.ask)return;
  let rec=null,hap=null,stars=0;
  const sh=sheet(`<h1>Votre avis compte 💚</h1><p class="gvm">Achat : ${esc(j.ask.title)}</p>
<span class="gvl">Avez-vous bien reçu votre précédent achat ?</span><div><button class="gvbtn g sm" data-r="1">Oui</button><button class="gvbtn g sm" data-r="0">Non</button></div>
<span class="gvl">Êtes-vous satisfait d’Afreasy ?</span><div><button class="gvbtn g sm" data-h="1">Oui</button><button class="gvbtn g sm" data-h="0">Pas vraiment</button></div>
<div id="gst" style="margin:6px 0">${[1,2,3,4,5].map(i=>`<button type="button" class="gvstar" data-s="${i}">★</button>`).join('')}</div>
<textarea id="gvcm" rows="2" maxlength="300" placeholder="Un commentaire (facultatif)"></textarea>
<button class="gvbtn" id="gvsd">Envoyer</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Plus tard</button>`);
  const sel=(attr,fn)=>sh.querySelectorAll('['+attr+']').forEach(b=>b.onclick=()=>{sh.querySelectorAll('['+attr+']').forEach(x=>x.classList.remove('gold'));b.classList.add('gold');fn(b.dataset[attr.slice(5)])});
  sel('data-r',v=>rec=v==='1');sel('data-h',v=>hap=v==='1');
  sh.querySelectorAll('.gvstar').forEach(b=>b.onclick=()=>{stars=Number(b.dataset.s);sh.querySelectorAll('.gvstar').forEach(x=>x.classList.toggle('on',Number(x.dataset.s)<=stars))});
  q('#gvsd',sh).onclick=function(){busy(this,async()=>{if(rec===null||hap===null||!stars){say('Répondez aux deux questions et choisissez vos étoiles.','bad');return}
    const r=await gapi('surveySend',{ref:j.ask.ref,received:rec,happy:hap,stars,comment:q('#gvcm',sh).value});sh.querySelector('div').innerHTML=`<div style="text-align:center;padding:20px"><div style="font-size:3rem">🙏</div><h1>Merci !</h1><p>${esc(r.message||'Merci pour votre avis.')}</p><button class="gvbtn" onclick="this.closest('.gvs').remove()">Fermer</button></div>`})}}

/* ---------- que voulez-vous faire ? (après l'inscription) ---------- */
function askUsage(done){
  const w=panel('Bienvenue sur Afreasy',`<p style="font-size:1.05rem">Que voulez-vous faire sur Afreasy ?</p><p class="gvm">Votre choix décide de votre page d’accueil. Vous pourrez toujours utiliser les deux.</p>
<div class="gvpick"><button data-u="buy_sell"><b>🛒 Acheter et vendre</b><span class="gvm">Afreasy Market : boutiques, achats à crédit, livraison</span></button>
<button data-u="save"><b>💰 Épargner</b><span class="gvm">Afreasy : mettez un peu d’argent de côté chaque jour</span></button>
<button data-u="both"><b>✨ Les deux</b><span class="gvm">Épargner et utiliser le Market</span></button></div>`,{noback:true});
  w.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>busy(b,async()=>{const u=b.dataset.u;await gapi('setUsage',{usage:u});try{localStorage.setItem('gvuse',u)}catch(e){}w._done();stack.length||(document.body.style.overflow='');try{history.back()}catch(e){}
    if(u==='buy_sell'){location.href='market.html'}else if(done)done(u)}))}

/* ---------- livraison : côté client ---------- */
const DST={open:['w','En attente d’un livreur'],accepted:['ok','Livreur en route vers le vendeur'],picked:['ok','Colis pris par le livreur'],enroute:['ok','Colis en route vers vous'],delivered:['ok','Livré'],cancelled:['d','Annulée']};
function delivRequest(order,after){
  const sh=sheet(`<h1>🛵 Demander un livreur</h1><p class="gvm">Un livreur vérifié (pièce d’identité + selfie) récupère votre colis chez le vendeur. <b>Vous payez le livreur à l’arrivée</b>, jamais à l’avance.</p>
<label class="gvl">Prix que vous proposez (F)</label><input id="do" type="number" inputmode="numeric" min="0" value="1000"><div class="gvm">Vous pouvez discuter du prix avec le livreur dans la messagerie, selon la distance.</div>
<label style="display:flex;gap:8px;align-items:flex-start;margin-top:8px"><input type="checkbox" id="dg" style="width:auto;margin-top:5px" checked><span class="gvm">Partager ma position actuelle pour que le livreur trouve l’adresse.</span></label>
<button class="gvbtn" id="dk">Demander un livreur</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
  q('#dk',sh).onclick=function(){busy(this,async()=>{let pos={};
    if(q('#dg',sh).checked&&navigator.geolocation){try{const p=await new Promise((ok,ko)=>navigator.geolocation.getCurrentPosition(ok,ko,{timeout:8000,maximumAge:60000}));pos={lat:p.coords.latitude,lng:p.coords.longitude}}catch(e){say('Position non disponible : la course sera créée sans position.')}}
    const j=await gapi('delivCreate',Object.assign({orderId:order.id,offer:Number(q('#do',sh).value)||0},pos));sh.remove();say('Course demandée. Les livreurs sont prévenus.','ok');delivTrack(j.id);if(after)after()})}}
function delivTrack(id){
  const w=panel('Suivi de la livraison','<div class="gvm">Chargement…</div>');let stop=false;
  async function load(){let d;try{d=await gapi('delivMine',{id},true)}catch(e){q('.gvc',w).innerHTML=`<div class="gvx d">${esc(e.message)}</div>`;stop=true;return}
    const s=DST[d.status]||['',d.status],live=['accepted','picked','enroute'].includes(d.status);
    q('.gvc',w).innerHTML=`<div class="gvx ${s[0]}"><b>${esc(d.title||'Livraison')}</b><div><span class="gvchip ${s[0]}">${esc(s[1])}</span></div>
<div class="gvm" style="margin-top:6px">Prix : ${d.price?`<b>${fF(d.price)}</b> (à payer au livreur à l’arrivée)`:`${fF(d.offer)} proposés`}</div></div>
${d.rider?`<div class="gvx"><b>🛵 ${esc(d.rider.name)}</b><div class="gvm">Livreur vérifié</div><a class="gvbtn g sm" href="tel:${esc(d.rider.phone)}">📞 Appeler</a>${d.thread?`<button class="gvbtn sm" id="dc">💬 Discuter / négocier</button>`:''}</div>`:''}
${d.loc?`<div class="gvx"><b>📍 Position du livreur</b><div class="gvm">${d.distKm!=null?`À environ <b>${d.distKm} km</b> de vous · `:''}mis à jour ${fhm(d.loc.at)}</div><a class="gvbtn g sm" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat=${d.loc.lat}&mlon=${d.loc.lng}#map=16/${d.loc.lat}/${d.loc.lng}">Voir sur la carte</a></div>`:''}
${live?`<div class="gvx w"><b>Code de remise</b><div class="gvcode">${esc(d.dropCode)}</div><div class="gvm">Donnez ce code au livreur <b>seulement quand vous avez reçu votre colis</b>, puis payez-le.</div></div>`:''}
${['open','accepted'].includes(d.status)?`<button class="gvbtn g" id="dx">Annuler la course</button>`:''}`;
    const c=q('#dc',w);if(c)c.onclick=()=>openChat(d.thread,'Livreur '+(d.rider?d.rider.name:''));
    const x=q('#dx',w);if(x)x.onclick=()=>busy(x,async()=>{if(!confirm('Annuler cette course ?'))return;await gapi('delivCancel',{id});say('Course annulée.','ok');load()});
    if(['delivered','cancelled'].includes(d.status))stop=true}
  load();w._timer=setInterval(()=>{if(!document.hidden&&!stop)load()},6000)}

/* ---------- livreur ---------- */
async function openRider(){if(needLogin())return;await boot();
  const w=panel('Espace livreur','<div class="gvm">Chargement…</div>');const c=q('.gvc',w);let me;
  try{me=(await gapi('riderMe',{},true)).rider}catch(e){c.innerHTML=`<div class="gvx d">${esc(e.message)}</div>`;return}
  if(!me||me.status==='rejected')return applyRider(w,me);
  if(me.status==='pending'){c.innerHTML='<div class="gvx w" style="text-align:center"><div style="font-size:2.6rem">⏳</div><b>Dossier en cours d’examen</b><p class="gvm">Vous serez prévenu dès que votre compte livreur est vérifié.</p></div>';return}
  if(me.status==='blocked'){try{localStorage.removeItem('gvRd')}catch(e){}c.innerHTML='<div class="gvx d"><b>Compte livreur suspendu</b><div class="gvm">Contactez l’assistance.</div></div>';return}
  try{localStorage.setItem('gvRd','1')}catch(e){}
  let watch=null,last=0,active=new Set();
  const track=()=>{if(!navigator.geolocation||watch!==null||!active.size)return;
    watch=navigator.geolocation.watchPosition(p=>{const n=Date.now();if(n-last<12000)return;last=n;active.forEach(id=>gapi('riderLoc',{id,lat:p.coords.latitude,lng:p.coords.longitude},true).catch(()=>{}))},()=>{say('Activez la localisation du téléphone pour être suivi pendant la course.','bad')},{enableHighAccuracy:true,maximumAge:5000});};
  const untrack=()=>{if(watch!==null){navigator.geolocation.clearWatch(watch);watch=null}};
  w._timer=null;const oldDone=w._done;w._done=()=>{untrack();oldDone()};
  async function load(){let j;try{j=await gapi('riderOpen',{},true)}catch(e){c.innerHTML=`<div class="gvx d">${esc(e.message)}</div>`;return}
    active=new Set(j.mine.map(m=>m.id));if(active.size)track();else untrack();
    c.innerHTML=`<div class="gvx ok"><span class="gvsh">✔ Livreur vérifié</span><div class="gvm" style="margin-top:6px">Zone : ${esc(me.zone||'')}. Le client vous remet les frais de livraison en espèces à la réception. Gardez l’application ouverte pendant une course : votre position n’est partagée que pendant la course.</div></div>
<h2>Mes courses en cours</h2>${j.mine.length?j.mine.map(m=>m.kind==='seller'?`<div class="gvx w"><b>📦 ${esc(m.title)}</b> <span class="gvchip">${esc((DST[m.status]||[0,m.status])[1])}</span><div class="gvm">📍 Retrait : ${esc(m.from_txt)}<br>🏁 Livraison : ${esc(m.to_txt)}<br>💵 ${m.fee>0?`À encaisser en espèces auprès du client : <b>${fF(m.fee)}</b>`:`Course payée par le vendeur : <b>${fF(m.price||m.offer)}</b>`}</div>
${m.sphone?`<a class="gvbtn g sm" href="tel:+${esc(String(m.sphone).replace(/\D/g,''))}">📞 Appeler le vendeur (adresse de la boutique)</a>`:''}
${m.status==='accepted'?`<button class="gvbtn sm" data-pk="${m.id}">Colis récupéré</button>`:`<button class="gvbtn sm" data-dl="${m.id}">Colis remis au client</button>`}</div>`:`<div class="gvx w"><b>${esc(m.title)}</b> <span class="gvchip">${esc((DST[m.status]||[0,m.status])[1])}</span><div class="gvm">De : ${esc(m.from_txt)}<br>Vers : ${esc(m.to_txt)}<br>Prix : <b>${fF(m.price||m.offer)}</b> (payé par le client à l’arrivée)</div>
${m.status==='accepted'?`<label class="gvl">Code de retrait donné par le vendeur</label><input data-pc="${m.id}" inputmode="numeric" maxlength="4" placeholder="4 chiffres"><button class="gvbtn sm" data-pk="${m.id}">Colis récupéré</button>`:`<label class="gvl">Code de remise donné par le client</label><input data-dc="${m.id}" inputmode="numeric" maxlength="4" placeholder="4 chiffres"><button class="gvbtn sm" data-dl="${m.id}">Colis remis</button>`}
<button class="gvbtn g sm" data-ch="${m.id}">💬 Client</button></div>`).join(''):'<div class="gvm">Aucune course en cours.</div>'}
<h2>Courses disponibles</h2>${j.open.length?j.open.map(m=>m.kind==='seller'?`<div class="gvx"><b>📦 ${esc(m.title)}</b><div class="gvm">📍 Retrait : ${esc(m.from_txt)}<br>🏁 Livraison : ${esc(m.to_txt)}<br>💵 ${m.fee>0?`À encaisser en espèces auprès du client : <b>${fF(m.fee)}</b>`:`Course payée par le vendeur : <b>${fF(m.offer)}</b>`} · ${fdt(m.created)}</div><button class="gvbtn sm" data-ac="${m.id}">Accepter la course</button></div>`:`<div class="gvx"><b>${esc(m.title)}</b><div class="gvm">De : ${esc(m.from_txt)}<br>Vers : ${esc(m.to_txt)}<br>Prix proposé : <b>${fF(m.offer)}</b> · ${fdt(m.created)}</div><button class="gvbtn sm" data-ac="${m.id}">Accepter</button><button class="gvbtn g sm" data-oc="${m.id}">💬 Négocier le prix</button></div>`).join(''):'<div class="gvm">Aucune course pour le moment. Cette page se met à jour toute seule.</div>'}`;
    const all=[...j.mine,...j.open];
    c.querySelectorAll('[data-ch],[data-oc]').forEach(b=>b.onclick=()=>{const m=all.find(x=>x.id==(b.dataset.ch||b.dataset.oc));if(m)openChat(m.thread,'Client')});
    c.querySelectorAll('[data-ac]').forEach(b=>b.onclick=()=>{const sh=sheet(`<h1>Accepter la course</h1><p class="gvm">Vous allez appeler le vendeur pour l’adresse de sa boutique, récupérer le colis, puis le remettre au client.</p><label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" id="rs" style="width:auto;margin-top:5px"><span>J’autorise le partage de ma position <b>pendant cette course uniquement</b>.</span></label><button class="gvbtn" id="rok">Accepter la course</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
      q('#rok',sh).onclick=function(){busy(this,async()=>{if(!q('#rs',sh).checked){say('Cochez l’autorisation pour accepter.','bad');return}await gapi('riderAccept',{id:Number(b.dataset.ac),share:true});sh.remove();say('Course acceptée.','ok');load()})}});
    c.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>busy(b,async()=>{const ci=q('[data-pc="'+b.dataset.pk+'"]',c);await gapi('riderPickup',{id:Number(b.dataset.pk),code:ci?ci.value:''});say('Retrait confirmé.','ok');load()}));
    c.querySelectorAll('[data-dl]').forEach(b=>b.onclick=()=>busy(b,async()=>{const ci=q('[data-dc="'+b.dataset.dl+'"]',c),r=await gapi('riderDeliver',{id:Number(b.dataset.dl),code:ci?ci.value:''});say(r.collect>0?'Livraison confirmée. Encaissez '+fF(r.collect)+' en espèces auprès du client.':'Livraison confirmée.','ok');load()}))}
  load();w._timer=setInterval(()=>{if(!document.hidden&&!stack.some(x=>x!==w&&x.classList.contains('gvp')&&x.parentNode)&&!document.querySelector('.gvs'))load()},9000)}
async function applyRider(w,me){const c=q('.gvc',w);
  let s;try{s=await gapi('idStatus',{},true)}catch(e){c.innerHTML=`<div class="gvx d">${esc(e.message)}</div>`;return}
  const ok=!!(s.verified||s.status==='approved'),pend=s.status==='pending';
  const bar=n=>`<div class="gvst">${['Identité','Candidature','Validation'].map((t,i)=>`<i data-n="${i+1}" class="${i<n?'ok':i===n?'on':''}">${t}</i>`).join('')}</div>`;
  const head=`${me&&me.status==='rejected'?`<div class="gvx d"><b>Dossier refusé</b><div class="gvm">${esc(me.note||'Vous pouvez refaire une candidature.')}</div></div>`:''}<div class="gvx"><b>🛵 Devenir livreur Afreasy</b><p class="gvm" style="margin:6px 0 0">Livrez les colis des clients du Market. Le client vous paie à l’arrivée ; vous pouvez discuter du prix avec lui selon la distance.</p></div>`;
  if(!ok){c.innerHTML=`${bar(0)}${head}${pend?`<div class="gvx w"><div style="text-align:center;font-size:2.2rem">⏳</div><h2 style="text-align:center;margin:4px 0">Identité en cours d’examen</h2><p class="gvm" style="text-align:center">Votre pièce et votre selfie sont examinés. Vous pourrez ensuite envoyer votre candidature.</p></div>`:`<div class="gvx"><b>Étape 1 : vérifier votre identité</b><p class="gvm" style="margin:6px 0 0">Comme pour les vendeurs : scannez votre pièce d’identité avec la caméra, puis faites un selfie vivant. Votre nom et votre date de naissance sont lus automatiquement. La pièce doit être valide et originale.</p></div><button class="gvbtn" id="rid">🪪 Vérifier mon identité</button>`}<button class="gvbtn g" id="rrf">Actualiser</button>`;
    const b=q('#rid',c);if(b)b.onclick=()=>GV.id();q('#rrf',c).onclick=()=>applyRider(w,me);return}
  c.innerHTML=`${bar(1)}${head}<div class="gvx ok"><b>✔ Identité vérifiée</b>${s.name?`<div class="gvm">Au nom de <b>${esc(s.name)}</b></div>`:''}</div>
<label class="gvl">Zone de livraison</label><input id="rz" maxlength="60" placeholder="Ex. Cotonou, Calavi, Porto-Novo">
<label class="gvl">Moyen de transport</label><select id="rv"><option>Moto</option><option>Vélo</option><option>Voiture</option><option>Tricycle</option></select>
<div class="gvx" style="font-size:.86rem">🔒 Votre pièce et votre selfie restent visibles uniquement par l’équipe Afreasy. Après votre candidature, l’équipe valide votre profil de livreur.</div><button class="gvbtn" id="rsd">Envoyer ma candidature</button>`;
  q('#rsd',c).onclick=function(){busy(this,async()=>{await gapi('riderApply',{zone:q('#rz',c).value,vehicle:q('#rv',c).value});say('Candidature envoyée. L’équipe vous répond vite.','ok');w.close()})}}

/* ---------- Compte de retrait unique (logos MTN / Moov / Celtiis), commun à l'Épargne et au Market ---------- */
const NETIMG={'MTN MoMo':'net-momo.png','Moov Money':'net-moov.png','Celtiis Cash':'net-celtiis.png'};
const netImg=(n,sz)=>NETIMG[n]?`<img src="${NETIMG[n]}" alt="" style="width:${sz||30}px;height:${sz||30}px;object-fit:contain;border-radius:8px;flex:none" onerror="this.remove()">`:'';
const WCOUNTRIES=['Bénin','Togo','Côte d’Ivoire','Burkina Faso','Niger','Mali','Sénégal','Guinée','Nigeria','Ghana','Cameroun','Gabon','Congo','RD Congo','Tchad','Mauritanie'];
const wcNets=c=>c==='Bénin'?['MTN MoMo','Moov Money','Celtiis Cash']:c==='Togo'?['Moov Money','T-Money']:['MTN MoMo','Moov Money','Orange Money','Wave'];
const wcNetBtns=(c,sel)=>wcNets(c).map(n=>`<button type="button" data-n="${esc(n)}" style="border:2px solid ${sel===n?'#0b5d4e':'#d5dedb'};background:${sel===n?'#e6f2ef':'#fff'};border-radius:14px;padding:9px 4px;display:grid;justify-items:center;gap:5px;font:inherit;font-size:.78rem;font-weight:700;cursor:pointer;color:inherit">${netImg(n,34)||'<span style="height:34px"></span>'}<span>${esc(n)}</span></button>`).join('');
const wcDt=t=>{try{return new Date(t).toLocaleString('fr-FR',Object.assign({day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'},tz))}catch(e){return''}};
const WACC={
  load:()=>gapi('wdAccount',{},true),
  box(j,done){
    const a=j.acc,p=j.pend,card='border:1px solid #d5dedb;border-radius:16px;background:#fff;padding:14px;margin:12px 0';
    let h=`<div style="${card}"><b>Compte de retrait</b>`;
    h+=a?`<div style="display:flex;align-items:center;gap:12px;margin:10px 0">${netImg(a.net,42)}<div style="min-width:0"><b>${esc(a.net)}</b> · ${esc(a.num)}<br><span class="mut">${esc(a.name)} · <span style="color:#0b7a4b;font-weight:700">approuvé ✓</span></span></div></div>`
      :`<p class="mut" style="margin:8px 0">Aucun compte de retrait approuvé. Enregistrez votre numéro Mobile Money : l’équipe Afreasy le vérifie avant votre premier retrait.</p>`;
    if(p)h+=`<div style="background:#fff8e6;border:1px solid #f0d58a;border-radius:12px;padding:10px;margin:8px 0;font-size:.88rem"><b>${p.first?'En cours de vérification':'Changement demandé'}</b><br>${netImg(p.net,22)} ${esc(p.net)} · ${esc(p.num)}<br><span class="mut">${p.first?'Il sera utilisé dès son approbation par l’équipe.':'Votre ancien compte reste utilisé. L’équipe Afreasy vérifie la demande à partir du '+esc(wcDt(p.readyAt))+'.'}</span><br><a href="#" onclick="WACC.cancel('${done}');return false" style="color:#b3261e;font-weight:700">Annuler la demande</a></div>`;
    if(j.holdUntil)h+=`<div style="background:#fdecea;border:1px solid #f1b5af;border-radius:12px;padding:10px;margin:8px 0;font-size:.88rem"><b>Retraits suspendus par sécurité</b><br><span class="mut">Votre mot de passe, PIN, e-mail ou numéro a changé : les retraits reprennent le ${esc(wcDt(j.holdUntil))}.</span></div>`;
    h+=`<div class="mut" style="font-size:.82rem;margin:6px 0 10px">Les retraits sont envoyés uniquement sur ce compte. Limite : ${fF(j.dayMax)} par 24 h. Un changement de numéro est vérifié par l’équipe après ${j.chgH} h.</div>`;
    h+=`<button style="width:100%;border:2px solid #0b5d4e;background:#fff;color:#0b5d4e;border-radius:999px;padding:11px;font:inherit;font-weight:700;cursor:pointer" onclick="WACC.open('${done}')">${a?'Changer de compte de retrait':'Enregistrer mon compte de retrait'}</button></div>`;return h},
  async cancel(done){if(!confirm('Annuler la demande de compte de retrait ?'))return;try{await gapi('wdAccountCancel',{});say('Demande annulée.','ok');if(window[done])window[done]()}catch(e){}},
  async open(done){let j;try{j=await WACC.load()}catch(e){return}
    if(j.holdUntil){say('Retraits suspendus jusqu’au '+wcDt(j.holdUntil)+' (sécurité).','bad');return}
    let country=(j.acc&&j.acc.country)||'Bénin',net='';
    const sh=sheet(`<h1>Compte de retrait</h1><p class="gvm">Vos retraits sont envoyés uniquement sur ce compte, après approbation par l’équipe Afreasy.${j.acc?` Un changement est vérifié après ${j.chgH} h : votre ancien compte reste utilisé en attendant.`:''}</p>
<label class="gvl">Pays</label><select id="wcc">${WCOUNTRIES.map(c=>`<option ${c===country?'selected':''}>${esc(c)}</option>`).join('')}</select>
<label class="gvl">Réseau Mobile Money</label><div id="wcn" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"></div>
<label class="gvl">Numéro Mobile Money (sans l’indicatif du pays)</label><input id="wcm" type="tel" inputmode="tel" autocomplete="off" placeholder="Ex. 01 97 00 00 00">
<label class="gvl">Nom du titulaire (comme sur le compte)</label><input id="wct" maxlength="60" autocomplete="off">
${j.pin?`<label class="gvl">Code PIN</label><input id="wcp" type="password" inputmode="numeric" maxlength="6" autocomplete="off">`:''}${j.otp?`<label class="gvl">Code Google Authenticator</label><input id="wco" inputmode="numeric" maxlength="6" autocomplete="off">`:''}
<button class="gvbtn" id="wcs">Envoyer pour approbation</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
    const draw=()=>{const z=q('#wcn',sh);z.style.gridTemplateColumns='repeat('+Math.min(3,wcNets(country).length)+',1fr)';z.innerHTML=wcNetBtns(country,net);z.querySelectorAll('button').forEach(b=>b.onclick=()=>{net=b.dataset.n;draw()})};draw();
    q('#wcc',sh).onchange=function(){country=this.value;net='';draw()};
    q('#wcs',sh).onclick=function(){busy(this,async()=>{
      if(!net){say('Choisissez votre réseau : MTN, Moov ou Celtiis.','bad');return}
      const r=await gapi('wdAccountSet',{country,network:net,number:q('#wcm',sh).value,name:q('#wct',sh).value,pin:(q('#wcp',sh)||{}).value||undefined,otp:(q('#wco',sh)||{}).value||undefined});
      sh.remove();say(r.first?'Compte envoyé : l’équipe Afreasy le vérifie.':'Demande envoyée : l’équipe la vérifie après '+j.chgH+' h.','ok');if(window[done])window[done]()})}}
};
window.WACC=WACC;

/* =====================================================================
   AFREASY MARKET — écrans ajoutés (uniquement sur market.html)
   ===================================================================== */
const IS_MK=(typeof pageSell==='function'&&typeof shell==='function');
if(IS_MK){
const $=s=>document.querySelector(s);
const OPT={labor:'Main-d’œuvre seulement',full:'Tout fourni'};

/* --- cartes d'annonces --- */
window.card=function(p){const d=pct(p),cp=p.creditPrice||p.price,md=p.credit?minDaily(cp):0,sv=p.type==='service',dc=p.type==='document';
  const pr=sv?(p.labor&&p.full?'dès '+F(Math.min(p.labor,p.full)):F(p.labor||p.full||p.price)):F(p.price);
  return `<div class="pc" onclick="go('p=${p.id}')"><div class="im" style="background-image:url('${esc(cover(p))}')">${d?`<span class="tag">-${d}%</span>`:''}${p.stock===0?'<span class="tag z">Épuisé</span>':dc?'<span class="tag o">📄 PDF</span>':sv?'<span class="tag o">Service</span>':p.cond==='occasion'?'<span class="tag o">Occasion</span>':''}</div>
<div class="bd"><div class="t">${esc(p.title)}</div><div class="pr">${pr}${p.old>p.price?`<s>${F(p.old)}</s>`:''}</div>${md?`<div class="cr">dès ${F(md)}/jour</div>`:''}${shipTag(p)}${p.shop?`<div class="sh">${esc(p.shop.name)}${p.shop.verified?' <span class="vb">✔</span>':''}</div>${shLoc(p.shop,1)||p.km!=null?`<div class="sh">${shLoc(p.shop,1)}${p.km!=null?(shLoc(p.shop,1)?' · ':'')+'<b>'+String(p.km).replace('.',',')+' km</b>':''}</div>`:''}`:''}</div></div>`};

/* --- barre du bas --- */
const NAVI={"home": "<path d=\"M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z\"/>", "cat": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/>", "sell": "<path d=\"M4 9l1.5-5h13L20 9\"/><path d=\"M4 9a2.65 2.65 0 005.3 0 2.65 2.65 0 005.4 0A2.65 2.65 0 0020 9\"/><path d=\"M5 12v8h14v-8\"/><path d=\"M10 20v-5h4v5\"/>", "msg": "<path d=\"M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z\"/>", "me": "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0116 0\"/>"};
window.nav=function(t){const a=(k,h,l,fn)=>`<a href="${h}" class="${t===k?'on':''}" onclick="${fn};return false"><i><svg viewBox="0 0 24 24" aria-hidden="true">${NAVI[k]}</svg></i>${l}</a>`;
  return `<nav class="nav">${a('home','?','Accueil',"go('')")}${a('cat','?s=','Explorer',"S.f.cat='';go('s=')")}${a('sell','?v=sell','Vendre',"go('v=sell')")}${a('msg','#','Messages',"GV.inbox()")}${a('me','?v=me','Moi',"go('v=me')")}</nav>`};

/* --- routes --- */
const routeOrig=window.route;
window.removeEventListener('popstate',routeOrig);
window.route=async function(){const p=new URLSearchParams(location.search);
  if(p.get('chat')){const th=p.get('chat'),wn=p.get('w')||'Messages';p.delete('chat');p.delete('w');const rest=p.toString();history.replaceState(null,'',location.pathname+(rest?'?'+rest:''));
    await window.route();if(!needLogin()){await boot();openChat(th,wn)}return}
  if(p.get('boost'))return pageBoost(p.get('boost'));
  if(p.get('chn'))return pageChan(p.get('chn'));
  if(p.get('adw'))return pageAdw(p.get('adw'));
  if(p.get('v')==='orders')return pageOrders();
  if(p.get('v')==='me')return pageMe();
  if(p.get('p'))return window.pageProduct(p.get('p'));
  return routeOrig()};
window.addEventListener('popstate',()=>window.route());

/* --- accueil : zone « Boosté » --- */
const homeOrig=window.pageHome;
window.pageHome=async function(){await homeOrig();
  try{const h=$('#hm');if(!h)return;
    const b=(HOME&&HOME.boosted)||[];
    if(b.length)h.insertAdjacentHTML('afterbegin',`<h2>🚀 Boosté <span class="gvchip w" style="font-size:.7rem">Annonces à la une</span></h2><div class="gvbx">${b.map(x=>`<div class="gvbc" onclick="go('p=${x.id}')"><span class="tg">🚀 Boosté</span><div class="im" style="background-image:url('${esc(imgU((x.photos||[])[0]||''))}')"></div><div class="bd"><b>${esc(x.title)}</b><div class="pr" style="font-weight:800">${F(x.price)}</div><div class="gvm" style="font-size:.75rem">${esc(x.shop)}${x.city?' · '+esc(x.city):''}</div></div></div>`).join('')}</div>`);
    const lg=h.querySelector('.leg');if(lg)lg.innerHTML='Afreasy Market';
  }catch(e){}
  maybeSurvey()};

/* --- fiche produit --- */
window.pageProduct=async function(id){R(shell(skel(2),''));await needCats();await boot();
  let j;try{j=await api('mkProduct',{id:Number(id)},true)}catch(e){R(shell(`<div class="empty"><i>😕</i>${esc(e.message)}<br><a href="?" onclick="go('');return false">Retour au Market</a></div>`,''));return}
  const p=j.product,s=j.shop,wa=s.whatsapp,url=pageUrl('p='+p.id),d=pct(p),out=p.stock===0,sv=p.type==='service',dc=p.type==='document';
  const cp=p.creditPrice||p.price,md=p.credit?minDaily(cp):0;
  S.pr={p,s};S.opt=sv?(p.full&&!p.labor?'full':p.labor?'labor':'full'):'';document.title=p.title+' · Afreasy Market';
  const msg=m=>`Bonjour ${s.name}, ${m}\n\n${p.title} — ${p.price?F(p.price):'prix à convenir'}\n${url}`;
  const lo=[];
  if(!dc&&(p.wa||sv))lo.push(`<a class="b wa" href="${esc(waLink(wa,msg(sv?'je suis intéressé(e) par votre service.':'je souhaite commander ce produit.')))}" target="_blank" rel="noopener">${sv?'Contacter sur WhatsApp':'Commander sur WhatsApp'}</a>`);
  if(p.cod&&!out)lo.push(`<a class="b wa" href="${esc(waLink(wa,msg('je souhaite commander avec paiement à la livraison.')))}" target="_blank" rel="noopener">Payer à la livraison (WhatsApp)</a>`);
  if(p.credit&&!out)lo.push(`<button class="b" onclick="buyCredit()">Acheter à crédit${md?'<small>dès '+F(md)+' par jour</small>':''}</button>`);
  S.mo=lo;
  const modes=[];
  if(lo.length)modes.push(lo.length===1?lo[0]:`<button class="b" onclick="modeSheet()">${p.credit&&!out&&(p.wa||p.cod||sv)?'WhatsApp ou à crédit':'WhatsApp'}</button>`);
  if(p.online&&!out)modes.push(`<button class="b gold" onclick="buyOnline()">${dc?'Acheter et télécharger':'Payer maintenant en ligne'}</button>`);
  const priceBlock=sv?`<div style="margin-top:4px">${p.labor?`<div class="gvx" style="margin:6px 0;display:flex;justify-content:space-between"><span><b>${OPT.labor}</b><br><span class="gvm">Vous apportez le tissu / les matériaux</span></span><b style="font-size:1.1rem;white-space:nowrap">${F(p.labor)}</b></div>`:''}${p.full?`<div class="gvx" style="margin:6px 0;display:flex;justify-content:space-between"><span><b>${OPT.full}</b><br><span class="gvm">Le vendeur fournit tout</span></span><b style="font-size:1.1rem;white-space:nowrap">${F(p.full)}</b></div>`:''}${p.delay?`<div class="mut">⏱ Délai : ${esc(p.delay)}</div>`:''}</div>`
    :`<div class="price">${F(p.price)}${p.old>p.price?`<s>${F(p.old)}</s> <span class="tag" style="position:static;display:inline-block;margin-left:6px">-${d}%</span>`:''}</div>`;
  R(`<div class="top"><button class="ib" onclick="history.length>1?history.back():go('')" aria-label="Retour">←</button><h1>${esc(p.title)}</h1><button class="ib" onclick="share(${esc(JSON.stringify(p.title))},${esc(JSON.stringify(url))},${esc(JSON.stringify(p.title+' — '+F(p.price)))})" aria-label="Partager">⤴</button></div>
<div class="gal" onscroll="dot(this)">${p.photos.map(x=>`<img src="${esc(imgU(x))}" alt="${esc(p.title)}" loading="lazy">`).join('')||'<img alt="">'}</div><div class="dots" id="dots">${p.photos.length>1?p.photos.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join(''):''}</div>
<div class="bx">${priceBlock}
<div class="mut">${esc(catName(p.cat))}${p.cond?' · '+(p.cond==='occasion'?'Occasion':'Neuf'):''}${dc?' · 📄 Document PDF, livré tout de suite après paiement':''}${p.stock>=0&&p.type==='produit'?' · '+(out?'<b style="color:var(--bad)">Épuisé</b>':p.stock<=5?'<b style="color:var(--bad)">Plus que '+p.stock+'</b>':p.stock+' en stock'):''}</div>
${shipInfo(p)}${md?`<div class="note ok" style="margin-top:10px"><b>À crédit : ${F(cp)}${cp>p.price?` <span class="mut">(comptant ${F(p.price)})</span>`:''}</b><div class="mut">Payez dès ${F(md)} par jour. Vous choisissez le montant par jour et la durée. Votre argent est gardé par Afreasy jusqu’à la livraison.</div></div>`:''}</div>
${p.descr?`<div class="bx"><b>Description</b><p style="white-space:pre-line;margin:.4em 0 0">${esc(p.descr)}</p></div>`:''}
<a class="bx" href="?b=${esc(s.slug)}" onclick="go('b=${esc(s.slug)}');return false" style="display:flex;gap:12px;align-items:center;color:var(--ink)"><div class="shc" style="width:56px"><div class="av" style="width:52px;height:52px;margin:0;${s.logo?`background-image:url('${esc(imgU(s.logo))}')`:''}">${s.logo?'':esc(s.name[0])}</div></div><div style="flex:1"><b>${esc(s.name)}${s.verified?' <span class="gvsh">🛡 Compte vérifié</span>':''}</b><div class="mut">${shLoc(s)||esc(s.city||'')} · Voir la boutique</div></div><span>›</span></a>
<div class="bx"><button class="g" style="width:100%" onclick="GV.chatShop(${s.id},${esc(JSON.stringify(s.name))},${p.id})">💬 Écrire au vendeur (message privé)</button></div>
<div class="bx"><b>Comment acheter ?</b><div class="mut" style="margin-top:4px">${p.credit?'• <b>À crédit</b> : vous cotisez chaque jour sur votre carte Afreasy, le vendeur livre quand la cotisation est complète.<br>':''}${p.cod?'• <b>À la livraison</b> : vous convenez avec le vendeur et payez à la réception.<br>':''}${!dc&&(p.wa||sv)?'💬 <b>WhatsApp</b> : vous discutez directement avec le vendeur.<br>':''}${p.online?'📲 <b>En ligne</b> : paiement Mobile Money sécurisé.':''}</div></div>
<div class="row"><button class="g sm" style="flex:1" onclick="report('product',${p.id})">⚠ Signaler cette annonce</button></div>
${j.related.length?`<h2>Vous aimerez aussi</h2><div class="hs">${j.related.map(card).join('')}</div>`:''}
<div class="bar"><div>${modes.length?modes.slice(0,2).join(''):'<button class="g" disabled>Indisponible</button>'}</div></div>
${modes.length>2?`<div class="bx" style="margin-bottom:90px"><b>Autres façons de commander</b>${modes.slice(2).join('')}</div>`:''}`)};
window.buyCredit=function(){const p=S.pr.p;location.href='index.html?credit='+p.id};
window.modeSheet=function(){const sh=document.createElement('div');sh.className='sheet';sh.innerHTML='<div><h1>Comment commander ?</h1>'+(S.mo||[]).join('')+'<button class="g" onclick="this.closest(\'.sheet\').remove()">Annuler</button></div>';document.body.appendChild(sh)};

const shipInfo=p=>p.type!=='produit'?'':p.ship&&p.ship.mode==='free'?'<div class="note ok" style="margin-top:10px">🚚 <b>Livraison gratuite</b> : le vendeur vous livre.</div>':p.ship&&p.ship.mode==='fixed'?`<div class="note" style="margin-top:10px">🚚 <b>Livraison : ${F(p.ship.fee)}</b> à payer en espèces au livreur, à la réception. Ce n’est pas inclus dans le paiement en ligne.</div>`:'<div class="mut" style="margin-top:8px">🚚 Livraison à convenir avec le vendeur.</div>';
/* --- commande en ligne (produit, service, document) --- */
window.buyOnline=function(){const {p,s}=S.pr;const sv=p.type==='service',dc=p.type==='document';
  if(dc&&needLogin())return;
  let qn=1,ci=0,opt=S.opt;const mx=Math.max(1,Math.min(10,(p.stock!=null&&p.stock>=0)?p.stock:10));
  const unit=()=>sv?(opt==='labor'?p.labor:p.full):p.price;
  const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div><h1>Votre commande</h1>
<div class="cart"><div class="ci" style="background-image:url('${esc(cover(p))}')"></div><div style="flex:1;min-width:0"><b>${esc(p.title)}</b><div class="mut">${esc(s.name)}</div></div></div>
${sv?`<div id="gvo">${p.labor?`<label class="gvopt ${opt==='labor'?'on':''}" data-o="labor"><input type="radio" name="o" ${opt==='labor'?'checked':''}><span><b>${OPT.labor}</b> · ${F(p.labor)}<br><span class="gvm">Vous apportez le tissu / les matériaux</span></span></label>`:''}${p.full?`<label class="gvopt ${opt==='full'?'on':''}" data-o="full"><input type="radio" name="o" ${opt==='full'?'checked':''}><span><b>${OPT.full}</b> · ${F(p.full)}<br><span class="gvm">Le vendeur fournit tout</span></span></label>`:''}</div>
${p.measures?`<label class="l">Vos mesures (le vendeur les demande)</label><textarea id="om" rows="3" maxlength="300" placeholder="Ex. Taille 40, poitrine 92, hanches 98, longueur 110…"></textarea>`:`<label class="l">Vos mesures ou précisions (facultatif)</label><textarea id="om" rows="2" maxlength="300"></textarea>`}`:''}
${!sv&&!dc?`<div class="qrow"><span>Quantité</span><div class="qty"><button type="button" id="qm" aria-label="Moins" disabled>−</button><b id="qv">1</b><button type="button" id="qp" aria-label="Plus"${mx<2?' disabled':''}>+</button></div></div>`:''}
${!sv&&!dc?`<div class="qrow"><span>🚚 Livraison</span><b>${p.ship&&p.ship.mode==='fixed'?F(p.ship.fee):p.ship&&p.ship.mode==='free'?'Gratuite':'À convenir avec le vendeur'}</b></div>${p.ship&&p.ship.mode==='fixed'?'<div class="mut" style="margin:-2px 0 8px">À payer en espèces au livreur, à la réception. Non incluse dans le paiement ci-dessous.</div>':''}`:''}
<div class="tot"><span>Total à payer en ligne</span><b id="qt">${F(unit())}</b></div>
${dc?'<div class="note ok">📄 Après le paiement, le lien de téléchargement apparaît dans « Mes achats » (valable 48 h).</div>':`<label class="l">Votre nom</label><input id="on" autocomplete="name" placeholder="Nom et prénom">
<label class="l">Téléphone (WhatsApp)</label><div class="phone"><button type="button" class="cob" id="cob"><span class="fl">${flag(CO[0][2])}</span> +${CO[0][1]} ▾</button><input id="op" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="Ex. : 01 97 00 00 00"></div>
<label class="l">${sv?'Adresse (facultatif)':'Adresse de livraison'}</label><textarea id="oa" rows="2" placeholder="Ville, quartier, repère"></textarea>
`}
<div class="note ok">🔒 <b>Votre argent est protégé par Afreasy.</b> Le vendeur ne peut le retirer qu’après la livraison. En cas de problème, vous êtes remboursé.</div>
<button class="b" id="ob">Continuer vers le paiement</button><button class="g" onclick="this.closest('.sheet').remove()">Annuler</button></div>`;
  document.body.appendChild(sh);
  const upd=()=>{if($('#qv'))$('#qv').textContent=qn;$('#qt').textContent=F(unit()*qn);if($('#qm')){$('#qm').disabled=qn<=1;$('#qp').disabled=qn>=mx}};
  if($('#qm')){$('#qm').onclick=()=>{if(qn>1){qn--;upd()}};$('#qp').onclick=()=>{if(qn<mx){qn++;upd()}}}
  sh.querySelectorAll('[data-o]').forEach(l=>l.onclick=()=>{opt=l.dataset.o;sh.querySelectorAll('[data-o]').forEach(x=>{x.classList.toggle('on',x===l);x.querySelector('input').checked=x===l});upd()});
  if($('#orc'))$('#orc').onchange=()=>{$('#orb').style.display=$('#orc').checked?'':'none'};
  if($('#cob'))$('#cob').onclick=()=>coPick(ci,i=>{ci=i;$('#cob').innerHTML=`<span class="fl">${flag(CO[i][2])}</span> +${CO[i][1]} ▾`});
  $('#ob').onclick=function(){B(this,async()=>{let phone='',name='';
    if(!dc){const c=CO[ci];let loc=String($('#op').value||'').replace(/\D/g,'');if(c[2]!=='BJ')loc=loc.replace(/^0/,'');
      if($('#on').value.trim().length<2){toast('Indiquez votre nom.','bad');return}if(loc.length<6){toast('Indiquez votre numéro de téléphone.','bad');return}phone='+'+c[1]+' '+loc;name=$('#on').value}
    if(sv&&p.measures&&String($('#om').value||'').trim().length<3){toast('Indiquez vos mesures.','bad');return}
    const rc=!dc&&$('#orc')&&$('#orc').checked;if(rc&&($('#orn').value.trim().length<2||String($('#orp').value||'').replace(/\D/g,'').length<8)){toast('Indiquez le nom et le téléphone (avec indicatif) du destinataire.','bad');return}
    const j=await api('mkOrderCreate',{productId:p.id,qty:qn,name,phone,address:$('#oa')?$('#oa').value:'',opt:sv?opt:undefined,measures:sv?$('#om').value:undefined,rName:rc?$('#orn').value:undefined,rPhone:rc?$('#orp').value:undefined});
    try{localStorage.setItem('mkLast',j.ref)}catch(e){}
    let t={};try{const r=await fetch(WK,{method:'POST',body:JSON.stringify({order_id:j.ref,nom:name||'Client',pays:dc?'BJ':CO[ci][2]})});t=await r.json().catch(()=>({}))}catch(e){toast('Le service de paiement ne répond pas.','bad');return}
    if(!t.checkout_url){toast(t.error||'Le paiement n’a pas pu démarrer.','bad');return}
    location.href=t.checkout_url})}};

/* --- suivi d'une commande en ligne : ajout du téléchargement --- */
const orderOrig=window.pageOrder;
window.pageOrder=async function(ref){await orderOrig(ref);
  try{const o=await api('mkOrderStatus',{ref},true),b=document.querySelector('.bx');if(!b)return;
    if(o.doc&&o.status==='delivered')b.insertAdjacentHTML('beforeend',`<button class="b gold" id="gvdl">📥 Télécharger mon document</button>`),$('#gvdl').onclick=function(){B(this,()=>GV.download(ref))};
    if(o.ship>0&&!['delivered','cancelled'].includes(o.status))b.insertAdjacentHTML('beforeend',`<div class="note"><b>🚚 Frais de livraison : ${F(o.ship)}</b><div class="mut">À remettre en espèces au livreur, à la réception de votre colis. Ils ne sont pas inclus dans votre paiement en ligne.</div></div>`);
    if(o.relay==='partner')b.insertAdjacentHTML('beforeend','<div class="note ok">🤝 <b>Livraison par un vendeur partenaire</b><div class="mut">Votre commande sera livrée par un vendeur partenaire certifié Afreasy, au même prix. La référence de votre commande ne change pas : gardez-la pour la suivre ici.</div></div>');
    if(o.relay==='search')b.insertAdjacentHTML('beforeend','<div class="note">⏳ <b>Le vendeur prépare votre commande</b><div class="mut">Il fait appel à un vendeur partenaire certifié Afreasy pour la livrer. Si personne ne peut la livrer sous 24 h, vous êtes remboursé.</div></div>');
    if(o.delivery&&o.delivery.status==='open')b.insertAdjacentHTML('beforeend','<div class="note">🛵 Un livreur Afreasy est demandé par le vendeur. Les livreurs vérifiés sont prévenus.</div>');
    if(o.delivery&&o.delivery.kind==='seller'&&['accepted','picked','enroute'].includes(o.delivery.status))b.insertAdjacentHTML('beforeend','<div class="note ok">🛵 Un livreur vérifié a pris votre colis en charge.</div>');
    if(o.delivery&&o.delivery.dropCode)b.insertAdjacentHTML('beforeend',`<div class="note ok"><b>Code de remise : <span style="font-size:1.2rem">${esc(o.delivery.dropCode)}</span></b><div class="mut">Donnez ce code au livreur seulement quand le colis est entre vos mains${o.recipName?' (ou entre celles de '+esc(o.recipName)+')':''}.</div></div>`);
    b.insertAdjacentHTML('beforeend',`<a class="g" href="?v=orders" onclick="go('v=orders');return false">Voir « Mes achats »</a>`)}catch(e){}};
async function download(ref){const j=await gapi('mkDocLink',{ref});window.open(j.url,'_blank')}

/* --- retour du paiement d'un boost --- */
async function pageBoost(ref){R(shell('<div class="empty"><i>⏳</i>Vérification du paiement du boost…</div>',''));
  for(let i=0;i<14;i++){try{await fetch(WK+'verifier',{method:'POST',body:JSON.stringify({order_id:ref})})}catch(e){}
    let b;try{b=await gapi('boostCheck',{ref},true)}catch(e){R(shell(`<div class="empty"><i>😕</i>${esc(e.message)}</div>`,''));return}
    if(b.status==='active'||b.status==='ended'||i===13){R(shell(`<div class="bx" style="margin-top:16px;text-align:center"><div style="font-size:3rem">${b.status==='active'?'🚀':'⏳'}</div><h1>${b.status==='active'?'Annonce boostée !':'Paiement en attente'}</h1><p>${b.status==='active'?`Votre annonce passe en tête du Market jusqu’au ${fdt(b.ends)}.`:'Le paiement n’est pas encore confirmé. S’il a été débité, le boost démarrera automatiquement dans quelques minutes.'}</p><a class="b" href="?v=sell" onclick="S.stab='bst';go('v=sell');return false">Retour à mon espace vendeur</a></div>`,''));return}
    await new Promise(r=>setTimeout(r,3000))}}


/* --- Canal WhatsApp : abonnement vendeur --- */
async function chanCard(box){if(!box)return;let c;try{c=await gapi('chanInfo',{},true)}catch(e){return}
  if(!c.open)return;
  box.innerHTML=`<div class="note" style="border-color:#25a244"><b>📣 Canal WhatsApp Afreasy — ${fF(c.price)} / an</b><div class="mut">Abonnez-vous : notre équipe relaie vos annonces chaque jour sur le canal WhatsApp suivi par les acheteurs. ${c.ends?'<br><b>Abonnement actif jusqu’au '+fdt(c.ends)+'.</b>':'Les acheteurs rejoignent gratuitement, en lecture seule.'}<br>Sans renouvellement dans les 3 jours après la fin, vous êtes retiré du groupe.</div>${c.url?`<a class="g sm" style="display:inline-block;margin-top:8px" href="${esc(c.url)}" target="_blank" rel="noopener">Rejoindre le canal</a> `:''}${c.ends&&Date.parse(c.ends)-Date.now()>30*864e5?'<div class="mut" style="margin-top:6px">Renouvellement possible 30 jours avant la fin.</div>':`<button class="b sm" style="margin:8px 0 0" id="chb">${c.ends?'Prolonger d’un an':'S’abonner'}</button>`}</div>`;
  const cb=q('#chb',box);if(cb)cb.onclick=()=>{if(!ME.uverified){say('L’abonnement est réservé aux vendeurs vérifiés.','bad');GV.id();return}
    const sh=sheet(`<h1>Canal WhatsApp Afreasy</h1><p class="gvm">${fF(c.price)} pour ${c.days} jours. Chaque jour, une de vos annonces actives est relayée par notre équipe sur le canal (publication manuelle, pas de promesse de ventes). Paiement par Mobile Money.</p><button class="gvbtn gold" id="chk" data-wait="Ouverture du paiement…">Payer ${fF(c.price)}</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
    q('#chk',sh).onclick=function(){busy(this,async()=>{const slow=setTimeout(()=>say('Connexion lente… le paiement s’ouvre, patientez sans toucher à nouveau.'),7000);try{const r=await gapi('chanStart',{});
      let t={};try{const res=await fetch(WK,{method:'POST',body:JSON.stringify({order_id:r.ref,nom:ME.shop.name,pays:'BJ'})});t=await res.json().catch(()=>({}))}catch(e){say('Le service de paiement ne répond pas.','bad');return}
      if(!t.checkout_url){say(t.error||'Le paiement n’a pas pu démarrer. Réessayez dans un instant.','bad');return}location.href=t.checkout_url}finally{clearTimeout(slow)}})}}}
async function pageChan(ref){R(shell('<div class="empty"><i>⏳</i>Vérification du paiement de l’abonnement…</div>',''));
  for(let i=0;i<14;i++){try{await fetch(WK+'verifier',{method:'POST',body:JSON.stringify({order_id:ref})})}catch(e){}
    let b;try{b=await gapi('chanCheck',{ref},true)}catch(e){R(shell(`<div class="empty"><i>😕</i>${esc(e.message)}</div>`,''));return}
    if(b.status==='active'||i===13){R(shell(`<div class="bx" style="margin-top:16px;text-align:center"><div style="font-size:3rem">${b.status==='active'?'📣':'⏳'}</div><h1>${b.status==='active'?'Abonnement activé !':'Paiement en attente'}</h1><p>${b.status==='active'?`Vos annonces seront relayées chaque jour sur le canal WhatsApp Afreasy jusqu’au ${fdt(b.ends)}.`:'Le paiement n’est pas encore confirmé. S’il a été débité, l’abonnement s’activera automatiquement dans quelques minutes.'}</p><a class="b" href="?v=sell" onclick="S.stab='bst';go('v=sell');return false">Retour à mon espace vendeur</a></div>`,''));return}
    await new Promise(r=>setTimeout(r,3000))}}


/* --- ADD WHATSAPP : fichiers de contacts (clients qui ont accepté) --- */
async function addwaDl(ref){try{const j=await gapi('addwaFile',{ref});const b=new Blob([j.vcf],{type:'text/vcard'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=j.name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);say('Fichier téléchargé : ouvrez-le pour enregistrer les '+j.n+' contacts.','ok')}catch(e){say(e.message,'bad')}}
async function addwaCard(box){if(!box)return;let c;try{c=await gapi('addwaInfo',{},true)}catch(e){return}if(!c.open)return;
  box.innerHTML=`<div class="note" style="border-color:#c9a227"><b>📇 ADD WHATSAPP — ${fF(c.price)} les ${c.size} contacts</b><div class="mut">Recevez un fichier de contacts de clients qui ont accepté d’être ajoutés. Enregistrés dans votre téléphone et votre Gmail, ils verront vos statuts WhatsApp. Chaque achat donne de nouveaux numéros, jamais les mêmes. ${c.avail?'<b>'+c.avail+'</b> nouveau(x) contact(s) disponible(s).':'Aucun nouveau contact pour le moment.'}</div>${c.avail?`<button class="b sm" style="margin:8px 0 0" id="awb">Acheter ${c.n} contacts · ${fF(c.amount)}</button>`:''}${c.orders.length?`<div style="margin-top:10px">${c.orders.map(o=>`<div class="mut" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 0"><span>${fdt(o.created)} · ${o.n} contacts</span><button class="g sm" data-aw="${esc(o.ref)}">Télécharger</button></div>`).join('')}</div>`:''}</div>`;
  box.querySelectorAll('[data-aw]').forEach(b=>b.onclick=()=>addwaDl(b.dataset.aw));
  const ab=q('#awb',box);if(ab)ab.onclick=()=>{if(!ME.uverified){say('ADD WHATSAPP est réservé aux vendeurs vérifiés.','bad');GV.id();return}
    const sh=sheet(`<h1>ADD WHATSAPP</h1><p class="gvm">${c.n} contacts pour ${fF(c.amount)}. Après le paiement, téléchargez le fichier et ouvrez-le sur votre téléphone pour enregistrer les contacts. Utilisez-les pour partager vos statuts, pas pour envoyer des messages en masse. Paiement par Mobile Money.</p><button class="gvbtn gold" id="awk" data-wait="Ouverture du paiement…">Payer ${fF(c.amount)}</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
    q('#awk',sh).onclick=function(){busy(this,async()=>{const slow=setTimeout(()=>say('Connexion lente… le paiement s’ouvre, patientez sans toucher à nouveau.'),7000);try{const r=await gapi('addwaStart',{});
      let t={};try{const res=await fetch(WK,{method:'POST',body:JSON.stringify({order_id:r.ref,nom:ME.shop.name,pays:'BJ'})});t=await res.json().catch(()=>({}))}catch(e){say('Le service de paiement ne répond pas.','bad');return}
      if(!t.checkout_url){say(t.error||'Le paiement n’a pas pu démarrer. Réessayez dans un instant.','bad');return}location.href=t.checkout_url}finally{clearTimeout(slow)}})}}}
async function pageAdw(ref){R(shell('<div class="empty"><i>⏳</i>Vérification du paiement…</div>',''));
  for(let i=0;i<14;i++){try{await fetch(WK+'verifier',{method:'POST',body:JSON.stringify({order_id:ref})})}catch(e){}
    let b;try{b=await gapi('addwaCheck',{ref},true)}catch(e){R(shell(`<div class="empty"><i>😕</i>${esc(e.message)}</div>`,''));return}
    if(b.status==='paid'||i===13){R(shell(`<div class="bx" style="margin-top:16px;text-align:center"><div style="font-size:3rem">${b.status==='paid'?'📇':'⏳'}</div><h1>${b.status==='paid'?'Votre fichier est prêt !':'Paiement en attente'}</h1><p>${b.status==='paid'?`${b.n} contacts à enregistrer dans votre téléphone.`:'Le paiement n’est pas encore confirmé. S’il a été débité, le fichier sera disponible automatiquement dans quelques minutes.'}</p>${b.status==='paid'?`<button class="b" id="awd">Télécharger le fichier</button>`:''}<a class="b" style="margin-top:8px;display:inline-block" href="?v=sell" onclick="S.stab='bst';go('v=sell');return false">Retour à mon espace vendeur</a></div>`,''));const d=q('#awd');if(d)d.onclick=()=>addwaDl(ref);return}
    await new Promise(r=>setTimeout(r,3000))}}

/* --- Mes achats --- */
const OS={saving:['w','Cotisation en cours'],ready:['ok','Prêt à livrer'],paid:['ok','Payée · en préparation'],delivered:['ok','Livrée'],dispute:['d','Problème signalé']};
async function pageOrders(){document.title='Mes achats · Afreasy Market';
  if(!tk()){R(shell(`<div class="bx" style="margin-top:16px"><h1>Mes achats</h1><p>Connectez-vous pour retrouver vos achats.</p><a class="b" href="index.html">Se connecter</a></div>`,'me'));return}
  R(shell('<div id="mo">'+skel(2)+'</div>','me'));await boot();
  try{const j=await gapi('mkMyOrders',{},true);window._ord=j.orders;
    $('#mo').innerHTML=`<h2 style="margin-top:14px">Mes achats</h2>${j.orders.length?j.orders.map((o,i)=>{const st=OS[o.status]||['',o.status];
      return `<div class="bx"><div class="row" style="align-items:center"><b style="flex:3">${esc(o.title)}</b><span class="st ${st[0]}" style="flex:none">${st[1]}</span></div><div class="mut">${esc(o.shop)} · ${F(o.total)} · ${fdt(o.created)}<br>Code : <b>${esc(o.ref)}</b>${o.relay==='partner'?'<br>🤝 Livré par un vendeur partenaire certifié Afreasy':o.relay==='search'?'<br>⏳ Le vendeur fait appel à un partenaire certifié pour vous livrer':''}</div>
<div style="margin-top:6px">${o.doc&&o.status==='delivered'?`<button class="b sm" onclick="B(this,()=>GV.download('${esc(o.ref)}'))">Télécharger</button>`:''}${o.kind==='credit'?`<a class="g sm" href="index.html">Ma cotisation</a>`:''}
${j.deliveryOn&&!o.doc&&['paid','ready'].includes(o.status)?(o.delivery&&o.delivery.status!=='cancelled'?`<button class="g sm" onclick="GV.track(${o.delivery.id})">🛵 Suivre la livraison</button>`:`<button class="g sm" onclick="GV.deliv(window._ord[${i}],()=>pageOrders())">🛵 Demander un livreur</button>`):''}
<button class="g sm" onclick="GV.chat(${esc(JSON.stringify(o.thread))},${esc(JSON.stringify(o.shop))})">💬 Vendeur</button><button class="g sm" onclick="GV.help(${esc(JSON.stringify(o.ref))})">⚠ Un problème ?</button></div></div>`}).join(''):'<div class="empty"><i>🧾</i>Aucun achat pour le moment.<br><a href="?" onclick="go(\'\');return false">Découvrir le Market</a></div>'}`}
  catch(e){$('#mo').innerHTML=`<div class="empty"><i>📡</i>${esc(e.message)}</div>`}
  maybeSurvey()}

/* --- Moi --- */
async function pageMe(){document.title='Mon compte · Afreasy Market';
  if(!tk()){R(shell(`<div class="bx" style="margin-top:16px"><h1>Mon compte</h1><p>Connectez-vous pour acheter, vendre et suivre vos commandes.</p><a class="b" href="index.html">Se connecter ou créer un compte</a></div>`,'me'));return}
  R(shell('<div id="mm">'+skel(1)+'</div>','me'));await boot();const u=await myUser();try{if(u&&u.rider)localStorage.setItem('gvRd',u.rider==='approved'?'1':'')}catch(e){}
  const row=(i,t,sub,fn)=>`<button class="bx" style="display:flex;width:100%;text-align:left;gap:12px;align-items:center;border:0;font:inherit;color:inherit;cursor:pointer" onclick="${fn}"><span style="font-size:1.5rem">${i}</span><span style="flex:1"><b>${t}</b><br><span class="mut">${sub}</span></span><span>›</span></button>`;
  const vf=u&&u.verified;
  $('#mm').innerHTML=`<div class="bx" style="margin-top:14px"><b style="font-size:1.1rem">${esc(u?u.name:'')}</b> ${vf?'<span class="gvsh">🛡 Compte vérifié</span>':''}<div class="mut">${esc(u?u.phone:'')}</div></div>
${u&&u.shop?row('💰','Mon solde vendeur','Disponible, en attente, retraits',"S.stab='wal';go('v=sell')"):''}${row('🧾','Mes achats','Suivi, téléchargements, livraison',"go('v=orders')")}${row('💬','Mes messages','Vendeurs, clients et livreurs',"GV.inbox()")}
${row(vf?'🛡️':'🪪',vf?'Compte vérifié':'Vérifier mon identité',vf?'Retraits et boost débloqués':'Pour retirer l’argent de vos ventes et booster',"GV.id()")}
${row('🆘','Aide et réclamations','Assistant, réclamation, réponses de l’équipe',"GV.help()")}
${CFG&&CFG.cfg&&CFG.cfg.delivery?row('🛵',u&&u.rider==='approved'?'Espace livreur':'Devenir livreur','Livrez des colis et gagnez de l’argent',"GV.rider()"):''}
<button class="bx" id="gmu" style="display:flex;width:100%;text-align:left;gap:12px;align-items:center;border:0;font:inherit;color:inherit;cursor:pointer"><span style="font-size:1.5rem">🔔</span><span style="flex:1"><b>Annonces boostées</b><br><span class="mut" id="gmt">${(CFG&&CFG.muted)?'Désactivées : touchez pour les réactiver':'Activées : touchez pour les couper'}</span></span></button>
<button class="bx" id="gwa" style="display:flex;width:100%;text-align:left;gap:12px;align-items:center;border:0;font:inherit;color:inherit;cursor:pointer"><span style="font-size:1.5rem">📇</span><span style="flex:1"><b>ADD WHATSAPP</b><br><span class="mut" id="gwt">${(CFG&&CFG.addwa)?'Mon numéro est dans les listes : touchez pour le retirer':'Mon numéro reste privé : touchez pour l’ajouter aux listes'}</span></span></button>
${row('💰','Épargne Afreasy','Votre cotisation quotidienne',"location.href='index.html'")}
${row('🔄','Mettre à jour l’application','Récupérer la dernière version',"appUpdate(this)")}`;
  $('#gwa').onclick=async()=>{try{const on=!(CFG&&CFG.addwa);await gapi('addwaSet',{on});CFG.addwa=on;CFG.addwaAsked=true;$('#gwt').textContent=on?'Mon numéro est dans les listes : touchez pour le retirer':'Mon numéro reste privé : touchez pour l’ajouter aux listes';say(on?'Votre numéro est ajouté aux listes ADD WHATSAPP.':'Votre numéro est retiré des prochains fichiers.','ok')}catch(e){say(e.message,'bad')}};
  $('#gmu').onclick=async()=>{const on=!(CFG&&CFG.muted);await gapi('boostMute',{on});CFG.muted=on;$('#gmt').textContent=on?'Désactivées : touchez pour les réactiver':'Activées : touchez pour les couper';say(on?'Vous ne recevrez plus d’annonces boostées.':'Annonces boostées réactivées.','ok')};
  maybeSurvey()}

/* --- espace vendeur --- */
const WLK={sale:'Vente',withdraw:'Retrait',refund:'Retrait refusé',reversal:'Vente annulée',credit:'Vente à crédit',adjust:'Ajustement'};
const WST={pending:['w','En cours'],paid:['ok','Envoyé'],rejected:['d','Refusé']};
const dashOrig=window.dash;
window.dash=function(tab){tab=tab||S.stab||'prod';S.stab=tab;
  if(!['wal','sav','bst','rel'].includes(tab)){dashOrig(tab);if(!$('#sl'))return;decorate();if(tab==='ord'){tidyOrders();ordExtras()}return}
  const s=ME.shop;if(!$('#sl'))R(shell('<div id="sl"></div>','sell'));
  $('#sl').innerHTML=`<div id="gvh"></div><div class="flt" id="gvt"></div><div id="gvb">${skel(1)}</div>`;decorate(true);
  const f=tab==='wal'?walletTab:tab==='sav'?saversTab:tab==='rel'?relayTab:boostTab;f($('#gvb')).catch(e=>{$('#gvb').innerHTML=`<div class="empty"><i>😕</i>${esc(e.message)}</div>`})};
/* Barre du bas du vendeur : une seule rangée. « Commandes » prend la place de « Messages » ; les autres rubriques sont dans la même rangée, visibles en tirant à gauche */
const NAVORD='<path d="M7 3h10a2 2 0 012 2v16l-3-2-2 2-2-2-2 2-2-2-3 2V5a2 2 0 012-2z"/><path d="M9 8h6M9 12h6"/>';
const NVX=[['prod','Annonces','<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'],
 ['bst','Boost','<path d="M12 3l6 7h-4v8h-4v-8H6z"/><path d="M8 21h8"/>'],
 ['sav','Clients crédit','<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0"/><path d="M16 5a3.5 3.5 0 010 7M18 20a6.5 6.5 0 00-3-5.5"/>'],
 ['wal','Solde','<path d="M3 7a2 2 0 012-2h13v3"/><path d="M3 7v11a2 2 0 002 2h14a1 1 0 001-1v-9a1 1 0 00-1-1H5a2 2 0 01-2-2z"/><circle cx="16.5" cy="14.5" r="1.2"/>'],
 ['rel','Relais','<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 013-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 01-3 3H3"/>'],
 ['msg','Messages','<path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z"/>']];
let NVSL=0,NVHINT=0;
function sellGo(t){if(t==='msg'){GV.inbox();return}
  if(document.getElementById('sl')&&typeof ME!=='undefined'&&ME&&ME.shop){dash(t);return}
  S.stab=t;go('v=sell')}
window.sellGo=sellGo;
function nudge(nv){let hs=0;try{hs=sessionStorage.getItem('gvhint')}catch(e){}
  if(hs||NVSL>14)return;try{sessionStorage.setItem('gvhint','1')}catch(e){}
  setTimeout(()=>{if(!nv.isConnected||nv.scrollLeft>14)return;let stop=0;const t0=performance.now(),D=1400,X=Math.min(110,nv.scrollWidth-nv.clientWidth);
    const off=()=>{stop=1};nv.addEventListener('touchstart',off,{once:true,passive:true});NVHINT=1;
    const st=t=>{if(stop||!nv.isConnected){NVHINT=0;return}const p=Math.min(1,(t-t0)/D);nv.scrollLeft=Math.round(X*Math.sin(Math.PI*p));if(p<1)requestAnimationFrame(st);else{nv.scrollLeft=0;NVSL=0;NVHINT=0}};
    requestAnimationFrame(st)},900)}
/* Barre du bas du vendeur, sur toutes les pages du Market : « Commandes » prend la place de « Messages » ; Annonces, Boost, Clients crédit, Solde, Relais et Messages sont dans la même rangée (on tire à gauche) */
function sellBar(tab){const nv=document.querySelector('.nav');if(!nv)return;
  const isSell=typeof ME!=='undefined'&&ME&&ME.shop;let c=null;try{c=bRead()}catch(e){}
  if(!isSell&&!(c&&c.s))return;
  const labels=[...nv.querySelectorAll('a')].map(a=>a.textContent);if(!labels.some(x=>/Explorer/.test(x))||!labels.some(x=>/Vendre/.test(x)))return;
  let late=0;if(isSell){late=ME.orders.filter(o=>o.status==='ready'||o.status==='paid').length;try{localStorage.setItem('gvlate',String(late))}catch(e){}}else{try{late=+localStorage.getItem('gvlate')||0}catch(e){}}
  nv.classList.add('gvsn');
  const as=[...nv.querySelectorAll('a:not(.gvnx)')],m=as.find(a=>/Messages|Commandes/.test(a.textContent));
  if(m){m.className=tab==='ord'?'on':'';m.setAttribute('href','?v=sell');m.setAttribute('onclick',"sellGo('ord');return false");m.innerHTML='<i><svg viewBox="0 0 24 24" aria-hidden="true">'+NAVORD+'</svg>'+(late?'<b class="gvbd">'+late+'</b>':'')+'</i>Commandes'}
  if(tab){const v=as.find(a=>/Vendre/.test(a.textContent));if(v)v.className=tab==='ord'?'':'on'}
  nv.querySelectorAll('a.gvnx').forEach(x=>x.remove());
  NVX.forEach(e=>{const a=document.createElement('a');a.className='gvnx'+(tab===e[0]?' on':'');a.href='#';a.setAttribute('onclick',"sellGo('"+e[0]+"');return false");
    const n=e[0]==='rel'&&isSell&&ME.offersN?'<b class="gvbd">'+ME.offersN+'</b>':'';a.innerHTML='<i><svg viewBox="0 0 24 24" aria-hidden="true">'+e[2]+'</svg>'+n+'</i>'+e[1];nv.appendChild(a)});
  nv.scrollLeft=NVSL;
  if(!nv._gvs){nv._gvs=1;nv.addEventListener('scroll',()=>{if(!NVHINT)NVSL=nv.scrollLeft},{passive:true})}
  nudge(nv)}
function tabsHtml(tab){const late=ME.orders.filter(o=>o.status==='ready'||o.status==='paid').length;
  return [['prod','Mes annonces'],['ord','Commandes'+(late?' ('+late+')':'')],['wal','💰 Solde'],['sav','👥 Clients crédit'],['bst','🚀 Boost'],['rel','🔁 Relais'+(ME.offersN?' ('+ME.offersN+')':'')]].map(t=>`<button class="fc ${tab===t[0]?'on':''}" onclick="dash('${t[0]}')">${t[1]}</button>`).join('')}
/* remplace la rangée d'onglets d'origine et ajoute le badge / l'invitation à vérifier */
function decorate(full){const tab=S.stab,fl=document.querySelector('#sl .flt'),hd=document.querySelector('#sl .bx');
  if(full){const s=ME.shop,url='https://afreasy.com/boutique/'+s.slug;const h=$('#gvh');h.innerHTML=`<div class="bx" style="margin-top:14px"><div class="row" style="align-items:center"><div style="flex:3"><b style="font-size:1.1rem">${esc(s.name)}</b> ${ME.uverified?'<span class="gvsh">🛡 Compte vérifié</span>':''}<div class="mut">${s.status==='blocked'?'<span class="st d">Suspendue</span>':'<span class="st ok">En ligne</span>'} ${s.online?'· paiement en ligne activé':''}</div></div><button class="g sm" style="flex:1" onclick="shopForm()">Réglages</button></div>
<div class="row"><a class="b" style="margin:8px 0 0;padding:10px" href="?b=${esc(s.slug)}" onclick="go('b=${esc(s.slug)}');return false">Voir ma boutique</a><button class="g" style="margin:8px 0 0;padding:10px" onclick="shareMine()">Partager le lien</button></div></div>${verifyBanner()}`;
    $('#gvt').innerHTML=tabsHtml(tab);$('#gvt').style.flexWrap='wrap';if(tab!=='wal')balChip();sellBar(tab);return}
  if(fl){fl.innerHTML=tabsHtml(tab);fl.style.flexWrap='wrap'}
  if(tab!=='wal')balChip();if(tab==='prod')impBtn();sellBar(tab);
  if(hd&&!document.getElementById('gvv')){hd.insertAdjacentHTML('afterend',`<div id="gvv">${verifyBanner()}</div>`);const b=hd.querySelector('b');if(b&&ME.uverified&&!hd.querySelector('.gvsh'))b.insertAdjacentHTML('afterend',' <span class="gvsh">🛡 Compte vérifié</span>')}}
function verifyBanner(){return ME.uverified?'':`<div class="note"><b>🪪 Vérifiez votre identité</b><div class="mut">Pour retirer l’argent de vos ventes et booster vos annonces. ${ME.idStatus==='pending'?'Votre dossier est en cours d’examen.':''}</div>${ME.idStatus==='pending'?'':'<button class="g sm" onclick="GV.id()">Vérifier mon identité</button>'}</div>`}

/* Solde toujours visible en haut de l'espace vendeur */
async function balChip(){try{if(document.getElementById('gvbal'))return;const w=await gapi('mkWallet',{},true),a=document.getElementById('gvh')||document.querySelector('#sl .bx');if(!a||document.getElementById('gvbal'))return;
  const h=`<button class="bx" id="gvbal" onclick="dash('wal')" style="display:flex;width:100%;text-align:left;gap:12px;align-items:center;border:0;font:inherit;color:inherit;cursor:pointer;margin-top:10px"><span style="width:40px;height:40px;border-radius:12px;background:#e3f1ec;color:#0b5d4e;display:flex;align-items:center;justify-content:center;flex:none"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 012-2h13v3"/><path d="M3 7v11a2 2 0 002 2h14a1 1 0 001-1v-9a1 1 0 00-1-1H5a2 2 0 01-2-2z"/><circle cx="16.5" cy="14.5" r="1.2"/></svg></span><span style="flex:1;min-width:0"><span class="mut" style="font-size:.8rem">Solde total</span><br><b style="font-size:1.35rem;font-variant-numeric:tabular-nums">${fF((w.held||0)+(w.saving||0)+(w.verifying||0)+(w.releasing||0)+(w.available||0))}</b><br><span class="mut" style="font-size:.8rem">Disponible à retirer : <b>${fF(w.available)}</b></span></span><span style="background:#0b5d4e;color:#fff;padding:8px 16px;border-radius:999px;font-size:.84rem;font-weight:700">Retirer</span></button>`;
  if(a.id==='gvh')a.insertAdjacentHTML('beforeend',h);else a.insertAdjacentHTML('afterend',h)}catch(e){}}
/* Suivi d'un retrait en étapes + reçu */
const wdDot=(c,last)=>`<span style="display:flex;flex-direction:column;align-items:center;flex:none"><span style="width:16px;height:16px;border-radius:50%;background:${c};flex:none"></span>${last?'':`<span style="width:3px;flex:1;min-height:24px;background:${c==='#c9d3cf'?'#c9d3cf':c}"></span>`}</span>`;
function wdCard(x,w){const rej=x.status==='rejected',ok=x.status==='paid',G='#0b5d4e',R='#c0392b',N='#c9d3cf';
  const steps=[[G,'Demande reçue',fdt(x.created)],rej?[R,'Demande refusée','Le montant est remis dans votre solde']:[ok?G:'#e6a817','Vérification par l’équipe Afreasy',ok?'Terminé':'En cours'],...(rej?[]:[[ok?G:N,'Argent envoyé sur '+esc(x.pay_net||'Mobile Money')+(x.pay_end?' ••• '+esc(x.pay_end):''),ok?fdt(x.paid_at):'En attente']])];
  return `<div class="bx" style="margin-top:10px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><span><b>${fF(x.gross)}</b> <span class="mut">· frais ${fF(x.fee)}</span><br><span style="font-weight:700;color:${G}">Vous recevez ${fF(x.net)}</span></span><span class="st ${(WST[x.status]||['',''])[0]}" style="flex:none">${(WST[x.status]||['',x.status])[1]}</span></div>
<div style="margin-top:12px">${steps.map((t,i)=>`<div style="display:flex;gap:12px;align-items:stretch">${wdDot(t[0],i===steps.length-1)}<div style="padding-bottom:${i===steps.length-1?0:12}px"><b style="font-size:.92rem">${t[1]}</b><br><span class="mut" style="font-size:.82rem">${t[2]}</span></div></div>`).join('')}</div>
<button style="margin-top:12px;width:100%;border:2px solid #0b5d4e;background:#fff;color:#0b5d4e;border-radius:999px;padding:11px;font:inherit;font-weight:700;cursor:pointer" onclick="wdReceipt(${x.id})">Voir le reçu</button></div>`}
window.wdReceipt=function(id){const w=window.__wal,x=(w&&w.wds||[]).find(y=>y.id===id);if(!x)return;const nm=(typeof ME!=='undefined'&&ME&&ME.shop&&ME.shop.name)||'',st=x.status==='paid'?'Envoyé':x.status==='rejected'?'Refusé':'En cours';
  const rows=[['Numéro du reçu','RET-'+String(x.id).padStart(5,'0')],['Boutique',nm],['Date de la demande',fdt(x.created)],['Montant retiré',fF(x.gross)],['Frais de retrait',fF(x.fee)],['Montant envoyé',fF(x.net)],['Compte Mobile Money',(x.pay_net||'')+(x.pay_end?' ••• '+x.pay_end:'')],['Statut',st],...(x.status==='paid'&&x.paid_at?[['Envoyé le',fdt(x.paid_at)]]:[])];
  const sh=sheet(`<h1>Reçu de retrait</h1><div class="gvm">Afreasy · reçu pour votre information</div>${rows.map(r=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #e3ebe8"><span class="mut">${r[0]}</span><b style="text-align:right">${esc(r[1])}</b></div>`).join('')}<div class="gvm" style="margin-top:10px">Ce reçu confirme votre demande de retrait et son traitement. Gardez-le pour vos comptes.</div><button class="gvbtn" id="wrs">Partager le reçu</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Fermer</button>`);
  const txt='Reçu de retrait Afreasy RET-'+String(x.id).padStart(5,'0')+'\n'+rows.slice(1).map(r=>r[0]+' : '+r[1]).join('\n');
  q('#wrs',sh).onclick=async()=>{try{if(navigator.share){await navigator.share({title:'Reçu de retrait Afreasy',text:txt})}else{await navigator.clipboard.writeText(txt);say('Reçu copié.','ok')}}catch(e){}}};
/* Solde */
const fmtPct=n=>String(Number(n)||0).replace('.',',');
const wdFee=(a,w)=>a>0?Math.min(a,Math.max(Number(w.feeMin)||0,Math.ceil(a*(Number(w.feePct)||0)/100))):0;
const MVI={sale:['#e3f1ec','#0b5d4e','M17 7L7 17M7 9v8h8'],credit:['#e3f1ec','#0b5d4e','M17 7L7 17M7 9v8h8'],withdraw:['#eceff1','#37474f','M7 17L17 7M8 7h9v9'],refund:['#fdf1d8','#8a5a00','M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3'],reversal:['#fbe6e3','#b3261e','M18 6L6 18M6 6l12 12'],adjust:['#eceff1','#37474f','M12 5v14M5 12h14']};
const mvNum=s=>Number(String(s||'').replace(/\s/g,''))||0;
function mvLine(a,b,cl){return `<div class="mvl"><span>${a}</span><span${cl?` class="${cl}"`:''}>${b}</span></div>`}
function mvRow(x,w){const am=Number(x.amount)||0,k=x.kind,nt=String(x.note||''),ic=MVI[k]||MVI.adjust;let ttl=WLK[k]||k,desc=esc(nt),right='',det='',chip='';
  if(k==='withdraw'){const wd=(w.wds||[]).find(d=>'WD'+d.id===x.ref),gross=Math.abs(am),fee=wd?Number(wd.fee)||0:mvNum((/frais ([\d\s]+) F/.exec(nt)||[])[1]),net=wd&&wd.net!=null?Number(wd.net):gross-fee,pc=gross?String(Math.round(fee*1000/gross)/10).replace('.',','):'0';
    const S=wd&&({paid:['ok','Envoyé'],pending:['w','En cours'],rejected:['d','Refusé']})[wd.status];if(S)chip=` <span class="st ${S[0]}">${S[1]}</span>`;
    desc=wd&&wd.pay_net?'Vers '+esc(wd.pay_net)+(wd.pay_end?' ••• '+esc(wd.pay_end):''):'Retrait Mobile Money';
    right=`<b class="mva">−${fF(gross)}</b>`;
    det=`<div class="mvx">${mvLine('Montant retiré',fF(gross))}${mvLine('Frais de retrait ('+pc+' %)','−'+fF(fee),'mvf')}${mvLine('Montant reçu','<b>'+fF(net)+'</b>','mvn')}</div>`}
  else if(k==='sale'||k==='credit'){const cm=mvNum((/commission ([\d\s]+) F/.exec(nt)||[])[1]);desc=esc(nt.split(' · ')[0]);right=`<b class="mva mvp">+${fF(am)}</b>`;
    if(cm>0)det=`<div class="mvx">${mvLine('Prix de vente',fF(am+cm))}${mvLine('Commission Afreasy','−'+fF(cm),'mvf')}${mvLine('Crédité sur votre solde','<b>'+fF(am)+'</b>','mvn')}</div>`}
  else right=`<b class="mva ${am>0?'mvp':''}">${am>0?'+':am<0?'−':''}${fF(Math.abs(am))}</b>`;
  return `<div class="bx mv"><div class="mvt"><span class="mvi" style="background:${ic[0]};color:${ic[1]}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ic[2]}"/></svg></span><span class="mvb"><b>${esc(ttl)}</b>${chip}<br><span class="mut mvd">${desc}${desc?' · ':''}${fdt(x.created)}</span></span>${right}</div>${det}</div>`}
async function walletTab(el){const w=await gapi('mkWallet',{},true);window.__wal=w;const tot=(w.held||0)+(w.saving||0)+(w.verifying||0)+(w.releasing||0)+(w.available||0);
  el.innerHTML=`<div class="gvgrid" style="margin-top:12px"><div class="gvk big" style="grid-column:1/3"><span>Solde total</span><b style="font-size:1.7rem">${fF(tot)}</b></div>
<div class="gvk"><b>${fF((w.held||0)+(w.saving||0))}</b><span>1 · En cours</span></div><div class="gvk"><b>${fF((w.verifying||0)+(w.releasing||0))}</b><span>2 · À vérifier</span></div>
<div class="gvk" style="grid-column:1/3;border:2px solid #0b5d4e"><b style="font-size:1.35rem">${fF(w.available)}</b><span>3 · Disponible pour retrait</span></div>
<div class="gvk" style="grid-column:1/3"><b>${fF(w.withdrawn)}</b><span>Déjà retiré</span></div></div>
${w.reviewHold?`<div class="note">${fF(w.reviewHold)} de ventes de documents seront disponibles après la vérification de vos documents.</div>`:''}
${w.verified?(w.payAccount?`<button class="b" id="gvw">Retirer de l’argent</button><div class="mut" style="text-align:center">Versé sur : ${esc(w.pay)}</div>`:`<div class="note bad"><b>Compte de versement manquant</b><div class="mut">Enregistrez votre compte de retrait ci-dessous : l’équipe Afreasy l’approuve avant votre premier retrait.</div></div>`):`<div class="note bad"><b>Vérification d’identité requise</b><div class="mut">Pour retirer, faites d’abord vérifier votre identité.</div><button class="b sm" onclick="GV.id()">Vérifier mon identité</button></div>`}
<div id="waccBox"></div>
${w.wds.length?`<h2>Mes retraits</h2>${w.wds.map(x=>wdCard(x,w)).join('')}`:''}
<h2>Mouvements</h2>${w.log.length?w.log.map(x=>mvRow(x,w)).join(''):'<div class="empty"><i>💰</i>Aucun mouvement pour le moment.</div>'}`;
  window.gvWaccDone=()=>dash('wal');WACC.load().then(j=>{const e=q('#waccBox',el);if(e)e.innerHTML=WACC.box(j,'gvWaccDone')}).catch(()=>{});
  const b=$('#gvw');if(b)b.onclick=()=>{const sh=sheet(`<h1>Retirer de l’argent</h1><p class="gvm">Disponible : <b>${fF(w.available)}</b> · frais ${fmtPct(w.feePct)} %${w.feeMin?` (min. ${fF(w.feeMin)})`:''} · retrait minimum ${fF(w.min)}</p>
<label class="gvl">Montant (F)</label><div style="display:flex;gap:8px;align-items:stretch"><input id="wa" type="number" inputmode="numeric" min="${w.min}" max="${w.available}" style="flex:1;min-width:0"><button type="button" class="gvbtn g" id="wmax" style="width:auto;margin:0;padding:0 20px">Max</button></div><div class="gvm" id="wn"></div>
<label class="gvl">Code PIN (si vous en avez un)</label><input id="wp" type="password" inputmode="numeric" maxlength="6" autocomplete="off">
<div class="gvm">Envoyé sur ${esc(w.pay)}. Le versement est fait par l’équipe Afreasy.</div>
<button class="gvbtn" id="wk">Demander le retrait</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
    q('#wmax',sh).onclick=function(){const mx=Math.floor(Math.min(w.available||0,w.dayRoom==null?Infinity:w.dayRoom));if(mx<w.min){say('Retrait minimum : '+fF(w.min)+'. Disponible : '+fF(w.available||0)+'.','bad');return}const i=q('#wa',sh);i.value=mx;i.oninput();if(w.dayRoom!=null&&w.dayRoom<w.available)q('#wn',sh).textContent+=' · limite de '+fF(w.dayMax)+' par 24 h';};
    q('#wa',sh).oninput=function(){const a=Math.floor(Number(this.value)||0),fee=wdFee(a,w);q('#wn',sh).textContent=a>=w.min?`Frais : ${fF(fee)} (${fmtPct(w.feePct)} %) · vous recevrez ${fF(a-fee)}`:''};
    q('#wk',sh).onclick=function(){busy(this,async()=>{const a=Math.floor(Number(q('#wa',sh).value)||0);if(a<w.min){say('Montant minimum : '+fF(w.min),'bad');return}if(a>w.available){say('Solde disponible insuffisant.','bad');return}
      const r=await gapi('mkWithdraw',{amount:a,pin:q('#wp',sh).value||undefined});sh.remove();say('Retrait demandé : vous recevrez '+fF(r.net)+'.','ok');dash('wal')})}}}

/* Clients qui cotisent */
async function saversTab(el){const j=await gapi('mkSavers',{},true);
  el.innerHTML=`<h2 style="margin-top:14px">Clients qui cotisent</h2><div class="mut">Les clients qui achètent chez vous à crédit : cases signées, retards et jours restants. Vous livrez quand la cotisation est complète.</div>`+(j.savers.length?j.savers.map(s=>{const pc=s.days?Math.min(100,Math.round(s.signed*100/s.days)):0;
    return `<div class="bx"><b>${esc(s.title)}</b><div class="mut">${esc(s.buyer)} · ${esc(s.phone||'')}</div><div class="gvpg"><i style="width:${pc}%"></i></div>
<div class="gvgrid"><div class="gvk"><b>${s.signed}/${s.days}</b><span>jours signés</span></div><div class="gvk"><b style="color:${s.missed?'var(--bad)':'inherit'}">${s.missed}</b><span>jours manqués</span></div><div class="gvk"><b>${s.remaining}</b><span>jours restants</span></div><div class="gvk"><b>${fF(s.daily)}</b><span>par jour</span></div></div>
<div class="mut" style="margin-top:6px">Total : ${fF(s.total)} · ${s.status==='ready'?'<b style="color:var(--ok)">Cotisation complète : à livrer</b>':'en cours'}</div><button class="g sm" onclick="GV.chat(${esc(JSON.stringify(s.thread))},${esc(JSON.stringify(s.buyer))})">💬 Écrire au client</button></div>`}).join(''):'<div class="empty"><i>👥</i>Aucun client ne cotise pour le moment.</div>')}

/* Boost */
async function boostTab(el){const [b]=await Promise.all([gapi('mkBoosts',{},true)]),act=ME.products.filter(p=>p.status==='active'&&!p.priv);
  el.innerHTML=`<div class="note" style="margin-top:12px"><b>🚀 Mettez une annonce à la une</b><div class="mut">${fF(b.price)} pour ${b.hours} h : votre annonce passe en tête du Market (zone « Boosté »), les utilisateurs reçoivent une alerte${b.channel?' et notre équipe la relaie sur le canal WhatsApp Afreasy':''}. Objectif : au moins ${b.minViews} vues pendant le boost (nous faisons tout pour y arriver, sans pouvoir le garantir). Maximum ${b.max} boosts par jour (aujourd’hui : ${b.today}/${b.max}). Réservé aux comptes vérifiés.</div></div>
<div id="chc"></div><div id="adc"></div>
${ME.uverified?'':verifyBanner()}
${b.boosts.length?`<h2>Mes boosts</h2>${b.boosts.map(x=>`<div class="bx" style="display:flex;justify-content:space-between"><span style="flex:1;min-width:0"><b>${esc(x.title)}</b><br><span class="mut">${x.status==='active'?'jusqu’au '+fdt(x.ends):'terminé le '+fdt(x.ends)}</span><br><span class="mut"><b>${x.views||0}</b> / ${b.minViews} vues</span><div style="height:6px;border-radius:6px;background:var(--line);margin-top:4px;overflow:hidden"><div style="height:100%;width:${Math.min(100,Math.round((x.views||0)*100/Math.max(1,b.minViews)))}%;background:${(x.views||0)>=b.minViews?'#1b8a4b':'#c9a227'}"></div></div>${x.status!=='active'&&(x.views||0)<b.minViews?'<div class="mut" style="margin-top:4px">Objectif non atteint : vous pouvez relancer cette annonce.</div>':''}</span><span class="st ${x.status==='active'?'ok':''}" style="align-self:center;flex:none;margin-left:8px">${x.status==='active'?'En cours':'Terminé'}</span></div>`).join('')}`:''}
<h2>Choisir une annonce</h2>${act.length?act.map(p=>`<div class="bx" style="display:flex;gap:10px;align-items:center"><div style="width:52px;height:52px;border-radius:10px;background:var(--line) center/cover;flex:none;background-image:url('${esc(cover(p))}')"></div><div style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.title)}</b></div><button class="b sm" style="margin:0" data-bp="${p.id}">🚀 Booster</button></div>`).join(''):'<div class="empty"><i>📦</i>Publiez d’abord une annonce visible par tous.</div>'}`;
  chanCard(q('#chc',el));addwaCard(q('#adc',el));
  el.querySelectorAll('[data-bp]').forEach(btn=>btn.onclick=()=>{if(!ME.uverified){say('Le boost est réservé aux vendeurs vérifiés.','bad');GV.id();return}
    const p=ME.products.find(x=>x.id==btn.dataset.bp),sh=sheet(`<h1>Booster « ${esc(p.title)} »</h1><p class="gvm">${fF(b.price)} · ${b.hours} h. Votre annonce apparaît en tête, et les utilisateurs qui n’ont pas coupé les alertes reçoivent une notification. Paiement par Mobile Money.</p><button class="gvbtn gold" id="bk" data-wait="Ouverture du paiement…">Payer ${fF(b.price)}</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
    q('#bk',sh).onclick=function(){busy(this,async()=>{const slow=setTimeout(()=>say('Connexion lente… le paiement s’ouvre, patientez sans toucher à nouveau.'),7000);try{const r=await gapi('mkBoostStart',{productId:p.id});
      let t={};try{const res=await fetch(WK,{method:'POST',body:JSON.stringify({order_id:r.ref,nom:ME.shop.name,pays:'BJ'})});t=await res.json().catch(()=>({}))}catch(e){say('Le service de paiement ne répond pas.','bad');return}
      if(!t.checkout_url){const m=t.error||'Le paiement n’a pas pu démarrer.';say(m,'bad');let e=q('#bke',sh);if(!e){e=document.createElement('p');e.id='bke';e.className='gvm';e.style.cssText='color:#a42a16;font-weight:600';q('#bk',sh).before(e)}e.textContent=/Réessayez/.test(m)?m:m+' Réessayez dans un instant ; si cela continue, contactez l’assistance.';return}location.href=t.checkout_url}finally{clearTimeout(slow)}})}})}

/* Commandes : service, mesures, message, retrait livreur */
async function ordExtras(){
  document.querySelectorAll('#sl .bx').forEach(()=>{});
  try{const dl=await gapi('sellerDeliv',{},true);dl.list.forEach(d=>{const b=document.querySelector('[data-rid="'+d.order_id+'"]');if(b)b.outerHTML='<span class="mut" data-rs="1">🛵 Livreur demandé · '+(d.status==='open'?'en attente d’un livreur':'<b>'+esc(String(d.rname||'').split(' ')[0])+'</b> en route'+(d.rphone?' · <a href="tel:'+esc(d.rphone)+'">📞 Appeler</a>':''))+'</span>'});if(dl.list.length)$('#sl .flt').insertAdjacentHTML('afterend',`<div class="note"><b>🛵 Livreurs à venir</b>${dl.list.map(d=>`<div class="mut">${esc(d.title)} — ${d.status==='open'?'en attente d’un livreur':'livreur en route'}${d.status!=='open'&&d.rname?' · <b>'+esc(String(d.rname).split(' ')[0])+'</b> va vous appeler pour l’adresse de votre boutique':''}</div>`).join('')}</div>`)}catch(e){}tidyOrders()}
function tidyOrders(){document.querySelectorAll('#sl .bx').forEach(c=>{const bt=[...c.querySelectorAll('button[data-rl],button[data-rid]')].filter(b=>!b.closest('.gvmore'));if(!bt.length)return;
  let d=c.querySelector('.gvmore');if(!d){d=document.createElement('details');d.className='gvmore';d.innerHTML='<summary>Plus d’options</summary><div></div>';bt[0].before(d)}
  const box=d.querySelector('div');bt.forEach(b=>box.appendChild(b))})}
const ordOrig=window.ordCard;
window.ordCard=function(o){let h=ordOrig(o);const ex=[],rl=o.relay;
  if(rl||o.relayShop)h=h.replace(/<button class="b sm" onclick="B\(this,\(\)=>deliver\(\d+\)\)">Marquer comme livré<\/button>/,'');
  if(rl&&rl.st==='accepted')h=h.replace('Payée · à livrer','Relayée · livrée par un partenaire');
  if(rl&&rl.st==='open')ex.push(`<div class="note" style="margin:6px 0">🔁 <b>Relais en cours</b> : un vendeur certifié peut reprendre cette commande. Sans repreneur avant ${new Date(rl.exp).toLocaleString('fr-FR',{timeZone:'Africa/Lagos',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}, le client est remboursé.</div><button class="g sm" onclick="B(this,()=>relayCancel(${o.id}))">Annuler le relais</button>`);
  if(rl&&rl.st==='accepted')ex.push(`<div class="note ok" style="margin:6px 0">🤝 Un vendeur partenaire certifié livre cette commande${rl.auto?' (revente automatique)':''}. Votre gain : <b>${F(rl.gain)}</b>, versé après la livraison vérifiée.</div>`);
  if(o.kind==='online'&&o.status==='paid'&&ME.uverified&&ME.relayOk&&!rl&&!o.relayShop)ex.push(`<button class="g sm" data-rl="${o.id}" onclick="relayAsk(${o.id},${esc(JSON.stringify(o.title))})">🔁 Relayer à un vendeur certifié</button>`);
  if(o.opt)ex.push(`<div class="mut" style="margin-top:6px">Option : <b>${esc(OPT[o.opt]||o.opt)}</b></div>`);
  if(o.measures)ex.push(`<div class="note" style="margin:6px 0"><b>Mesures du client</b><div style="white-space:pre-line">${esc(o.measures)}</div></div>`);
  if(o.rName)ex.push(`<div class="note" style="margin:6px 0"><b>Livrer à : ${esc(o.rName)}</b> · ${esc(o.rPhone)}<div class="mut">Le client commande pour cette personne (peut être dans un autre pays).</div></div>`);
  if(o.ship)ex.push(`<div class="mut">🚚 Livraison : <b>${F(o.ship)}</b> que le client remet en espèces au livreur (hors paiement en ligne, rien pour Afreasy)</div>`);
  if(o.kind==='online'&&['paid','ready'].includes(o.status)&&!rl&&!o.relayShop)ex.push(`<button class="g sm" data-rid="${o.id}" onclick="callRider(${o.id},${o.ship||0})">🛵 Appeler un livreur</button>`);
  if(o.thread)ex.push(`<button class="g sm" onclick="GV.chat(${esc(JSON.stringify(o.thread))},${esc(JSON.stringify(o.buyer))})">💬 Message privé</button>`);
  return ex.length?h.replace(/<\/div>$/,ex.join('')+'</div>'):h};

window.callRider=function(id,ship){const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div><h1>Appeler un livreur</h1><p class="mut">Tous les livreurs vérifiés d’Afreasy sont prévenus par une alerte sonore. Le premier qui accepte vous appelle pour l’adresse de votre boutique. Il voit le colis commandé et l’adresse de livraison choisie par le client, rien d’autre : aucun code à donner.</p>${ship?`<div class="note ok">🚚 Le client remet <b>${F(ship)}</b> en espèces au livreur à la réception. Vous n’avez rien à régler.</div>`:`<label class="l">Prix de la course proposé au livreur (F)</label><input id="rof" type="number" inputmode="numeric" min="0" placeholder="Ex. 1500"><div class="mut">Livraison gratuite ou à convenir : c’est vous qui réglez le livreur.</div>`}<button class="b" id="rob">Appeler un livreur</button><button class="g" onclick="this.closest('.sheet').remove()">Annuler</button></div>`;
  document.body.appendChild(sh);$('#rob').onclick=function(){B(this,async()=>{const j=await gapi('sellerDelivCreate',{orderId:id,offer:ship?0:(Number($('#rof').value)||0)});sh.remove();toast('Livreurs prévenus. Le premier qui accepte vous appelle.','ok');ME=await api('mkMyShop');dash(S.stab==='rel'?'rel':'ord')})}};
/* --- Relais entre vendeurs certifiés + catalogue de revente --- */
const RLH=()=>ME.relayH||24;
function resellBox(p){if(!ME.uverified||(p&&p.copy))return '';
  return `<div class="note" style="margin-top:10px"><b>🔁 Revente par d’autres vendeurs certifiés</b><label class="gvl">Prix revendeur (F), vide = ne pas proposer</label><input id="prr" type="number" inputmode="numeric" min="100" value="${p&&p.resell?p.resell:''}" placeholder="Ex. 15000"><span class="mut">Un vendeur certifié peut mettre ce produit dans sa boutique avec sa marge. Quand son client paie, vous recevez exactement ce prix revendeur et vous livrez.${ME.fee?' La commission Afreasy est à la charge du revendeur.':''} Ce prix doit rester inférieur à votre prix de vente.</span></div>`}
window.relayAsk=function(id,title){const sh=sheet(`<h1>Relayer à un vendeur certifié</h1><p class="gvm">« ${esc(title)} » est épuisé chez vous ? Les vendeurs certifiés de la même catégorie sont prévenus. Le premier qui l’a en stock fixe son prix et livre votre client.</p>
<div class="note">• Votre client garde <b>la même référence</b> et est informé qu’un vendeur partenaire certifié Afreasy le livre.<br>• Vous gardez <b>la différence</b> entre votre vente et le prix du vendeur qui livre.<br>• Sans repreneur en <b>${RLH()} h</b>, la commande est annulée et le client est remboursé par l’équipe Afreasy.</div>
<button class="gvbtn gold" id="rls" data-wait="Envoi…">Lancer le relais</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
  q('#rls',sh).onclick=function(){busy(this,async()=>{const j=await gapi('relayStart',{orderId:id});sh.remove();say(j.notified?j.notified+' vendeur'+(j.notified>1?'s':'')+' certifié'+(j.notified>1?'s':'')+' prévenu'+(j.notified>1?'s':'')+'.':'Relais lancé : il apparaît dans la liste des vendeurs certifiés.','ok');ME=await api('mkMyShop');dash('ord')})}};
window.relayCancel=async function(orderId){if(!confirm('Annuler le relais de cette commande ? Vous devrez la livrer vous-même.'))return;await gapi('relayCancel',{orderId});ME=await api('mkMyShop');say('Relais annulé.','ok');dash(S.stab==='rel'?'rel':'ord')};
window.relayTake=function(id,title,qty,max){const mx=Math.floor((max-1)/qty);
  const sh=sheet(`<h1>Je livre cette commande</h1><p class="gvm"><b>${esc(title)}</b>${qty>1?' × '+qty:''}</p><label class="gvl">Votre prix par article (F)</label><input id="rtp" type="number" inputmode="numeric" min="100" max="${mx}" placeholder="Maximum ${mx}"><div class="note" id="rtn">Vous recevez <b>0 F</b> une fois la livraison vérifiée par l’équipe Afreasy.</div>
<div class="gvm">Prix maximum : <b>${fF(mx)}</b> par article, pour que le vendeur d’origine garde une marge. Vous voyez ensuite l’adresse et le téléphone du client : vous livrez vous-même ou vous appelez un livreur Afreasy. Le premier vendeur qui accepte prend la commande.</div>
<button class="gvbtn gold" id="rtb" data-wait="Envoi…">J’ai ce produit : je prends la commande</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
  q('#rtp',sh).oninput=function(){q('#rtn',sh).innerHTML='Vous recevez <b>'+fF((Number(this.value)||0)*qty)+'</b> une fois la livraison vérifiée par l’équipe Afreasy.'};
  q('#rtb',sh).onclick=function(){busy(this,async()=>{const u=Number(q('#rtp',sh).value)||0;if(u<100){say('Indiquez votre prix par article.','bad');return}const j=await gapi('relayAccept',{relayId:id,unit:u});sh.remove();say('Commande reprise : vous la livrez. Référence '+j.ref+'.','ok');ME=await api('mkMyShop');dash('rel')})}};
window.relayResell=function(id,title,resell,price){const base=Math.ceil(resell*1.25/100)*100,sh=sheet(`<h1>Revendre dans ma boutique</h1><p class="gvm"><b>${esc(title)}</b><br>Prix revendeur : <b>${fF(resell)}</b> (ce que reçoit le vendeur qui livre). Prix de vente conseillé par lui : ${fF(price)}.</p><label class="gvl">Votre prix de vente (F)</label><input id="rsp" type="number" inputmode="numeric" value="${base}" min="${resell+1}">
<div class="note" id="rsn"></div><div class="gvm">L’annonce est publiée dans votre boutique avec paiement en ligne. Quand un client paie, la commande part automatiquement chez le vendeur, qui livre. Vous ne gérez aucun stock. Le client est informé qu’un vendeur partenaire certifié livre.</div>
<button class="gvbtn gold" id="rsb" data-wait="Publication…">Publier dans ma boutique</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
  const upd=()=>{const v=Number(q('#rsp',sh).value)||0,fe=ME.fee==null?2:Number(ME.fee),net=Math.floor(v*(100-fe)/100)-resell;q('#rsn',sh).innerHTML=net>0?'Votre gain estimé : <b>'+fF(net)+'</b> par article'+(fe?' (après la commission Afreasy de '+fe+' %)':'')+'.':'<b>Prix trop bas</b> : il doit dépasser le prix revendeur et couvrir la commission.'};upd();q('#rsp',sh).oninput=upd;
  q('#rsb',sh).onclick=function(){busy(this,async()=>{const v=Number(q('#rsp',sh).value)||0;await gapi('relayResell',{productId:id,price:v});sh.remove();say('Annonce publiée dans votre boutique.','ok');ME=await api('mkMyShop');dash('prod')})}};
window.relayDeliver=async function(id){if(!confirm('Confirmez-vous avoir livré ce produit au client ? L’équipe Afreasy vérifie la livraison, puis l’argent passe dans votre solde.'))return;await api('mkOrderDeliver',{id});ME=await api('mkMyShop');say('Livraison déclarée. Vérification en cours.','ok');dash('rel')};
function takeCard(o,dl){const st=OST[o.status]||['',o.status],d=dl&&dl.find(x=>x.order_id===o.id);
  return `<div class="bx"><div class="row" style="align-items:center"><b style="flex:3">${esc(o.title)}${o.qty>1?' × '+o.qty:''}</b><span class="st ${st[0]}" style="flex:none">${st[1]}</span></div>
<div class="mut">🔁 Commande reprise d’un autre vendeur · votre part : <b>${F(o.payoutNet)}</b>, versée après la livraison vérifiée par l’équipe Afreasy.</div>
<div style="margin-top:6px"><b>${esc(o.buyer)}</b> · ${esc(o.phone)}<br><span class="mut">${esc(o.address)}</span></div>
${o.rName?`<div class="note" style="margin:6px 0"><b>Livrer à : ${esc(o.rName)}</b> · ${esc(o.rPhone)}</div>`:''}
${o.ship?`<div class="mut">🚚 Livraison : <b>${F(o.ship)}</b> que le client remet en espèces au livreur (ou à vous)</div>`:''}
<div>${o.phone?`<a class="g sm" target="_blank" rel="noopener" href="${esc(waLink(o.phone,'Bonjour '+o.buyer+', je suis le vendeur partenaire qui livre votre commande « '+o.title+' » (référence '+o.ref+') sur Afreasy Market.'))}">WhatsApp client</a>`:''}
${o.status==='paid'&&!d?`<button class="g sm" onclick="callRider(${o.id},${o.ship||0})">🛵 Appeler un livreur</button>`:''}${d?`<span class="mut">🛵 Livreur demandé · ${d.status==='open'?'en attente d’un livreur':'<b>'+esc(String(d.rname||'').split(' ')[0])+'</b> en route'+(d.rphone?' · <a href="tel:'+esc(d.rphone)+'">📞 Appeler</a>':'')}</span>`:''}
${o.status==='paid'?`<button class="b sm" onclick="B(this,()=>relayDeliver(${o.id}))">Marquer comme livré</button>`:''}</div>
${o.status==='delivered'?`<div class="mut" style="margin-top:6px">${o.payout==='verify'?'Livraison en cours de vérification par l’équipe Afreasy.':'Livraison vérifiée : votre part est dans votre solde.'}</div>`:''}</div>`}
async function relayTab(el){
  const [of,ct,dv]=await Promise.all([gapi('relayOffers',{},true),gapi('relayCatalog',{},true),gapi('sellerDeliv',{},true).catch(()=>({list:[]}))]);
  const ph=x=>x?`<div style="width:54px;height:54px;border-radius:10px;background:var(--line) center/cover;flex:none;background-image:url('${esc(imgU(x))}')"></div>`:'<div style="width:54px;height:54px;border-radius:10px;background:var(--line);flex:none"></div>';
  let h=`<div class="note"><b>🔁 Relais entre vendeurs certifiés</b><div class="mut">Un produit épuisé ne fait plus perdre de client : passez la commande à un vendeur certifié qui l’a en stock. Il livre, vous gardez la différence de prix, et le client garde la même référence. Sans repreneur en ${RLH()} h, le client est remboursé.</div></div>`;
  if(!ME.uverified)return el.innerHTML=h+verifyBanner();
  if(!ME.relayOk)return el.innerHTML=h+'<div class="note bad"><b>Compte de retrait à approuver.</b><div class="mut">Le relais demande une boutique vérifiée, le paiement en ligne activé et un compte de retrait approuvé par l’équipe Afreasy.</div></div>';
  h+=`<h2>Commandes à reprendre</h2>${of.list.length?of.list.map(x=>`<div class="bx" style="display:flex;gap:10px;align-items:center">${ph(x.photo)}<div style="flex:1;min-width:0"><b style="display:block">${esc(x.title)}${x.qty>1?' × '+x.qty:''}</b><span class="mut">Prix maximum : ${fF(Math.floor((x.max-1)/x.qty))} par article · reste ${Math.max(1,Math.round((new Date(x.expires)-Date.now())/36e5))} h</span></div><button class="b sm" style="margin:0" onclick="relayTake(${x.id},${esc(JSON.stringify(x.title))},${x.qty},${x.max})">Je l’ai</button></div>`).join(''):'<div class="empty"><i>📭</i>Aucune commande à reprendre pour le moment.<br>Vous êtes prévenu dès qu’un vendeur certifié a besoin d’aide.</div>'}`;
  h+=`<h2>À livrer pour un autre vendeur</h2>${ME.takes&&ME.takes.length?ME.takes.map(o=>takeCard(o,dv.list)).join(''):'<div class="empty"><i>📦</i>Aucune commande reprise.</div>'}`;
  h+=`<h2>Produits à revendre</h2><div class="mut" style="margin-bottom:8px">Des vendeurs certifiés vous laissent revendre leurs produits. Vous fixez votre prix, ils livrent, vous gardez la marge.</div>${ct.list.length?ct.list.map(x=>`<div class="bx" style="display:flex;gap:10px;align-items:center">${ph(x.photo)}<div style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.title)}</b><span class="mut">Prix revendeur ${fF(x.resell)} · vente conseillée ${fF(x.price)}<br>${esc(x.shop)}${x.city?' · '+esc(x.city):''}</span></div><button class="b sm" style="margin:0" onclick="relayResell(${x.id},${esc(JSON.stringify(x.title))},${x.resell},${x.price})">Revendre</button></div>`).join(''):'<div class="empty"><i>🛍️</i>Aucun produit proposé à la revente pour le moment.</div>'}`;
  el.innerHTML=h}
/* --- formulaire d'annonce (produit, service, document) --- */
window.prodForm=function(id){const p=id?ME.products.find(x=>x.id===id):null;S.ed=p?p.id:0;S.ph=p?p.photos.slice():[];S.pt=p?p.type:'produit';S.doc=p&&p.docId?{id:p.docId,name:'Document déjà envoyé'}:null;
  const pay=ME.shop.payNum&&ME.shop.payNet,docs=ME.docs&&!!ME.shop.online;
  R(shell(`<div class="top"><button class="ib" onclick="dash()">←</button><h1>${p?'Modifier l’annonce':'Nouvelle annonce'}</h1></div>
<div class="bx"><label class="l">Photos (1 à 5)</label><div class="ph" id="pp"></div>
${ME.ai?`<button type="button" class="g" id="aib" onclick="B(this,()=>GV.ai())">✨ Remplir la description avec l’IA <span class="mut">(${Math.max(0,ME.aiMax-ME.aiUsed)} restant${ME.aiMax-ME.aiUsed>1?'s':''} aujourd’hui)</span></button><div id="ain"></div>`:''}
<label class="l">Type</label><div class="chips" id="ty"><button type="button" onclick="setT('produit')">Produit</button><button type="button" onclick="setT('service')">Service</button>${ME.docs?'<button type="button" onclick="setT(\'document\')">📄 Document PDF</button>':''}</div>
<label class="l">Titre</label><input id="pti" maxlength="80" value="${esc(p?p.title:'')}" placeholder="Ex. Réfrigérateur 2 portes neuf">
<div id="pxc"><label class="l">Catégorie</label><select id="pc" onchange="setT(S.pt)">${CATS.map(c=>`<option value="${c[0]}" ${(p?p.cat:ME.shop.cat)===c[0]?'selected':''}>${esc(c[1])}</option>`).join('')}</select></div>
<div id="pxs"><label class="l">Votre prix selon la prestation</label><div class="row"><div><label class="gvl">Main-d’œuvre seulement (F)</label><input id="pl" type="number" inputmode="numeric" min="0" value="${p&&p.labor?p.labor:''}" placeholder="Ex. 3000"><span class="mut">Le client apporte le tissu / les matériaux</span></div><div><label class="gvl">Tout fourni (F)</label><input id="pf" type="number" inputmode="numeric" min="0" value="${p&&p.full?p.full:''}" placeholder="Ex. 12000"><span class="mut">Vous fournissez tout</span></div></div><span class="mut">Remplissez un seul prix ou les deux.</span>
<label class="l">Délai</label><input id="pdl" maxlength="40" value="${esc(p?p.delay:'')}" placeholder="Ex. 3 jours"><label style="display:flex;gap:10px;margin:8px 0;align-items:flex-start"><input type="checkbox" id="pme" style="width:auto;margin:3px 0" ${p&&p.measures?'checked':''}><span><b>Demander les mesures du client</b><br><span class="mut">Pour la couture : le client les donne en commandant.</span></span></label></div>
<div id="pxd"><label class="l">Fichier PDF (maximum environ 900 Ko)</label><button type="button" class="g" id="pdb">📄 Choisir le PDF</button><div class="mut" id="pdn">${S.doc?esc(S.doc.name):'Aucun fichier choisi'}</div><div class="note">Votre document est vérifié par l’équipe quelques minutes après la publication. L’argent des ventes est libéré après cette vérification. Les vidéos sont interdites.${docs?'':'<br><b>Le paiement en ligne doit d’abord être activé sur votre boutique : contactez l’assistance.</b>'}</div></div>
<div class="row" id="pxp0"><div><label class="l" id="plb">Prix comptant (F)</label><input id="ppr" type="number" inputmode="numeric" min="0" value="${p&&p.type!=='service'?p.price:''}"></div><div id="pxo"><label class="l">Ancien prix (promo)</label><input id="pol" type="number" inputmode="numeric" min="0" value="${p&&p.old?p.old:''}"></div></div>
<div id="pxp"><div class="row"><div><label class="l">État</label><select id="pcd"><option value="neuf" ${p&&p.cond==='occasion'?'':'selected'}>Neuf</option><option value="occasion" ${p&&p.cond==='occasion'?'selected':''}>Occasion</option></select></div><div><label class="l">Stock (vide = illimité)</label><input id="pst" type="number" inputmode="numeric" min="0" value="${p&&p.stock>=0?p.stock:''}"></div></div>${resellBox(p)}</div>
<label class="l">Livraison</label><select id="psm" onchange="$('#psfw').style.display=this.value==='fixed'?'':'none'"><option value="" ${!p||!p.ship||!p.ship.mode?'selected':''}>À convenir avec le client</option><option value="free" ${p&&p.ship&&p.ship.mode==='free'?'selected':''}>Livraison gratuite (je livre)</option><option value="fixed" ${p&&p.ship&&p.ship.mode==='fixed'?'selected':''}>Prix de livraison fixe</option></select>
<div id="psfw" style="display:${p&&p.ship&&p.ship.mode==='fixed'?'':'none'}"><label class="gvl">Frais de livraison (F)</label><input id="psf" type="number" inputmode="numeric" min="100" value="${p&&p.ship&&p.ship.fee?p.ship.fee:''}" placeholder="Ex. 2000"><span class="mut">Le client les paie en espèces à la réception (au livreur ou à vous), pas en ligne. Vous livrez vous-même ou vous appelez un livreur Afreasy depuis la commande.</span></div>
<label class="l">Description</label><textarea id="pde" rows="4" maxlength="1000" placeholder="Caractéristiques, garantie, délai de livraison…">${esc(p?p.descr:'')}</textarea></div>
<div class="bx" id="pmd"><b>Comment vendez-vous ?</b><div class="mut">Choisissez une, deux ou toutes les options.</div>
<div id="mc"><label style="display:flex;gap:10px;margin:10px 0;align-items:flex-start"><input type="checkbox" id="m1" style="width:auto;margin:3px 0" ${p&&p.credit?'checked':''}><span><b>À crédit</b><br><span class="mut">Le client cotise chaque jour sur Afreasy (produits de 2 000 F et plus). Vous livrez quand c’est payé, argent protégé.${pay?'':' <b style="color:var(--bad)">Compte de versement requis.</b>'}</span></span></label>
<div id="mcx" style="margin-left:30px"><label class="gvl">Prix à crédit (F) — facultatif</label><input id="pcp" type="number" inputmode="numeric" min="0" value="${p&&p.creditPrice?p.creditPrice:''}" placeholder="Ex. 102000 pour un prix comptant de 100000"><span class="mut">Si vide : même prix que le comptant. Maximum 3 fois le prix comptant.</span>
<label style="display:flex;gap:10px;margin:8px 0;align-items:flex-start"><input type="checkbox" id="mpv" style="width:auto;margin:3px 0" ${p&&p.priv?'checked':''}><span><b>🙈 Invisible au public</b><br><span class="mut">Seuls les clients qui cotisent déjà pour cet article le voient. Il n’apparaît pas dans le Market.</span></span></label></div></div>
<label style="display:flex;gap:10px;margin:10px 0;align-items:flex-start" id="md"><input type="checkbox" id="m2" style="width:auto;margin:3px 0" ${p&&p.cod?'checked':''}><span><b>Paiement à la livraison</b><br><span class="mut">Le client commande sur WhatsApp et paie à la réception.</span></span></label>
<label style="display:flex;gap:10px;margin:10px 0;align-items:flex-start" id="mw"><input type="checkbox" id="m3" style="width:auto;margin:3px 0" ${!p||p.wa?'checked':''}><span><b>💬 Commande WhatsApp</b><br><span class="mut">Le client vous écrit directement sur WhatsApp. Gratuit : aucune commission.</span></span></label>
${ME.shop.online?`<label style="display:flex;gap:10px;margin:10px 0;align-items:flex-start" id="mo2"><input type="checkbox" id="m4" style="width:auto;margin:3px 0" ${p&&p.online?'checked':''}><span><b>Paiement en ligne</b><br><span class="mut">Mobile Money.${ME.fee?` Commission ${ME.fee} %.`:''} Argent protégé jusqu’à la livraison.</span></span></label>`:`<div class="mut" id="mo2">Vous voulez le paiement en ligne direct ? Contactez Afreasy pour l’activer.</div>`}</div>
<div class="note">Interdit : vidéos, produits illégaux, armes, contenus choquants.${ME.ai?' Les 2 premières annonces du jour peuvent être rédigées avec l’IA ; ensuite écrivez la description vous-même ou revenez demain.':''}</div>
<button class="b" onclick="B(this,()=>saveProd('active'))">Publier</button><button class="g" onclick="B(this,()=>saveProd('hidden'))">Enregistrer sans publier</button>`,'sell'));
  const pb=$('#pdb');if(pb)pb.onclick=async()=>{const f=await pickPdf();if(!f)return;toast('Envoi du PDF…');try{const j=await gapi('mkDocUp',{name:f.name,data:f.data});S.doc={id:j.id,name:f.name};$('#pdn').textContent='✔ '+f.name;toast('PDF reçu.','ok')}catch(e){}};
  const cr=$('#m1');if(cr)cr.onchange=()=>setT(S.pt);
  setT(S.pt);reP()};
window.setT=function(t){S.pt=t;const sv=t==='service',dc=t==='document',fd=$('#pc')&&$('#pc').value==='resto';
  document.querySelectorAll('#ty button').forEach((b,i)=>b.classList.toggle('on',['produit','service','document'][i]===t));
  const sh=(id,v,d)=>{const e=$('#'+id);if(e)e.style.display=v?(d||''):'none'};
  sh('pxs',sv);sh('pxd',dc);sh('pxp0',!sv);sh('pxp',!sv&&!dc);sh('pxo',!sv&&!dc);sh('pxc',!dc);
  $('#plb').textContent=dc?'Prix du document (F)':'Prix comptant (F)';
  sh('mc',t==='produit'&&!fd);if(fd&&$('#m1'))$('#m1').checked=false;sh('mcx',t==='produit'&&!!$('#m1')&&$('#m1').checked);
  sh('md',t==='produit','flex');sh('mw',t!=='document','flex');sh('mo2',t!=='document','flex');
  const pm=$('#pmd');if(pm)pm.style.display=dc?'none':''};
window.saveProd=async function(st){const t=S.pt,g=i=>$('#'+i)&&$('#'+i).checked,sv=t==='service',dc=t==='document';
  const b={id:S.ed||undefined,type:t,title:$('#pti').value,cat:dc?'docs':$('#pc').value,descr:$('#pde').value,photos:S.ph,status:st};
  if(sv)Object.assign(b,{labor:Number($('#pl').value)||0,full:Number($('#pf').value)||0,delay:$('#pdl').value,measures:g('pme'),wa:true,online:g('m4')});
  else if(dc){if(!S.doc){toast('Choisissez d’abord le fichier PDF.','bad');return}Object.assign(b,{price:Number($('#ppr').value)||0,docId:S.doc.id})}
  else Object.assign(b,{price:Number($('#ppr').value)||0,old:Number($('#pol').value)||0,cond:$('#pcd').value,stock:$('#pst').value===''?-1:Number($('#pst').value),credit:g('m1'),creditPrice:Number($('#pcp').value)||0,priv:g('m1')&&g('mpv'),cod:g('m2'),wa:g('m3'),online:g('m4'),shipMode:$('#psm').value,shipFee:Number($('#psf').value)||0,resell:$('#prr')?(Number($('#prr').value)||0):undefined});
  const j=await api('mkProdSave',b);
  toast(j.review&&st==='active'?'Annonce publiée : elle sera vérifiée par l’équipe avant d’apparaître.':(st==='active'?'Annonce publiée.':'Annonce enregistrée.'),'ok');ME=await api('mkMyShop');dash('prod')};

/* IA : photo + description */
window._gvai=async function(){if(!S.ph.length){toast('Ajoutez d’abord une photo.','bad');return}
  const j=await gapi('mkAiDraft',{photo:S.ph[0],title:$('#pti').value});
  if(!j.ok){S.ph.shift();reP();$('#ain').innerHTML=`<div class="note bad"><b>Photo non acceptée</b><div class="mut">${esc(j.reason)}</div></div>`;ME.aiUsed=(ME.aiUsed||0)+1;return}
  if(!$('#pti').value.trim())$('#pti').value=j.title;$('#pde').value=j.descr;ME.aiUsed=ME.aiMax-j.left;
  $('#ain').innerHTML=`<div class="note ok"><b>Description proposée</b><div class="mut">Relisez-la et corrigez ce qui est faux. Il vous reste ${j.left} assistance(s) IA aujourd’hui.</div></div>`;toast('Description proposée : relisez-la avant de publier.','ok')}
/* --- Solde vendeur visible sur toutes les pages du Market (bandeau sous le titre) --- */
const BK='gvbal';
const bKey=()=>tk().slice(-10);
const bRead=()=>{try{const o=JSON.parse(localStorage.getItem(BK)||'null');return o&&o.k===bKey()?o:null}catch(e){return null}};
const bSave=o=>{try{localStorage.setItem(BK,JSON.stringify(Object.assign({k:bKey()},o)))}catch(e){}};
function bPaint(){const hero=document.querySelector('#app .hero'),old=document.getElementById('gvbs');
  const c=bRead();
  if(!hero||!tk()||!c||!c.s||document.getElementById('sl')){if(old)old.remove();if(hero)hero.classList.remove('hb');return}
  hero.classList.add('hb');
  const html=`<span style="width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,#0b5d4e,#14907a);color:#fff;display:flex;align-items:center;justify-content:center;flex:none;box-shadow:0 3px 8px rgba(11,93,78,.28)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 012-2h13v3"/><path d="M3 7v11a2 2 0 002 2h14a1 1 0 001-1v-9a1 1 0 00-1-1H5a2 2 0 01-2-2z"/><circle cx="16.5" cy="14.5" r="1.2" fill="currentColor"/></svg></span><span style="flex:1;min-width:0"><span style="display:block;color:#5f7169;font-size:.68rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase">Solde total</span><b style="display:block;font-size:1.45rem;line-height:1.15;font-weight:800;color:#0a3f36;letter-spacing:-.01em;font-variant-numeric:tabular-nums">${fF(c.tot==null?c.a:c.tot)}</b><span style="display:block;color:#5f7169;font-size:.78rem;margin-top:3px">Disponible à retirer : <b style="color:#0a3f36">${fF(c.a)}</b></span></span><span style="display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,#0b5d4e,#0f7a66);color:#fff;padding:10px 16px;border-radius:999px;font-size:.84rem;font-weight:700;box-shadow:0 3px 8px rgba(11,93,78,.28)">Retirer<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg></span>`;
  if(old){if(old.innerHTML!==html)old.innerHTML=html;return}
  const b=document.createElement('button');b.id='gvbs';b.type='button';b.innerHTML=html;
  b.style.cssText='display:flex;width:100%;gap:12px;align-items:center;text-align:left;border:0;font:inherit;color:#14261e;background:#fff;border-radius:14px;padding:12px 14px;margin:10px 0 0;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.12)';
  b.onclick=()=>{S.stab='wal';go('v=sell')};
  const r1=hero.querySelector('.row1');(r1||hero.firstChild).insertAdjacentElement('afterend',b)}
let bBusy=false;
async function bRefresh(){if(bBusy||!tk())return;const c=bRead(),now=Date.now();
  if(c&&now-c.t<(c.s?20000:600000)){bPaint();return}
  bBusy=true;
  try{const w=await gapi('mkWallet',{},true);bSave({s:1,a:w.available,tot:(w.held||0)+(w.saving||0)+(w.verifying||0)+(w.releasing||0)+(w.available||0),t:Date.now()})}
  catch(e){const m=String(e.message||'');bSave(/boutique|vendeur|shop/i.test(m)||!c?{s:0,a:0,t:Date.now()}:Object.assign({},c,{t:Date.now()}))}
  bBusy=false;bPaint();const nv2=document.querySelector('.nav');if(nv2&&!nv2.classList.contains('gvsn'))sellBar()}
let bT=0;const app=document.getElementById('app');
if(app)new MutationObserver(()=>{clearTimeout(bT);bT=setTimeout(()=>{bPaint();bRefresh();const nv=document.querySelector('.nav');if(nv&&!nv.classList.contains('gvsn'))sellBar()},60)}).observe(app,{childList:true});
window.addEventListener('storage',e=>{if(e.key==='tg')bRefresh()});
/* ---------- Importer une boutique existante (par son lien) ---------- */
function impBtn(){if(S.stab!=='prod'||document.getElementById('gvimp'))return;const b=document.querySelector('#sl button.b[onclick^="prodForm"]');if(!b)return;
  b.insertAdjacentHTML('afterend','<button class="g" id="gvimp" style="width:100%;margin:8px 0;padding:12px" onclick="GV.imp()">⬇ Importer ma boutique existante</button>')}
function openImport(){if(needLogin())return;
  const w=panel('Importer ma boutique',`<div class="gvx"><b>Vos produits d’un autre site, ici en quelques minutes</b><p class="gvm">Collez le lien de votre boutique (Shopify, WooCommerce ou site personnel). Afreasy retrouve vos produits, leurs photos et leurs prix. Vous choisissez ce que vous importez, et vous gardez la main sur chaque prix.</p>
<form id="ipf"><input id="ipu" type="text" inputmode="url" autocapitalize="off" autocomplete="off" placeholder="https://maboutique.com" maxlength="300"><button class="gvbtn" id="ipg">Chercher mes produits</button></form>
<div class="gvm">Les boutiques sur Jumia, Facebook, Instagram ou WhatsApp ne peuvent pas être lues automatiquement : ajoutez ces produits avec leurs photos.</div></div><div id="ipr"></div>`);
  let sc='',items=[],page=1,more=false,host='';const R_=q('#ipr',w);
  const cats=()=>(typeof CATS!=='undefined'&&CATS&&CATS.length)?CATS:null;
  const sel=i=>cats()?`<select class="ipc" data-i="${i}" style="margin:0;padding:6px;font-size:.85rem">${cats().map(c=>`<option value="${esc(c[0])}" ${c[0]===items[i].cat?'selected':''}>${esc(c[1])}</option>`).join('')}</select>`:'';
  const draw=()=>{R_.innerHTML=`<div class="gvx"><b>${items.length} produit(s) trouvé(s) sur ${esc(host)}</b><div class="gvm">Décochez ce que vous ne voulez pas. Indiquez le prix en F CFA quand il est vide.</div>
<div style="display:flex;gap:8px;margin:6px 0"><button type="button" class="gvbtn g sm" id="ipa" style="margin:0">Tout cocher</button><button type="button" class="gvbtn g sm" id="ipn" style="margin:0">Tout décocher</button></div>
${items.map((x,i)=>`<div class="gvx" style="display:flex;gap:10px;align-items:center;${x.dup||x.bad?'opacity:.6':''}"><input type="checkbox" class="ipk" data-i="${i}" ${x.dup||x.bad?'disabled':'checked'} style="width:22px;height:22px;flex:none;margin:0"><div style="width:56px;height:56px;border-radius:10px;background:#e8eeea;flex:none;overflow:hidden">${x.im?`<img src="${esc(x.im)}" alt="" referrerpolicy="no-referrer" loading="lazy" style="width:100%;height:100%;object-fit:cover">`:''}</div>
<div style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.t)}</b>${x.dup?'<span class="gvchip w">Déjà dans votre boutique</span>':x.bad?'<span class="gvchip d">Non autorisé sur le Market</span>':`<div style="display:flex;gap:6px;align-items:center;margin-top:4px"><input type="number" inputmode="numeric" min="100" class="ipp" data-i="${i}" value="${x.p||''}" placeholder="Prix en F${x.nc?' ('+esc(x.nc)+' détecté)':''}" style="margin:0;padding:6px;width:120px;font-size:.9rem${x.p?'':';border-color:#e2a400'}">${sel(i)}</div>`}</div></div>`).join('')}
<label style="display:flex;gap:10px;align-items:flex-start;margin:12px 0 4px"><input type="checkbox" id="ipo" style="width:22px;height:22px;flex:none;margin:0"><span class="gvm" style="margin:0">Cette boutique m’appartient et j’ai le droit d’utiliser ses photos et ses textes.</span></label>
<label style="display:flex;gap:10px;align-items:flex-start;margin:8px 0"><input type="checkbox" id="ipp2" style="width:22px;height:22px;flex:none;margin:0"><span class="gvm" style="margin:0">Publier tout de suite. Sinon, les produits arrivent <b>masqués</b> et vous les publiez un par un.</span></label>
<button class="gvbtn" id="ipi">Importer les produits cochés</button><div class="gvm" id="ips"></div></div>`;
    q('#ipa',w).onclick=()=>R_.querySelectorAll('.ipk:not(:disabled)').forEach(c=>c.checked=true);q('#ipn',w).onclick=()=>R_.querySelectorAll('.ipk').forEach(c=>c.checked=false);
    q('#ipi',w).onclick=e=>busy(e.currentTarget,run)};
  async function run(){const ids=[...R_.querySelectorAll('.ipk:checked')].map(c=>+c.dataset.i);if(!ids.length)return say('Cochez au moins un produit.','bad');
    if(!q('#ipo',w).checked)return say('Cochez la case : cette boutique m’appartient.','bad');
    const pub=q('#ipp2',w).checked,st=q('#ips',w);let made=0,skip=[];
    for(let k=0;k<ids.length;k+=15){const part=ids.slice(k,k+15).map(i=>{const p=R_.querySelector('.ipp[data-i="'+i+'"]'),c=R_.querySelector('.ipc[data-i="'+i+'"]');return{i,price:p&&p.value?+p.value:undefined,cat:c?c.value:undefined}});
      st.textContent='Import en cours… '+Math.min(k+15,ids.length)+' / '+ids.length;
      try{const j=await gapi('mkImportRun',{scan:sc,picks:part,confirm:true,publish:pub},true);made+=j.made;skip=skip.concat(j.skipped||[])}catch(e){skip.push({t:'Lot '+(k/15+1),why:e.message});break}}
    try{ME=await api('mkMyShop')}catch(e){}
    R_.innerHTML=`<div class="gvx"><b>${made?'✅ '+made+' produit(s) importé(s)':'Aucun produit importé'}</b><p class="gvm">${made?(pub?'Ils sont en ligne.':'Ils sont <b>masqués</b> : ouvrez « Mes annonces » pour vérifier le prix et la photo, puis publiez.'):'Voir les raisons ci-dessous.'}</p>
${skip.length?`<div class="gvm"><b>Ignorés :</b><br>${skip.slice(0,20).map(s=>esc(s.t)+' — '+esc(s.why)).join('<br>')}</div>`:''}
<button class="gvbtn" id="ipv">Voir mes annonces</button>${more?'<button class="gvbtn g" id="ipx">Chercher la suite</button>':''}</div>`;
    q('#ipv',w).onclick=()=>{if(w.close)w.close();else w.remove();dash('prod')};const x=q('#ipx',w);if(x)x.onclick=()=>find(page+1)}
  async function find(pg){const b=q('#ipg',w);b.disabled=true;b.textContent='Recherche en cours…';
    try{if(typeof needCats==='function')await needCats();const j=await gapi('mkImportScan',{url:q('#ipu',w).value,page:pg},true);sc=j.scan;items=j.items;page=j.page;more=j.more;host=j.host;draw()}
    catch(e){say(e.message,'bad');if(pg>1)R_.innerHTML=''}finally{b.disabled=false;b.textContent='Chercher mes produits'}}
  q('#ipf',w).onsubmit=e=>{e.preventDefault();if(!q('#ipu',w).value.trim())return say('Collez le lien de votre boutique.','bad');find(1)}}
window._gvimp=openImport;
}/* fin IS_MK */

/* ---------- API publique ---------- */

/* --- sonnerie des livreurs : une course demandée par un vendeur fait sonner l'application ; le premier livreur qui accepte la prend --- */
(function(){
  let ac=null,tm=null,ov=null,poll=null;const dis=new Set();
  const st=document.createElement('style');st.textContent='.gvring{position:fixed;inset:0;z-index:99999;background:linear-gradient(160deg,#0a3d38,#0f6f62);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center}.gvring .ic{font-size:4.5rem;animation:gvr 1s infinite}.gvring h1{color:#fff;margin:.3em 0}.gvring p{margin:.2em 0;opacity:.95}.gvring .btn{display:block;width:100%;max-width:340px;border:0;border-radius:16px;padding:16px;font-size:1.1rem;font-weight:700;margin-top:12px}.gvring .ok{background:#1fa855;color:#fff}.gvring .no{background:rgba(255,255,255,.16);color:#fff}@keyframes gvr{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}';document.head.appendChild(st);
  function stop(){clearInterval(tm);tm=null;try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}if(ov){ov.remove();ov=null}}
  function beep(){try{const t=ac.currentTime;[[0,659],[.35,523]].forEach(x=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=x[1];g.gain.setValueAtTime(.0001,t+x[0]);g.gain.exponentialRampToValueAtTime(.4,t+x[0]+.03);g.gain.exponentialRampToValueAtTime(.0001,t+x[0]+.3);o.connect(g);g.connect(ac.destination);o.start(t+x[0]);o.stop(t+x[0]+.32)});navigator.vibrate&&navigator.vibrate([500,200,500])}catch(e){}}
  function ring(m){if(ov)return;dis.add(m.id);
    ov=document.createElement('div');ov.className='gvring';ov.dataset.id=m.id;
    ov.innerHTML=`<div class="ic">🛵</div><h1>Nouvelle course</h1><p><b>📦 ${esc(m.title)}</b></p><p>📍 ${esc(m.from_txt)}</p><p>🏁 ${esc(m.to_txt)}</p><p>💵 ${m.fee>0?'À encaisser : '+fF(m.fee):'Payé par le vendeur : '+fF(m.offer)}</p><button class="btn ok" id="gvrok">Voir la course</button><button class="btn no" id="gvrno">Plus tard</button>`;
    document.body.appendChild(ov);
    try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();beep();tm=setInterval(beep,1700)}catch(e){}
    q('#gvrok',ov).onclick=()=>{stop();openRider()};q('#gvrno',ov).onclick=stop}
  async function look(){if(document.hidden||ov)return;let j;try{j=await gapi('riderOpen',{},true)}catch(e){if(/non vérifié/i.test(e&&e.message||''))try{localStorage.removeItem('gvRd')}catch(x){}return}
    const m=(j.open||[]).find(x=>x.kind==='seller'&&!dis.has(x.id));if(m)ring(m)}
  async function sweep(){if(!ov)return;try{const j=await gapi('riderOpen',{},true);if(!(j.open||[]).some(x=>x.id==ov.dataset.id))stop()}catch(e){}}
  function start(){let on=false;try{on=localStorage.getItem('gvRd')==='1'&&!!tk()}catch(e){}if(!on||poll)return;poll=setInterval(()=>{look();sweep()},8000);setTimeout(look,2500)}
  window.addEventListener('load',start);document.addEventListener('visibilitychange',()=>{if(!document.hidden)look()});
  if(/[?&]rider=1\b/.test(location.search))window.addEventListener('load',()=>setTimeout(()=>{try{openRider()}catch(e){}},1200));
})();
/* ---------- Appels audio entre vendeurs (gratuits, dans l'application ; les numéros restent cachés) ---------- */
(function(){
const st=document.createElement('style');st.textContent=`.gvcb{border:0;background:var(--gp,#0a5a52);color:#fff;border-radius:999px;padding:8px 14px;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap}
.gvcall{position:fixed;inset:0;z-index:300;background:linear-gradient(180deg,#0a3f39,#0b5d4e 55%,#0a3f39);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 64px) 24px calc(env(safe-area-inset-bottom,0px) + 52px);font:16px/1.4 'Bricolage Grotesque',system-ui,sans-serif;text-align:center}
.gvcall .av{width:124px;height:124px;border-radius:50%;background:#fff;color:#0a5a52;display:flex;align-items:center;justify-content:center;font-size:3.4rem;font-weight:800;margin:0 auto 22px;position:relative}
.gvcall.ring .av:before,.gvcall.ring .av:after{content:"";position:absolute;inset:-8px;border-radius:50%;border:3px solid rgba(255,255,255,.55);animation:gvrp 1.6s infinite}.gvcall.ring .av:after{animation-delay:.8s}
@keyframes gvrp{from{transform:scale(.92);opacity:.9}to{transform:scale(1.32);opacity:0}}
.gvcall h2{margin:0;font-size:1.65rem}.gvcall .tp{font-size:.9rem;opacity:.8;margin-bottom:6px}.gvcall .stx{opacity:.9;margin-top:8px;font-size:1.1rem;min-height:1.6em}
.gvcall .sec{font-size:.8rem;opacity:.7;max-width:290px;margin:0 auto}
.gvcall .bt{display:flex;gap:38px;justify-content:center;align-items:flex-start}
.gvcall .bt div{display:flex;flex-direction:column;align-items:center}.gvcall .bt button{border:0;width:76px;height:76px;border-radius:50%;font-size:1.9rem;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}
.gvcall .bt span{font-size:.84rem;margin-top:9px;opacity:.92}
.gvcall .rd{background:#d93a2b}.gvcall .gr{background:#1fa463;animation:gvpl 1.2s infinite}@keyframes gvpl{50%{transform:scale(1.08)}}.gvcall .mu{background:rgba(255,255,255,.2)}.gvcall .mu.on{background:#fff;color:#0a5a52}`;
document.head.appendChild(st);
let cur=null,ctx=null,rt=0,bt=0;
const sel=()=>{try{const o=JSON.parse(localStorage.getItem('gvbal')||'null');return !!(o&&o.s&&o.k===tk().slice(-10))||!!(typeof ME!=='undefined'&&ME&&ME.shop)}catch(e){return false}};
const unlock=()=>{try{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();if(cur&&cur.in&&!rt&&ctx.state!=='closed')ringStart()}catch(e){}};
['touchstart','pointerdown','click','keydown'].forEach(ev=>document.addEventListener(ev,unlock,{passive:true,capture:true}));
function ringOnce(){if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime;
  for(let i=0;i<4;i++)[880,1175].forEach(f=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='triangle';o.frequency.value=f;o.connect(g);g.connect(ctx.destination);const s=t+i*.24;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.95,s+.02);g.gain.setValueAtTime(.95,s+.13);g.gain.linearRampToValueAtTime(0,s+.18);o.start(s);o.stop(s+.2)})}
function ringStart(){if(rt)return;ringOnce();try{navigator.vibrate&&navigator.vibrate([500,200,500,200,500])}catch(e){}rt=setInterval(()=>{ringOnce();try{navigator.vibrate&&navigator.vibrate([500,200,500,200,500])}catch(e){}},2600)}
function ringStop(){if(rt){clearInterval(rt);rt=0}try{navigator.vibrate&&navigator.vibrate(0)}catch(e){}}
function backStart(){if(bt)return;const f=()=>{if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=425;o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.03);g.gain.setValueAtTime(.22,t+1);g.gain.linearRampToValueAtTime(0,t+1.05);o.start(t);o.stop(t+1.1)};f();bt=setInterval(f,3500)}
function backStop(){if(bt){clearInterval(bt);bt=0}}
async function clearNotif(){try{const r=await navigator.serviceWorker.getRegistration();if(r)(await r.getNotifications({tag:'tg-call'})).forEach(n=>n.close())}catch(e){}}
const mmss=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
function screen(o){const d=document.createElement('div');d.className='gvcall'+(o.mode==='in'||o.mode==='out'?' ring':'');d.setAttribute('role','dialog');d.setAttribute('aria-label','Appel');
  const ini=(String(o.name||'?').trim()[0]||'?').toUpperCase();
  d.innerHTML=`<div><div class="av">${esc(ini)}</div><div class="tp">${o.mode==='in'?'Appel entrant · Afreasy':'Appel Afreasy'}</div><h2>${esc(o.name||'Vendeur')}</h2><div class="stx" aria-live="polite">${esc(o.status||'')}</div></div><div class="sec">Appel gratuit dans l’application. Votre numéro reste caché.</div><div class="bt"></div>`;
  document.body.appendChild(d);document.body.style.overflow='hidden';
  const bts=d.querySelector('.bt'),add=(cls,ic,lb,fn)=>{const w=document.createElement('div');w.innerHTML=`<button type="button" class="${cls}" aria-label="${esc(lb)}">${ic}</button><span>${esc(lb)}</span>`;w.firstChild.onclick=fn;bts.appendChild(w);return w.firstChild};
  return{el:d,add,clear:()=>{bts.innerHTML=''},status:t=>{d.querySelector('.stx').textContent=t},ring:on=>d.classList.toggle('ring',!!on),close:()=>{d.remove();if(!document.querySelector('.gvp'))document.body.style.overflow=''}}}
function cleanup(){const c=cur;if(!c)return;ringStop();backStop();clearInterval(c.pt);clearInterval(c.tt);clearTimeout(c.to);try{c.pc&&c.pc.close()}catch(e){}try{c.stream&&c.stream.getTracks().forEach(t=>t.stop())}catch(e){}try{c.au&&c.au.remove()}catch(e){}clearNotif()}
function finish(msg,ms){const c=cur;if(!c||c.done)return;c.done=1;cleanup();c.ui.clear();c.ui.ring(false);c.ui.status(msg);setTimeout(()=>{c.ui.close()},ms||1800);cur=null}
function wire(c){ // ce qui est commun à l'appelant et à l'appelé : micro coupé, raccrocher, durée, état de la ligne
  c.ui.clear();
  c.ui.add('rd','<i style="display:inline-block;transform:rotate(135deg);font-style:normal">📞</i>','Raccrocher',()=>hang(c));
  c.ui.ring(false)}
async function hang(c){if(c!==cur)return;const t=c.t0?' · '+mmss(Math.round((Date.now()-c.t0)/1000)):'';if(c.id)gapi('callEnd',{id:c.id},true).catch(()=>{});finish('Appel terminé'+t)}
function connected(c){if(c.t0)return;c.t0=Date.now();ringStop();backStop();c.ui.ring(false);const sc=c.ui.el.querySelector('.sec');if(sc)sc.style.visibility='hidden';c.ui.status('00:00');c.tt=setInterval(()=>c.ui.status(mmss(Math.round((Date.now()-c.t0)/1000))),1000)}
function watch(c){c.pc.onconnectionstatechange=()=>{const s=c.pc.connectionState;if(s==='connected')connected(c);else if(s==='failed')finish('Connexion perdue. Réessayez.',2200)};
  c.pt=setInterval(async()=>{if(c!==cur)return;try{const j=await gapi('callPoll',{id:c.id},true);
    if(c.out&&j.status==='live'&&j.answer&&!c.rem){c.rem=1;backStop();wire(c);c.ui.status('Connexion…');await c.pc.setRemoteDescription({type:'answer',sdp:j.answer})}
    if(j.status==='declined')finish('Appel refusé');else if(j.status==='missed')finish(c.out?'Pas de réponse':'Appel manqué');else if(j.status==='ended'&&c!==null)finish('Appel terminé'+(c.t0?' · '+mmss(Math.round((Date.now()-c.t0)/1000)):''))}catch(e){}},1500)}
const gathered=pc=>new Promise(ok=>{if(pc.iceGatheringState==='complete')return ok();let rl=0;const f=()=>{if(pc.iceGatheringState==='complete'){pc.removeEventListener('icegatheringstatechange',f);ok()}};pc.addEventListener('icegatheringstatechange',f);pc.addEventListener('icecandidate',e=>{if(e.candidate&&e.candidate.type==='relay'&&!rl){rl=1;setTimeout(ok,600)}});setTimeout(ok,3500)});
async function mic(){try{return await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){throw new Error('Autorisez le micro pour passer ou recevoir un appel.')}}
function mkPC(c,ice){const pc=new RTCPeerConnection({iceServers:ice&&ice.length?ice:[{urls:'stun:stun.cloudflare.com:3478'}]});c.pc=pc;c.stream.getTracks().forEach(t=>pc.addTrack(t,c.stream));
  const au=document.createElement('audio');au.autoplay=true;au.setAttribute('playsinline','');au.style.display='none';document.body.appendChild(au);c.au=au;pc.ontrack=e=>{au.srcObject=e.streams[0];au.play().catch(()=>{})};return pc}
async function startCall(thread,name){
  if(needLogin())return;if(cur){say('Un appel est déjà en cours.');return}
  if(!window.RTCPeerConnection||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){say('Ce navigateur ne permet pas les appels. Ouvrez Afreasy dans Chrome.','bad');return}
  unlock();const ui=screen({name,status:'Préparation…',mode:'out'});const c=cur={ui,out:1,name};
  ui.add('rd','<i style="display:inline-block;transform:rotate(135deg);font-style:normal">📞</i>','Annuler',()=>hang(c));
  try{
    const [cfg,stream]=await Promise.all([gapi('callConfig',{},true),mic()]);if(c!==cur){stream.getTracks().forEach(t=>t.stop());return}
    c.stream=stream;const pc=mkPC(c,cfg.ice);const off=await pc.createOffer();await pc.setLocalDescription(off);await gathered(pc);
    const j=await gapi('callStart',{thread,offer:pc.localDescription.sdp},true);if(c!==cur){gapi('callEnd',{id:j.id},true).catch(()=>{});return}
    c.id=j.id;ui.status('Ça sonne…');backStart();ui.ring(true);ui.clear();ui.add('rd','<i style="display:inline-block;transform:rotate(135deg);font-style:normal">📞</i>','Annuler',()=>hang(c));watch(c);
    c.to=setTimeout(()=>{if(c===cur&&!c.t0){gapi('callEnd',{id:c.id},true).catch(()=>{});finish('Pas de réponse')}},46000)
  }catch(e){if(c===cur)finish(e.message||'Appel impossible',2600)}}
async function showIncoming(inc,ice){
  if(cur){if(cur.id!==inc.id)gapi('callEnd',{id:inc.id},true).catch(()=>{});return}
  const ui=screen({name:inc.from,status:'Appel entrant…',mode:'in'}),c=cur={ui,in:1,id:inc.id,name:inc.from};
  ui.add('rd','<i style="display:inline-block;transform:rotate(135deg);font-style:normal">📞</i>','Refuser',()=>{gapi('callEnd',{id:c.id},true).catch(()=>{});finish('Appel refusé',900)});
  ui.add('gr','📞','Répondre',async()=>{
    ringStop();ui.status('Connexion…');
    try{c.stream=await mic();const pc=mkPC(c,ice);await pc.setRemoteDescription({type:'offer',sdp:inc.offer});const an=await pc.createAnswer();await pc.setLocalDescription(an);await gathered(pc);
      await gapi('callAnswer',{id:c.id,answer:pc.localDescription.sdp},true);if(c!==cur)return;wire(c);ui.status('Connexion…');watch(c);clearNotif()}
    catch(e){if(c===cur){gapi('callEnd',{id:c.id},true).catch(()=>{});finish(e.message||'Réponse impossible',2600)}}});
  c.pt=setInterval(async()=>{if(c!==cur||c.pc)return;try{const j=await gapi('callPoll',{id:c.id},true);if(j.status!=='ring'&&!c.pc)finish('Appel manqué')}catch(e){}},2000);
  unlock();if(ctx&&ctx.state==='running')ringStart()}
let chk=0;
async function check(){if(cur||chk||!tk())return;chk=1;try{const j=await gapi('callPoll',{},true);if(j&&j.incoming)showIncoming(j.incoming,j.ice)}catch(e){}chk=0}
try{const u=new URL(location.href);if(u.searchParams.get('call')){u.searchParams.delete('call');history.replaceState(null,'',u.pathname+(u.search||'')+u.hash);setTimeout(check,600)}}catch(e){}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.call)check()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&sel())check()});
setInterval(()=>{if(!document.hidden&&sel())check()},20000);setInterval(micAsk,30000);setTimeout(micAsk,8000);
async function micAsk(){
  try{if(cur||!tk()||!sel()||!navigator.permissions||!navigator.mediaDevices)return;
    if(document.querySelector('.gvs,.gvp,.gvcall'))return;
    const last=+localStorage.getItem('gvmic')||0;if(last&&Date.now()-last<86400000)return;
    const p=await navigator.permissions.query({name:'microphone'});if(p.state!=='prompt')return;
    localStorage.setItem('gvmic',String(Date.now()));
    const sh=sheet(`<h1>Activer les appels</h1><p class="gvm">Pour parler à un autre vendeur, Afreasy a besoin du micro. Votre téléphone vous le demande une seule fois, puis vous décrochez et vous parlez directement.</p><button class="gvbtn" id="gvmk">Autoriser le micro</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Plus tard</button>`);
    sh.querySelector('#gvmk').onclick=async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:true});s.getTracks().forEach(t=>t.stop());try{localStorage.setItem('gvmic','1')}catch(e){}sh.remove();say('Appels activés ✅','ok')}catch(e){sh.remove();say('Micro refusé. Vous pourrez l’autoriser dans les réglages du navigateur.','bad')}}}catch(e){}}
window.gvCall={start:startCall,check,micAsk};
})();
window.GV={imp:()=>(window._gvimp?window._gvimp():null),chat:openChat,inbox:openInbox,id:openId,help:openHelp,ticket:newTicket,survey:maybeSurvey,usage:askUsage,deliv:delivRequest,track:delivTrack,rider:openRider,boot,
  download:async ref=>{const j=await gapi('mkDocLink',{ref});window.open(j.url,'_blank')},
  chatShop:async(shopId,name,productId)=>{if(needLogin())return;await boot();const id=await myId();openChat('m:'+shopId+':'+id,name,{productId})},
  ai:()=>(window._gvai?window._gvai():null),
  needUsage:m=>!!(m&&m.user&&!m.user.usage)};
})();


/* Défilement automatique d'une rangée (bannières, annonces) : s'arrête dès que la personne touche, reprend après quelques secondes. */
(function(){
window.autoSlide=function(el,ms){
  if(!el||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  let hold=0;const stop=()=>{hold=Date.now()+8000};
  ['touchstart','pointerdown','wheel','mousedown'].forEach(e=>el.addEventListener(e,stop,{passive:true}));
  const t=setInterval(()=>{
    if(!el.isConnected){clearInterval(t);return}
    if(document.hidden||Date.now()<hold)return;
    const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    const k=el.children[0];if(!k||el.scrollWidth<=el.clientWidth+4)return;
    const cs=getComputedStyle(el),gap=parseFloat(cs.columnGap||cs.gap)||10,step=k.getBoundingClientRect().width+gap;
    if(el.scrollLeft+el.clientWidth>=el.scrollWidth-6)el.scrollTo({left:0,behavior:'smooth'});
    else el.scrollBy({left:step,behavior:'smooth'});
  },ms||4000)};
})();
