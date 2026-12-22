/* GANCHEHO v2 — écrans partagés (Market + tontine) */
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
async function gapi(a,d,quiet){
  try{const r=await fetch(API_,{method:'POST',body:JSON.stringify(Object.assign({a,token:tk()},d||{}))});const j=await r.json();if(!j.ok)throw new Error(j.error||'Erreur');return j}
  catch(e){const m=e.message==='Failed to fetch'?'Connexion impossible. Vérifiez votre réseau.':e.message;if(!quiet)say(m,'bad');throw new Error(m)}}
async function busy(btn,fn){if(btn.dataset.gb)return;btn.dataset.gb=1;btn.disabled=true;try{await fn()}catch(e){}finally{delete btn.dataset.gb;btn.disabled=false}}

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
.gvl{display:block;font-weight:700;font-size:.86rem;margin-top:8px}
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
  async function load(){try{const j=await gapi('chatList',{thread},true);role=j.role;draw(j.msgs)}catch(e){if(!stop){box.innerHTML=`<div class="gvx d">${esc(e.message)}</div>`;stop=true}}}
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

/* ---------- vérification d'identité (parcours guidé) ---------- */
(function(){const st=document.createElement('style');st.textContent=`.gvst{display:flex;gap:4px;margin:2px 0 14px}.gvst i{flex:1;text-align:center;font-style:normal;font-size:.7rem;color:var(--gm);position:relative;padding-top:20px}.gvst i:before{content:attr(data-n);position:absolute;top:0;left:50%;transform:translateX(-50%);width:20px;height:20px;border-radius:50%;background:var(--gl);color:var(--gm);font-weight:800;font-size:.72rem;line-height:20px}.gvst i.on:before{background:var(--gp);color:#fff}.gvst i.ok:before{content:"✓";background:var(--go,#1f9d63);color:#fff}.gvst i.on,.gvst i.ok{color:var(--gt,#10261d);font-weight:700}
.gvdoc{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:2px solid var(--gl);background:var(--gc);border-radius:14px;padding:11px 12px;margin:7px 0;font:inherit;color:inherit;cursor:pointer}.gvdoc.on{border-color:var(--gp);background:#e9f6f1}.gvdoc b{display:block}.gvdoc span.i{font-size:1.7rem}.gvdoc small{color:var(--gm)}
.gvfr{position:relative;margin:8px 0;border-radius:14px;background:#0f1d19;aspect-ratio:3/2;display:flex;align-items:center;justify-content:center;overflow:hidden}.gvfr img{width:100%;height:100%;object-fit:contain}.gvfr svg{width:100%;height:100%}
.gvtip{margin:6px 0;padding:0;list-style:none;font-size:.88rem}.gvtip li{padding:3px 0 3px 24px;position:relative}.gvtip li:before{content:"✔";position:absolute;left:0;color:var(--go,#1f9d63);font-weight:800}.gvtip li.no:before{content:"✖";color:#c0392b}
.gvtl{border-left:3px solid var(--gl);margin:10px 0 4px 8px;padding-left:14px}.gvtl div{position:relative;padding:6px 0;font-size:.92rem}.gvtl div:before{content:"";position:absolute;left:-21px;top:11px;width:11px;height:11px;border-radius:50%;background:var(--gl)}.gvtl div.ok:before{background:var(--go,#1f9d63)}.gvtl div.on:before{background:#f0b52f}.gvsm{display:flex;gap:10px;align-items:center;margin:8px 0}.gvsm img{width:74px;height:54px;object-fit:cover;border-radius:8px;background:#000}`;document.head.appendChild(st)})();
const ID_DOCS={cni:{i:'🪪',n:'Carte nationale d’identité',s:'Recto et verso',back:1},passport:{i:'📘',n:'Passeport',s:'Page avec votre photo',back:0},permis:{i:'🚗',n:'Permis de conduire',s:'Recto et verso',back:1}};
const ID_SVG={doc:'<svg viewBox="0 0 300 200"><rect x="40" y="35" width="220" height="130" rx="12" fill="#e9f6f1" opacity=".16"/><g fill="none" stroke="#6fe0b5" stroke-width="5" stroke-linecap="round"><path d="M40 62V47a12 12 0 0112-12h15"/><path d="M233 35h15a12 12 0 0112 12v15"/><path d="M260 138v15a12 12 0 01-12 12h-15"/><path d="M67 165H52a12 12 0 01-12-12v-15"/></g><circle cx="90" cy="85" r="18" fill="#fff" opacity=".35"/><rect x="125" y="72" width="110" height="9" rx="4" fill="#fff" opacity=".3"/><rect x="125" y="92" width="80" height="9" rx="4" fill="#fff" opacity=".3"/><rect x="62" y="125" width="170" height="9" rx="4" fill="#fff" opacity=".25"/></svg>',
selfie:'<svg viewBox="0 0 300 200"><ellipse cx="150" cy="100" rx="58" ry="76" fill="none" stroke="#6fe0b5" stroke-width="5" stroke-dasharray="10 8"/><circle cx="150" cy="82" r="24" fill="#fff" opacity=".3"/><path d="M100 168c6-30 28-44 50-44s44 14 50 44" fill="#fff" opacity=".25"/></svg>'};
function idImgCheck(d){return new Promise(ok=>{const im=new Image();im.onload=()=>{let w='';if(Math.max(im.width,im.height)<640)w='La photo est petite : rapprochez-vous pour que le texte soit lisible.';try{const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.drawImage(im,0,0,48,48);const p=x.getImageData(0,0,48,48).data;let s=0;for(let i=0;i<p.length;i+=4)s+=(p[i]+p[i+1]+p[i+2])/3;s/=2304;if(s<45)w='La photo est trop sombre : placez-vous près d’une fenêtre ou d’une lampe.';else if(s>238)w='La photo est trop claire (reflet ou flash) : évitez le reflet sur la pièce.'}catch(e){}ok(w)};im.onerror=()=>ok('');im.src=d})}
async function openId(){if(needLogin())return;
  const w=panel('Vérifier mon identité','<div class="gvm">Chargement…</div>');const c=q('.gvc',w);
  let s;try{s=await gapi('idStatus',{},true)}catch(e){c.innerHTML=`<div class="gvx d">${esc(e.message)}</div>`;return}
  const dn=ID_DOCS[s.doc]?ID_DOCS[s.doc].n:'pièce d’identité';
  if(s.verified||s.status==='approved'){c.innerHTML=`<div class="gvx ok" style="text-align:center"><div style="font-size:3rem">🛡️</div><span class="gvsh">✔ Compte vérifié</span><p>Votre identité est confirmée${s.name?' au nom de <b>'+esc(s.name)+'</b>':''}.</p><p class="gvm">Vous pouvez retirer l’argent de vos ventes et booster vos annonces. Le badge vert « Compte vérifié » est visible sur votre boutique.</p></div>`;return}
  if(s.status==='pending'){c.innerHTML=`<div class="gvx w"><div style="text-align:center;font-size:2.4rem">⏳</div><h2 style="text-align:center;margin:4px 0">Dossier en cours d’examen</h2><div class="gvtl"><div class="ok">Dossier envoyé${s.at?' · '+esc(fdt(s.at)):''}</div><div class="on">Examen par l’équipe de vérification</div><div>Résultat par notification</div></div><p class="gvm">Délai habituel : moins de 24 heures. Vous n’avez rien d’autre à faire. Vos documents (${esc(dn)} et selfie) ne sont visibles que par l’équipe de vérification.</p></div>`;return}
  const S={doc:'',name:'',birth:'',front:'',back:'',selfie:'',step:0,warn:{}};
  const STEPS=['Pièce','Photos','Selfie','Envoi'];
  const bar=()=>`<div class="gvst">${STEPS.map((t,i)=>`<i data-n="${i+1}" class="${i<S.step?'ok':i===S.step?'on':''}">${t}</i>`).join('')}</div>`;
  const nav=(back)=>back?`<button class="gvbtn g" id="idb">← Retour</button>`:'';
  const prevImg=(d,lab,fn)=>`<div class="gvfr">${d?`<img src="${d}" alt="">`:ID_SVG[fn]}</div>${S.warn[lab]?`<div class="gvx w" style="font-size:.88rem">⚠ ${esc(S.warn[lab])}</div>`:''}`;
  function r0(){const dd=ID_DOCS[S.doc];c.innerHTML=`${bar()}${s.status==='rejected'?`<div class="gvx d"><b>Dossier précédent refusé</b><div class="gvm">${esc(s.note||'Photos illisibles : recommencez.')}</div></div>`:''}
<h2 style="margin:0 0 4px">Quelle pièce utilisez-vous ?</h2><p class="gvm" style="margin:0 0 6px">Pour retirer l’argent de vos ventes, booster vos annonces et obtenir le badge « Compte vérifié ».</p>
${Object.keys(ID_DOCS).map(k=>`<button type="button" class="gvdoc ${S.doc===k?'on':''}" data-k="${k}"><span class="i">${ID_DOCS[k].i}</span><span><b>${ID_DOCS[k].n}</b><small>${ID_DOCS[k].s}</small></span></button>`).join('')}
<span class="gvl">Nom et prénom (comme sur la pièce)</span><input id="idn" autocomplete="name" maxlength="80" placeholder="Ex. KOUASSI Jean" value="${esc(S.name)}">
<span class="gvl">Date de naissance</span><input id="idd" type="date" max="${new Date().toISOString().slice(0,10)}" value="${esc(S.birth)}">
<button class="gvbtn" id="idnx">Continuer</button>`;
    c.querySelectorAll('.gvdoc').forEach(b=>b.onclick=()=>{S.name=q('#idn',c).value;S.birth=q('#idd',c).value;S.doc=b.dataset.k;r0()});
    q('#idnx',c).onclick=()=>{S.name=q('#idn',c).value.trim();S.birth=q('#idd',c).value;if(!S.doc)return say('Choisissez le type de pièce.','bad');if(S.name.length<3||!/\s/.test(S.name))return say('Écrivez votre nom et prénom comme sur la pièce.','bad');if(!S.birth)return say('Indiquez votre date de naissance.','bad');S.step=1;r1()}}
  function r1(){const dd=ID_DOCS[S.doc];c.innerHTML=`${bar()}<h2 style="margin:0 0 4px">Photographiez votre ${esc(dd.n.toLowerCase())}</h2>
<span class="gvl">${dd.back?'Recto (côté photo)':'Page avec votre photo'}</span>${prevImg(S.front,'front','doc')}<button class="gvbtn ${S.front?'g':''}" id="p1">${S.front?'↻ Reprendre la photo':'📷 Photographier la pièce'}</button>
${dd.back?`<span class="gvl">Verso</span>${prevImg(S.back,'back','doc')}<button class="gvbtn ${S.back?'g':''}" id="p2">${S.back?'↻ Reprendre la photo':'📷 Photographier le verso'}</button>`:''}
<ul class="gvtip"><li>Posez la pièce à plat, sur un fond uni</li><li>Les 4 coins et tout le texte doivent être visibles</li><li>Bonne lumière, sans reflet ni flash</li><li class="no">Pas de photo floue, coupée ou d’une capture d’écran</li></ul>
<button class="gvbtn" id="idnx">Continuer</button>${nav(1)}`;
    const pk=(id,key)=>{const el=q(id,c);if(el)el.onclick=async()=>{const d=await pickPhoto('environment');if(!d)return;S[key]=d;S.warn[key]=await idImgCheck(d);r1()}};pk('#p1','front');pk('#p2','back');
    q('#idb',c).onclick=()=>{S.step=0;r0()};
    q('#idnx',c).onclick=()=>{if(!S.front)return say('Ajoutez la photo de votre pièce.','bad');if(dd.back&&!S.back)return say('Ajoutez aussi le verso.','bad');S.step=2;r2()}}
  function r2(){c.innerHTML=`${bar()}<h2 style="margin:0 0 4px">Prenez un selfie</h2><p class="gvm" style="margin:0">Nous comparons votre visage à la photo de la pièce.</p>${prevImg(S.selfie,'selfie','selfie')}<button class="gvbtn ${S.selfie?'g':''}" id="p3">${S.selfie?'↻ Reprendre le selfie':'🤳 Prendre mon selfie'}</button>
<ul class="gvtip"><li>Visage entier, de face, bien éclairé</li><li>Sans lunettes de soleil, casquette ou masque</li><li>Une seule personne sur la photo</li></ul><button class="gvbtn" id="idnx">Continuer</button>${nav(1)}`;
    q('#p3',c).onclick=async()=>{const d=await pickPhoto('user');if(!d)return;S.selfie=d;S.warn.selfie=await idImgCheck(d);r2()};
    q('#idb',c).onclick=()=>{S.step=1;r1()};q('#idnx',c).onclick=()=>{if(!S.selfie)return say('Ajoutez votre selfie.','bad');S.step=3;r3()}}
  function r3(){const dd=ID_DOCS[S.doc],sm=(d,l,go)=>`<div class="gvsm"><img src="${d}" alt=""><div style="flex:1"><b>${l}</b></div><button type="button" class="gvbtn g sm" style="width:auto;margin:0" data-go="${go}">Modifier</button></div>`;
    c.innerHTML=`${bar()}<h2 style="margin:0 0 4px">Vérifiez avant d’envoyer</h2>
<div class="gvx"><div><b>${esc(S.name)}</b><div class="gvm">${esc(dd.n)} · né(e) le ${esc(S.birth.split('-').reverse().join('/'))}</div></div><button type="button" class="gvbtn g sm" style="width:auto;margin:6px 0 0" data-go="0">Modifier mes informations</button></div>
${sm(S.front,dd.back?'Pièce · recto':'Pièce · page photo',1)}${S.back?sm(S.back,'Pièce · verso',1):''}${sm(S.selfie,'Selfie',2)}
<div class="gvx" style="font-size:.86rem">🔒 Vos photos sont vues uniquement par l’équipe de vérification GANCHEHO, jamais par le public ni par les vendeurs. Si le dossier est refusé, elles sont supprimées.</div>
<label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" id="ic" style="width:auto;margin-top:5px"><span class="gvm">Je confirme que ces documents sont les miens et que les informations sont exactes. J’accepte que GANCHEHO les utilise pour vérifier mon identité.</span></label>
<button class="gvbtn" id="isd">Envoyer mon dossier</button>${nav(1)}`;
    c.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{S.step=+b.dataset.go;[r0,r1,r2][S.step]()});q('#idb',c).onclick=()=>{S.step=2;r2()};
    q('#isd',c).onclick=function(){if(!q('#ic',c).checked){say('Cochez la case pour confirmer.','bad');return}
      busy(this,async()=>{await gapi('idSubmit',{docType:S.doc,name:S.name,birth:S.birth,front:S.front,back:S.back||'',selfie:S.selfie});MY=null;c.innerHTML=`<div class="gvx ok" style="text-align:center"><div style="font-size:3rem">✅</div><h2 style="margin:4px 0">Dossier envoyé</h2><p class="gvm">Notre équipe l’examine, en général en moins de 24 heures. Vous recevrez une notification avec le résultat.</p><button class="gvbtn" id="idc">Fermer</button></div>`;q('#idc',c).onclick=()=>w.close()})}}
  r0()}

