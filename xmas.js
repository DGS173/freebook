/* Ambiance de fêtes Afreasy (Noël, Nouvel An) : feux d'artifice (fusées, pivoines, saules dorés, éventails, anneaux), étoiles et neige.
   Actif à Noël (24 h) et au Nouvel An (jusqu'au 1er janvier 10 h), heure de l'appareil. Grand spectacle sombre à l'ouverture (une fois toutes les 2 h),
   puis feux plus discrets le reste de la journée. Ne gêne jamais les boutons (pointer-events: none). Coupé si l'appareil réduit les animations. */
(function () {
  var X = null;
  /* Noël : 25/12 0 h → 26/12 1 h.  Nouvel An : 31/12 dès 18 h → 01/01 à 10 h, avec l'année écrite en haut à chaque ouverture. */
  function phase() {
    var d = new Date(), m = d.getMonth() + 1, j = d.getDate(), h = d.getHours(), y = d.getFullYear();
    if (m === 12 && (j === 25 || (j === 26 && h < 1))) return { k: 'noel' };
    if ((m === 12 && j === 31 && h >= 18) || (m === 1 && j === 1 && h < 10)) return { k: 'ny', y: m === 12 ? y + 1 : y };
    return null;
  }
  function active() { return !!phase(); }
  function calm() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function tick() { if (!active() || calm()) { if (X) X.stop(); return; } if (!X) start(); }

  function start() {
    var dk = document.createElement('div');
    dk.id = 'xdk'; dk.setAttribute('aria-hidden', 'true');
    dk.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:44;opacity:0;transition:opacity 1.6s;background:radial-gradient(ellipse at 50% 35%,rgba(48,12,58,.62),rgba(6,4,18,.84))';
    var cv = document.createElement('canvas');
    cv.id = 'xfx'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:45';
    document.body.appendChild(dk); document.body.appendChild(cv);
    var ctx = cv.getContext('2d'); if (!ctx) { dk.remove(); cv.remove(); return; }

    var W = 0, H = 0, sc = 1;
    function fit() { W = cv.width = innerWidth; H = cv.height = innerHeight; sc = Math.max(.8, Math.min(1.6, W / 390)) * 1.35; }
    fit(); addEventListener('resize', fit);

    var PH = phase(), NY = PH && PH.k === 'ny';
    var BR = NY ? ['#ffd24a', '#ffffff', '#5bb0ff', '#ff6ad5', '#ffd24a', '#ff3b4f', '#9b7bff', '#ffffff'] : ['#ff3b4f', '#ffd24a', '#ffffff', '#2ee06f', '#ff6ad5', '#5bb0ff', '#ff3b4f', '#ffd24a'];   /* sur fond sombre */
    var DP = NY ? ['#e6a100', '#2563eb', '#d946ef', '#e11d48', '#7c3aed', '#e6a100', '#0ea5e9', '#f97316'] : ['#e11d48', '#e6a100', '#16a34a', '#d946ef', '#2563eb', '#f97316', '#e11d48', '#e6a100'];   /* sur fond clair */
    var YR = [], R = [], P = [], FL = [], SN = [], fr = 0, nextL = 6, glow = 0, gcol = '#ff3b4f', gx = W / 2, raf = 0, last = 0, show = 0, timer = 0;

    /* grand spectacle sombre à l'ouverture, au plus une fois toutes les 2 h */
    try { var t0 = +localStorage.getItem('tgxs') || 0; if (Date.now() - t0 > 7200000) { localStorage.setItem('tgxs', String(Date.now())); show = 30 * 14; setTimeout(function () { dk.style.opacity = 1; }, 60); } } catch (e) { }

    for (var i = 0; i < 24; i++) SN.push({ x: Math.random() * W, y: Math.random() * H, v: .35 + Math.random() * .7, s: i % 3 === 0 ? 10 + Math.random() * 8 : 1.8 + Math.random() * 2.2, ph: Math.random() * 6.28, st: i % 3 === 0 });


    /* écrit l'année en étincelles dorées, en haut de l'écran, à chaque ouverture */
    function writeYear(txt) {
      var fs = Math.floor(Math.min(W * .36, 200) / 2.45), oc = document.createElement('canvas');
      oc.width = Math.ceil(fs * 2.5); oc.height = Math.ceil(fs * 1.15);
      var o = oc.getContext('2d'); if (!o) return;
      o.font = '800 ' + fs + 'px Arial,Helvetica,sans-serif'; o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#000'; o.fillText(txt, oc.width / 2, oc.height / 2);
      var d = o.getImageData(0, 0, oc.width, oc.height).data, step = Math.max(3, Math.round(fs / 22)), ox = (W - oc.width) / 2, oy = Math.max(10, H * .012);
      for (var y = 0; y < oc.height; y += step) for (var x = 0; x < oc.width; x += step) if (d[(y * oc.width + x) * 4 + 3] > 140)
        YR.push({ sx: W / 2 + (Math.random() - .5) * W * .7, sy: H + 20, tx: ox + x, ty: oy + y, f: -Math.floor(Math.random() * 20), n: 34 + Math.floor(Math.random() * 16), hold: 200, ph: Math.random() * 6.28, fade: 0, x: 0, y: 0 });
    }
    function pick() { var a = show > 0 ? BR : DP; return a[Math.floor(Math.random() * a.length)]; }
    function launch() {
      var x = W * (.14 + Math.random() * .72), y = H * (.1 + Math.random() * .36), q = Math.random();
      R.push({ sx: x + (Math.random() - .5) * 70, sy: H + 10, x: x, y: H + 10, tx: x, ty: y, f: 0, n: 20 + Math.floor(Math.random() * 10), k: q < .42 ? 'p' : q < .72 ? 'w' : q < .88 ? 'f' : 'r', c: pick(), h: [] });
    }
    function add(x, y, a, v, g, d, life, trail, c) { P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: g, d: d, l: life, m: life, t: trail, c: c, h: [] }); }
    function burst(r) {
      var x = r.tx, y = r.ty, n, i, a, c2 = pick();
      if (r.k === 'p') { n = 84; for (i = 0; i < n; i++) { a = i / n * 6.283 + Math.random() * .14; add(x, y, a, (1.5 + Math.random() * 3.5) * sc, .03, .965, 62 + Math.random() * 30, 6, Math.random() < .22 ? c2 : r.c); } }
      else if (r.k === 'w') { var gold = show > 0 ? '#ffd24a' : '#e6a100'; n = 56; for (i = 0; i < n; i++) { a = Math.random() * 6.283; add(x, y, a, (.9 + Math.random() * 2.6) * sc, .055, .975, 105 + Math.random() * 28, 12, Math.random() < .25 ? r.c : gold); } }
      else if (r.k === 'f') { n = 32; for (i = 0; i < n; i++) { a = -1.5708 + (i / (n - 1) - .5) * 1.5; add(x, y, a, (3 + Math.random() * 3.2) * sc, .05, .975, 80 + Math.random() * 14, 10, i % 2 ? r.c : c2); } }
      else { n = 46; for (i = 0; i < n; i++) { a = i / n * 6.283; add(x, y, a, 3.5 * sc, .022, .968, 72, 5, r.c); } }
      FL.push({ x: x, y: y, l: 7, c: r.c }); glow = 1; gcol = r.c; gx = x;
    }
    function star(x, y, rad) { ctx.beginPath(); for (var k = 0; k < 10; k++) { var a = -1.5708 + k * .6283, rr = k % 2 ? rad * .45 : rad; ctx[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }

    function loop(t) {
      raf = requestAnimationFrame(loop);
      if (document.hidden || t - last < 33) return; last = t; fr++;
      if (!active()) { X.stop(); return; }
      var dark = show > 0;
      if (dark && --show === 0) dk.style.opacity = 0;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = dark ? 'lighter' : 'source-over';

      if (--nextL <= 0) {
        launch(); if (Math.random() < (dark ? .5 : .22)) launch();
        nextL = dark ? 8 + Math.floor(Math.random() * 10) : 42 + Math.floor(Math.random() * 70);
      }
      /* lueur au sol, comme dans un vrai spectacle */
      if (glow > .03) { var g = ctx.createRadialGradient(gx, H, 0, gx, H, W * .85); g.addColorStop(0, gcol); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = glow * (dark ? .30 : .16); ctx.fillStyle = g; ctx.fillRect(0, H * .35, W, H * .65); glow *= .94; }
      /* fusées */
      ctx.lineCap = 'round';
      for (var i = R.length - 1; i >= 0; i--) {
        var r = R[i], u = ++r.f / r.n; r.x = r.sx + (r.tx - r.sx) * u; r.y = r.sy + (r.ty - r.sy) * (1 - (1 - u) * (1 - u));
        r.h.push(r.x, r.y); if (r.h.length > 10) r.h.splice(0, 2);
        ctx.globalAlpha = .85; ctx.strokeStyle = dark ? '#ffe9b0' : '#d97706'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(r.h[0], r.h[1]);
        for (var k = 2; k < r.h.length; k += 2) ctx.lineTo(r.h[k], r.h[k + 1]); ctx.stroke();
        if (u >= 1) { burst(r); R.splice(i, 1); }
      }
      /* éclats de lumière à l'explosion */
      for (i = FL.length - 1; i >= 0; i--) {
        var f = FL[i]; var gr = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 70 * sc); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, f.c); gr.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = (f.l / 7) * (dark ? .7 : .35); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(f.x, f.y, 70 * sc, 0, 6.283); ctx.fill(); if (--f.l <= 0) FL.splice(i, 1);
      }
      /* étincelles avec traînées */
      ctx.lineWidth = 1.7;
      for (i = P.length - 1; i >= 0; i--) {
        var p = P[i]; p.h.push(p.x, p.y); if (p.h.length > p.t * 2) p.h.splice(0, 2);
        p.vx *= p.d; p.vy = p.vy * p.d + p.g; p.x += p.vx; p.y += p.vy;
        if (--p.l <= 0) { P.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, p.l / (p.m * .5)) * .92; ctx.strokeStyle = p.c; ctx.beginPath(); ctx.moveTo(p.h[0], p.h[1]);
        for (k = 2; k < p.h.length; k += 2) ctx.lineTo(p.h[k], p.h[k + 1]); ctx.lineTo(p.x, p.y); ctx.stroke();
        if (p.l < p.m * .38 && Math.random() < .22) { ctx.globalAlpha = 1; ctx.fillStyle = dark ? '#fff' : p.c; ctx.fillRect(p.x - 1, p.y - 1, 2.4, 2.4); }
      }
      /* l'année du Nouvel An écrite en étincelles */
      for (i = YR.length - 1; i >= 0; i--) {
        var q = YR[i]; q.f++; if (q.f < 0) continue;
        if (q.f <= q.n) { var uu = q.f / q.n, e = 1 - (1 - uu) * (1 - uu); q.x = q.sx + (q.tx - q.sx) * e; q.y = q.sy + (q.ty - q.sy) * e; }
        else if (q.f <= q.n + q.hold) { q.x = q.tx; q.y = q.ty; }
        else { q.fade++; q.x = q.tx; q.y = q.ty + q.fade * 1.4; if (q.fade > 26) { YR.splice(i, 1); continue; } }
        ctx.globalAlpha = (q.fade ? 1 - q.fade / 26 : 1) * (.72 + .28 * Math.sin(fr / 4 + q.ph));
        ctx.fillStyle = (dark && Math.sin(fr / 3 + q.ph * 3) > .8) ? '#ffffff' : (dark ? '#ffd24a' : '#e6a100');
        ctx.beginPath(); ctx.arc(q.x, q.y, 2.5, 0, 6.283); ctx.fill();
      }
      /* étoiles et neige qui tombent doucement */
      ctx.globalCompositeOperation = 'source-over';
      for (i = 0; i < SN.length; i++) {
        var s = SN[i]; if (NY && !s.st) continue; s.y += s.v; s.x += Math.sin(fr / 40 + s.ph) * .35; if (s.y > H + 20) { s.y = -20; s.x = Math.random() * W; }
        ctx.globalAlpha = s.st ? .55 + .35 * Math.sin(fr / 9 + s.ph) : .8; ctx.fillStyle = s.st ? '#f6c445' : (dark ? '#ffffff' : '#9db7d6');
        if (s.st) star(s.x, s.y, s.s); else { ctx.beginPath(); ctx.arc(s.x, s.y, s.s, 0, 6.283); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    }

    if (NY) setTimeout(function () { if (X) writeYear(String(PH.y)); }, 1400);
    X = { stop: function () { cancelAnimationFrame(raf); removeEventListener('resize', fit); cv.remove(); dk.remove(); X = null; } };
    raf = requestAnimationFrame(loop);
  }

  tick(); setInterval(tick, 60000);
})();
