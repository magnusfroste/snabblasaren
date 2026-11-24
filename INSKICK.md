# Inskick – Snabbläsaren

- **Titel:** Snabbläsaren
- **Kort beskrivning (≤34 tecken):** Läs en hel rad i taget
- **URL:** https://snabblasaren.shipholm.dev
- **Ämne:** Språk (svenska)
- **Årskurs:** 3–6 (åk 4–6, fungerar även 7–9)
- **Typ:** Öva
- **Enhet:** Alla enheter
- **Kategori-id:n:** ämne `187c640e-c43c-4e3b-ab02-248cf25b2472` (Språk) ·
  årskurs `96778e6a-30a9-4546-ac42-1882c6f96138` (3–6) ·
  typ `897f49cc-0333-4611-ade0-1017494deb42` (Öva) ·
  enhet `39d19ce9-f042-49e5-bbb0-b32a742e715c` (Alla enheter)
- **Lgr22 (curriculum_ids):** SV.4-6.1.1 (primär), SV.4-6.1.2 (stöd)
- **Kortbild:** `public/kort.png` (1200×900, 4:3, spelmoment utan pålägg) →
  https://snabblasaren.shipholm.dev/kort.png

## long_description
Snabbläsaren tränar läshastighet med bibehållen förståelse. En text visas en rad i
taget, centrerad, med en gul fixeringspunkt ovanför raden. Eleven håller blicken på
punkten och läser hela raden på samma gång i stället för ord för ord, och trycker
Nästa rad. När texten är slut kommer en förståelsefråga med tre alternativ – sedan
läggs ett ord till per rad och samma text läses igen. Rader växer från två ord upp
till åtta, och då byts texten ut. En session är fem minuter och visas som en krympande
tidslinje utan siffror.

Resultatrutan visar ord per rad, ord per minut, antal rätta svar och stjärnor, och har
en En runda till-knapp. Med Auto-läget går raderna vidare av sig själva i den takt
eleven väljer; annars bestämmer eleven själv tempot. Fel svar kostar ingenting: rätt
svar markeras och eleven får en ny chans.

Innehållet är 20 riktiga faktatexter för skolan – tio för åk 4–6 och tio för åk 7–9 –
inom biologi, fysik, geografi, historia, matematik, NO, samhälle och svenska. Varje
text anger sin källa (SMHI, NASA, Historiska museet, 1177 Vårdguiden,
Folkhälsomyndigheten, Sveriges geologiska undersökning, WWF, Jordbruksverket med
flera), och varje text har en förståelsefråga. Texten är skriven för appen; faktan
bygger på den angivna källan. Inget påhittat innehåll och inga personuppgifter om barn.

Appen tränar det eleven förväntas kunna i svenska åk 4–6: ”Gemensam och enskild
läsning. Strategier för att förstå och tolka ord, begrepp och texter från olika medier.
Att urskilja texters budskap, både det direkt uttalade och sådant som är indirekt
uttryckt.” (Skolverket, Lgr22.) Förståelsefrågan efter varje runda är det som gör att
det handlar om läsning och inte bara om hastighet.

Gratis, ingen inloggning, inga annonser, inga länkar ut. Fungerar på iPad, mobil och
dator.

## Kontroll
- `node verify.mjs` – 20 texter, 0 fel (struktur, källa, nivå, fråga med tre alternativ).
- Spelat igenom en hel session med autopilot: 500 steg, slutläge, 20/20 rätta svar,
  20 stjärnor, bästa bredd 8 ord per rad; resultatrutan är heltäckande och ogenomskinlig.
- Tryck (klick), tryck i läsrutan och mellanslag flyttar raden (Rad 1 → Rad 4 → Rad 5 → Rad 6).
- Auto-läget bläddrar av sig själv och tidslinjen krymper (99,9 % → 98,6 % på 4 s).
- Ryms utan scroll i 1024×768, 768×1024, 390×844 och 1440×900 (både `scrollHeight-innerHeight`
  och `scrollWidth-innerWidth` = 0).
- Nästa-knappen är 64 px hög; alla övriga tryckytor ≥ 44 px.
