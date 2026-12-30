/* Afreasy · Mon site — rendu commun (créateur + page publique). Aucun contenu n'est injecté sans échappement. */
(function(){
const TH={vert:['#0a5a52','#e6f4f0'],bleu:['#1d4ed8','#e8effd'],orange:['#c2410c','#fdeee4'],noir:['#1f2937','#eceef1'],rose:['#be185d','#fce8f1']};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nl=s=>esc(s).replace(/\n/g,'<br>');
const tel=n=>String(n||'').replace(/[^\d+]/g,'');
const F=n=>String(Math.round(Number(n)||0)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f')+'\u00a0FCFA';
function vars(theme){const t=TH[theme]||TH.vert;return '--sp:'+t[0]+';--sp2:'+t[1]}
function ctaBtns(c){let h='';const w=tel(c.wa),p=tel(c.phone);
  if(w)h+='<a class="sbtn" href="https://wa.me/'+esc(w.replace(/^\+/,''))+'" target="_blank" rel="noopener">WhatsApp</a>';
  if(p)h+='<a class="sbtn alt" href="tel:'+esc(p)+'">Appeler</a>';return h}
function render(d,o){o=o||{};const sec=(d.sections||[]);const contact=sec.find(s=>s.type==='contact')||{};
  let h='<div class="site" style="'+vars(d.theme)+'">';
  sec.forEach((s,i)=>{if(s.show===false)return;
    if(s.type==='hero'){let b='';if(s.cta==='wa'&&contact.wa)b='<a class="sbtn inv" href="https://wa.me/'+esc(tel(contact.wa).replace(/^\+/,''))+'" target="_blank" rel="noopener">Nous écrire sur WhatsApp</a>';
      else if(s.cta==='call'&&contact.phone)b='<a class="sbtn inv" href="tel:'+esc(tel(contact.phone))+'">Appeler</a>';
      const pp=sec.find(z=>z.type==='products'&&z.show!==false&&(z.items||[]).length);if(pp)b+=(b?' ':'')+'<a class="sbtn inv" href="#sprods">Voir nos produits</a>';
      h+='<header class="shero"><h1>'+esc(s.title||d.name)+'</h1>'+(s.sub?'<p>'+esc(s.sub)+'</p>':'')+(b?'<div class="sbtns" style="justify-content:center">'+b+'</div>':'')+'</header>'}
    else if(s.type==='about')h+='<section class="ssec"><h2>'+esc(s.title||'À propos')+'</h2><p>'+nl(s.text)+'</p></section>';
    else if(s.type==='services'||s.type==='experience')h+='<section class="ssec"><h2>'+esc(s.title||'Services')+'</h2><div class="sgrid">'+(s.items||[]).map(x=>'<div class="scard"><b>'+esc(x.t)+'</b>'+(x.d?'<span>'+esc(x.d)+'</span>':'')+'</div>').join('')+'</div></section>';
    else if(s.type==='skills')h+='<section class="ssec"><h2>'+esc(s.title||'Compétences')+'</h2><div class="schips">'+(s.items||[]).map(x=>'<i>'+esc(x)+'</i>').join('')+'</div></section>';
    else if(s.type==='products'){const L=s.items||[];const imu=id=>/^[A-Z0-9]{14}$/.test(id)?(o.api||'')+'img/'+id:'';
      h+='<section class="ssec" id="sprods"><h2>'+esc(s.title||'Nos produits')+'</h2>'+(L.length?'<div class="sprod">'+L.map((p,k)=>'<div class="spc">'+(imu(p.i)?'<img loading="lazy" decoding="async" alt="'+esc(p.n)+'" src="'+esc(imu(p.i))+'">':'<div class="sph" aria-hidden="true">🛍️</div>')+'<b>'+esc(p.n)+'</b>'+(p.d?'<small>'+esc(p.d)+'</small>':'')+'<span>'+(p.p>0?F(p.p):'Prix sur demande')+'</span><div class="sact" data-k="'+k+'"></div></div>').join('')+'</div>':'<p class="smut">'+(o.edit?'Aucun produit pour le moment. Ouvrez la section « Produits » plus bas pour en ajouter : ils s’affichent ici tout de suite.':'Bientôt disponible.')+'</p>')+'</section>'}
    else if(s.type==='form'){h+='<section class="ssec"><h2>'+esc(s.title||'Écrivez-nous')+'</h2>'+(s.intro?'<p>'+esc(s.intro)+'</p>':'')+'<form class="sform" data-slug="'+esc(o.slug||'')+'"'+(o.edit?' onsubmit="return false"':'')+'><fieldset'+(o.edit?' disabled':'')+'><input name="name" maxlength="60" autocomplete="name" placeholder="Votre nom" aria-label="Votre nom"><input name="contact" maxlength="80" autocomplete="tel" placeholder="Votre téléphone ou e-mail" aria-label="Votre téléphone ou e-mail"><textarea name="msg" maxlength="600" placeholder="Votre message" aria-label="Votre message"></textarea><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button type="submit" class="sbtn">Envoyer</button></fieldset><p class="smut">'+(o.edit?'Aperçu : le formulaire fonctionnera une fois le site publié. Les messages arrivent dans votre espace.':'Ne saisissez jamais de mot de passe, de code secret ou de numéro de carte.')+'</p><div class="sres" role="status"></div></form></section>'}
    else if(s.type==='contact'){const rows=[];if(s.address)rows.push('<div>📍 '+esc(s.address)+'</div>');if(s.hours)rows.push('<div>🕒 '+esc(s.hours)+'</div>');if(s.phone)rows.push('<div>📞 '+esc(s.phone)+'</div>');if(s.email)rows.push('<div>✉️ '+esc(s.email)+'</div>');
      h+='<section class="ssec"><h2>'+esc(s.title||'Contact')+'</h2><div class="scard">'+rows.join('')+'</div><div class="sbtns">'+ctaBtns(s)+'</div></section>'}
  });
  if(sec.some(z=>z.type==='products'&&z.show!==false&&(z.items||[]).length))h+='<div class="scbar" data-cartbar hidden></div><div class="sovl" data-cartovl hidden></div>';
  h+='<footer class="sfoot">© '+esc(d.name)+(o.noBrand?'':' · Site créé avec <a href="https://afreasy.com/" target="_blank" rel="noopener">Afreasy</a>')+'</footer>';
  if(o.watermark)h+='<div class="swm" aria-hidden="true">APERÇU</div>';
  return h+'</div>'}
const CSS='.sform fieldset{border:0;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;min-width:0}.sform input,.sform textarea{width:100%;font:inherit;border:1px solid #cfdad4;border-radius:12px;padding:11px 12px;background:#fff;color:#16231e}.sform textarea{min-height:90px;resize:vertical}.sform .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}.sform button{border:0;cursor:pointer;font:inherit;font-weight:700}.sres{margin-top:8px;font-weight:600;color:var(--sp)}.sres.bad{color:#b42318}'
+'.site{position:relative;background:#fff;color:#16231e;font:16px/1.55 "Bricolage Grotesque",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans","Helvetica Neue",Arial,"Liberation Sans",sans-serif;overflow:hidden;overflow:clip}'
+'.site *,.site button,.site input,.site textarea,.site select{font-family:inherit}'
+'.site *{box-sizing:border-box}.shero{background:var(--sp);color:#fff;padding:44px 22px 40px;text-align:center}.shero h1{margin:0 0 8px;font-size:1.9rem;line-height:1.15;letter-spacing:-.02em;overflow-wrap:anywhere}.shero p{margin:0 auto 18px;max-width:34em;opacity:.95}'
+'.ssec{padding:26px 20px;border-bottom:1px solid #e6ece8}.ssec h2{margin:0 0 12px;font-size:1.25rem;color:var(--sp)}.ssec p{margin:.3em 0;overflow-wrap:anywhere}'
+'.sgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}.scard{background:var(--sp2);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;overflow-wrap:anywhere}.scard span{color:#4d5f57;font-size:.94rem}'
+'.schips{display:flex;flex-wrap:wrap;gap:8px}.schips i{font-style:normal;background:var(--sp2);color:var(--sp);border-radius:99px;padding:6px 12px;font-weight:600;font-size:.92rem}'
+'.sprod{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.spc{display:flex;flex-direction:column;gap:3px;text-decoration:none;color:inherit;background:#fff;border:1px solid #dde6e1;border-radius:14px;padding:8px;overflow:hidden}.spc img,.sph{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;background:var(--sp2)}.sph{display:flex;align-items:center;justify-content:center;font-size:2.2rem}.spc b{font-size:.92rem;overflow-wrap:anywhere}.spc small{color:#5d7068;font-size:.8rem;line-height:1.3;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.spc span{color:var(--sp);font-weight:700;font-size:.92rem}.sact{margin-top:auto;padding-top:6px}'
+'.sadd{width:100%;border:0;border-radius:10px;background:var(--sp);color:#fff;font:inherit;font-weight:700;font-size:.85rem;padding:9px 6px;cursor:pointer}.sstep{display:flex;align-items:center;justify-content:space-between;gap:6px;background:var(--sp2);border-radius:10px;padding:3px}.sstep b{font-size:1rem;min-width:1.6em;text-align:center}.sstep button{width:38px;height:36px;border:0;border-radius:8px;background:#fff;color:var(--sp);font:inherit;font-weight:800;font-size:1.15rem;cursor:pointer}'
+'.scbar{position:sticky;bottom:0;z-index:20;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:linear-gradient(rgba(255,255,255,0),#fff 38%)}.scbar[hidden],.sovl[hidden]{display:none}.scbar button{width:100%;border:0;border-radius:14px;background:var(--sp);color:#fff;font:inherit;font-weight:800;padding:14px;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer}'
+'.sovl{position:fixed;inset:0;z-index:60;background:rgba(10,20,16,.55);display:flex;align-items:flex-end;justify-content:center}.ssheet{background:#fff;width:100%;max-width:560px;max-height:90vh;overflow:auto;border-radius:20px 20px 0 0;padding:16px 16px 22px;color:#16231e}.shd{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.shd b{font-size:1.15rem}.shd button{width:40px;height:40px;border:0;border-radius:10px;background:var(--sp2);color:var(--sp);font-size:1.1rem;cursor:pointer}'
+'.sln{display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid #e6ece8}.sln>div:first-child{flex:1;min-width:0}.sln b{display:block;overflow-wrap:anywhere}.sln small{color:#5d7068}.sln .sstep{flex:0 0 auto}.stot{display:flex;justify-content:space-between;font-weight:800;font-size:1.1rem;padding:12px 0}.ssheet input{width:100%;font:inherit;border:1px solid #cfdad4;border-radius:12px;padding:11px 12px;margin:4px 0;background:#fff;color:#16231e}.ssheet .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}.ssheet .sbtn{display:block;width:100%;border:0;text-align:center;font:inherit;font-weight:800;cursor:pointer;margin-top:8px}.ssheet .sbtn:disabled{opacity:.6}.sprev{white-space:pre-wrap;background:var(--sp2);border-radius:12px;padding:10px 12px;font-size:.9rem;margin-top:8px;overflow-wrap:anywhere}'
+'.sbtns{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.sbtn{display:inline-block;background:var(--sp);color:#fff;text-decoration:none;font-weight:700;border-radius:12px;padding:12px 18px}.sbtn.alt{background:var(--sp2);color:var(--sp)}.sbtn.inv{background:#fff;color:var(--sp)}'
+'.smut{color:#5d7068}.sfoot{padding:18px 16px 26px;text-align:center;color:#5d7068;font-size:.85rem}.sfoot a{color:var(--sp);font-weight:700}'
+'.swm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:5.2rem;font-weight:900;letter-spacing:.2em;color:rgba(0,0,0,.07);transform:rotate(-24deg);pointer-events:none;user-select:none}';
function orderText(d,L,items,v){let tot=0,priced=true;const rows=[];L.forEach(l=>{const it=items[l.k];if(!it)return;const q=l.q;if(it.p>0)tot+=it.p*q;else priced=false;rows.push('• '+q+' × '+it.n+(it.p>0?' — '+F(it.p*q):' — prix à confirmer'))});
  return 'Bonjour, je souhaite commander sur votre site « '+d.name+' » :\n\n'+rows.join('\n')+(tot>0?'\n\nTotal : '+F(tot)+(priced?'':' + articles dont le prix est à confirmer'):'')+'\n\nNom : '+(v.name||'…')+'\nTéléphone : '+(v.phone||'…')+(v.note?'\nPrécision : '+v.note:'')}
function mount(root,d,o){o=o||{};const ps=(d.sections||[]).find(s=>s.type==='products'&&s.show!==false),items=(ps&&ps.items)||[];if(!items.length||!root)return;
  const st=root._sc||(root._sc={cart:{}});st.d=d;st.o=o;st.items=items;Object.keys(st.cart).forEach(k=>{if(!items[k])delete st.cart[k]});
  const lines=()=>Object.keys(st.cart).map(k=>({k:+k,q:st.cart[k]})).filter(l=>l.q>0&&items[l.k]);
  const total=()=>lines().reduce((a,l)=>a+(items[l.k].p||0)*l.q,0),count=()=>lines().reduce((a,l)=>a+l.q,0);
  const draw=()=>{const bar=root.querySelector('[data-cartbar]'),n=count();
    root.querySelectorAll('.sact').forEach(el=>{const k=el.dataset.k,q=st.cart[k]||0;el.innerHTML=q>0?'<div class="sstep"><button type="button" data-dec="'+k+'" aria-label="Retirer un">−</button><b>'+q+'</b><button type="button" data-inc="'+k+'" aria-label="Ajouter un">+</button></div>':'<button type="button" class="sadd" data-add="'+k+'">Ajouter au panier</button>'});
    if(bar){bar.hidden=!n;bar.innerHTML=n?'<button type="button" data-open>🛒 Voir mon panier ('+n+')'+(total()>0?' · '+F(total()):'')+'</button>':''}};
  const sheet=()=>{const ov=root.querySelector('[data-cartovl]');if(!ov)return;const L=lines();if(!L.length){ov.hidden=true;ov.innerHTML='';draw();return}
    const keep={};ov.querySelectorAll('input').forEach(i=>keep[i.name]=i.value);
    const ct=(d.sections||[]).find(s=>s.type==='contact')||{},hasWa=tel(ct.wa||ct.phone).replace(/\D/g,'').length>=8;
    ov.hidden=false;ov.innerHTML='<div class="ssheet" role="dialog" aria-modal="true" aria-label="Votre panier"><div class="shd"><b>Votre panier</b><button type="button" data-close aria-label="Fermer">✕</button></div>'
     +L.map(l=>{const it=items[l.k];return '<div class="sln"><div><b>'+esc(it.n)+'</b><small>'+(it.p>0?F(it.p*l.q):'Prix à confirmer')+'</small></div><div class="sstep"><button type="button" data-dec="'+l.k+'" aria-label="Retirer un">−</button><b>'+l.q+'</b><button type="button" data-inc="'+l.k+'" aria-label="Ajouter un">+</button></div></div>'}).join('')
     +(total()>0?'<div class="stot"><span>Total</span><span>'+F(total())+'</span></div>':'<div style="height:8px"></div>')
     +'<input name="name" maxlength="60" autocomplete="name" placeholder="Votre nom *" aria-label="Votre nom"><input name="phone" maxlength="30" inputmode="tel" autocomplete="tel" placeholder="Votre téléphone *" aria-label="Votre téléphone"><input name="note" maxlength="200" placeholder="Adresse de livraison ou précision (facultatif)" aria-label="Précision"><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">'
     +'<button type="button" class="sbtn" data-send>'+(o.edit?'Voir le message de commande':'Commander sur WhatsApp')+'</button>'
     +'<p class="smut" style="font-size:.85rem">'+(o.edit?(hasWa?'Aperçu : rien n’est envoyé. Quand votre site sera publié, la commande de votre client arrivera sur votre WhatsApp et dans votre espace.':'<b>Ajoutez votre numéro WhatsApp dans la section Contact</b> pour recevoir les commandes.'):'Le paiement et la livraison se règlent directement avec le vendeur.')+'</p><div class="sres" role="status"></div></div>';
    ov.querySelectorAll('input').forEach(i=>{if(keep[i.name]!==undefined)i.value=keep[i.name]});draw()};
  const set=(k,q)=>{q=Math.max(0,Math.min(20,q));if(q)st.cart[k]=q;else delete st.cart[k];draw();const ov=root.querySelector('[data-cartovl]');if(ov&&!ov.hidden)sheet()};
  if(!root._scBound){root._scBound=1;
    root.addEventListener('click',async e=>{const S=root._sc,it=S.items,t=e.target;const g=a=>{const b=t.closest('['+a+']');return b?b.getAttribute(a):null};
      let v;if((v=g('data-add'))!==null)return set(v,(S.cart[v]||0)+1);if((v=g('data-inc'))!==null)return set(v,(S.cart[v]||0)+1);if((v=g('data-dec'))!==null)return set(v,(S.cart[v]||0)-1);
      if(t.closest('[data-open]'))return root._sheet();
      if(t.closest('[data-close]')||t.matches('[data-cartovl]')){const ov=root.querySelector('[data-cartovl]');ov.hidden=true;ov.innerHTML='';return}
      const sb=t.closest('[data-send]');if(!sb)return;const ov=root.querySelector('[data-cartovl]'),res=ov.querySelector('.sres'),val=n=>ov.querySelector('[name='+n+']').value.trim();
      const v2={name:val('name'),phone:val('phone'),note:val('note')},L=Object.keys(S.cart).map(k=>({k:+k,q:S.cart[k]})).filter(l=>l.q>0&&it[l.k]);
      res.className='sres';if(v2.name.length<2){res.className='sres bad';res.textContent='Indiquez votre nom.';return}if(v2.phone.replace(/\D/g,'').length<6){res.className='sres bad';res.textContent='Indiquez votre numéro de téléphone.';return}
      if(S.o.edit){res.innerHTML='<div class="sprev"></div>';res.firstChild.textContent=orderText(S.d,L,it,v2);return}
      if(!S.o.order){return}sb.disabled=true;sb.textContent='Envoi de la commande…';
      try{const r=await S.o.order({lines:L,name:v2.name,phone:v2.phone,note:v2.note,website:val('website')});S.cart={};draw();
        const link=r.wa?'https://wa.me/'+encodeURIComponent(r.wa)+'?text='+encodeURIComponent(r.text):'';
        ov.querySelector('.ssheet').innerHTML='<div class="shd"><b>Commande envoyée ✅</b><button type="button" data-close aria-label="Fermer">✕</button></div><p>Merci ! Le vendeur a reçu votre commande et vous contactera.</p>'+(link?'<p>Pour aller plus vite, envoyez-lui aussi le message sur WhatsApp :</p><a class="sbtn" href="'+esc(link)+'" target="_blank" rel="noopener">Ouvrir WhatsApp</a>':'');
        if(link)try{location.href=link}catch(x){}}
      catch(x){sb.disabled=false;sb.textContent='Commander sur WhatsApp';res.className='sres bad';res.textContent=x.message||'La commande n’a pas pu être envoyée.'}});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&root.isConnected){const ov=root.querySelector('[data-cartovl]');if(ov&&!ov.hidden){ov.hidden=true;ov.innerHTML=''}}})}
  root._sheet=sheet;draw()}
window.SC={TH,esc,render,mount,CSS,F};
})();
