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
      h+='<header class="shero"><h1>'+esc(s.title||d.name)+'</h1>'+(s.sub?'<p>'+esc(s.sub)+'</p>':'')+b+'</header>'}
    else if(s.type==='about')h+='<section class="ssec"><h2>'+esc(s.title||'À propos')+'</h2><p>'+nl(s.text)+'</p></section>';
    else if(s.type==='services'||s.type==='experience')h+='<section class="ssec"><h2>'+esc(s.title||'Services')+'</h2><div class="sgrid">'+(s.items||[]).map(x=>'<div class="scard"><b>'+esc(x.t)+'</b>'+(x.d?'<span>'+esc(x.d)+'</span>':'')+'</div>').join('')+'</div></section>';
    else if(s.type==='skills')h+='<section class="ssec"><h2>'+esc(s.title||'Compétences')+'</h2><div class="schips">'+(s.items||[]).map(x=>'<i>'+esc(x)+'</i>').join('')+'</div></section>';
    else if(s.type==='products'){const L=o.products||[];h+='<section class="ssec"><h2>'+esc(s.title||'Nos produits')+'</h2>'+(L.length?'<div class="sprod">'+L.map(p=>'<a class="spc" href="'+esc(o.shopUrl||'#')+'" target="_blank" rel="noopener">'+(p.photos&&p.photos[0]?'<img loading="lazy" decoding="async" alt="'+esc(p.title)+'" src="'+esc(p.photos[0])+'">':'<div class="sph"></div>')+'<b>'+esc(p.title)+'</b><span>'+F(p.price)+'</span></a>').join('')+'</div>':'<p class="smut">'+(o.edit?'Aucun produit pour le moment. Ajoutez des produits dans votre boutique Afreasy : ils apparaîtront ici automatiquement.':'Bientôt disponible.')+'</p>')+'</section>'}
    else if(s.type==='form'){h+='<section class="ssec"><h2>'+esc(s.title||'Écrivez-nous')+'</h2>'+(s.intro?'<p>'+esc(s.intro)+'</p>':'')+'<form class="sform" data-slug="'+esc(o.slug||'')+'"'+(o.edit?' onsubmit="return false"':'')+'><fieldset'+(o.edit?' disabled':'')+'><input name="name" maxlength="60" autocomplete="name" placeholder="Votre nom" aria-label="Votre nom"><input name="contact" maxlength="80" autocomplete="tel" placeholder="Votre téléphone ou e-mail" aria-label="Votre téléphone ou e-mail"><textarea name="msg" maxlength="600" placeholder="Votre message" aria-label="Votre message"></textarea><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><button type="submit" class="sbtn">Envoyer</button></fieldset><p class="smut">'+(o.edit?'Aperçu : le formulaire fonctionnera une fois le site publié. Les messages arrivent dans votre espace.':'Ne saisissez jamais de mot de passe, de code secret ou de numéro de carte.')+'</p><div class="sres" role="status"></div></form></section>'}
    else if(s.type==='contact'){const rows=[];if(s.address)rows.push('<div>📍 '+esc(s.address)+'</div>');if(s.hours)rows.push('<div>🕒 '+esc(s.hours)+'</div>');if(s.phone)rows.push('<div>📞 '+esc(s.phone)+'</div>');if(s.email)rows.push('<div>✉️ '+esc(s.email)+'</div>');
      h+='<section class="ssec"><h2>'+esc(s.title||'Contact')+'</h2><div class="scard">'+rows.join('')+'</div><div class="sbtns">'+ctaBtns(s)+'</div></section>'}
  });
  h+='<footer class="sfoot">© '+esc(d.name)+(o.noBrand?'':' · Site créé avec <a href="https://afreasy.com/" target="_blank" rel="noopener">Afreasy</a>')+'</footer>';
  if(o.watermark)h+='<div class="swm" aria-hidden="true">APERÇU</div>';
  return h+'</div>'}
const CSS='.sform fieldset{border:0;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;min-width:0}.sform input,.sform textarea{width:100%;font:inherit;border:1px solid #cfdad4;border-radius:12px;padding:11px 12px;background:#fff;color:#16231e}.sform textarea{min-height:90px;resize:vertical}.sform .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}.sform button{border:0;cursor:pointer;font:inherit;font-weight:700}.sres{margin-top:8px;font-weight:600;color:var(--sp)}.sres.bad{color:#b42318}'
+'.site{position:relative;background:#fff;color:#16231e;font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;overflow:hidden}'
+'.site *{box-sizing:border-box}.shero{background:var(--sp);color:#fff;padding:44px 22px 40px;text-align:center}.shero h1{margin:0 0 8px;font-size:1.9rem;line-height:1.15;letter-spacing:-.02em;overflow-wrap:anywhere}.shero p{margin:0 auto 18px;max-width:34em;opacity:.95}'
+'.ssec{padding:26px 20px;border-bottom:1px solid #e6ece8}.ssec h2{margin:0 0 12px;font-size:1.25rem;color:var(--sp)}.ssec p{margin:.3em 0;overflow-wrap:anywhere}'
+'.sgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}.scard{background:var(--sp2);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:4px;overflow-wrap:anywhere}.scard span{color:#4d5f57;font-size:.94rem}'
+'.schips{display:flex;flex-wrap:wrap;gap:8px}.schips i{font-style:normal;background:var(--sp2);color:var(--sp);border-radius:99px;padding:6px 12px;font-weight:600;font-size:.92rem}'
+'.sprod{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.spc{display:flex;flex-direction:column;gap:3px;text-decoration:none;color:inherit;background:#fff;border:1px solid #dde6e1;border-radius:14px;padding:8px;overflow:hidden}.spc img,.sph{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;background:var(--sp2)}.spc b{font-size:.92rem;overflow-wrap:anywhere}.spc span{color:var(--sp);font-weight:700;font-size:.92rem}'
+'.sbtns{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.sbtn{display:inline-block;background:var(--sp);color:#fff;text-decoration:none;font-weight:700;border-radius:12px;padding:12px 18px}.sbtn.alt{background:var(--sp2);color:var(--sp)}.sbtn.inv{background:#fff;color:var(--sp)}'
+'.smut{color:#5d7068}.sfoot{padding:18px 16px 26px;text-align:center;color:#5d7068;font-size:.85rem}.sfoot a{color:var(--sp);font-weight:700}'
+'.swm{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:5.2rem;font-weight:900;letter-spacing:.2em;color:rgba(0,0,0,.07);transform:rotate(-24deg);pointer-events:none;user-select:none}';
window.SC={TH,esc,render,CSS,F};
})();
