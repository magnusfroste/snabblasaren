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