/* ---------- aide : assistant + réclamations ---------- */
function openHelp(ref0){if(needLogin())return;
  const w=panel('Aide et réclamations',`<div class="gvx"><b>🤖 Assistant GANCHEHO</b><div class="gvch" id="hb" style="margin-top:8px"></div><div id="hq" style="margin:6px 0"></div><form id="hf" style="display:flex;gap:8px"><input id="ht" placeholder="Posez votre question…" maxlength="400" style="margin:0"><button class="gvbtn" style="width:60px;margin:0">➤</button></form></div>
<button class="gvbtn g" id="hn">⚠ Ouvrir une réclamation</button><h2>Mes réclamations</h2><div id="hl"><div class="gvm">Chargement…</div></div>`);
  const bx=q('#hb',w);let ref=ref0||'',hist=[],wait=false;
  const ASK=['Comment fonctionne la tontine ?','Quels sont les frais du Market ?','Comment vendre un article ?','Comment marche la livraison ?','Comment vérifier mon compte ?'];
  const add=(t,me)=>{hist.push({me:!!me,t});bx.insertAdjacentHTML('beforeend',`<div class="gvmsg ${me?'me':''}">${esc(t)}</div>`);bx.lastChild.scrollIntoView({block:'nearest'})};
  const chips=l=>{const h=q('#hq',w);h.innerHTML=(l||[]).map(t=>`<button type="button" class="gvbtn g sm" style="display:inline-block;width:auto;margin:3px 4px 3px 0">${esc(t)}</button>`).join('');h.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{if(/réclamation/i.test(l[i]))newTicket(ref);else ask(l[i])})};
  async function ask(t){if(wait)return;wait=true;add(t,1);const m=/\b(?:MKT|CRD|PAY|BST)-[A-Za-z0-9]{4,}\b/i.exec(t);if(m)ref=m[0].toUpperCase();
    bx.insertAdjacentHTML('beforeend','<div class="gvmsg" id="hty">✍️ …</div>');q('#hty',w).scrollIntoView({block:'nearest'});
    try{const j=await gapi('assist',{q:t,ref,hist:hist.slice(-7,-1)},true);q('#hty',w).remove();add(j.reply);chips(j.suggest)}catch(e){const y=q('#hty',w);if(y)y.remove();add(e.message);chips(ASK)}finally{wait=false}}
  add('Bonjour 👋 Je suis l’assistant GANCHEHO. Posez-moi vos questions sur la tontine, le Market, les frais, la livraison, la vérification d’identité… Si vous me donnez le code d’un achat (MKT-… ou CRD-…), je vous dis où il en est.');chips(ASK);
  q('#hf',w).onsubmit=e=>{e.preventDefault();const t=q('#ht',w).value.trim();if(t){q('#ht',w).value='';ask(t)}};
  if(ref0)ask(ref0);
  q('#hn',w).onclick=()=>newTicket(ref);
  const lt=async()=>{try{const j=await gapi('ticketMine',{},true);q('#hl',w).innerHTML=j.tickets.length?j.tickets.map(t=>`<div class="gvx ${t.status==='closed'?'':'w'}"><b>${esc(t.subject)}</b> <span class="gvchip ${t.status==='closed'?'ok':'w'}">${t.status==='closed'?'Résolue':'En cours'}</span><div class="gvm">${fdt(t.created)}</div>${t.replies.map(r=>`<div class="gvmsg" style="max-width:100%;margin-top:6px"><b>GANCHEHO :</b> ${esc(r.body)}<small>${fdt(r.created)}</small></div>`).join('')}</div>`).join(''):'<div class="gvm">Aucune réclamation.</div>'}catch(e){q('#hl',w).innerHTML=`<div class="gvx d">${esc(e.message)}</div>`}};
  lt();w._reload=lt}
