/* Afreasy : tontine de groupe (cotisation tournante). Chargé après index.html ; utilise ses fonctions globales (S, api, head, go, toast, B, dlg, F, esc…). */
(function(){
const GRC=[[1,'1 jour'],[2,'2 jours'],[14,'2 semaines'],[30,'1 mois']];
const cyL=c=>(GRC.find(x=>x[0]===c)||[0,c+' j'])[1];
const cyP=c=>c===1?'chaque jour':c===30?'chaque mois':c===14?'toutes les 2 semaines':'tous les '+c+' jours';
const dFmt=d=>d?String(d).split('-').reverse().join('/'):'';
const dAdd=(d,k)=>new Date(Date.parse(d)+k*864e5).toISOString().slice(0,10);
const first=n=>String(n||'').trim().split(/\s+/).slice(0,2).join(' ');
const css=document.createElement('style');
css.textContent=`.gbar{height:8px;border-radius:6px;background:var(--line,#dfe8e3);overflow:hidden;margin:8px 0}.gbar i{display:block;height:100%;background:var(--gold,#f08a1d);border-radius:6px}
.gtabs{display:flex;gap:8px;margin:10px 0}.gtabs button{flex:1;padding:10px;border-radius:12px;border:1px solid var(--line,#dfe8e3);background:var(--card,#fff);font-weight:700;color:var(--mut,#5b6b64)}.gtabs button.on{background:var(--pri,#0a5a52);color:#fff;border-color:var(--pri,#0a5a52)}
.gm{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid var(--line,#e6eee9)}.gm:first-child{border-top:0}.gm .av{width:38px;height:38px;font-size:.8rem;flex:none}.gm .gn{flex:1;min-width:0}.gm .gn b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gok{color:#0a7a3d;font-weight:700}.gwait{color:#b26a00;font-weight:700}
.gchat{display:flex;flex-direction:column;gap:6px;max-height:52vh;overflow:auto;padding:4px 2px;margin:6px 0}.gmsg{max-width:82%;padding:8px 11px;border-radius:14px;background:var(--card,#fff);border:1px solid var(--line,#e2ebe6);align-self:flex-start;word-break:break-word}.gmsg.me{align-self:flex-end;background:#dff3e8;border-color:#bfe3cf}.gmsg small{display:block;color:var(--mut,#5b6b64);font-size:.72rem;margin-top:2px}.gmsg .gu{display:block;font-weight:700;font-size:.78rem;color:var(--pri,#0a5a52);margin-bottom:2px}
.gsys{align-self:center;max-width:92%;text-align:center;font-size:.8rem;color:var(--mut,#5b6b64);background:rgba(10,90,82,.07);padding:5px 10px;border-radius:12px}.gsys.p{background:rgba(240,138,29,.14);color:#8a4b00}
.gsend{display:flex;gap:8px}.gsend input{flex:1}.gsend button{width:auto;padding:0 18px}
.gcy{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px}.gcy button{padding:9px 14px;border-radius:12px;border:1px solid var(--line,#dfe8e3);background:var(--card,#fff);font-weight:700}.gcy button.on{background:var(--pri,#0a5a52);color:#fff;border-color:var(--pri,#0a5a52)}
.grl{margin:6px 0 0;padding-left:18px}.grl li{margin:5px 0}.gsel{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-top:1px solid var(--line,#e6eee9)}.gsel:first-child{border-top:0}.gsel input{width:22px;height:22px;margin-top:2px;flex:none}`;
document.head.appendChild(css);

/* ---------- règles ---------- */
function rulesH(r){r=r||S.grules||{comm:5,pen:2,penMax:20};return `<ol class="grl">
<li>Chaque membre cotise à chaque tour le montant choisi par le groupe. Tout l’argent du tour va au bénéficiaire désigné par le tirage au sort.</li>
<li>Afreasy ajoute une commission de <b>${r.comm} %</b> à chaque cotisation.</li>
<li>Après la date limite d’un tour, une pénalité de <b>${r.pen} % par jour</b> (plafonnée à ${r.penMax} %) s’ajoute à la cotisation. Elle est versée à Afreasy et aucun membre du groupe n’en profite.</li>
<li>Il n’y a pas de garantie bloquée : seuls les rappels automatiques et la pénalité s’appliquent. Les membres confirment qu’ils se connaissent réellement.</li>
<li>Toute cotisation se fait dans l’application, jamais en dehors.</li>
<li>Pour retirer l’argent de son tour, le bénéficiaire doit avoir une identité approuvée. Il retire ce qui est déjà cotisé ; le reste dès que chacun a payé. Le retrait est traité sous 24 h.</li>
<li>Les places peuvent être échangées entre deux membres tant que ni l’un ni l’autre de leurs tours n’a reçu de cotisation.</li>
<li>Un groupe où personne n’a cotisé après 5 jours est supprimé.</li>
<li>Un membre qui encaisse son tour puis arrête de cotiser sera retrouvé par l’équipe d’Afreasy.</li></ol>`}
const sLabel=g=>g.state==='invited'?'Invitation':g.status==='forming'?'En formation':g.status==='done'?'Terminé':g.cur<0?'Commence le '+dFmt(dAdd(grStart(g),0)):'Tour '+Math.min(g.cur+1,g.size)+'/'+g.size;
const grStart=g=>g.start||'';
function ensureStart(g){if(g.start_day&&!g.start)g.start=new Date(g.start_day*864e5).toISOString().slice(0,10);return g}

/* ---------- accès depuis l'accueil ---------- */
window.grBox=function(){const n=(S.me&&S.me.grInv)||0;
  return `<div class="box tap flex" onclick="openGroups()" role="button"><div><b>Tontine de groupe</b><div class="mut">Cotisez à plusieurs, chacun son tour. Les membres se connaissent.${n?` <b style="color:var(--gold,#f08a1d)">${n} invitation${n>1?'s':''}</b>`:''}</div></div><span class="chip">Ouvrir</span></div>`};

/* ---------- liste ---------- */
window.openGroups=async function(){S.gl=null;go('groups');try{const j=await api('grpList');S.gl=j.list.map(ensureStart);S.grules=j.rules;if(S.v==='groups')render(true)}catch(e){S.gl=[];if(S.v==='groups')render(true)}};
window.groupsH=function(){const l=S.gl;
  return `${head('Tontines de groupe',"tab('wallet')")}<p class="mut" style="margin-top:-4px">Une cotisation tournante entre personnes qui se connaissent : chacun cotise, et à chaque tour un membre reçoit tout l’argent.</p>
<button class="b" onclick="go('gnew')">Créer un groupe</button>
${l===null?'<p class="mut">Chargement…</p>':!l.length?'<div class="box"><b>Aucun groupe pour le moment</b><p class="mut">Créez un groupe, ou attendez l’invitation d’un ami : vous la recevrez ici et dans vos notifications.</p></div>':
l.map(g=>`<div class="box tap" onclick="openGroup(${g.id})" role="button"><div class="flex"><b>${esc(g.name)}</b><span class="chip"${g.state==='invited'?' style="background:var(--gold,#f08a1d);color:#fff"':''}>${esc(sLabel(g))}</span></div>
<div class="mut">${F(g.amount)} par tour · ${cyP(g.cycle)} · ${g.nok}/${g.size} membres${g.pos?' · votre place : n° '+g.pos:''}</div></div>`).join('')}`};

/* ---------- création ---------- */
window.gnewH=function(){const f=S.gf||{size:5,amount:1000,cycle:1};
  return `${head('Nouveau groupe',"openGroups()")}<div class="box">
<label class="l" for="gn">Nom du groupe</label><input id="gn" maxlength="40" value="${esc(f.name||'')}" placeholder="Ex. : Les amies du marché" oninput="grPrev()">
<label class="l" for="gs">Nombre de membres (3 à 30), vous compris</label><input id="gs" type="number" inputmode="numeric" min="3" max="30" value="${f.size}" oninput="grPrev()">
<label class="l" for="ga">Montant de chaque membre par tour (F)</label><input id="ga" type="number" inputmode="numeric" min="250" step="50" value="${f.amount}" oninput="grPrev()">
<label class="l">Durée d’un tour</label><div class="gcy">${GRC.map(c=>`<button type="button" class="${f.cycle===c[0]?'on':''}" onclick="grCy(${c[0]})">${c[1]}</button>`).join('')}</div>
<div class="box" id="gprev" style="background:rgba(10,90,82,.06)"></div>
<details><summary><b>Lire les règles</b></summary>${rulesH()}</details>
<label class="chk"><input type="checkbox" id="gk" ${f.know?'checked':''}><span>Je connais personnellement les personnes que je vais inviter.</span></label>
<label class="chk"><input type="checkbox" id="gr" ${f.rules?'checked':''}><span>J’ai lu et j’approuve les règles.</span></label>
<button class="b" onclick="B(this,grCreate)">Créer le groupe</button></div>`+(setTimeout(()=>window.grPrev&&grPrev(),0),'')};
window.grFields=function(){return {name:val('gn')||'',size:Number(val('gs'))||0,amount:Number(val('ga'))||0,cycle:(S.gf&&S.gf.cycle)||1,know:$('#gk')&&$('#gk').checked,rules:$('#gr')&&$('#gr').checked}};
window.grCy=function(c){S.gf=grFields();S.gf.cycle=c;render(true)};
window.grPrev=function(){const f=grFields(),e=$('#gprev');if(!e)return;const cm=Math.ceil(f.amount*(((S.grules||{}).comm||5)/100));
  e.innerHTML=f.size>=3&&f.amount>=250?`À chaque tour, un membre reçoit <b>${F(f.size*f.amount)}</b>.<br>Chacun paie <b>${F(f.amount+cm)}</b> par tour (dont ${F(cm)} de commission Afreasy).<br>Le groupe dure <b>${f.size} tours</b>, un tour ${cyP(f.cycle)}.`:'Renseignez les membres et le montant pour voir le détail.'};
setInterval(()=>{if(S.v==='gnew')grPrev()},800);
window.grCreate=async function(){const f=grFields();S.gf=f;
  if(!f.know||!f.rules){toast('Cochez les deux cases : vous connaissez les membres et vous approuvez les règles.','bad');return}
  const j=await api('grpCreate',f);S.gf=null;await openGroup(j.id);toast('Groupe créé. Ajoutez maintenant les membres.','ok')};

/* ---------- groupe ---------- */
let TM=null;
window.openGroup=async function(id){S.gid=Number(id);S.gd=null;S.gtab='g';S.gmsgs=[];S.glast=0;S.gsel=null;go('group');await grLoad();grPoll()};
async function grLoad(){try{const d=await api('grpGet',{id:S.gid});ensureStart(d.g);S.gd=d;const p=(d.payable||[])[0];if(!S.gsel||!S.gsel.length)S.gsel=p?[p.r]:[];if(S.v==='group'&&!document.activeElement.matches('#gadd,#gmsg'))render(true)}catch(e){S.gd=null;go('groups')}}
window.grReload=grLoad;
function grPoll(){clearInterval(TM);TM=setInterval(async()=>{if(S.v!=='group'||!S.gd||document.hidden)return;if(S.gd.me.state!=='ok')return;
  try{const j=await api('grpMsgs',{id:S.gid,after:S.glast||0},true);const m=j.msgs||[];if(!m.length&&S.glast)return;
    const fresh=S.glast?m:[];if(!S.glast)S.gmsgs=m;else S.gmsgs=S.gmsgs.concat(m);if(m.length)S.glast=m[m.length-1].id;
    if(fresh.some(x=>x.k==='p'&&x.uid!==j.me)||fresh.some(x=>x.k==='s'))await grLoad();
    if(fresh.some(x=>x.k==='p'))sound('pay');else if(fresh.some(x=>x.k==='t'&&x.uid!==j.me))sound('notif');
    if(S.gtab==='chat')grPaint()}catch(e){}},4000);
  // premier chargement des messages
  api('grpMsgs',{id:S.gid,after:0},true).then(j=>{S.gmsgs=j.msgs||[];S.glast=S.gmsgs.length?S.gmsgs[S.gmsgs.length-1].id:0;if(S.gtab==='chat')grPaint()}).catch(()=>{})}
function me(){return S.gd.me}
window.groupH=function(){const d=S.gd;if(!d||d.g.id!==S.gid)return `${head('Groupe',"openGroups()")}<p class="mut">Chargement…</p>`;
  const g=d.g,inv=d.me.state==='invited';
  return `${head(esc(g.name),"openGroups()")}${inv?inviteH(d):`<div class="gtabs"><button class="${S.gtab==='g'?'on':''}" onclick="grTab('g')">Groupe</button><button class="${S.gtab==='chat'?'on':''}" onclick="grTab('chat')">Discussion</button></div>${S.gtab==='chat'?chatH():mainH2(d)}`}`};
window.grTab=function(t){S.gtab=t;render(true);if(t==='chat')setTimeout(()=>{grPaint();const e=$('#gmsg');if(e)e.focus()},50)};
function inviteH(d){const g=d.g;return `<div class="box"><b>${esc(g.ownerName)} vous invite dans ce groupe.</b>
<p>${g.size} membres · <b>${F(g.amount)}</b> par tour, un tour ${cyP(g.cycle)}.<br>À chaque tour, un membre reçoit ${F(g.pot)}. Votre cotisation : ${F(g.amount+g.comm)} par tour (commission Afreasy comprise).</p>
<details open><summary><b>Les règles</b></summary>${rulesH(d.rules)}</details>
<label class="chk"><input type="checkbox" id="jk"><span>Je connais personnellement les autres membres de ce groupe.</span></label>
<label class="chk"><input type="checkbox" id="jr"><span>J’ai lu et j’approuve les règles.</span></label>
<button class="b" onclick="B(this,grJoin)">Rejoindre le groupe</button><button class="g" onclick="B(this,grDecline)">Refuser</button></div>
${membersH(d)}`}
window.grJoin=async function(){if(!$('#jk').checked||!$('#jr').checked){toast('Cochez les deux cases pour rejoindre.','bad');return}
  await api('grpJoin',{id:S.gid,know:true,rules:true});await grLoad();grPoll();toast('Vous avez rejoint le groupe.','ok')};
window.grDecline=async function(){if(!(await dlg('Refuser l’invitation','Vous ne ferez pas partie de ce groupe.','Refuser','Annuler')))return;await api('grpDecline',{id:S.gid});await openGroups()};

function membersH(d){const g=d.g,run=g.status==='running'||g.status==='done',cur=Math.max(0,g.cur);
  const sw=(m)=>{if(!run||g.status!=='running'||me().state!=='ok'||m.id===me().id||m.state!=='ok'||!m.pos||!me().pos)return '';
    const a=d.rounds[me().pos-1],b=d.rounds[m.pos-1];if(!a||!b||a.n||b.n||a.r<cur||b.r<cur)return '';
    const out=d.swaps.find(s=>s.from_id===me().id&&s.to_id===m.id);return out?'<span class="mut">Demande envoyée</span>':`<button class="g" style="width:auto;padding:6px 12px;margin:0" onclick="B(this,()=>grSwap(${m.id}))">Échanger</button>`};
  return `<h2>Membres (${d.nok}/${g.size})</h2><div class="box">${d.mems.map(m=>`<div class="gm"><div class="av${m.av?' avp':''}"${m.av?` style="background-image:url('${API+'img/'+m.av}')"`:''}>${m.av?'':esc(ini(m.name))}</div><div class="gn"><b>${esc(m.name)}${m.id===me().id?' (vous)':''}${m.name===g.ownerName?' · créateur':''}</b><span class="mut">${m.state==='invited'?'Invitation envoyée':run&&m.pos?'Tour n° '+m.pos+' · '+dFmt(dAdd(g.start,(m.pos-1)*g.cycle)):'A rejoint le groupe'}</span></div>${sw(m)}${g.owner&&g.status==='forming'&&m.id!==me().id?`<button class="g" style="width:auto;padding:6px 12px;margin:0" aria-label="Retirer" onclick="B(this,()=>grRemove(${m.id}))">Retirer</button>`:''}</div>`).join('')}</div>`}
window.grRemove=async function(u){if(!(await dlg('Retirer ce membre ?','Il ne fera plus partie du groupe.','Retirer','Annuler')))return;await api('grpRemove',{id:S.gid,uid:u});await grLoad()};
window.grSwap=async function(u){await api('grpSwapAsk',{id:S.gid,uid:u});toast('Demande d’échange envoyée.','ok');await grLoad()};
window.grSwapAns=async function(id,yes){await api('grpSwapAns',{sid:id,yes});await grLoad();toast(yes?'Places échangées.':'Demande refusée.',yes?'ok':'')};

function mainH2(d){const g=d.g,m=d.me,run=g.status==='running',cur=g.cur,r0=Math.max(0,Math.min(cur,g.size-1));let h='';
  // état
  h+=`<div class="box"><div class="flex"><b>${g.status==='forming'?'En formation':g.status==='done'?'Groupe terminé':cur<0?'Commence le '+dFmt(g.start):'Tour '+(r0+1)+' sur '+g.size}</b><span class="chip">${F(g.amount)} · ${esc(cyL(g.cycle))}</span></div>
<div class="mut">Chaque tour, un membre reçoit <b>${F(g.pot)}</b>. Votre cotisation : <b>${F(g.amount+g.comm)}</b> (dont ${F(g.comm)} de commission).</div>
${g.status==='forming'?`<div class="gbar"><i style="width:${Math.round(d.nok/g.size*100)}%"></i></div><div class="mut">${d.nok}/${g.size} membres ont rejoint. Quand le groupe est complet, le tirage au sort se lance automatiquement.</div>`:''}</div>`;
  // ajout de membres
  if(g.owner&&g.status==='forming')h+=`<div class="box"><b>Ajouter un membre</b><p class="mut">Entrez le numéro de téléphone du compte Afreasy de la personne.</p><div class="gsend"><input id="gadd" type="tel" inputmode="tel" placeholder="Ex. : 01 97 00 00 00"><button class="b" onclick="B(this,grAdd)">Inviter</button></div></div>`;
  // tableau du jour
  if(run&&d.rounds.length){const rd=d.rounds[r0],paid=new Set(d.paidNow),pc=rd.n;
    h+=`<h2>Tour du jour</h2><div class="box"><div class="flex"><div><b>${esc(first(rd.name))}</b><div class="mut">reçoit le tour n° ${r0+1} · date limite ${dFmt(rd.due)}</div></div><span class="chip">${pc}/${g.size}</span></div><div class="gbar"><i style="width:${Math.round(pc/g.size*100)}%"></i></div>
<div class="mut">${pc} membre(s) ont cotisé, ${g.size-pc} restent à payer. Disponible pour le bénéficiaire : <b>${F(rd.collected-rd.wd)}</b>.</div>
${d.mems.filter(x=>x.state==='ok').map(x=>`<div class="gm"><div class="gn"><b>${esc(first(x.name))}</b></div>${paid.has(x.id)?'<span class="gok">A cotisé</span>':'<span class="gwait">En attente</span>'}</div>`).join('')}</div>`}
  // ma cotisation
  if(run&&m.state==='ok'){
    if(d.pending)h+=`<div class="box"><b>Paiement en attente</b><p class="mut">${F(d.pending.total)} pour le tour ${String(d.pending.rounds).split(',').map(x=>Number(x)+1).join(' et ')}.</p><button class="b" onclick="grResume('${d.pending.ref}',${d.pending.total})">Reprendre le paiement</button><button class="g" onclick="B(this,()=>grCancelPend('${d.pending.ref}'))">Annuler</button></div>`;
    if(d.payable.length){const sel=new Set(S.gsel||[]),tot=d.payable.filter(p=>sel.has(p.r)).reduce((t,p)=>t+p.total,0);
      h+=`<h2>Ma cotisation</h2><div class="box">${d.payable.map(p=>`<label class="gsel"><input type="checkbox" ${sel.has(p.r)?'checked':''} onchange="grTog(${p.r},this.checked)"><span><b>Tour ${p.r+1}</b> · ${F(p.total)}<br><span class="mut">Date limite ${dFmt(p.due)}${p.pen?` · <span style="color:#b00020">pénalité de retard ${F(p.pen)}</span>`:''}</span></span></label>`).join('')}
<button class="b" ${tot?'':'disabled'} onclick="B(this,grPay)">${tot?'Cotiser '+F(tot):'Choisissez un tour'}</button><p class="mut">Vous pouvez payer votre tour et le suivant en même temps. Paiement par Mobile Money.</p></div>`}
    else if(g.status==='running')h+=`<div class="box"><b class="gok">Vos cotisations sont à jour.</b></div>`}
  // mon tour
  if(m.pos&&g.status!=='forming'){const rd=d.rounds[m.pos-1];
    h+=`<h2>Mon tour</h2><div class="box"><div class="flex"><div><b>Tour n° ${m.pos}</b><div class="mut">${dFmt(dAdd(g.start,(m.pos-1)*g.cycle))}</div></div><span class="chip">${F(g.pot)}</span></div>
${rd?`<div class="mut">Déjà cotisé pour votre tour : <b>${F(rd.collected)}</b> (${rd.n}/${g.size}). Déjà retiré : ${F(rd.wd)}.</div>${rd.collected-rd.wd>0?(m.verified?`<button class="b" onclick="grWdOpen(${rd.r})">Retirer ${F(rd.collected-rd.wd)}</button>`:'<p class="mut">Pour retirer, votre identité doit être approuvée : Profil > Vérifier mon identité.</p>'):'<p class="mut">Le montant arrive à mesure que les membres cotisent.</p>'}`:''}</div>`}
  // échanges demandés
  const inc=(d.swaps||[]).filter(s=>s.to_id===m.id);
  if(inc.length)h+=`<h2>Demandes d’échange</h2>${inc.map(s=>`<div class="box"><b>${esc(first(s.fname))}</b> propose d’échanger sa place avec la vôtre.<div class="row2"><button class="b" onclick="B(this,()=>grSwapAns(${s.id},true))">Accepter</button><button class="g" onclick="B(this,()=>grSwapAns(${s.id},false))">Refuser</button></div></div>`).join('')}`;
  h+=membersH(d);
  h+=`<details class="box"><summary><b>Les règles du groupe</b></summary>${rulesH(d.rules)}</details>`;
  if(g.owner&&g.status==='forming')h+=`<button class="g" onclick="B(this,grCancel)">Supprimer le groupe</button>`;
  if(!g.owner&&g.status==='forming'&&m.state==='ok')h+=`<button class="g" onclick="B(this,grDecline)">Quitter le groupe</button>`;
  return h}
window.grAdd=async function(){const n=val('gadd');if(!n||String(n).replace(/\D/g,'').length<8){toast('Entrez le numéro complet.','bad');return}
  const j=await api('grpAdd',{id:S.gid,phone:n});toast(j.name+' a été invité(e).','ok');await grLoad()};
window.grCancel=async function(){if(!(await dlg('Supprimer ce groupe ?','Les membres seront prévenus.','Supprimer','Annuler')))return;await api('grpCancel',{id:S.gid});await openGroups()};
window.grTog=function(r,on){const s=new Set(S.gsel||[]);on?s.add(r):s.delete(r);S.gsel=[...s].sort((a,b)=>a-b);render(true)};

/* ---------- discussion ---------- */
function chatH(){return `<div class="box"><div class="gchat" id="gchat"></div>
<div class="gsend"><input id="gmsg" maxlength="500" placeholder="Écrire au groupe…" autocomplete="off" onkeydown="if(event.key==='Enter')grSay()"><button class="b" onclick="grSay()">Envoyer</button></div></div>`}
function grPaint(){const e=$('#gchat');if(!e)return;const meId=S.gd&&S.gd.me.id,near=e.scrollHeight-e.scrollTop-e.clientHeight<80||!e.dataset.p;
  e.innerHTML=(S.gmsgs||[]).map(m=>m.k==='t'?`<div class="gmsg${m.uid===meId?' me':''}">${m.uid===meId?'':`<span class="gu">${esc(first(m.name))}</span>`}${esc(m.body)}<small>${esc(String(m.t).slice(11,16))}</small></div>`:`<div class="gsys${m.k==='p'?' p':''}">${esc(m.body)}</div>`).join('')||'<div class="gsys">Aucun message pour le moment.</div>';
  e.dataset.p=1;if(near)e.scrollTop=e.scrollHeight}
window.grSay=async function(){const i=$('#gmsg'),t=(i&&i.value||'').trim();if(!t)return;i.value='';
  try{await api('grpSay',{id:S.gid,text:t});const j=await api('grpMsgs',{id:S.gid,after:S.glast||0},true);const m=j.msgs||[];S.gmsgs=(S.gmsgs||[]).concat(m);if(m.length)S.glast=m[m.length-1].id;grPaint()}catch(e){i.value=t}};

/* ---------- paiement ---------- */
window.grPay=async function(){const j=await api('grpPay',{id:S.gid,rounds:S.gsel});S.gp=Object.assign({gid:S.gid},j);go('gpay')};
window.grResume=function(ref,total){S.gp={gid:S.gid,ref,total,base:total,comm:0,pen:0};go('gpay')};
window.grCancelPend=async function(ref){await api('grpPayCancel',{ref});await grLoad()};
window.gpayH=function(){const p=S.gp;if(!p)return head('Paiement',"openGroups()");
  return `${head('Cotiser au groupe',"openGroup("+p.gid+")")}<div class="box"><div class="flex"><b>Total à payer</b><b>${F(p.total)}</b></div>
${p.comm?`<div class="mut">Cotisation ${F(p.base)} + commission Afreasy ${F(p.comm)}${p.pen?` + pénalité de retard ${F(p.pen)}`:''}</div>`:''}
<button class="b" onclick="B(this,grPayNow)">Payer ${F(p.total)}</button><button class="g" onclick="B(this,grPayBack)">Annuler ce paiement</button>
<p class="mut">Paiement sécurisé par Mobile Money. Votre cotisation est enregistrée dès que le paiement est confirmé, et tout le groupe en est prévenu.</p></div>`};
window.grPayBack=async function(){try{await api('grpPayCancel',{ref:S.gp.ref})}catch(e){}await openGroup(S.gp.gid)};
window.grPayNow=async function(){const j=S.gp,u=S.me.user;let t={},st=0;
  try{const r=await fetch(WORKER,{method:'POST',body:JSON.stringify({order_id:j.ref,nom:u.name,pays:CC[u.country]||''})});st=r.status;t=await r.json().catch(()=>({}))}
  catch(e){toast('Le service de paiement ne répond pas. Réessayez dans un instant.','bad');return}
  if(!t.checkout_url){toast(t.error||('Le paiement n’a pas pu démarrer (code '+st+').'),'bad');return}
  location.href=t.checkout_url};
window.waitGPaid=async function(ref){S.v='main';S.tab='wallet';render();await load();toast('Vérification de votre paiement…');
  for(let i=0;i<40;i++){try{await fetch(WORKER+'verifier',{method:'POST',body:JSON.stringify({order_id:ref})})}catch(e){}
    try{const j=await api('grpPayStatus',{ref});
      if(j.status==='confirmed'){await openGroup(j.id);toast('Paiement confirmé. Votre cotisation est enregistrée.','ok');sound('pay');return}
      if(j.status==='rejected'||j.status==='cancelled'){await openGroup(j.id);toast('Paiement non abouti.','bad');return}}catch(e){return}
    await new Promise(r=>setTimeout(r,3000))}
  toast('Paiement en cours de traitement. Il apparaîtra dans le groupe dès confirmation.')};

/* ---------- retrait du bénéficiaire ---------- */
window.grWdOpen=function(r){S.gwr=r;S.wf=null;S.wnet=null;go('gwd')};
window.gwdH=function(){const u=S.me.user,f=S.wf||{},d=S.gd,rd=d&&d.rounds[S.gwr];if(!rd)return head('Retrait',"openGroup("+S.gid+")");
  return `${head('Retrait de mon tour',"openGroup("+S.gid+")")}<div class="box"><p><b>${F(rd.collected-rd.wd)}</b> disponibles pour votre tour. Le transfert est fait sous 24 h après vérification par l’équipe.</p>
<label class="l" for="wn">Nom du bénéficiaire (comme sur le compte Mobile Money)</label><input id="wn" value="${esc(f.name||u.name)}">
<label class="l" for="wm">Pays et numéro Mobile Money</label><div class="phone">${coSel(wdCo(f))}<input id="wm" type="tel" inputmode="tel" value="${esc(f.number||'')}" placeholder="Ex. : 01 97 00 00 00" autocomplete="off" oninput="wdNumInput()"></div><div class="mut" id="wfull"></div>
<label class="l">Réseau Mobile Money</label><div class="nets">${netsFor(wdCo(f)).map(n=>`<button type="button" class="${S.wnet===n[0]?'on':''}" onclick="pickNet('${n[0]}')">${n[1]?`<img src="${n[1]}" alt="" onerror="this.remove()">`:''}<span>${n[0]}</span></button>`).join('')}</div>
${S.wnet==='Autre'?`<input id="wk" value="${esc(f.networkOther||'')}" placeholder="Nom du réseau">`:''}
${u.hasPin?`<input id="wp" type="password" inputmode="numeric" maxlength="4" value="${esc(f.pin||'')}" placeholder="Votre code PIN (4 chiffres)" autocomplete="off">`:''}
${u.totpOn?`<input id="wg" inputmode="numeric" maxlength="6" value="${esc(f.otp||'')}" placeholder="Code Google Authenticator" autocomplete="off">`:''}
<button class="b" onclick="B(this,grWd)">Envoyer la demande de retrait</button></div>`};
window.grWd=async function(){const f=wdFields();S.wf=f;
  if(!String(f.network||'').trim()){toast('Choisissez votre réseau : MTN, Moov ou Celtiis.','bad');return}
  if(['name','country','number'].some(k=>!String(f[k]||'').trim())||digits(f.number).length<8){toast('Remplissez correctement tous les champs du retrait.','bad');return}
  if(bioOn()){try{await bioCheck()}catch(e){toast('Vérification par empreinte refusée.','bad');return}}
  const j=await api('grpWd',{id:S.gid,round:S.gwr,name:f.name,country:f.country,network:f.network,number:wdFull(f.country,f.number),pin:f.pin,otp:f.otp});
  S.wf=null;await grLoad();go('group');dlg('Demande envoyée',F(j.amount)+' seront envoyés sur votre Mobile Money sous 24 h, après vérification par l’équipe.','OK')};
})();
