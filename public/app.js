/* Fler eller färre? – Kotten jämför antal. Matematik FK–2, Lgr22 MA.1-3.1.1.
 * Allt ritas i kod. Röst: färdiga mp3 via ljud/rosten.js – ingen talsyntes.
 */
(function () {
  'use strict';
  var F = window.FLER;
  var P = { kotte: '#A9703F', kotteMörk: '#7E4B27', accent: '#1F5F8B' };

  var S = { niva: 1, idx: 0, stjarnor: [0, 0, 0], ljud: true, last: false, forsok: 0, nivaKlar: false, tur: 0 };

  var el = {
    start: document.getElementById('startskarm'),
    spelKnapp: document.getElementById('spela'),
    hud: document.getElementById('hud'),
    spel: document.getElementById('spel'),
    nivaKnapp: document.getElementById('nivaKnapp'),
    stjarnText: document.getElementById('stjarnText'),
    prickar: document.getElementById('prickar'),
    ljud: document.getElementById('ljud'),
    fragaOrd: document.getElementById('fragaOrd'),
    fragaIkon: document.getElementById('fragaIkon'),
    faltRad: document.getElementById('faltRad'),
    svarText: document.getElementById('svarText'),
    ruta: document.getElementById('ruta'),
    rutaText: document.getElementById('rutaText'),
    rutaSiffra: document.getElementById('rutaSiffra'),
    rutaKnapp: document.getElementById('rutaKnapp')
  };

  /* ---------------- röst ---------------- */
  function tala(text) {
    if (!S.ljud || !text) return false;
    try { if (window.__rost) return window.__rost(text); } catch (e) {}
    return false;
  }
  function skriv(text, klass) {
    el.svarText.textContent = text || '';
    el.svarText.className = klass || '';
  }

  /* ---------------- Kotten ---------------- */
  function kottenSVG(mood) {
    var ögaV, ögaH, mun, armar;
    if (mood === 'firar') {
      ögaV = '<path d="M45 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      ögaH = '<path d="M63 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M52 62 q9 12 18 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M30 82 q-14 -14 -10 -26" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M90 82 q14 -14 10 -26" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'tanker') {
      ögaV = '<circle cx="52" cy="52" r="7" fill="#fff"/><circle cx="55" cy="50" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7" fill="#fff"/><circle cx="73" cy="50" r="3.4" fill="#2E2A26"/>';
      mun = '<path d="M55 65 h11" stroke="#2E2A26" stroke-width="3" stroke-linecap="round"/>';
      armar = '<path d="M34 92 q-8 6 -6 14" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 -2 12 -10" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="69" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M55 64 q6 6 12 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M33 92 q-9 4 -10 11" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M87 92 q9 4 10 11" stroke="' + P.kotteMörk + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="104" rx="31" ry="33" fill="' + P.kotte + '"/>' +
      '<path d="M33 96 q27 12 54 0 M31 108 q29 13 58 0 M35 120 q25 11 50 0" stroke="' + P.kotteMörk + '" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>' +
      armar +
      '<circle cx="60" cy="52" r="26" fill="' + P.kotte + '"/>' +
      '<path d="M40 34 q20 -12 40 0" stroke="' + P.kotteMörk + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
      ögaV + ögaH + mun +
      '<path d="M52 78 q8 6 16 0" stroke="' + P.kotteMörk + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</svg>';
  }
  document.getElementById('startkotte').innerHTML = kottenSVG('glad');
  document.getElementById('spelkotte').innerHTML = kottenSVG('glad');
  document.getElementById('rutaKotte').innerHTML = kottenSVG('firar');

  function kotteMood(m) { document.getElementById('spelkotte').innerHTML = kottenSVG(m); }

  /* ---------------- nötter ---------------- */
  function notSVG() {
    return '<svg viewBox="0 0 40 46" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M20 45 C10 41 6 33 6 25 C6 18 12 13 20 13 C28 13 34 18 34 25 C34 33 30 41 20 45 Z" fill="#B97A45"/>' +
      '<path d="M20 45 C15 41 12 34 13 26" stroke="#D9A16E" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M5 21 C5 12 12 6 20 6 C28 6 35 12 35 21 Z" fill="#6E4526"/>' +
      '<path d="M8 17 C12 12 28 12 32 17" stroke="#8A5A33" stroke-width="2.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M20 6 L20 1" stroke="#6E4526" stroke-width="3" stroke-linecap="round"/>' +
      '</svg>';
  }

  function kalkyl(n) { return Math.min(6, Math.max(1, Math.ceil(Math.sqrt(n * 1.15)))); }

  /* ---------------- HUD ---------------- */
  function ritaHud() {
    el.nivaKnapp.textContent = 'Nivå ' + S.niva;
    el.stjarnText.textContent = S.stjarnor[S.niva - 1];
    var html = '', n = F.NIVA[S.niva].length;
    for (var i = 0; i < n; i++) html += '<i class="' + (i < S.idx ? 'klar' : (i === S.idx && !S.nivaKlar ? 'nu' : '')) + '"></i>';
    el.prickar.innerHTML = html;
  }

  /* ---------------- spel ---------------- */
  function uppgift() { return F.NIVA[S.niva][S.idx]; }

  function fragaText(u) { return u.typ === 'fler' ? 'flest' : 'färst'; }

  function visaFraga(u) {
    el.fragaOrd.textContent = fragaText(u);
    el.fragaIkon.className = u.typ === 'farre' ? 'ett' : '';
  }

  function ritaUppgift() {
    var u = uppgift();
    S.forsok = 0; S.last = false; S.tur++;
    visaFraga(u);
    ritaHud();
    el.faltRad.className = u.antal.length === 3 ? 'tre' : '';
    el.faltRad.innerHTML = '';
    u.antal.forEach(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'falt';
      b.setAttribute('data-i', i);
      b.setAttribute('aria-label', 'Hög ' + (i + 1) + ' med nötter');
      var k = kalkyl(n), noter = '<div class="noter" style="grid-template-columns:repeat(' + k + ',minmax(0,1fr));max-width:' + (k * 78 + (k - 1) * 6) + 'px">';
      for (var j = 0; j < n; j++) noter += notSVG();
      noter += '</div><span class="antal osynlig">' + n + '</span>';
      b.innerHTML = noter;
      b.addEventListener('click', function () { svara(i, b); });
      el.faltRad.appendChild(b);
    });
    skriv('');
    kotteMood('glad');
    setTimeout(function () { if (!S.last) tala(F.FRAGA[u.typ]); }, 420);
  }

  function rattIndex(u) {
    var bäst = 0;
    u.antal.forEach(function (n, i) {
      if (u.typ === 'fler' ? n > u.antal[bäst] : n < u.antal[bäst]) bäst = i;
    });
    return bäst;
  }

  function visaAntal() {
    Array.prototype.forEach.call(el.faltRad.querySelectorAll('.antal'), function (s) { s.classList.remove('osynlig'); });
  }

  function svara(i, knapp) {
    if (S.last || S.nivaKlar) return;
    var u = uppgift(), r = rattIndex(u);
    if (i === r) {
      S.last = true;
      knapp.classList.add('ratt');
      if (S.forsok === 0) S.stjarnor[S.niva - 1]++;
      visaAntal();
      ritaHud();
      kotteMood('firar');
      var rad = F.RATT[u.typ];
      skriv(rad, 'ok');
      tala(rad);
      try { window.skolappar && window.skolappar.event('round_done', Math.round(100 * (S.idx + 1) / F.NIVA[S.niva].length)); } catch (e) {}
      /* vidare först när rösten har läst klart – och bara om barnet är kvar på samma uppgift */
      var tur = S.tur;
      setTimeout(function () {
        window.__rostNar(function () { if (tur === S.tur && S.last && !S.nivaKlar && !el.spel.hidden) nasta(); });
      }, 1800);
    } else {
      S.forsok++;
      knapp.classList.add('fel');
      if (S.forsok === 1) {
        skriv(F.FEL, 'fel');
        tala(F.FEL);
        kotteMood('tanker');
      } else {
        var hint = F.HINT[u.typ];
        skriv(hint, 'tips');
        tala(hint);
        var rätt = el.faltRad.querySelector('[data-i="' + r + '"]');
        if (rätt) rätt.classList.add('hint');
        kotteMood('tanker');
        try { window.skolappar && window.skolappar.event('hint'); } catch (e) {}
      }
    }
  }

  function nasta() {
    if (S.idx + 1 < F.NIVA[S.niva].length) {
      S.idx++;
      ritaUppgift();
    } else {
      nivaKlar();
    }
  }

  function nivaKlar() {
    S.nivaKlar = true;
    ritaHud();
    var st = S.stjarnor[S.niva - 1];
    el.ruta.hidden = false;
    if (S.niva < 3) {
      el.rutaText.textContent = 'Nivå ' + S.niva + ' är klar!';
      el.rutaKnapp.setAttribute('aria-label', 'Spela nästa nivå');
    } else {
      var tot = S.stjarnor[0] + S.stjarnor[1] + S.stjarnor[2];
      el.rutaText.textContent = 'Alla nivåer är klara!';
      el.rutaSiffra.textContent = '★ ' + tot + ' av 15';
      el.rutaKnapp.setAttribute('aria-label', 'Spela igen från nivå ett');
      tala('Alla nivåer är klara! Du är en räknemästare.');
    }
    if (S.niva < 3) el.rutaSiffra.textContent = '★ ' + st + ' av 5';
    try { window.skolappar && window.skolappar.event('level', S.niva); } catch (e) {}
  }

  function startaNiva(n) {
    S.niva = n; S.idx = 0; S.nivaKlar = false;
    S.stjarnor[n - 1] = 0;
    el.ruta.hidden = true;
    el.start.hidden = true;
    el.hud.hidden = false;
    el.spel.hidden = false;
    ritaUppgift();
    try { window.skolappar && window.skolappar.event('round_start'); } catch (e) {}
    var intro = n === 1 ? 'Nivå ett. Vilken hög har flest nötter? Tryck på den högen.'
      : n === 2 ? 'Nivå två. Lyssna noga på frågan: flest eller färst?'
      : 'Nivå tre. Nu är det tre högar. Lyssna på frågan.';
    setTimeout(function () { tala(intro); }, 120);
  }

  /* ---------------- knappar ---------------- */
  el.spelKnapp.addEventListener('click', function () { startaNiva(1); });
  el.nivaKnapp.addEventListener('click', function () { startaNiva(S.niva); });
  el.ljud.addEventListener('click', function () {
    S.ljud = !S.ljud;
    el.ljud.textContent = S.ljud ? '🔊' : '🔇';
    el.ljud.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    el.ljud.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { try { window.__rostStopp && window.__rostStopp(); } catch (e) {} try { window.skolappar && window.skolappar.event('sound_off'); } catch (e) {} }
  });
  el.rutaKnapp.addEventListener('click', function () {
    if (S.niva < 3) startaNiva(S.niva + 1);
    else { S.stjarnor = [0, 0, 0]; startaNiva(1); }
  });

  /* dev/test-handtag */
  window.__fler = {
    S: S, startaNiva: startaNiva, ritaUppgift: ritaUppgift, svara: svara,
    rattIndex: rattIndex, uppgift: uppgift, nasta: nasta
  };
})();
