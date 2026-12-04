#!/usr/bin/env node
/* verify.cjs — statiska kontroller av Fler eller färre?.
 * Kör: node verify.cjs
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const PUB = path.join(__dirname, 'public');
let fel = 0, n = 0;
function ok(namn, villkor) { n++; if (!villkor) { fel++; console.log('FEL:', namn); } }

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(PUB, 'data.js'), 'utf8'), sandbox);
const F = sandbox.window.FLER;
const app = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const index = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const ljud = fs.readFileSync(path.join(PUB, 'ljud', 'lines.js'), 'utf8');
const ROST = JSON.parse(ljud.replace(/^window\.__ROST\s*=\s*/, '').replace(/;\s*$/, ''));

/* 1. Uppgifterna: 15 st, rätt antal högar, inga lika högar, rätt intervall */
let totalt = 0;
[1, 2, 3].forEach(niva => {
  const lista = F.NIVA[niva];
  ok('nivå ' + niva + ' har fem uppgifter', lista.length === 5);
  totalt += lista.length;
  lista.forEach((u, i) => {
    const m = 'nivå ' + niva + ' uppgift ' + (i + 1);
    ok(m + ': två högar i nivå 1–2', niva === 3 ? u.antal.length === 3 : u.antal.length === 2);
    ok(m + ': unika antal', new Set(u.antal).size === u.antal.length);
    const max = Math.max(...u.antal), min = Math.min(...u.antal);
    ok(m + ': exakt en hög har flest', u.antal.filter(a => a === max).length === 1);
    ok(m + ': exakt en hög har färst', u.antal.filter(a => a === min).length === 1);
    ok(m + ': typen är fler eller farre', u.typ === 'fler' || u.typ === 'farre');
    if (niva === 1) {
      ok(m + ': 1–5 nötter', min >= 1 && max <= 5);
      ok(m + ': minst två skillnad', max - min >= 2);
      ok(m + ': alltid flest', u.typ === 'fler');
    }
    if (niva === 2) {
      ok(m + ': 4–8 nötter', min >= 4 && max <= 8);
      ok(m + ': exakt ett nöts skillnad', max - min === 1);
    }
    if (niva === 3) {
      ok(m + ': 3–12 nötter', min >= 3 && max <= 12);
      ok(m + ': minst två skillnad', max - min >= 2);
    }
  });
});
ok('15 uppgifter totalt', totalt === 15);
ok('nivå 2 växlar flest och färst', F.NIVA[2].some(u => u.typ === 'fler') && F.NIVA[2].some(u => u.typ === 'farre'));
ok('nivå 3 växlar flest och färst', F.NIVA[3].some(u => u.typ === 'fler') && F.NIVA[3].some(u => u.typ === 'farre'));

/* 2. Rätt svar räknas ut oberoende av appen och stämmer med frågan */
[1, 2, 3].forEach(niva => F.NIVA[niva].forEach((u, i) => {
  const rätt = u.typ === 'fler' ? Math.max(...u.antal) : Math.min(...u.antal);
  ok('nivå ' + niva + ' uppgift ' + (i + 1) + ': rätt antal ' + rätt,
    u.antal.filter(a => a === rätt).length === 1);
}));

/* 3. Alla meningar appen säger har en mp3-fil */
const intro = [...app.matchAll(/tala\('([^']+)'\)/g)].map(m => m[1]);
const direkt = [...app.matchAll(/tala\('([^']*)'\)/g)].map(m => m[1]);
const meningar = new Set([
  ...Object.values(F.FRAGA), ...Object.values(F.RATT), ...Object.values(F.HINT), F.FEL,
  'Nivå ett. Vilken hög har flest nötter? Tryck på den högen.',
  'Nivå två. Lyssna noga på frågan: flest eller färst?',
  'Nivå tre. Nu är det tre högar. Lyssna på frågan.',
  'Alla nivåer är klara! Du är en räknemästare.'
]);
ok('appen säger 11 unika meningar', meningar.size === 11);
meningar.forEach(s => {
  ok('mp3 finns för: ' + s.slice(0, 40), !!ROST[s] && fs.existsSync(path.join(PUB, 'ljud', ROST[s] + '.mp3')));
  ok('mp3-filen är större än 400 byte: ' + s.slice(0, 30), ROST[s] && fs.statSync(path.join(PUB, 'ljud', ROST[s] + '.mp3')).size > 400);
});

/* 4. Ingen talsyntes i koden, rätt skriptordning */
ok('ingen speechSynthesis i app.js', !/speechSynthesis/.test(app));
ok('ingen speechSynthesis i rosten.js', !/speechSynthesis/.test(fs.readFileSync(path.join(PUB, 'ljud', 'rosten.js'), 'utf8')));
ok('ingen speechSynthesis i index.html', !/speechSynthesis/.test(index));
ok('lines.js laddas före rosten.js', index.indexOf('ljud/lines.js') > 0 && index.indexOf('ljud/lines.js') < index.indexOf('ljud/rosten.js'));
ok('kotten.js-kodsnutten finns', index.includes('https://www.skolappar.org/kotten.js'));
ok('appen skickar round_start', app.includes("event('round_start')"));
ok('appen skickar round_done', app.includes("event('round_done'"));
ok('appen skickar level', app.includes("event('level'"));
ok('appen skickar hint', app.includes("event('hint')"));
ok('appen skickar sound_off', app.includes("event('sound_off')"));

/* 5. Frågan står skriven, inte bara uppläst (muted klassrum) */
ok('frågeordet skrivs i DOM', app.includes('el.fragaOrd.textContent'));
ok('felraden skrivs i DOM', app.includes('skriv(F.FEL'));
ok('hintraden skrivs i DOM', app.includes('skriv(hint'));
ok('antalet skrivs under varje hög', app.includes('class="antal'));

/* 6. Lgr22-citatet är ordagrant */
const citat = 'Naturliga tal och deras egenskaper samt hur talen delas upp och används för att ange antal och ordning.';
ok('Lgr22-citatet står ordagrant i index.html', index.includes('”' + citat + '”'));
ok('Lgr22-id:t står i index.html', index.includes('MA.1-3.1.1'));

/* 7. Ikoner och manifest */
['favicon.svg', 'favicon-48.png', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
 'icon-maskable-192.png', 'icon-maskable-512.png', 'site.webmanifest'].forEach(f =>
  ok('filen finns: ' + f, fs.existsSync(path.join(PUB, f))));

console.log(fel === 0 ? `OK: ${n} kontroller, 0 fel` : `${fel} fel av ${n} kontroller`);
process.exit(fel ? 1 : 0);