function newTicket(ref){const sh=sheet(`<h1>Ouvrir une réclamation</h1><p class="gvm">Une personne de l’équipe vous répond ici, dans « Aide et réclamations ».</p>
<label class="gvl">Code de l’achat (si vous l’avez)</label><input id="tr" value="${esc(ref||'')}" placeholder="MKT-…" autocapitalize="characters">
<label class="gvl">Sujet</label><input id="ts" maxlength="80" placeholder="Ex. Colis non reçu">
<label class="gvl">Que s’est-il passé ?</label><textarea id="tb" rows="4" maxlength="1000"></textarea>
<button class="gvbtn" id="tg">Envoyer</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
  q('#tg',sh).onclick=function(){busy(this,async()=>{await gapi('ticketNew',{ref:q('#tr',sh).value,subject:q('#ts',sh).value,body:q('#tb',sh).value});sh.remove();say('Réclamation envoyée. Nous vous répondons vite.','ok');const w=stack[stack.length-1];if(w&&w._reload)w._reload()})}}

/* ---------- avis après achat ---------- */
async function maybeSurvey(){if(!tk()||sessionStorage.getItem('gvsv'))return;sessionStorage.setItem('gvsv','1');
  let j;try{j=await gapi('surveyPending',{},true)}catch(e){return}if(!j.ask)return;
  let rec=null,hap=null,stars=0;
  const sh=sheet(`<h1>Votre avis compte 💚</h1><p class="gvm">Achat : ${esc(j.ask.title)}</p>
<span class="gvl">Avez-vous bien reçu votre précédent achat ?</span><div><button class="gvbtn g sm" data-r="1">Oui</button><button class="gvbtn g sm" data-r="0">Non</button></div>
<span class="gvl">Êtes-vous satisfait de T-GANCHEHO ?</span><div><button class="gvbtn g sm" data-h="1">Oui</button><button class="gvbtn g sm" data-h="0">Pas vraiment</button></div>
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
  const w=panel('Bienvenue sur GANCHEHO',`<p style="font-size:1.05rem">Que voulez-vous faire sur GANCHEHO ?</p><p class="gvm">Votre choix décide de votre page d’accueil. Vous pourrez toujours utiliser les deux.</p>
<div class="gvpick"><button data-u="buy_sell"><b>🛒 Acheter et vendre</b><span class="gvm">Market GANCHEHO : boutiques, achats à crédit, livraison</span></button>
<button data-u="save"><b>💰 Épargner</b><span class="gvm">T-GANCHEHO : mettez un peu d’argent de côté chaque jour</span></button>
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
  if(me.status==='blocked'){c.innerHTML='<div class="gvx d"><b>Compte livreur suspendu</b><div class="gvm">Contactez l’assistance.</div></div>';return}
  let watch=null,last=0,active=new Set();
  const track=()=>{if(!navigator.geolocation||watch!==null||!active.size)return;
    watch=navigator.geolocation.watchPosition(p=>{const n=Date.now();if(n-last<12000)return;last=n;active.forEach(id=>gapi('riderLoc',{id,lat:p.coords.latitude,lng:p.coords.longitude},true).catch(()=>{}))},()=>{say('Activez la localisation du téléphone pour être suivi pendant la course.','bad')},{enableHighAccuracy:true,maximumAge:5000});};
  const untrack=()=>{if(watch!==null){navigator.geolocation.clearWatch(watch);watch=null}};
  w._timer=null;const oldDone=w._done;w._done=()=>{untrack();oldDone()};
  async function load(){let j;try{j=await gapi('riderOpen',{},true)}catch(e){c.innerHTML=`<div class="gvx d">${esc(e.message)}</div>`;return}
    active=new Set(j.mine.map(m=>m.id));if(active.size)track();else untrack();
    c.innerHTML=`<div class="gvx ok"><span class="gvsh">✔ Livreur vérifié</span><div class="gvm" style="margin-top:6px">Zone : ${esc(me.zone||'')}. Le client vous paie à l’arrivée. Gardez l’application ouverte pendant une course : votre position n’est partagée que pendant la course.</div></div>
<h2>Mes courses en cours</h2>${j.mine.length?j.mine.map(m=>`<div class="gvx w"><b>${esc(m.title)}</b> <span class="gvchip">${esc((DST[m.status]||[0,m.status])[1])}</span><div class="gvm">De : ${esc(m.from_txt)}<br>Vers : ${esc(m.to_txt)}<br>Prix : <b>${fF(m.price||m.offer)}</b> (payé par le client à l’arrivée)</div>
${m.status==='accepted'?`<label class="gvl">Code de retrait donné par le vendeur</label><input data-pc="${m.id}" inputmode="numeric" maxlength="4" placeholder="4 chiffres"><button class="gvbtn sm" data-pk="${m.id}">Colis récupéré</button>`:`<label class="gvl">Code de remise donné par le client</label><input data-dc="${m.id}" inputmode="numeric" maxlength="4" placeholder="4 chiffres"><button class="gvbtn sm" data-dl="${m.id}">Colis remis</button>`}
<button class="gvbtn g sm" data-ch="${m.id}">💬 Client</button></div>`).join(''):'<div class="gvm">Aucune course en cours.</div>'}
<h2>Courses disponibles</h2>${j.open.length?j.open.map(m=>`<div class="gvx"><b>${esc(m.title)}</b><div class="gvm">De : ${esc(m.from_txt)}<br>Vers : ${esc(m.to_txt)}<br>Prix proposé : <b>${fF(m.offer)}</b> · ${fdt(m.created)}</div><button class="gvbtn sm" data-ac="${m.id}">Accepter</button><button class="gvbtn g sm" data-oc="${m.id}">💬 Négocier le prix</button></div>`).join(''):'<div class="gvm">Aucune course pour le moment. Cette page se met à jour toute seule.</div>'}`;
    const all=[...j.mine,...j.open];
    c.querySelectorAll('[data-ch],[data-oc]').forEach(b=>b.onclick=()=>{const m=all.find(x=>x.id==(b.dataset.ch||b.dataset.oc));if(m)openChat(m.thread,'Client')});
    c.querySelectorAll('[data-ac]').forEach(b=>b.onclick=()=>{const sh=sheet(`<h1>Accepter la course</h1><p class="gvm">Vous allez récupérer le colis chez le vendeur puis le remettre au client contre son code.</p><label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" id="rs" style="width:auto;margin-top:5px"><span>J’autorise le partage de ma position <b>pendant cette course uniquement</b>.</span></label><button class="gvbtn" id="rok">Accepter la course</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
      q('#rok',sh).onclick=function(){busy(this,async()=>{if(!q('#rs',sh).checked){say('Cochez l’autorisation pour accepter.','bad');return}await gapi('riderAccept',{id:Number(b.dataset.ac),share:true});sh.remove();say('Course acceptée.','ok');load()})}});
    c.querySelectorAll('[data-pk]').forEach(b=>b.onclick=()=>busy(b,async()=>{await gapi('riderPickup',{id:Number(b.dataset.pk),code:q('[data-pc="'+b.dataset.pk+'"]',c).value});say('Retrait confirmé.','ok');load()}));
    c.querySelectorAll('[data-dl]').forEach(b=>b.onclick=()=>busy(b,async()=>{await gapi('riderDeliver',{id:Number(b.dataset.dl),code:q('[data-dc="'+b.dataset.dl+'"]',c).value});say('Livraison confirmée. Faites-vous payer par le client.','ok');load()}))}
  load();w._timer=setInterval(()=>{if(!document.hidden&&!stack.some(x=>x!==w&&x.classList.contains('gvp')&&x.parentNode)&&!document.querySelector('.gvs'))load()},9000)}
