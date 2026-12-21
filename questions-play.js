/*
 * More question types:
 *   emoji   – a title told in emoji: { emoji, answer }
 *   hilo    – higher or lower: `items` [{ label, value, show }] in a shuffled order; the first
 *             value is shown, players say whether each next one is higher or lower.
 *   estimate (prices) – "the price is right": closest wins.
 *   seconds – a song in three clips of `steps` seconds (2, 4, 8); 3, 2 or 1 point by the clip.
 *             Same track ids as `tune` (questions-tunes.js explains how to find one).
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => T(s, s, s);
  const FILM = T("Which film?", "Vilken film?", "¿Qué película?");
  const SONG = T("Which song? (and who sings it)", "Vilken låt? (och vem sjunger)", "¿Qué canción? (y quién la canta)");
  const SHOW = T("Which TV series?", "Vilken tv-serie?", "¿Qué serie de televisión?");
  const emoji = (id, cat, level, prompt, e, answer, more = {}) =>
    ({ id: `emoji-${id}`, cat, type: "emoji", points: 1, level, prompt, emoji: e, answer, ...more });
  const hilo = (id, cat, level, prompt, items, more = {}) =>
    ({ id: `hilo-${id}`, cat, type: "hilo", points: 2, level, prompt, items, note: HILO_NOTE, ...more });
  const HILO_NOTE = T("Score tip: half points for three or four right.", "Poängtips: halv pott för tre eller fyra rätt.", "Puntuación: medio punto con tres o cuatro aciertos.");
  const it = (label, value, show) => ({ label: typeof label === "string" ? same(label) : label, value, show: typeof show === "string" ? same(show) : show });
  const price = (id, cat, level, prompt, e, answer, note) =>
    ({ id: `price-${id}`, cat, type: "estimate", points: 1, level, prompt, emoji: e, answer, note });
  const SEC = T("Which song is this?", "Vilken låt är det?", "¿Qué canción es?");
  const secs = (id, level, track, title, artist) =>
    ({ id: `secs-${id}`, cat: "music", type: "seconds", ask: "song", points: 3, level, prompt: SEC, steps: [2, 4, 8], track, title, artist });

  window.QUESTIONS.push(
    // ───────────── Emoji puzzles ─────────────
    emoji("lion-king", "screen", 1, FILM, "🦁👑", T("The Lion King", "Lejonkungen", "El rey león")),
    emoji("titanic", "screen", 1, FILM, "🚢🧊💔", same("Titanic")),
    emoji("frozen", "screen", 1, FILM, "❄️👸⛄", T("Frozen", "Frost", "Frozen")),
    emoji("nemo", "screen", 1, FILM, "🐠🔍🌊", T("Finding Nemo", "Hitta Nemo", "Buscando a Nemo")),
    emoji("coco", "screen", 1, FILM, "💀🎸👦🏽🌼", same("Coco")),
    emoji("jurassic", "screen", 1, FILM, "🦖🏝️🚙", same("Jurassic Park")),
    emoji("et", "screen", 2, FILM, "👽🚲🌕", T("E.T.", "E.T.", "E.T., el extraterrestre")),
    emoji("lotr", "screen", 2, FILM, "🧙‍♂️💍🌋", T("The Lord of the Rings", "Sagan om ringen", "El señor de los anillos")),
    emoji("chocolate", "screen", 2, FILM, "🍫🏭🎫", T("Charlie and the Chocolate Factory", "Kalle och chokladfabriken", "Charlie y la fábrica de chocolate")),
    emoji("ratatouille", "screen", 2, FILM, "🐀👨‍🍳🇫🇷", same("Ratatouille")),
    emoji("up", "screen", 2, FILM, "🎈🎈🏠👴", T("Up", "Upp", "Up")),
    emoji("ghostbusters", "screen", 2, FILM, "👻🚫📞", T("Ghostbusters", "Ghostbusters", "Los cazafantasmas")),
    emoji("jaws", "screen", 2, FILM, "🦈🏖️😱", T("Jaws", "Hajen", "Tiburón")),
    emoji("bttf", "screen", 2, FILM, "🚗⚡🕰️", T("Back to the Future", "Tillbaka till framtiden", "Volver al futuro")),
    emoji("spider-man", "screen", 1, FILM, "🕷️🧑🏙️", same("Spider-Man")),
    emoji("dancing-queen", "music", 1, SONG, "💃👑", same("Dancing Queen · ABBA")),
    emoji("purple-rain", "music", 2, SONG, "💜🌧️", same("Purple Rain · Prince")),
    emoji("yellow-submarine", "music", 2, SONG, "💛🚢🌊", same("Yellow Submarine · The Beatles")),
    emoji("hotel-california", "music", 2, SONG, "🏨🌴☀️", same("Hotel California · Eagles")),
    emoji("highway-to-hell", "music", 3, SONG, "🛣️➡️🔥😈", same("Highway to Hell · AC/DC")),
    emoji("smoke-water", "music", 3, SONG, "💨🌊", same("Smoke on the Water · Deep Purple")),
    emoji("pippi", "culture", 1, SHOW, "👧🏼🔴🐴🐒", T("Pippi Longstocking", "Pippi Långstrump", "Pippi Calzaslargas")),
    emoji("chavo", "culture", 2, SHOW, "👦🛢️8️⃣", same("El Chavo del Ocho")),

    // ───────────── Higher or lower ─────────────
    hilo("height", "geo", 2, T("Higher or lower: how tall?", "Högre eller lägre: hur hög?", "¿Más o menos?: ¿cuánto mide?"), [
      it("Burj Khalifa", 828, "828 m"),
      it(T("Eiffel Tower", "Eiffeltornet", "Torre Eiffel"), 330, "330 m"),
      it("Empire State Building", 443, T("443 m (with antenna)", "443 m (med antenn)", "443 m (con antena)")),
      it(T("Great Pyramid of Giza", "Cheopspyramiden", "Gran Pirámide de Guiza"), 139, "139 m"),
      it("Turning Torso", 190, "190 m"),
      it(T("Statue of Liberty (with pedestal)", "Frihetsgudinnan (med sockel)", "Estatua de la Libertad (con pedestal)"), 93, "93 m"),
    ]),
    hilo("speed", "nature", 2, T("Higher or lower: top speed?", "Högre eller lägre: toppfart?", "¿Más o menos?: ¿velocidad máxima?"), [
      it(T("Cheetah", "Gepard", "Guepardo"), 110, "≈ 110 km/h"),
      it(T("Ostrich", "Struts", "Avestruz"), 70, "≈ 70 km/h"),
      it("Usain Bolt", 44, "≈ 44 km/h"),
      it(T("Grizzly bear", "Grizzlybjörn", "Oso pardo"), 56, "≈ 56 km/h"),
      it(T("Racehorse", "Kapplöpningshäst", "Caballo de carreras"), 88, "≈ 88 km/h"),
      it(T("Garden snail", "Trädgårdssnigel", "Caracol de jardín"), 0.05, "≈ 0.05 km/h"),
    ]),
    hilo("launch", "science", 2, T("Later or earlier: the year it launched?", "Senare eller tidigare: året det lanserades?", "¿Más tarde o más temprano?: ¿año de lanzamiento?"), [
      it("Google", 1998, "1998"),
      it("Facebook", 2004, "2004"),
      it("YouTube", 2005, "2005"),
      it(T("The first iPhone", "Första iPhonen", "El primer iPhone"), 2007, "2007"),
      it("Spotify", 2008, "2008"),
      it("Instagram", 2010, "2010"),
    ]),
    hilo("calories", "food", 2, T("Higher or lower: calories per 100 g?", "Högre eller lägre: kalorier per 100 g?", "¿Más o menos?: ¿calorías por 100 g?"), [
      it(T("Cucumber", "Gurka", "Pepino"), 15, "≈ 15 kcal"),
      it(T("Banana", "Banan", "Plátano"), 89, "≈ 89 kcal"),
      it(T("Avocado", "Avokado", "Aguacate"), 160, "≈ 160 kcal"),
      it(T("White bread", "Vitt bröd", "Pan blanco"), 265, "≈ 265 kcal"),
      it(T("Milk chocolate", "Mjölkchoklad", "Chocolate con leche"), 535, "≈ 535 kcal"),
      it(T("Butter", "Smör", "Mantequilla"), 717, "≈ 717 kcal"),
    ]),
    hilo("area", "geo", 3, T("Higher or lower: area?", "Högre eller lägre: yta?", "¿Más o menos?: ¿superficie?"), [
      it(T("Sweden", "Sverige", "Suecia"), 450, "≈ 450 000 km²"),
      it(T("Spain", "Spanien", "España"), 506, "≈ 506 000 km²"),
      it(T("Germany", "Tyskland", "Alemania"), 357, "≈ 357 000 km²"),
      it(T("Japan", "Japan", "Japón"), 378, "≈ 378 000 km²"),
      it(T("Italy", "Italien", "Italia"), 302, "≈ 302 000 km²"),
      it(T("United Kingdom", "Storbritannien", "Reino Unido"), 244, "≈ 244 000 km²"),
    ]),
    hilo("mountains", "geo", 2, T("Higher or lower: how high?", "Högre eller lägre: hur högt?", "¿Más o menos?: ¿qué altura?"), [
      it("Mount Everest", 8849, "8 849 m"),
      it("Kilimanjaro", 5895, "5 895 m"),
      it(T("Pico de Orizaba (Mexico)", "Pico de Orizaba (Mexiko)", "Pico de Orizaba (México)"), 5636, "5 636 m"),
      it("Mont Blanc", 4806, "≈ 4 806 m"),
      it("Kebnekaise", 2097, "≈ 2 097 m"),
      it("Aconcagua", 6961, "6 961 m"),
    ]),
    hilo("olympics", "sport", 2, T("Later or earlier: the year it held the Summer Olympics?", "Senare eller tidigare: året staden hade sommar-OS?", "¿Más tarde o más temprano?: ¿año de sus Juegos de verano?"), [
      it(T("Stockholm", "Stockholm", "Estocolmo"), 1912, "1912"),
      it(T("Berlin", "Berlin", "Berlín"), 1936, "1936"),
      it(T("Mexico City", "Mexico City", "Ciudad de México"), 1968, "1968"),
      it(T("Moscow", "Moskva", "Moscú"), 1980, "1980"),
      it("Barcelona", 1992, "1992"),
      it(T("Sydney", "Sydney", "Sídney"), 2000, "2000"),
    ]),
    hilo("planets", "space", 2, T("Higher or lower: diameter?", "Högre eller lägre: diameter?", "¿Más o menos?: ¿diámetro?"), [
      it(T("The Moon", "Månen", "La Luna"), 3475, "3 475 km"),
      it(T("Mercury", "Merkurius", "Mercurio"), 4879, "4 879 km"),
      it(T("Mars", "Mars", "Marte"), 6779, "6 779 km"),
      it(T("Venus", "Venus", "Venus"), 12104, "12 104 km"),
      it(T("Earth", "Jorden", "La Tierra"), 12742, "12 742 km"),
      it(T("Jupiter", "Jupiter", "Júpiter"), 139820, "139 820 km"),
    ]),
    hilo("rivers", "geo", 3, T("Higher or lower: length?", "Högre eller lägre: längd?", "¿Más o menos?: ¿longitud?"), [
      it(T("Nile", "Nilen", "Nilo"), 6650, "≈ 6 650 km"),
      it("Volga", 3530, "≈ 3 530 km"),
      it(T("Rio Grande (Río Bravo)", "Rio Grande (Río Bravo)", "Río Bravo"), 3050, "≈ 3 050 km"),
      it(T("Danube", "Donau", "Danubio"), 2850, "≈ 2 850 km"),
      it(T("Rhine", "Rhen", "Rin"), 1230, "≈ 1 230 km"),
      it(T("Thames", "Themsen", "Támesis"), 346, "≈ 346 km"),
    ]),
    hilo("population", "geo", 2, T("Higher or lower: population?", "Högre eller lägre: invånare?", "¿Más o menos?: ¿población?"), [
      it(T("Mexico", "Mexiko", "México"), 130, T("≈ 130 million", "≈ 130 miljoner", "≈ 130 millones")),
      it(T("Sweden", "Sverige", "Suecia"), 10.6, T("≈ 10.6 million", "≈ 10,6 miljoner", "≈ 10,6 millones")),
      it(T("Spain", "Spanien", "España"), 48.6, T("≈ 49 million", "≈ 49 miljoner", "≈ 49 millones")),
      it(T("Canada", "Kanada", "Canadá"), 41, T("≈ 41 million", "≈ 41 miljoner", "≈ 41 millones")),
      it(T("Norway", "Norge", "Noruega"), 5.6, T("≈ 5.6 million", "≈ 5,6 miljoner", "≈ 5,6 millones")),
      it(T("Japan", "Japan", "Japón"), 124, T("≈ 124 million", "≈ 124 miljoner", "≈ 124 millones")),
    ]),

    // ───────────── The price is right ─────────────
    price("iphone", "science", 2, T("The price is right: what did the first iPhone cost in the US in 2007?", "Rätt pris: vad kostade den första iPhonen i USA 2007?", "El precio justo: ¿cuánto costó el primer iPhone en EE. UU. en 2007?"), "📱",
      T("$499 (4 GB) · $599 (8 GB)", "499 $ (4 GB) · 599 $ (8 GB)", "499 $ (4 GB) · 599 $ (8 GB)"),
      T("Closest wins. Two months later the 8 GB model dropped to $399.", "Närmast vinner. Två månader senare sänktes 8 GB-modellen till 399 $.", "Gana el más cercano. Dos meses después el de 8 GB bajó a 399 $.")),
    price("salvator", "history", 3, T("The price is right: what did Leonardo's Salvator Mundi sell for in 2017, the most ever paid for a painting?", "Rätt pris: vad såldes Leonardos Salvator Mundi för 2017, det högsta pris som betalats för en målning?", "El precio justo: ¿por cuánto se vendió el Salvator Mundi de Leonardo en 2017, el cuadro más caro de la historia?"), "🖼️",
      T("$450 million", "450 miljoner dollar", "450 millones de dólares"),
      T("Closest wins. Thirteen years earlier it had sold for under $10 000.", "Närmast vinner. Tretton år tidigare hade den sålts för under 10 000 dollar.", "Gana el más cercano. Trece años antes se había vendido por menos de 10 000 dólares.")),
    price("alaska", "history", 3, T("The price is right: what did the USA pay Russia for Alaska in 1867?", "Rätt pris: vad betalade USA Ryssland för Alaska 1867?", "El precio justo: ¿cuánto pagó EE. UU. a Rusia por Alaska en 1867?"), "🏔️",
      T("$7.2 million", "7,2 miljoner dollar", "7,2 millones de dólares"),
      T("Closest wins. About 2 cents an acre; people called it Seward's Folly.", "Närmast vinner. Ungefär 2 cent per acre; folk kallade det Sewards dårskap.", "Gana el más cercano. Unos 2 centavos por acre; lo llamaron la locura de Seward.")),
    price("model-t", "history", 3, T("The price is right: what did a new Ford Model T cost in 1908?", "Rätt pris: vad kostade en ny Ford T 1908?", "El precio justo: ¿cuánto costaba un Ford T nuevo en 1908?"), "🚗",
      T("$850", "850 dollar", "850 dólares"),
      T("Closest wins. Thanks to the assembly line it was down to $260 by 1925.", "Närmast vinner. Tack vare löpandebandet kostade den bara 260 dollar 1925.", "Gana el más cercano. Gracias a la cadena de montaje bajó a 260 dólares en 1925.")),
    price("instagram", "science", 2, T("The price is right: what did Facebook pay for Instagram in 2012?", "Rätt pris: vad betalade Facebook för Instagram 2012?", "El precio justo: ¿cuánto pagó Facebook por Instagram en 2012?"), "📸",
      T("$1 billion", "1 miljard dollar", "1000 millones de dólares"),
      T("Closest wins. Instagram had 13 employees at the time.", "Närmast vinner. Instagram hade 13 anställda då.", "Gana el más cercano. Instagram tenía entonces 13 empleados.")),
    price("minecraft", "culture", 2, T("The price is right: what did Microsoft pay for the Swedish company behind Minecraft in 2014?", "Rätt pris: vad betalade Microsoft för Mojang, svenska företaget bakom Minecraft, 2014?", "El precio justo: ¿cuánto pagó Microsoft en 2014 por la empresa sueca creadora de Minecraft?"), "⛏️",
      T("$2.5 billion", "2,5 miljarder dollar", "2500 millones de dólares"),
      T("Closest wins. Notch first wrote Minecraft alone in Stockholm.", "Närmast vinner. Notch skrev Minecraft på egen hand i Stockholm.", "Gana el más cercano. Notch lo programó solo en Estocolmo.")),
    price("skype", "science", 3, T("The price is right: what did Microsoft pay for Skype in 2011?", "Rätt pris: vad betalade Microsoft för Skype 2011?", "El precio justo: ¿cuánto pagó Microsoft por Skype en 2011?"), "📞",
      T("$8.5 billion", "8,5 miljarder dollar", "8500 millones de dólares"),
      T("Closest wins. Skype was started by a Swede and a Dane, with programmers in Estonia.", "Närmast vinner. Skype startades av en svensk och en dansk, med programmerare i Estland.", "Gana el más cercano. Lo fundaron un sueco y un danés, con programadores en Estonia.")),
    price("neymar", "sport", 2, T("The price is right: what did PSG pay Barcelona for Neymar in 2017, the biggest transfer ever?", "Rätt pris: vad betalade PSG Barcelona för Neymar 2017, den största övergången någonsin?", "El precio justo: ¿cuánto pagó el PSG al Barcelona por Neymar en 2017, el mayor traspaso de la historia?"), "⚽",
      T("€222 million", "222 miljoner euro", "222 millones de euros"),
      T("Closest wins. It was more than twice the previous record.", "Närmast vinner. Det var mer än dubbla det tidigare rekordet.", "Gana el más cercano. Más del doble del récord anterior.")),
    price("twitter", "science", 2, T("The price is right: what did Elon Musk pay for Twitter in 2022?", "Rätt pris: vad betalade Elon Musk för Twitter 2022?", "El precio justo: ¿cuánto pagó Elon Musk por Twitter en 2022?"), "🐦",
      T("$44 billion", "44 miljarder dollar", "44 000 millones de dólares"),
      T("Closest wins. He later renamed it X.", "Närmast vinner. Han döpte senare om det till X.", "Gana el más cercano. Después lo rebautizó como X.")),
    price("super-bowl", "sport", 3, T("The price is right: what did a 30-second TV ad during the 2024 Super Bowl cost?", "Rätt pris: vad kostade en 30 sekunder lång reklamfilm under Super Bowl 2024?", "El precio justo: ¿cuánto costó un anuncio de 30 segundos en la Super Bowl de 2024?"), "📺",
      T("≈ $7 million", "≈ 7 miljoner dollar", "≈ 7 millones de dólares"),
      T("Closest wins. In 1967, the first Super Bowl, it was about $40 000.", "Närmast vinner. Vid den första Super Bowl 1967 kostade det runt 40 000 dollar.", "Gana el más cercano. En la primera Super Bowl, en 1967, costaba unos 40 000 dólares.")),

    // ───────────── In seconds ─────────────
    secs("final-countdown", 1, 196480329, "The Final Countdown", "Europe"),
    secs("dancing-queen", 1, 1440816837, "Dancing Queen", "ABBA"),
    secs("billie-jean", 1, 273048789, "Billie Jean", "Michael Jackson"),
    secs("bohemian", 1, 6781024437, "Bohemian Rhapsody", "Queen"),
    secs("macarena", 1, 258647008, "Macarena", "Los del Río"),
    secs("despacito", 1, 1447401620, "Despacito", "Luis Fonsi & Daddy Yankee"),
    secs("wake-me-up", 2, 1530325787, "Wake Me Up", "Avicii"),
    secs("vida-loca", 2, 192821659, "Livin' la Vida Loca", "Ricky Martin"),
    secs("la-bamba", 2, 466357994, "La Bamba", "Ritchie Valens"),
    secs("hips", 2, 1817217063, "Hips Don't Lie", "Shakira"),
    secs("shape-of-you", 2, 1193701392, "Shape of You", "Ed Sheeran"),
    secs("sweet-child", 2, 1377813701, "Sweet Child O' Mine", "Guns N' Roses"),
    secs("take-on-me", 2, 1035047668, "Take On Me", "a-ha"),
    secs("the-sign", 2, 959563981, "The Sign", "Ace of Base"),
    secs("must-have-been-love", 2, 976541447, "It Must Have Been Love", "Roxette"),
    secs("camisa-negra", 3, 1492138460, "La camisa negra", "Juanes")
  );
})();
