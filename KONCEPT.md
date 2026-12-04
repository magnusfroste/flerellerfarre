# Fler eller färre? – KONCEPT

**Mål (en sak):** barnet ska kunna avgöra vilken av två eller tre högar som har flest respektive färst nötter – antalsjämförelse utan att räkna varje nöt.

**Målgrupp:** FK–2 (4–8 år), matematik. Första nivån klar för den som inte kan läsa en siffra.

**Kärnmekanik (touch först):** två eller tre stora fält med nötter ritade i kod. Ett tryck på ett fält är hela svaret – ingen dra, ingen släppa, ingen D-pad. Frågan står som ett ord ("flest"/"färst") med en ikon (tre prickar / en prick) och läses upp.

**Session:** 15 uppgifter i tre nivåer, cirka fem minuter, "en runda till" via slutrutans ▶.

**Belöning barnet kan berätta om:** 15 stjärnor, en stjärna per uppgift som klarades på första försöket, och antalet under varje hög så barnet kan visa att det stämde.

**Vad barnet lär:** antalsuppfattning och jämförelse. Nivå 1: 1–5 nötter, tydlig skillnad. Nivå 2: 4–8 nötter, ett enda nöts skillnad, frågan växlar mellan flest och färst. Nivå 3: tre högar upp till tolv nötter.

**Lgr22:** MA.1-3.1.1 "Naturliga tal och deras egenskaper samt hur talen delas upp och används för att ange antal och ordning."

**Varför det funkar på iPad:** hela skärmen är två (eller tre) tryckytor, minsta 174×210 px; ingen text att läsa i spelbilden förutom frågeordet; rösten bär frågan och står också skriven (muted klassrum); inget scroll.

## Testplan (mätbara krav)
1. Alla 15 uppgifter har exakt en hög med flest och en med färst; nivå 1–2 två högar, nivå 3 tre (`verify.cjs`).
2. Rätt hög går att trycka på i alla tre nivåer, och stjärnan räknas bara på första försöket.
3. Fel kostar ingen stjärna: första felet ger en uppmaning, andra felet pulsar rätt hög.
4. Frågan finns både som mp3 (11 filer, 0 speechSynthesis) och som skriven text.
5. 0 px scroll i 1024×768, 768×1024, 390×844 och 1440×900; alla knappar ≥ 44 px.
6. Kottens 80×80 px uppe till vänster är tom i start, spel och slutruta.

## Validering
Egen hård granskning mot de tre frågorna: (a) ett barn spelar fem minuter frivilligt – ja, loopen är "titta, tryck, nästa" med omedelbar belöning och inget som kan förstöras; (b) träffar ett verkligt kunskapskrav – ja, MA.1-3.1.1 är antal och ordning, och jämförelse av mängder är kärnan i den tidiga taluppfattningen; (c) teknisk risk – låg, allt är DOM + inline-SVG, ingen canvas, inga tredjepartsresurser utom kotten.js. Kvarstående risk: nivå 2 med ett nöts skillnad kan upplevas som "orättvist" om nötterna ligger glest; därför ritas de i ett jämnt rutnät med samma storlek i båda fälten.