function applyRider(w,me){const c=q('.gvc',w);let A=null,Bm=null;
  c.innerHTML=`${me&&me.status==='rejected'?`<div class="gvx d"><b>Dossier refusé</b><div class="gvm">${esc(me.note||'Photos illisibles.')}</div></div>`:''}<div class="gvx"><b>🛵 Devenir livreur GANCHEHO</b><p class="gvm" style="margin:6px 0 0">Livrez les colis des clients du Market. Le client vous paie à l’arrivée ; vous pouvez discuter du prix avec lui selon la distance. Votre pièce d’identité et un selfie sont vérifiés avant de commencer.</p></div>
<label class="gvl">Zone de livraison</label><input id="rz" maxlength="60" placeholder="Ex. Cotonou, Calavi, Porto-Novo">
<label class="gvl">Moyen de transport</label><select id="rv"><option>Moto</option><option>Vélo</option><option>Voiture</option><option>Tricycle</option></select>
<span class="gvl">Pièce d’identité</span><button class="gvbtn g" id="ra">📷 Photo de la pièce</button><div id="ra2"></div><span class="gvl">Selfie</span><button class="gvbtn g" id="rb">🤳 Mon selfie</button><div id="rb2"></div>
<div class="gvx" style="font-size:.86rem">🔒 Photos vues uniquement par l’équipe GANCHEHO pour la vérification.</div><button class="gvbtn" id="rsd">Envoyer mon dossier</button>`;
  const prev=(id,d)=>{q(id,c).innerHTML=`<img src="${d}" alt="" style="width:100%;max-height:180px;object-fit:contain;border-radius:12px;background:#000">`};
  q('#ra',c).onclick=async()=>{const d=await pickPhoto();if(d){A=d;prev('#ra2',d)}};q('#rb',c).onclick=async()=>{const d=await pickPhoto('user');if(d){Bm=d;prev('#rb2',d)}};
  q('#rsd',c).onclick=function(){busy(this,async()=>{if(!A||!Bm){say('Ajoutez la pièce et le selfie.','bad');return}await gapi('riderApply',{front:A,selfie:Bm,zone:q('#rz',c).value,vehicle:q('#rv',c).value});say('Dossier envoyé.','ok');w.close()})}}

/* =====================================================================
   MARKET GANCHEHO — écrans ajoutés (uniquement sur market.html)
   ===================================================================== */
const IS_MK=(typeof pageSell==='function'&&typeof shell==='function');
if(IS_MK){
const $=s=>document.querySelector(s);
const OPT={labor:'Main-d’œuvre seulement',full:'Tout fourni'};

/* --- cartes d'annonces --- */
window.card=function(p){const d=pct(p),cp=p.creditPrice||p.price,md=p.credit?minDaily(cp):0,sv=p.type==='service',dc=p.type==='document';
  const pr=sv?(p.labor&&p.full?'dès '+F(Math.min(p.labor,p.full)):F(p.labor||p.full||p.price)):F(p.price);
  return `<div class="pc" onclick="go('p=${p.id}')"><div class="im" style="background-image:url('${esc(cover(p))}')">${d?`<span class="tag">-${d}%</span>`:''}${p.stock===0?'<span class="tag z">Épuisé</span>':dc?'<span class="tag o">📄 PDF</span>':sv?'<span class="tag o">Service</span>':p.cond==='occasion'?'<span class="tag o">Occasion</span>':''}</div>
<div class="bd"><div class="t">${esc(p.title)}</div><div class="pr">${pr}${p.old>p.price?`<s>${F(p.old)}</s>`:''}</div>${md?`<div class="cr">dès ${F(md)}/jour</div>`:''}${p.shop?`<div class="sh">${esc(p.shop.name)}${p.shop.verified?' <span class="vb">✔</span>':''}${p.shop.city?' · '+esc(p.shop.city):''}</div>`:''}</div></div>`};

/* --- barre du bas --- */
window.nav=function(t){const a=(k,h,i,l,fn)=>`<a href="${h}" class="${t===k?'on':''}" onclick="${fn};return false"><i>${i}</i>${l}</a>`;
  return `<nav class="nav">${a('home','?','🏠','Accueil',"go('')")}${a('cat','?s=','🔎','Explorer',"S.f.cat='';go('s=')")}${a('sell','?v=sell','🏪','Vendre',"go('v=sell')")}${a('msg','#','💬','Messages',"GV.inbox()")}${a('me','?v=me','👤','Moi',"go('v=me')")}</nav>`};

/* --- routes --- */
const routeOrig=window.route;
window.removeEventListener('popstate',routeOrig);
window.route=async function(){const p=new URLSearchParams(location.search);
  if(p.get('boost'))return pageBoost(p.get('boost'));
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
    const lg=h.querySelector('.leg');if(lg)lg.innerHTML='Market GANCHEHO · achat à crédit, paiement à la livraison ou WhatsApp.<br>Les vidéos sont interdites. Les documents PDF sont vérifiés avant d’être livrés.';
  }catch(e){}
  maybeSurvey()};

