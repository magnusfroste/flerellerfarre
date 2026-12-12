# Fler eller färre? – jämför antal med Kotten

Fler eller färre? – jämför antal med Kotten is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://flerellerfarre.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/flerellerfarre

> Kotten har samlat nötter i högar. Tryck på den hög som har flest – eller färst. Två högar i nivå 1 och 2, tre i nivå 3. Uppläst på svenska, 15 uppgifter, en stjärna när första försöket är rätt.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Kotten har samlat nötter i högar. Tryck på den hög som har flest – eller färst. Två högar i nivå 1 och 2, tre i nivå 3. Uppläst på svenska, 15 uppgifter, en stjärna när första försöket är rätt.

![Fler eller färre? – jämför antal med Kotten](public/kort.png)

**Spela:** https://flerellerfarre.skolappar.org · **På Skolappar:** [skolappar.org/app/flerellerfarre](https://www.skolappar.org/app/flerellerfarre) · öppen källkod (MIT)

## Om appen

Fler eller färre? tränar antalsuppfattning och jämförelse i matematik för de yngsta (MA.1-3.1.1). Kotten har samlat nötter i högar och barnet trycker på den hög som har flest – eller färst. Ett tryck är hela svaret, och högarna ritas stora så att de går att jämföra med blicken utan att räkna varje nöt.

Nivå 1 har två högar med 1–5 nötter och tydlig skillnad. Nivå 2 har två högar med 4–8 nötter där skillnaden är ett enda nöt, och frågan växlar mellan flest och färst. Nivå 3 har tre högar med upp till tolv nötter. 15 uppgifter, 15 stjärnor, cirka fem minuter.

Efter varje svar skrivs antalet under varje hög, så barnet kan räkna efter och se att svaret stämde. Ett fel kostar ingen stjärna: första felet ger en uppmaning att räkna noga, andra felet låter rätt hög pulsera. Frågan sägs med inläst röst och står också skriven, så appen fungerar med ljudet avstängt. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn.

## Läroplanen

Fler eller färre? följer Lgr22 och tränar det här centrala innehållet:

- **Matematik, åk 1–3 – Taluppfattning och tals användning:** Naturliga tal och deras egenskaper samt hur talen delas upp och används för att ange antal och ordning. (MA.1-3.1.1)

## Om Skolappar

Fler eller färre? är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Fler eller färre? körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
