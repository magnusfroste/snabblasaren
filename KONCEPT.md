# Snabbläsaren – koncept och testplan

## Mål (en sak per app)
Eleven ska kunna läsa en hel rad i ett svep i stället för ord för ord, och kunna
återberätta vad raden handlade om. Fokus är läshastighet med bibehållen förståelse.

## Målgrupp och årskurs
Åk 4–9 (ca 10–13 år). Läsning är själva innehållet, så texten får finnas – men
spelskärmen hålls ren: rad, fixeringspunkt, framsteg och en enda stor knapp.

## Kärnmekanik (touch först)
En text visas **en rad i taget**, centrerad, med en fixeringspunkt (gul prick)
ovanför raden. Barnet håller blicken på punkten och läser hela raden på samma gång,
sedan trycker **Nästa rad** (eller var som helst i läsrutan, eller mellanslag på
tangentbordet). När texten är slut kommer en förståelsefråga med tre alternativ.
Därefter läggs **ett ord till per rad** och samma text läses igen – sedan ett till.
När åtta ord per rad är nått byts texten ut och bredden börjar om på tre ord.

- Startbredd 2 ord per rad, tak 8. Ett mål för ögat att växa mot.
- **Auto-läge:** en takt-knapp låter raderna gå vidare av sig själva (0,4–2,4 s/rad)
  för den som vill pressa tempot. Standard är manuellt – barnet bestämmer själv.
- Tidslinje högst upp visar de fem minuterna som en krympande stapel, aldrig siffror.

## 5-minuterssession
En session är 300 sekunder. Under den hinner eleven oftast 5–10 genomläsningar och
lika många förståelsefrågor. Resultatrutan visar ord per rad, ord per minut, antal
rätta svar och stjärnor, med **En runda till**.

## Belöning barnet kan berätta om
”Jag kom upp till 7 ord per rad och läste 210 ord i minuten, och hade 6 rätt av 6.”
Stjärnor: en per avklarad genomläsning och en per rätt svar.

## Vad barnet lär
- Att ta in en hel rad i ett svep i stället för att hoppa mellan orden.
- Att hålla en fixeringspunkt och låta blicken gå i jämna steg över raderna.
- Läsförståelse: efter varje runda måste eleven ha förstått innehållet, inte bara hastigheten.
- Ämnesord och faktakunskap från riktiga skoltexter (NO, SO, matematik, svenska).

## Lgr22 (1–3 punkter)
- **SV.4-6.1.1** – ”Gemensam och enskild läsning. Strategier för att förstå och tolka
  ord, begrepp och texter från olika medier. Att urskilja texters budskap, både det
  direkt uttalade och sådant som är indirekt uttryckt.” (primär)
- **SV.4-6.1.2** – ”Sammanfattning av texter.” (stöd; eleven måste kunna svara på vad
  texten handlade om)

## Varför det funkar på iPad
Tryckytan är hela läsrutan plus en 64 px-knapp; inget drag, inget D-pad. Allt ryms på
en skärm i både liggande och stående läge, inga siffror i spelbilden, ljud och röst (sv-SE)
går att stänga av, och pulseringar respekterar `prefers-reduced-motion`.

## Riktiga texter, ingen påhittad fakta
20 faktatexter (10 för åk 4–6, 10 för åk 7–9) inom biologi, fysik, geografi, historia,
matematik, NO, samhälle och svenska. Varje text har källa (SMHI, NASA, Historiska
museet, 1177, Folkhälsomyndigheten, SGU, WWF, Jordbruksverket m.fl.) och en
förståelsefråga med tre alternativ. Texten är skriven för appen; faktan bygger på den
angivna källan. Inget påhittat innehåll, inga personuppgifter.

## Testplan (mätbara krav)
1. Spelbart med bara fingrar: Nästa-knappen och hela läsrutan svarar på tryck; ingen
   drakamp, inga hover-effekter.
2. Allt ryms på skärmen: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0`
   i 1024×768, 768×1024, 390×844 och 1440×900.
3. Tryckytor ≥ 44 px (Nästa ≥ 64 px).
4. En hel session går att spela igenom och slutar i resultatrutan vid 5 minuter.
5. Återkoppling och ny chans: fel svar kostar inget, rätt svar markeras och stjärna ges.
6. Ingen inloggning, inga annonser, inga länkar ut, ingen tredjepart förutom skolappar-kodsnutten.
7. Korrekt fakta: `node verify.mjs` kontrollerar struktur, källa, nivå och fråga för alla 20 texter.

## Validering (kritisk granskning)
`delegate_task` finns inte i denna körnings verktygsuppsättning, så valideringen gjordes
som en egen hård genomgång i stället för av en andra agent:

- **(a) Skulle ett barn frivilligt spela det i 5 minuter?** Ja, med förbehåll: loopen är
  ”läs rad – tryck – läs rad”, och det som håller kvar är att **bredden växer** (2→3→4…)
  och att ord/min-siffran blir en egen tävling. Svagheten är att manuellt tryckande kan
  kännas enformigt – därför finns Auto-läget med takt-reglage, som ger samma känsla som
  hastighetsmätaren i ett bilspel. Åtgärd: Auto-knappen är synlig i HUD från start, inte
  begravd i en meny.
- **(b) Träffar det ett verkligt kunskapskrav?** Ja. Läshastighet med bibehållen förståelse
  ligger under SV.4-6.1.1 (lässtrategier, urskilja budskap) och 1.2 (sammanfattning).
  Förståelsefrågan efter varje runda är det som skiljer appen från ett hastighetstrick.
- **(c) Teknisk risk?** Låg. Ren statisk HTML/CSS/JS på en canvas-fri DOM, inga beroenden,
  inga bildfiler utöver egna ikoner. De verkliga riskerna var klockan (löst med RAF +
  setInterval-vakt som hoppar över dold flik) och att spelbilden skulle svämma över
  (löst med `100dvh` + flex och mätt i fyra vyer, se INSKICK.md).

**Beslut: GO.**