/* --- fiche produit --- */
window.pageProduct=async function(id){R(shell(skel(2),''));await needCats();await boot();
  let j;try{j=await api('mkProduct',{id:Number(id)},true)}catch(e){R(shell(`<div class="empty"><i>😕</i>${esc(e.message)}<br><a href="?" onclick="go('');return false">Retour au Market</a></div>`,''));return}
  const p=j.product,s=j.shop,wa=s.whatsapp,url=pageUrl('p='+p.id),d=pct(p),out=p.stock===0,sv=p.type==='service',dc=p.type==='document';
  const cp=p.creditPrice||p.price,md=p.credit?minDaily(cp):0;
  S.pr={p,s};S.opt=sv?(p.full&&!p.labor?'full':p.labor?'labor':'full'):'';document.title=p.title+' · Market GANCHEHO';
  const msg=m=>`Bonjour ${s.name}, ${m}\n\n${p.title} — ${p.price?F(p.price):'prix à convenir'}\n${url}`;
  const modes=[];
  if(p.credit&&!out)modes.push(`<button class="b" onclick="buyCredit()">Acheter à crédit${md?' · dès '+F(md)+'/jour':''}</button>`);
  if(p.online&&!out)modes.push(`<button class="b gold" onclick="buyOnline()">${dc?'Acheter et télécharger':'Payer en ligne'}</button>`);
  if(p.cod&&!out)modes.push(`<a class="b" href="${esc(waLink(wa,msg('je souhaite commander avec paiement à la livraison.')))}" target="_blank" rel="noopener">Payer à la livraison</a>`);
  if(!dc&&(p.wa||sv))modes.push(`<a class="b wa" href="${esc(waLink(wa,msg(sv?'je suis intéressé(e) par votre service.':'je souhaite commander ce produit.')))}" target="_blank" rel="noopener">${sv?'Contacter sur WhatsApp':'Commander sur WhatsApp'}</a>`);
  const priceBlock=sv?`<div style="margin-top:4px">${p.labor?`<div class="gvx" style="margin:6px 0;display:flex;justify-content:space-between"><span><b>${OPT.labor}</b><br><span class="gvm">Vous apportez le tissu / les matériaux</span></span><b style="font-size:1.1rem;white-space:nowrap">${F(p.labor)}</b></div>`:''}${p.full?`<div class="gvx" style="margin:6px 0;display:flex;justify-content:space-between"><span><b>${OPT.full}</b><br><span class="gvm">Le vendeur fournit tout</span></span><b style="font-size:1.1rem;white-space:nowrap">${F(p.full)}</b></div>`:''}${p.delay?`<div class="mut">⏱ Délai : ${esc(p.delay)}</div>`:''}</div>`
    :`<div class="price">${F(p.price)}${p.old>p.price?`<s>${F(p.old)}</s> <span class="tag" style="position:static;display:inline-block;margin-left:6px">-${d}%</span>`:''}</div>`;
  R(`<div class="top"><button class="ib" onclick="history.length>1?history.back():go('')" aria-label="Retour">←</button><h1>${esc(p.title)}</h1><button class="ib" onclick="share(${esc(JSON.stringify(p.title))},${esc(JSON.stringify(url))},${esc(JSON.stringify(p.title+' — '+F(p.price)))})" aria-label="Partager">⤴</button></div>
<div class="gal" onscroll="dot(this)">${p.photos.map(x=>`<img src="${esc(imgU(x))}" alt="${esc(p.title)}" loading="lazy">`).join('')||'<img alt="">'}</div><div class="dots" id="dots">${p.photos.length>1?p.photos.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join(''):''}</div>
<div class="bx">${priceBlock}
<div class="mut">${esc(catName(p.cat))}${p.cond?' · '+(p.cond==='occasion'?'Occasion':'Neuf'):''}${dc?' · 📄 Document PDF, livré tout de suite après paiement':''}${p.stock>=0&&p.type==='produit'?' · '+(out?'<b style="color:var(--bad)">Épuisé</b>':p.stock<=5?'<b style="color:var(--bad)">Plus que '+p.stock+'</b>':p.stock+' en stock'):''}</div>
${md?`<div class="note ok" style="margin-top:10px"><b>💳 À crédit : ${F(cp)}${cp>p.price?` <span class="mut">(comptant ${F(p.price)})</span>`:''}</b><div class="mut">Payez dès ${F(md)} par jour. Vous choisissez le montant par jour et la durée. Votre argent est gardé par GANCHEHO jusqu’à la livraison.</div></div>`:''}</div>
${p.descr?`<div class="bx"><b>Description</b><p style="white-space:pre-line;margin:.4em 0 0">${esc(p.descr)}</p></div>`:''}
<a class="bx" href="?b=${esc(s.slug)}" onclick="go('b=${esc(s.slug)}');return false" style="display:flex;gap:12px;align-items:center;color:var(--ink)"><div class="shc" style="width:56px"><div class="av" style="width:52px;height:52px;margin:0;${s.logo?`background-image:url('${esc(imgU(s.logo))}')`:''}">${s.logo?'':esc(s.name[0])}</div></div><div style="flex:1"><b>${esc(s.name)}${s.verified?' <span class="gvsh">🛡 Compte vérifié</span>':''}</b><div class="mut">${esc(s.city||'')} · Voir la boutique</div></div><span>›</span></a>
<div class="bx"><button class="g" style="width:100%" onclick="GV.chatShop(${s.id},${esc(JSON.stringify(s.name))},${p.id})">💬 Écrire au vendeur (message privé)</button></div>
<div class="bx"><b>Comment acheter ?</b><div class="mut" style="margin-top:4px">${p.credit?'💳 <b>À crédit</b> : vous cotisez chaque jour sur votre carte T-GANCHEHO, le vendeur livre quand la cotisation est complète.<br>':''}${p.cod?'📦 <b>À la livraison</b> : vous convenez avec le vendeur et payez à la réception.<br>':''}${!dc&&(p.wa||sv)?'💬 <b>WhatsApp</b> : vous discutez directement avec le vendeur.<br>':''}${p.online?'📲 <b>En ligne</b> : paiement Mobile Money sécurisé par Soncopay.':''}</div></div>
<div class="row"><button class="g sm" style="flex:1" onclick="report('product',${p.id})">⚠ Signaler cette annonce</button></div>
${j.related.length?`<h2>Vous aimerez aussi</h2><div class="hs">${j.related.map(card).join('')}</div>`:''}
<div class="bar"><div>${modes.length?modes.slice(0,2).join(''):'<button class="g" disabled>Indisponible</button>'}</div></div>
${modes.length>2?`<div class="bx" style="margin-bottom:90px"><b>Autres façons de commander</b>${modes.slice(2).join('')}</div>`:''}`)};
window.buyCredit=function(){const p=S.pr.p;location.href='index.html?credit='+p.id};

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
<div class="tot"><span>Total à payer</span><b id="qt">${F(unit())}</b></div>
${dc?'<div class="note ok">📄 Après le paiement, le lien de téléchargement apparaît dans « Mes achats » (valable 48 h).</div>':`<label class="l">Votre nom</label><input id="on" autocomplete="name" placeholder="Nom et prénom">
<label class="l">Téléphone (WhatsApp)</label><div class="phone"><button type="button" class="cob" id="cob"><span class="fl">${flag(CO[0][2])}</span> +${CO[0][1]} ▾</button><input id="op" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="Ex. : 01 97 00 00 00"></div>
<label class="l">${sv?'Adresse (facultatif)':'Adresse de livraison'}</label><textarea id="oa" rows="2" placeholder="Ville, quartier, repère"></textarea>`}
<div class="note">Vous payez par Mobile Money (Soncopay). Le vendeur est prévenu${dc?'':' et vous livre'}. Un problème ? Il peut être signalé depuis « Mes achats ».</div>
<button class="b" id="ob">Continuer vers le paiement</button><button class="g" onclick="this.closest('.sheet').remove()">Annuler</button></div>`;
  document.body.appendChild(sh);
  const upd=()=>{if($('#qv'))$('#qv').textContent=qn;$('#qt').textContent=F(unit()*qn);if($('#qm')){$('#qm').disabled=qn<=1;$('#qp').disabled=qn>=mx}};
  if($('#qm')){$('#qm').onclick=()=>{if(qn>1){qn--;upd()}};$('#qp').onclick=()=>{if(qn<mx){qn++;upd()}}}
  sh.querySelectorAll('[data-o]').forEach(l=>l.onclick=()=>{opt=l.dataset.o;sh.querySelectorAll('[data-o]').forEach(x=>{x.classList.toggle('on',x===l);x.querySelector('input').checked=x===l});upd()});
  if($('#cob'))$('#cob').onclick=()=>coPick(ci,i=>{ci=i;$('#cob').innerHTML=`<span class="fl">${flag(CO[i][2])}</span> +${CO[i][1]} ▾`});
  $('#ob').onclick=function(){B(this,async()=>{let phone='',name='';
    if(!dc){const c=CO[ci];let loc=String($('#op').value||'').replace(/\D/g,'');if(c[2]!=='BJ')loc=loc.replace(/^0/,'');
      if($('#on').value.trim().length<2){toast('Indiquez votre nom.','bad');return}if(loc.length<6){toast('Indiquez votre numéro de téléphone.','bad');return}phone='+'+c[1]+' '+loc;name=$('#on').value}
    if(sv&&p.measures&&String($('#om').value||'').trim().length<3){toast('Indiquez vos mesures.','bad');return}
    const j=await api('mkOrderCreate',{productId:p.id,qty:qn,name,phone,address:$('#oa')?$('#oa').value:'',opt:sv?opt:undefined,measures:sv?$('#om').value:undefined});
    try{localStorage.setItem('mkLast',j.ref)}catch(e){}
    let t={};try{const r=await fetch(WK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({order_id:j.ref,nom:name||'Client',pays:dc?'BJ':CO[ci][2]})});t=await r.json().catch(()=>({}))}catch(e){toast('Le service de paiement ne répond pas.','bad');return}
    if(!t.checkout_url){toast(t.error||'Le paiement n’a pas pu démarrer.','bad');return}
    location.href=t.checkout_url})}};

/* --- suivi d'une commande en ligne : ajout du téléchargement --- */
const orderOrig=window.pageOrder;
window.pageOrder=async function(ref){await orderOrig(ref);
  try{const o=await api('mkOrderStatus',{ref},true),b=document.querySelector('.bx');if(!b)return;
    if(o.doc&&o.status==='delivered')b.insertAdjacentHTML('beforeend',`<button class="b gold" id="gvdl">📥 Télécharger mon document</button>`),$('#gvdl').onclick=function(){B(this,()=>GV.download(ref))};
    b.insertAdjacentHTML('beforeend',`<a class="g" href="?v=orders" onclick="go('v=orders');return false">Voir « Mes achats »</a>`)}catch(e){}};
async function download(ref){const j=await gapi('mkDocLink',{ref});window.open(j.url,'_blank')}

/* --- retour du paiement d'un boost --- */
async function pageBoost(ref){R(shell('<div class="empty"><i>⏳</i>Vérification du paiement du boost…</div>',''));
  for(let i=0;i<14;i++){try{await fetch(WK+'verifier',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({order_id:ref})})}catch(e){}
    let b;try{b=await gapi('boostCheck',{ref},true)}catch(e){R(shell(`<div class="empty"><i>😕</i>${esc(e.message)}</div>`,''));return}
    if(b.status==='active'||b.status==='ended'||i===13){R(shell(`<div class="bx" style="margin-top:16px;text-align:center"><div style="font-size:3rem">${b.status==='active'?'🚀':'⏳'}</div><h1>${b.status==='active'?'Annonce boostée !':'Paiement en attente'}</h1><p>${b.status==='active'?`Votre annonce passe en tête du Market jusqu’au ${fdt(b.ends)}.`:'Le paiement n’est pas encore confirmé. S’il a été débité, le boost démarrera automatiquement dans quelques minutes.'}</p><a class="b" href="?v=sell" onclick="S.stab='bst';go('v=sell');return false">Retour à mon espace vendeur</a></div>`,''));return}
    await new Promise(r=>setTimeout(r,3000))}}

/* --- Mes achats --- */
const OS={saving:['w','Cotisation en cours'],ready:['ok','Prêt à livrer'],paid:['ok','Payée · en préparation'],delivered:['ok','Livrée'],dispute:['d','Problème signalé']};
async function pageOrders(){document.title='Mes achats · Market GANCHEHO';
  if(!tk()){R(shell(`<div class="bx" style="margin-top:16px"><h1>Mes achats</h1><p>Connectez-vous pour retrouver vos achats.</p><a class="b" href="index.html">Se connecter</a></div>`,'me'));return}
  R(shell('<div id="mo">'+skel(2)+'</div>','me'));await boot();
  try{const j=await gapi('mkMyOrders',{},true);window._ord=j.orders;
    $('#mo').innerHTML=`<h2 style="margin-top:14px">Mes achats</h2>${j.orders.length?j.orders.map((o,i)=>{const st=OS[o.status]||['',o.status];
      return `<div class="bx"><div class="row" style="align-items:center"><b style="flex:3">${esc(o.title)}</b><span class="st ${st[0]}" style="flex:none">${st[1]}</span></div><div class="mut">${esc(o.shop)} · ${F(o.total)} · ${fdt(o.created)}<br>Code : <b>${esc(o.ref)}</b></div>
<div style="margin-top:6px">${o.doc&&o.status==='delivered'?`<button class="b sm" onclick="B(this,()=>GV.download('${esc(o.ref)}'))">📥 Télécharger</button>`:''}${o.kind==='credit'?`<a class="g sm" href="index.html">💳 Ma cotisation</a>`:''}
${j.deliveryOn&&!o.doc&&['paid','ready'].includes(o.status)?(o.delivery&&o.delivery.status!=='cancelled'?`<button class="g sm" onclick="GV.track(${o.delivery.id})">🛵 Suivre la livraison</button>`:`<button class="g sm" onclick="GV.deliv(window._ord[${i}],()=>pageOrders())">🛵 Demander un livreur</button>`):''}
<button class="g sm" onclick="GV.chat(${esc(JSON.stringify(o.thread))},${esc(JSON.stringify(o.shop))})">💬 Vendeur</button><button class="g sm" onclick="GV.help(${esc(JSON.stringify(o.ref))})">⚠ Un problème ?</button></div></div>`}).join(''):'<div class="empty"><i>🧾</i>Aucun achat pour le moment.<br><a href="?" onclick="go(\'\');return false">Découvrir le Market</a></div>'}`}
  catch(e){$('#mo').innerHTML=`<div class="empty"><i>📡</i>${esc(e.message)}</div>`}
  maybeSurvey()}

/* --- Moi --- */
async function pageMe(){document.title='Mon compte · Market GANCHEHO';
  if(!tk()){R(shell(`<div class="bx" style="margin-top:16px"><h1>Mon compte</h1><p>Connectez-vous pour acheter, vendre et suivre vos commandes.</p><a class="b" href="index.html">Se connecter ou créer un compte</a></div>`,'me'));return}
  R(shell('<div id="mm">'+skel(1)+'</div>','me'));await boot();const u=await myUser();
  const row=(i,t,sub,fn)=>`<button class="bx" style="display:flex;width:100%;text-align:left;gap:12px;align-items:center;border:0;font:inherit;color:inherit;cursor:pointer" onclick="${fn}"><span style="font-size:1.5rem">${i}</span><span style="flex:1"><b>${t}</b><br><span class="mut">${sub}</span></span><span>›</span></button>`;
  const vf=u&&u.verified;
  $('#mm').innerHTML=`<div class="bx" style="margin-top:14px"><b style="font-size:1.1rem">${esc(u?u.name:'')}</b> ${vf?'<span class="gvsh">🛡 Compte vérifié</span>':''}<div class="mut">${esc(u?u.phone:'')}</div></div>
