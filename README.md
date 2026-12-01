# Snabbläsaren

Statisk webbapp (svenska, åk 4–9): träna läshastighet genom att läsa en hel rad i taget
med blicken fäst på radens mitt, öka antalet ord per rad och möta riktiga faktatexter ur
skolans ämnen. Efter varje genomläsning kommer en förståelsefråga, så att det inte bara
blir hastighet. Lgr22 SV.4-6.1.1 (läsa och skriva) med stöd i SV.4-6.1.2.

Inga beroenden, inga konton, ingen spårning utöver skolappar-kodsnutten.

- `public/` – hela appen (serveras av nginx i containern)
- `public/texter.js` – 20 faktatexter (åk 4–6 och 7–9) med ämne, nivå och källa
- `verify.mjs` – maskinell kontroll av textmaterialet (`node verify.mjs`)
- `kit.py` – ritar ikoner, favicon och og-bild

Texterna är skrivna för appen; faktan bygger på källan som anges vid varje text
(SMHI, NASA, Historiska museet, 1177, Folkhälsomyndigheten m.fl.).

## Play it

**https://snabblasaren.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/eaf9f4f6-3e64-41ca-8ab2-0e59a8a1a3a3

> Läs en hel rad i taget – träna läshastighet med bibehållen förståelse, åk 4–9.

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

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
