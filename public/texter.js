/* Snabbläsaren – riktiga faktatexter för skolan, med källa.
   Texterna är skrivna för appen. Faktan bygger på källan som anges vid varje text.
   niva 1 = åk 4–6, niva 2 = åk 7–9. Inget påhittat innehåll. */
window.TEXTER = [
  {
    id: "vikingatiden", titel: "Vikingatiden", amne: "Historia", niva: 1,
    kalla: "Historiska museet",
    text: "Vikingatiden räknas från år 793 till omkring år 1050. Nordborna seglade med långa, grunda skepp över haven. Skeppen kunde gå långt in i floder och nå platser dit andra fartyg inte kom. Vikingarna var handelsmän, bönder och hantverkare, inte bara krigare. De reste västerut till England och Island och österut till Ryssland och Bysans. På Gotland och i Birka har arkeologer hittat silvermynt från Bagdad och tyg av siden. Det visar hur långt handeln nådde. Hemma i Norden byggdes gårdar av trä och torv. Många familjer bodde i långhus där människor och djur delade tak. Mot slutet av vikingatiden blev allt fler kristna, och länderna Sverige, Norge och Danmark började ta form.",
    fraga: { q: "Vad visar silvermynten från Bagdad som hittats i Birka?", alt: ["Att vikingarna handlade långt bort", "Att vikingarna byggde långhus", "Att vikingarna blev kristna"], ratt: 0 }
  },
  {
    id: "alfred-nobel", titel: "Alfred Nobel", amne: "Historia", niva: 1,
    kalla: "Nobel Prize (nobelprize.org)",
    text: "Alfred Nobel föddes i Stockholm år 1833. Hans familj flyttade till Ryssland, där fadern arbetade med sprängämnen. Alfred blev uppfinnare och kemist. År 1867 tog han patent på dynamiten, ett säkrare sätt att spränga berg. Uppfinningen användes för att bygga tunnlar, järnvägar och kanaler, men också i krig. Nobel ville att hans förmögenhet skulle användas till något gott. När han dog 1896 hade han skrivit ett testamente. Där stod att pengarna skulle bli priser till dem som gjort mänskligheten störst nytta under året. Sedan 1901 delas Nobelpriset ut i fysik, kemi, medicin, litteratur och fred. Priset är känt över hela världen.",
    fraga: { q: "Vad ville Alfred Nobel att hans pengar skulle användas till?", alt: ["Priser till dem som gjort mänskligheten nytta", "Att bygga fler järnvägar", "Att köpa fler fabriker"], ratt: 0 }
  },
  {
    id: "vasaskeppet", titel: "Vasaskeppet", amne: "Historia", niva: 1,
    kalla: "Vasamuseet",
    text: "Vasaskeppet byggdes på 1620-talet på order av kung Gustav II Adolf. Det skulle bli ett av Sveriges största krigsfartyg. Skeppet var rikt utsmyckat med skulpturer och färger. Den 10 augusti 1628 seglade Vasa ut på sin första resa i Stockholm. Efter bara några hundra meter kantrade skeppet i en vindstöt och sjönk. Vraket stod på botten i över trehundra år. År 1961 bärgades Vasa, och det var förvånansvärt väl bevarat. Nu finns skeppet på Vasamuseet i Stockholm, och miljoner besökare ser det varje år. Forskare menar att skeppet var för högt och för smalt, med för många kanoner i förhållande till sin bredd.",
    fraga: { q: "Varför sjönk Vasa på sin första resa?", alt: ["Skeppet var för smalt och rankt för sin höjd", "Det tog eld", "Det seglade på ett grund"], ratt: 0 }
  },
  {
    id: "riksdagen", titel: "Riksdagen", amne: "Samhälle", niva: 1,
    kalla: "Sveriges riksdag",
    text: "Sverige är en demokrati, och folket bestämmer genom att rösta i val. Vart fjärde år väljer vi ledamöter till riksdagen. Riksdagen stiftar lagar, bestämmer hur skatterna ska användas och granskar regeringen. Det finns 349 ledamöter. De sitter i plenisalen och röstar om olika förslag. För att en ny lag ska gälla måste en majoritet rösta ja. Regeringen leds av statsministern och sköter landet från dag till dag. Riksdagen har en särskild uppgift att kontrollera att regeringen gör rätt saker. Om en minister inte sköter sitt arbete kan riksdagen ge kritik eller kräva en misstroendeförklaring. Alla möten är öppna för allmänheten, och mycket visas direkt i tv.",
    fraga: { q: "Hur många ledamöter sitter i riksdagen?", alt: ["349", "150", "500"], ratt: 0 }
  },
  {
    id: "vattnets-kretslopp", titel: "Vattnets kretslopp", amne: "NO", niva: 1,
    kalla: "SMHI",
    text: "Vatten rör sig ständigt mellan havet, luften och land. När solen värmer havet stiger vatten som ånga upp i luften. Där kyls ångan ned och bildar små droppar, som vi ser som moln. När dropparna blir tillräckligt tunga faller de ner som regn eller snö. En del av vattnet rinner tillbaka till havet i bäckar och älvar. En annan del suger växterna upp ur marken. Växterna lämnar ifrån sig vatten genom bladen. En tredje del fryser på höga berg och ligger kvar som is. Isen smälter på våren och fyller floderna. Samma vatten har alltså rest runt i en evig cirkel i miljarder år. Det vatten du dricker idag kan ha varit en droppe i ett moln för länge sedan.",
    fraga: { q: "Vad händer med vattenånga som kyls ned i luften?", alt: ["Den bildar moln av små droppar", "Den blir till sten", "Den försvinner helt"], ratt: 0 }
  },
  {
    id: "fotosyntesen", titel: "Fotosyntesen", amne: "Biologi", niva: 1,
    kalla: "Naturhistoriska riksmuseet",
    text: "Växter kan göra sin egen mat med hjälp av solljus. Det kallas fotosyntes. I bladen finns små gröna korn, klorofyll, som fångar in ljuset. Växten tar upp vatten ur marken och koldioxid ur luften. Med hjälp av ljuset bygger den socker av vattnet och koldioxiden. Samtidigt bildas syre, som växten släpper ut. Syret hamnar i luften och är det vi och djuren andas. Fotosyntesen är därför grunden för nästan allt liv på jorden. Den ger både mat och syre. Socker bildas också i frukter och frön, och blir mat åt människor och djur. Utan fotosyntes skulle det inte finnas något syre i luften och ingen mat att äta.",
    fraga: { q: "Vad bildas när växten gör fotosyntes?", alt: ["Socker och syre", "Bara vatten", "Koldioxid och kväve"], ratt: 0 }
  },
  {
    id: "hjartat", titel: "Hjärtat", amne: "Biologi", niva: 1,
    kalla: "1177 Vårdguiden",
    text: "Hjärtat är en muskel som pumpar blod runt i kroppen. Det sitter mitt i bröstkorgen, lite vinklat åt vänster. Hjärtat har fyra rum: två förmak och två kammare. Blodet kommer tillbaka från kroppen till höger sida och pumpas vidare till lungorna, där det får syre. Sedan kommer det tillbaka till vänster sida och pumpas ut i hela kroppen igen. Ett hjärta slår ungefär sextio till hundra slag i minuten när man vilar. När man springer slår det snabbare, för att musklerna behöver mer syre. På ett dygn slår hjärtat ungefär hundratusen gånger. Blodet fraktar syre och näring till alla celler och tar med sig koldioxid tillbaka. Så hålls hela kroppen igång.",
    fraga: { q: "Vad gör hjärtat?", alt: ["Pumpar blod runt i kroppen", "Tillverkar luft", "Smälter maten"], ratt: 0 }
  },
  {
    id: "bin-och-pollinering", titel: "Bin och pollinering", amne: "Biologi", niva: 1,
    kalla: "Jordbruksverket",
    text: "Bin och andra insekter hjälper växterna att bilda frön och frukt. När ett bi besöker en blomma fastnar pollen på kroppen. Flyger biet till en annan blomma av samma slag fastnar pollenet där. Det kallas pollinering. Utan pollinering skulle många växter inte kunna sätta frukt. Äpplen, jordgubbar och raps är exempel på grödor som behöver bin. Därför är det viktigt att det finns blommor hela säsongen. Ett bisamhälle kan bestå av tusentals bin som arbetar tillsammans. Honungsbin gör honung av nektar från blommor. Vilda bin, som humlor och solitärbin, är också viktiga. Om bina försvinner drabbas både naturen och maten vi odlar.",
    fraga: { q: "Vad betyder pollinering?", alt: ["Att pollen flyttas mellan blommor", "Att bin gör honung", "Att blommor vissnar"], ratt: 0 }
  },
  {
    id: "somn", titel: "Sömn", amne: "Biologi", niva: 1,
    kalla: "1177 Vårdguiden",
    text: "Sömn är livsviktigt för både kroppen och hjärnan. När vi sover vilar musklerna och hjärnan sorterar intryck från dagen. Barn och unga behöver mer sömn än vuxna, ofta nio timmar eller mer. Under sömnen byggs minnen upp och kroppen lagar det som slitits. Om man sover för lite blir det svårare att koncentrera sig i skolan. Man kan också bli lättirriterad och trött. För att sova bättre är det bra att lägga sig ungefär samma tid varje kväll. Starkt ljus från skärmar sent på kvällen gör det svårare att somna. Rör man sig på dagen blir sömnen ofta djupare. En lugn rutin innan man lägger sig hjälper kroppen att ställa om till vila.",
    fraga: { q: "Varför behöver vi sömn?", alt: ["Kroppen vilar och hjärnan sorterar intryck", "Bara för att det är roligt", "För att bli hungrig"], ratt: 0 }
  },
  {
    id: "symmetri", titel: "Symmetri i naturen", amne: "Matematik", niva: 1,
    kalla: "Naturhistoriska riksmuseet",
    text: "Symmetri finns överallt i naturen. Ett ansikte har oftast en vänster och en höger sida som liknar varandra. Fjärilens vingar är nästan spegelvända. Om man lägger en spegel längs mitten ser bilden nästan likadan ut. Det kallas spegelsymmetri. En snöflinga har i stället rotationssymmetri. Då ser figuren likadan ut när man vridit den ett visst antal grader. Ordet symmetri betyder sammanpassning. Matematiker beskriver symmetri med hjälp av spegling och vridning. Forskare studerar symmetri för att förstå hur djur och växter byggs upp. Blommor har ofta fem eller sex symmetriska delar. Symmetri gör både växter och djur vackra och funktionella.",
    fraga: { q: "Vad menas med rotationssymmetri?", alt: ["Figuren ser likadan ut efter en vridning", "Att figuren är spegelvänd", "Att figuren är grön"], ratt: 0 }
  },
  {
    id: "solsystemet", titel: "Solsystemet", amne: "Fysik", niva: 2,
    kalla: "NASA",
    text: "Solen är en stjärna och ligger i centrum av vårt solsystem. Runt solen kretsar åtta planeter. Den innersta är Merkurius, som ligger närmast solen och har mycket hög temperatur på sin ljusa sida. Därefter kommer Venus, jorden och Mars, som alla är stenplaneter. Jorden är den enda planet där vi vet att det finns liv. Efter Mars ligger asteroidbältet. Sedan kommer de fyra gasjättarna Jupiter, Saturnus, Uranus och Neptunus. Jupiter är den största planeten och har en berömd storm, den stora röda fläcken. Saturnus är känd för sina ljusa ringar av is och sten. Solen är så stor att nästan hela solsystemets massa finns i den. Ljuset från solen tar ungefär åtta minuter att nå jorden.",
    fraga: { q: "Hur lång tid tar ljuset från solen att nå jorden?", alt: ["Ungefär åtta minuter", "Ungefär åtta sekunder", "Ungefär åtta timmar"], ratt: 0 }
  },
  {
    id: "norrsken", titel: "Norrsken", amne: "Fysik", niva: 2,
    kalla: "Rymdstyrelsen",
    text: "Norrsken, eller aurora borealis, lyser ofta på himlen i norra Sverige. Det bildas när laddade partiklar från solen träffar jordens magnetfält. Partiklarna styrs mot polerna och kolliderar med luftens atomer högt uppe i atmosfären. Då frigörs energi, och vi ser den som ljus. Färgen beror på vilken gas som träffas och på höjden. Syre ger grönt och ibland rött ljus, kväve ger blått och violett. Norrsken syns mest på hösten och vintern, när himlen är mörk och klar. Runt polerna finns därför ett norrskensbälte, och i norra Sverige kan man se norrsken många nätter per år. Ibland blir solstormen så stark att norrsken syns ända ner i södra Sverige.",
    fraga: { q: "Varför uppstår norrsken?", alt: ["Laddade partiklar från solen träffar luftens atomer", "Månen lyser på snön", "Stjärnorna rör sig"], ratt: 0 }
  },
  {
    id: "vulkaner", titel: "Vulkaner", amne: "Geografi", niva: 2,
    kalla: "Uppsala universitet",
    text: "En vulkan är en öppning i jordskorpan där het smälta, magma, kan komma upp. Magma bildas djupt nere i jorden, där det är mycket varmt. När trycket blir för högt tränger magman uppåt och når till slut ytan. Då kallas den lava. En del utbrott är lugna, medan andra är våldsamma och kastar ut aska högt upp i luften. Vulkaner finns mest där jordens plattor möts eller skiljs. Island ligger på en sådan gräns och har många vulkaner. Aska från ett stort utbrott kan störa flygtrafik i hela Europa. Samtidigt är vulkanisk jord mycket bördig, och därför bor många människor nära vulkaner. Vulkaner kan också bilda nya öar mitt ute i havet.",
    fraga: { q: "Vad kallas smält berg när det når ytan?", alt: ["Lava", "Magma", "Aska"], ratt: 0 }
  },
  {
    id: "istiden", titel: "Istiden", amne: "Geografi", niva: 2,
    kalla: "SGU",
    text: "För ungefär tjugotusen år sedan var stora delar av Norden täckta av en tjock inlandsis. Isen var flera kilometer hög och pressade ner marken. Den rörde sig långsamt och slipade berget under sig. När isen drog sig tillbaka lämnade den efter sig stenar, grus och långa åsar. En sådan ås heter rullstensås och kan ses i landskapet än idag. Isen grävde också ut sjöar och dalar. När isen smälte steg havet och täckte låga delar av landet. Sedan höjde marken sig igen, och därför kan man hitta gamla havsstrandlinjer högt uppe i skogen. Istiden formade alltså mycket av den svenska naturen. I dag finns inlandsisar bara på Grönland och Antarktis.",
    fraga: { q: "Vad lämnade isen efter sig när den smälte?", alt: ["Stenar, grus och åsar", "Bara vatten", "Bara träd"], ratt: 0 }
  },
  {
    id: "manen-tidvatten", titel: "Månen och tidvatten", amne: "Fysik", niva: 2,
    kalla: "SMHI",
    text: "Månen kretsar runt jorden och påverkar havet. Månens dragningskraft drar i vattnet, så att det bildas en puckel på den sida som vetter mot månen. Där blir det högvatten. På motsatta sidan uppstår också högvatten, eftersom jorden och vattnet dras olika. Mellan pucklarna blir det lågvatten. Eftersom jorden roterar kommer de flesta kuster att få högvatten ungefär två gånger per dygn. Detta kallas tidvatten. Solen påverkar också, men svagare än månen. När sol, jord och måne ligger på rad blir skillnaden mellan hög- och lågvatten extra stor. Månen har också alltid samma sida vänd mot jorden.",
    fraga: { q: "Varför blir det tidvatten på jorden?", alt: ["Månens dragningskraft drar i havet", "Vinden pressar vattnet", "Fiskarna simmar i stim"], ratt: 0 }
  },
  {
    id: "antibiotika", titel: "Antibiotika", amne: "Biologi", niva: 2,
    kalla: "Folkhälsomyndigheten",
    text: "Antibiotika är läkemedel som dödar bakterier eller hindrar dem från att växa. Penicillin var det första antibiotikumet och upptäcktes av Alexander Fleming år 1928. Innan dess kunde en enkel infektion bli livsfarlig. Antibiotika hjälper bara mot bakterier, inte mot virus. Därför hjälper de inte mot vanliga förkylningar. När man använder antibiotika för mycket kan bakterierna lära sig att stå emot läkemedlet. Då sägs bakterierna vara resistenta. Resistens är ett växande problem i världen, och därför ska antibiotika bara användas när det verkligen behövs. Man ska alltid följa läkarens ordning och ta hela kuren. Så håller vi antibiotikan användbar även i framtiden.",
    fraga: { q: "Mot vad hjälper antibiotika?", alt: ["Bakterier", "Virus", "Både virus och bakterier"], ratt: 0 }
  },
  {
    id: "regnskogen", titel: "Regnskogen", amne: "Biologi", niva: 2,
    kalla: "WWF",
    text: "Regnskogen kallas ibland jordens lungor. Där växer träden tätt och det finns otroligt många arter av växter och djur. Amazonas regnskog i Sydamerika är den största. I en enda hektar kan det finnas fler trädarter än i hela Sverige. Regnskogen är varm och fuktig och får mycket regn nästan varje dag. Träden suger upp vatten och släpper ut fukt som bildar nya moln. Därför påverkar regnskogen vädret långt bort. Många mediciner kommer från växter som bara finns i regnskogen. Tyvärr huggs stora områden ner för att ge plats åt betesmark och odlingar. När skogen försvinner drabbas både djuren och klimatet. Att skydda regnskogen är därför viktigt för hela världen.",
    fraga: { q: "Varför kallas regnskogen jordens lungor?", alt: ["Den ger syre och påverkar vädret", "Den är alltid kall", "Den består av lungceller"], ratt: 0 }
  },
  {
    id: "plast-i-havet", titel: "Plast i havet", amne: "NO", niva: 2,
    kalla: "Havs- och vattenmyndigheten",
    text: "Varje år hamnar stora mängder plast i haven. Plasten kommer från sopor på land, från fiskeredskap och från båtar. Mycket av den bryts ner långsamt och kan ligga kvar i hundratals år. I havet nöts plasten sönder i allt mindre bitar, så kallade mikroplaster. Fiskar och fåglar kan tro att bitarna är mat och äta dem. Då kan djuren skadas. En del plaster innehåller ämnen som är farliga. Därför arbetas det mycket med att minska användningen av engångsplast. Sopsortering och återvinning hjälper till, men det viktigaste är att använda mindre plast från början. Flera länder har förbjudit vissa engångsartiklar av plast.",
    fraga: { q: "Vad är mikroplast?", alt: ["Små bitar av nednött plast", "Ett plastmaterial i möbler", "En sorts fisk"], ratt: 0 }
  },
  {
    id: "primtal", titel: "Primtal", amne: "Matematik", niva: 2,
    kalla: "Skolverket",
    text: "Ett primtal är ett heltal som är större än ett och bara kan delas jämnt med ett och sig självt. De minsta primtalen är 2, 3, 5, 7, 11 och 13. Talet 2 är det enda jämna primtalet. Tal som inte är primtal kallas sammansatta, till exempel 4, 6 och 9. Varje heltal större än ett kan skrivas som en produkt av primtal. Det kallas primtalsfaktorisering. Talet 12 kan till exempel skrivas som 2 gånger 2 gånger 3. Primtalen har intresserat matematiker i över två tusen år. Det finns oändligt många primtal, visade greken Euklides för länge sedan. Idag används stora primtal när man skickar hemliga meddelanden på internet.",
    fraga: { q: "Vilket är det enda jämna primtalet?", alt: ["2", "4", "6"], ratt: 0 }
  },
  {
    id: "kallkritik", titel: "Källkritik", amne: "Svenska", niva: 2,
    kalla: "Internetstiftelsen",
    text: "Vi möter texter och bilder i många olika medier varje dag. Därför är det viktigt att vara källkritisk. Det betyder att man funderar över vem som står bakom informationen och varför den finns. Fråga dig vem som har skrivit texten, och om personen vet vad den talar om. Tänk efter om avsändaren kan vinna något på att du tror på innehållet. Jämför gärna med flera andra källor. Om bara en enda plats skriver om något kan det vara ett tecken på att saken inte stämmer. Bilder kan vara förändrade eller gamla. En rubrik kan vara skriven för att locka klick, inte för att vara sann. Genom att kontrollera källor blir du mindre lättlurad.",
    fraga: { q: "Vad menas med att vara källkritisk?", alt: ["Att fundera över vem som står bakom informationen", "Att tro på allt man läser", "Att aldrig läsa nyheter"], ratt: 0 }
  }
];