${row('🧾','Mes achats','Suivi, téléchargements, livraison',"go('v=orders')")}${row('💬','Mes messages','Vendeurs, clients et livreurs',"GV.inbox()")}
${row(vf?'🛡️':'🪪',vf?'Compte vérifié':'Vérifier mon identité',vf?'Retraits et boost débloqués':'Pour retirer l’argent de vos ventes et booster',"GV.id()")}
${row('🆘','Aide et réclamations','Assistant, réclamation, réponses de l’équipe',"GV.help()")}
${CFG&&CFG.cfg&&CFG.cfg.delivery?row('🛵',u&&u.rider==='approved'?'Espace livreur':'Devenir livreur','Livrez des colis et gagnez de l’argent',"GV.rider()"):''}
<button class="bx" id="gmu" style="display:flex;width:100%;text-align:left;gap:12px;align-items:center;border:0;font:inherit;color:inherit;cursor:pointer"><span style="font-size:1.5rem">🔔</span><span style="flex:1"><b>Annonces boostées</b><br><span class="mut" id="gmt">${(CFG&&CFG.muted)?'Désactivées : touchez pour les réactiver':'Activées : touchez pour les couper'}</span></span></button>
${row('💰','Ma tontine T-GANCHEHO','Votre épargne quotidienne',"location.href='index.html'")}`;
  $('#gmu').onclick=async()=>{const on=!(CFG&&CFG.muted);await gapi('boostMute',{on});CFG.muted=on;$('#gmt').textContent=on?'Désactivées : touchez pour les réactiver':'Activées : touchez pour les couper';say(on?'Vous ne recevrez plus d’annonces boostées.':'Annonces boostées réactivées.','ok')};
  maybeSurvey()}

/* --- espace vendeur --- */
const WLK={sale:'Vente',withdraw:'Retrait',refund:'Retrait refusé',reversal:'Vente annulée',credit:'Vente à crédit',adjust:'Ajustement'};
const WST={pending:['w','En cours'],paid:['ok','Envoyé'],rejected:['d','Refusé']};
const dashOrig=window.dash;
window.dash=function(tab){tab=tab||S.stab||'prod';S.stab=tab;
  if(!['wal','sav','bst'].includes(tab)){dashOrig(tab);if(!$('#sl'))return;decorate();if(tab==='ord')ordExtras();return}
  const s=ME.shop;if(!$('#sl'))R(shell('<div id="sl"></div>','sell'));
  $('#sl').innerHTML=`<div id="gvh"></div><div class="flt" id="gvt"></div><div id="gvb">${skel(1)}</div>`;decorate(true);
  const f=tab==='wal'?walletTab:tab==='sav'?saversTab:boostTab;f($('#gvb')).catch(e=>{$('#gvb').innerHTML=`<div class="empty"><i>😕</i>${esc(e.message)}</div>`})};
function tabsHtml(tab){const late=ME.orders.filter(o=>o.status==='ready'||o.status==='paid').length;
  return [['prod','Mes annonces'],['ord','Commandes'+(late?' ('+late+')':'')],['wal','💰 Solde'],['sav','👥 Clients crédit'],['bst','🚀 Boost']].map(t=>`<button class="fc ${tab===t[0]?'on':''}" onclick="dash('${t[0]}')">${t[1]}</button>`).join('')}
/* remplace la rangée d'onglets d'origine et ajoute le badge / l'invitation à vérifier */
function decorate(full){const tab=S.stab,fl=document.querySelector('#sl .flt'),hd=document.querySelector('#sl .bx');
  if(full){const s=ME.shop,url=pageUrl('b='+s.slug);const h=$('#gvh');h.innerHTML=`<div class="bx" style="margin-top:14px"><div class="row" style="align-items:center"><div style="flex:3"><b style="font-size:1.1rem">${esc(s.name)}</b> ${ME.uverified?'<span class="gvsh">🛡 Compte vérifié</span>':''}<div class="mut">${s.status==='blocked'?'<span class="st d">Suspendue</span>':'<span class="st ok">En ligne</span>'} ${s.online?'· paiement en ligne activé':''}</div></div><button class="g sm" style="flex:1" onclick="shopForm()">Réglages</button></div>
<div class="row"><a class="b" style="margin:8px 0 0;padding:10px" href="?b=${esc(s.slug)}" onclick="go('b=${esc(s.slug)}');return false">Voir ma boutique</a><button class="g" style="margin:8px 0 0;padding:10px" onclick="shareMine()">Partager le lien</button></div></div>${verifyBanner()}`;
    $('#gvt').innerHTML=tabsHtml(tab);$('#gvt').style.flexWrap='wrap';return}
  if(fl){fl.innerHTML=tabsHtml(tab);fl.style.flexWrap='wrap'}
  if(hd&&!document.getElementById('gvv')){hd.insertAdjacentHTML('afterend',`<div id="gvv">${verifyBanner()}</div>`);const b=hd.querySelector('b');if(b&&ME.uverified&&!hd.querySelector('.gvsh'))b.insertAdjacentHTML('afterend',' <span class="gvsh">🛡 Compte vérifié</span>')}}
function verifyBanner(){return ME.uverified?'':`<div class="note"><b>🪪 Vérifiez votre identité</b><div class="mut">Pour retirer l’argent de vos ventes et booster vos annonces. ${ME.idStatus==='pending'?'Votre dossier est en cours d’examen.':''}</div>${ME.idStatus==='pending'?'':'<button class="g sm" onclick="GV.id()">Vérifier mon identité</button>'}</div>`}

/* Solde */
async function walletTab(el){const w=await gapi('mkWallet',{},true);
  el.innerHTML=`<div class="gvgrid" style="margin-top:12px"><div class="gvk big" style="grid-column:1/3"><span>Disponible pour retrait</span><b style="font-size:1.7rem">${fF(w.available)}</b></div>
<div class="gvk"><b>${fF(w.releasing)}</b><span>Livré · se libère bientôt</span></div><div class="gvk"><b>${fF(w.held)}</b><span>Payé · en attente de livraison</span></div>
<div class="gvk"><b>${fF(w.saving)}</b><span>Clients qui cotisent</span></div><div class="gvk"><b>${fF(w.withdrawn)}</b><span>Déjà retiré</span></div></div>
${w.reviewHold?`<div class="note">${fF(w.reviewHold)} de ventes de documents seront disponibles après la vérification de vos documents.</div>`:''}
<div class="note"><b>Comment ça marche ?</b><div class="mut">L’argent d’une vente reste protégé jusqu’à la livraison, puis devient disponible. Commission GANCHEHO : ${w.commission} % sur les ventes payées en ligne (les ventes WhatsApp sont gratuites). Frais de retrait : ${w.feePct} % (minimum ${fF(w.min)}).</div></div>
${w.verified?(w.payAccount?`<button class="b" id="gvw">Retirer de l’argent</button><div class="mut" style="text-align:center">Versé sur : ${esc(w.pay)}</div>`:`<div class="note bad"><b>Compte de versement manquant</b><div class="mut">Ajoutez votre numéro Mobile Money dans « Réglages ».</div></div>`):`<div class="note bad"><b>Vérification d’identité requise</b><div class="mut">Pour retirer, faites d’abord vérifier votre identité.</div><button class="b sm" onclick="GV.id()">Vérifier mon identité</button></div>`}
${w.wds.length?`<h2>Mes retraits</h2>${w.wds.map(x=>{const s=WST[x.status]||['',x.status];return `<div class="bx" style="display:flex;justify-content:space-between;align-items:center"><span>${fF(x.gross)} <span class="mut">(reçu ${fF(x.net)})</span><br><span class="mut">${fdt(x.created)}</span></span><span class="st ${s[0]}" style="align-self:center;flex:none">${s[1]}</span></div>`}).join('')}`:''}
<h2>Mouvements</h2>${w.log.length?w.log.map(x=>`<div class="bx" style="display:flex;justify-content:space-between;gap:8px"><span><b>${esc(WLK[x.kind]||x.kind)}</b><br><span class="mut">${esc(x.note||'')} ${fdt(x.created)}</span></span><b style="color:${x.amount<0?'var(--bad)':'var(--ok)'};white-space:nowrap">${x.amount>0?'+':''}${fF(x.amount)}</b></div>`).join(''):'<div class="empty"><i>💰</i>Aucun mouvement pour le moment.</div>'}`;
  const b=$('#gvw');if(b)b.onclick=()=>{const sh=sheet(`<h1>Retirer de l’argent</h1><p class="gvm">Disponible : <b>${fF(w.available)}</b> · frais ${w.feePct} % · minimum ${fF(w.min)}</p>
<label class="gvl">Montant (F)</label><input id="wa" type="number" inputmode="numeric" min="${w.min}" max="${w.available}"><div class="gvm" id="wn"></div>
<label class="gvl">Code PIN (si vous en avez un)</label><input id="wp" type="password" inputmode="numeric" maxlength="6" autocomplete="off">
<div class="gvm">Envoyé sur ${esc(w.pay)}. Le versement est fait par l’équipe GANCHEHO.</div>
<button class="gvbtn" id="wk">Demander le retrait</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
    q('#wa',sh).oninput=function(){const a=Math.floor(Number(this.value)||0),fee=Math.ceil(a*w.feePct/100);q('#wn',sh).textContent=a>=w.min?`Vous recevrez ${fF(a-fee)} (frais ${fF(fee)})`:''};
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
  el.innerHTML=`<div class="note" style="margin-top:12px"><b>🚀 Mettez une annonce à la une</b><div class="mut">${fF(b.price)} pour ${b.hours} h : votre annonce passe en tête du Market (zone « Boosté »), et les utilisateurs reçoivent une alerte. Maximum ${b.max} boosts par jour (aujourd’hui : ${b.today}/${b.max}). Réservé aux comptes vérifiés.</div></div>
${ME.uverified?'':verifyBanner()}
${b.boosts.length?`<h2>Mes boosts</h2>${b.boosts.map(x=>`<div class="bx" style="display:flex;justify-content:space-between"><span><b>${esc(x.title)}</b><br><span class="mut">jusqu’au ${fdt(x.ends)}</span></span><span class="st ${x.status==='active'?'ok':''}" style="align-self:center;flex:none">${x.status==='active'?'En cours':'Terminé'}</span></div>`).join('')}`:''}
<h2>Choisir une annonce</h2>${act.length?act.map(p=>`<div class="bx" style="display:flex;gap:10px;align-items:center"><div style="width:52px;height:52px;border-radius:10px;background:var(--line) center/cover;flex:none;background-image:url('${esc(cover(p))}')"></div><div style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.title)}</b></div><button class="b sm" style="margin:0" data-bp="${p.id}">🚀 Booster</button></div>`).join(''):'<div class="empty"><i>📦</i>Publiez d’abord une annonce visible par tous.</div>'}`;
  el.querySelectorAll('[data-bp]').forEach(btn=>btn.onclick=()=>{if(!ME.uverified){say('Le boost est réservé aux vendeurs vérifiés.','bad');GV.id();return}
    const p=ME.products.find(x=>x.id==btn.dataset.bp),sh=sheet(`<h1>Booster « ${esc(p.title)} »</h1><p class="gvm">${fF(b.price)} · ${b.hours} h. Votre annonce apparaît en tête, et les utilisateurs qui n’ont pas coupé les alertes reçoivent une notification. Paiement par Mobile Money (Soncopay).</p><button class="gvbtn gold" id="bk">Payer ${fF(b.price)}</button><button class="gvbtn g" onclick="this.closest('.gvs').remove()">Annuler</button>`);
    q('#bk',sh).onclick=function(){busy(this,async()=>{const r=await gapi('mkBoostStart',{productId:p.id});
      let t={};try{const res=await fetch(WK,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({order_id:r.ref,nom:ME.shop.name,pays:'BJ'})});t=await res.json().catch(()=>({}))}catch(e){say('Le service de paiement ne répond pas.','bad');return}
      if(!t.checkout_url){say(t.error||'Le paiement n’a pas pu démarrer.','bad');return}location.href=t.checkout_url})}})}

/* Commandes : service, mesures, message, retrait livreur */
async function ordExtras(){
  document.querySelectorAll('#sl .bx').forEach(()=>{});
  try{const dl=await gapi('sellerDeliv',{},true);if(dl.list.length)$('#sl .flt').insertAdjacentHTML('afterend',`<div class="note"><b>🛵 Livreurs à venir</b>${dl.list.map(d=>`<div class="mut">${esc(d.title)} — ${d.status==='open'?'en attente d’un livreur':'livreur en route'}${d.status==='accepted'?' · <b>Code de retrait à donner au livreur : <span style="font-size:1.1rem">'+esc(d.pick_code)+'</span></b>':''}</div>`).join('')}</div>`)}catch(e){}}
const ordOrig=window.ordCard;
window.ordCard=function(o){let h=ordOrig(o);const ex=[];
  if(o.opt)ex.push(`<div class="mut" style="margin-top:6px">Option : <b>${esc(OPT[o.opt]||o.opt)}</b></div>`);
  if(o.measures)ex.push(`<div class="note" style="margin:6px 0"><b>Mesures du client</b><div style="white-space:pre-line">${esc(o.measures)}</div></div>`);
  if(o.thread)ex.push(`<button class="g sm" onclick="GV.chat(${esc(JSON.stringify(o.thread))},${esc(JSON.stringify(o.buyer))})">💬 Message privé</button>`);
  return ex.length?h.replace(/<\/div>$/,ex.join('')+'</div>'):h};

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
<div id="pxp"><div class="row"><div><label class="l">État</label><select id="pcd"><option value="neuf" ${p&&p.cond==='occasion'?'':'selected'}>Neuf</option><option value="occasion" ${p&&p.cond==='occasion'?'selected':''}>Occasion</option></select></div><div><label class="l">Stock (vide = illimité)</label><input id="pst" type="number" inputmode="numeric" min="0" value="${p&&p.stock>=0?p.stock:''}"></div></div></div>
<label class="l">Description</label><textarea id="pde" rows="4" maxlength="1000" placeholder="Caractéristiques, garantie, délai de livraison…">${esc(p?p.descr:'')}</textarea></div>
<div class="bx" id="pmd"><b>Comment vendez-vous ?</b><div class="mut">Choisissez une, deux ou toutes les options.</div>
<div id="mc"><label style="display:flex;gap:10px;margin:10px 0;align-items:flex-start"><input type="checkbox" id="m1" style="width:auto;margin:3px 0" ${p&&p.credit?'checked':''}><span><b>💳 À crédit</b><br><span class="mut">Le client cotise chaque jour sur T-GANCHEHO (produits de 2 000 F et plus). Vous livrez quand c’est payé, argent protégé.${pay?'':' <b style="color:var(--bad)">Compte de versement requis.</b>'}</span></span></label>
<div id="mcx" style="margin-left:30px"><label class="gvl">Prix à crédit (F) — facultatif</label><input id="pcp" type="number" inputmode="numeric" min="0" value="${p&&p.creditPrice?p.creditPrice:''}" placeholder="Ex. 102000 pour un prix comptant de 100000"><span class="mut">Si vide : même prix que le comptant. Maximum 3 fois le prix comptant.</span>
<label style="display:flex;gap:10px;margin:8px 0;align-items:flex-start"><input type="checkbox" id="mpv" style="width:auto;margin:3px 0" ${p&&p.priv?'checked':''}><span><b>🙈 Invisible au public</b><br><span class="mut">Seuls les clients qui cotisent déjà pour cet article le voient. Il n’apparaît pas dans le Market.</span></span></label></div></div>
<label style="display:flex;gap:10px;margin:10px 0;align-items:flex-start" id="md"><input type="checkbox" id="m2" style="width:auto;margin:3px 0" ${p&&p.cod?'checked':''}><span><b>📦 Paiement à la livraison</b><br><span class="mut">Le client commande sur WhatsApp et paie à la réception.</span></span></label>
<label style="display:flex;gap:10px;margin:10px 0;align-items:flex-start" id="mw"><input type="checkbox" id="m3" style="width:auto;margin:3px 0" ${!p||p.wa?'checked':''}><span><b>💬 Commande WhatsApp</b><br><span class="mut">Le client vous écrit directement sur WhatsApp. Gratuit : aucune commission.</span></span></label>
${ME.shop.online?`<label style="display:flex;gap:10px;margin:10px 0;align-items:flex-start" id="mo2"><input type="checkbox" id="m4" style="width:auto;margin:3px 0" ${p&&p.online?'checked':''}><span><b>📲 Paiement en ligne</b><br><span class="mut">Mobile Money via Soncopay. Commission ${ME.fee} %. Argent protégé jusqu’à la livraison.</span></span></label>`:`<div class="mut" id="mo2">Vous voulez le paiement en ligne direct ? Contactez GANCHEHO pour l’activer.</div>`}</div>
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
  else Object.assign(b,{price:Number($('#ppr').value)||0,old:Number($('#pol').value)||0,cond:$('#pcd').value,stock:$('#pst').value===''?-1:Number($('#pst').value),credit:g('m1'),creditPrice:Number($('#pcp').value)||0,priv:g('m1')&&g('mpv'),cod:g('m2'),wa:g('m3'),online:g('m4')});
  const j=await api('mkProdSave',b);
  toast(j.review&&st==='active'?'Annonce publiée : elle sera vérifiée par l’équipe avant d’apparaître.':(st==='active'?'Annonce publiée.':'Annonce enregistrée.'),'ok');ME=await api('mkMyShop');dash('prod')};

/* IA : photo + description */
window._gvai=async function(){if(!S.ph.length){toast('Ajoutez d’abord une photo.','bad');return}
  const j=await gapi('mkAiDraft',{photo:S.ph[0],title:$('#pti').value});
  if(!j.ok){S.ph.shift();reP();$('#ain').innerHTML=`<div class="note bad"><b>Photo non acceptée</b><div class="mut">${esc(j.reason)}</div></div>`;ME.aiUsed=(ME.aiUsed||0)+1;return}
  if(!$('#pti').value.trim())$('#pti').value=j.title;$('#pde').value=j.descr;ME.aiUsed=ME.aiMax-j.left;
  $('#ain').innerHTML=`<div class="note ok"><b>Description proposée</b><div class="mut">Relisez-la et corrigez ce qui est faux. Il vous reste ${j.left} assistance(s) IA aujourd’hui.</div></div>`;toast('Description proposée : relisez-la avant de publier.','ok')}
}/* fin IS_MK */

/* ---------- API publique ---------- */
window.GV={chat:openChat,inbox:openInbox,id:openId,help:openHelp,ticket:newTicket,survey:maybeSurvey,usage:askUsage,deliv:delivRequest,track:delivTrack,rider:openRider,boot,
  download:async ref=>{const j=await gapi('mkDocLink',{ref});window.open(j.url,'_blank')},
  chatShop:async(shopId,name,productId)=>{if(needLogin())return;await boot();const id=await myId();openChat('m:'+shopId+':'+id,name,{productId})},
  ai:()=>(window._gvai?window._gvai():null),
  needUsage:m=>!!(m&&m.user&&!m.user.usage)};
})();
