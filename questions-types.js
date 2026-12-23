/*
 * More questions for the types that had the fewest: map zones (as in questions-zones.js), map pins
 * (as in questions-maps.js), `met` (as in questions-reason.js), odd one out and find the pair.
 * Harvests and country averages are rounded, from Our World in Data (ourworldindata.org, CC BY).
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => (typeof s === "string" ? T(s, s.replace(/(\d)\.(\d)/g, "$1,$2"), s) : s);
  const WORLD = [-170, -57, 180, 80];
  const EUROPE = [-25, 35, 32, 71];

  // Zones: [name, where, letter at [lon, lat], value, show]. `where` is a list of countries or { circle }.
  const zones = (id, level, prompt, view, list, note) => ({
    id: `types-zones-${id}`, cat: "maps", type: "mapzones", points: 2, level, rank: true, prompt, view, note,
    zones: list.map(([label, where, at, value, show]) => ({ label: same(label), ...(Array.isArray(where) ? { countries: where } : where), ...(at ? { at } : {}), value, show: same(show) })),
  });
  const pinned = (type) => (id, cat, level, prompt, view, pins, note) =>
    ({ id: `types-${type === "mapname" ? "name" : "place"}-${id}`, cat, type, points: 2, level, prompt, view, pins: pins.map(([lat, lon, label, country]) => ({ lat, lon, label: same(label), ...(country ? { country } : {}) })), note });
  const named = pinned("mapname"), place = pinned("mapplace");
  const life = ([label, sub, born, died]) => ({ label: same(label), sub: same(sub), born, died });
  const met = (id, cat, pairs, note) => ({ id: `types-met-${id}`, cat, type: "met", points: 2, level: 2, prompt: T("Did they exist at the same time?", "Fanns de samtidigt?", "¿Existieron al mismo tiempo?"), pairs: pairs.map((p) => p.map(life)), note });
  const odd = (id, cat, prompt, right, others, note) => ({ id: `types-odd-${id}`, cat, type: "odd", points: 1, level: 2, prompt, items: [{ label: same(right), odd: true }, ...others.map((o) => ({ label: same(o) }))], note });
  const pair = (id, cat, prompt, two, others, note) => ({ id: `types-pair-${id}`, cat, type: "pair", points: 1, level: 2, prompt, items: [...two.map((o) => ({ label: same(o), pair: true })), ...others.map((o) => ({ label: same(o) }))], note });

  // Groups of countries, named as on the map.
  const Z = {
    nordic: ["Sweden", "Norway", "Finland", "Denmark", "Iceland"], uk: ["United Kingdom", "Ireland"], benelux: ["Belgium", "Netherlands", "Luxembourg"], iberia: ["Spain", "Portugal"], dach: ["Germany", "Austria", "Switzerland"], baltic: ["Estonia", "Latvia", "Lithuania"],
    south: ["Brazil", "Argentina", "Chile", "Uruguay", "Paraguay", "Bolivia", "Peru", "Ecuador", "Colombia", "Venezuela", "Guyana", "Suriname"], central: ["Mexico", "Guatemala", "Belize", "Honduras", "El Salvador", "Nicaragua", "Costa Rica", "Panama"], north: ["United States of America", "Canada"],
    southAsia: ["India", "Pakistan", "Bangladesh", "Nepal", "Bhutan", "Sri Lanka"], eastAsia: ["China", "Japan", "South Korea", "North Korea", "Taiwan"], southEast: ["Vietnam", "Laos", "Cambodia", "Thailand", "Myanmar", "Malaysia", "Indonesia", "Philippines"],
    west: ["Nigeria", "Ghana", "Côte d'Ivoire", "Senegal", "Mali", "Burkina Faso", "Niger", "Benin", "Togo", "Guinea", "Sierra Leone", "Liberia"], east: ["Ethiopia", "Kenya", "Uganda", "Tanzania", "Rwanda", "Burundi"], gulf: ["Saudi Arabia", "Iraq", "Iran", "Kuwait", "Qatar", "United Arab Emirates", "Oman"],
  };
  const N = {
    nordic: T("Nordic countries", "Norden", "Países nórdicos"), uk: T("UK & Ireland", "Storbritannien & Irland", "Reino Unido e Irlanda"), iberia: T("Spain & Portugal", "Spanien & Portugal", "España y Portugal"), dach: T("Germany, Austria & Switzerland", "Tyskland, Österrike & Schweiz", "Alemania, Austria y Suiza"), baltic: T("Baltic countries", "Baltikum", "Países bálticos"),
    south: T("South America", "Sydamerika", "Sudamérica"), central: T("Mexico & Central America", "Mexiko & Centralamerika", "México y Centroamérica"), north: T("USA & Canada", "USA & Kanada", "EE. UU. y Canadá"), southAsia: T("South Asia", "Sydasien", "Asia del Sur"), eastAsia: T("East Asia", "Östasien", "Asia Oriental"), southEast: T("Southeast Asia", "Sydostasien", "Sudeste Asiático"),
    west: T("West Africa", "Västafrika", "África Occidental"), east: T("East Africa", "Östafrika", "África Oriental"), gulf: T("Around the Persian Gulf", "Runt Persiska viken", "Alrededor del golfo Pérsico"),
  };
  const million = (n) => T(`≈ ${n} M`, `≈ ${String(n).replace(".", ",")} milj.`, `≈ ${n} mill.`);
  const tonnes = (n) => T(`≈ ${n} M tonnes`, `≈ ${String(n).replace(".", ",")} milj. ton`, `≈ ${n} mill. de toneladas`);
  const years = (n) => T(`≈ ${n} years`, `≈ ${n} år`, `≈ ${n} años`);
  const hours = (h, m) => T(`≈ ${h} h ${m} min`, `≈ ${h} h ${m} min`, `≈ ${h} h ${m} min`);
  const spot = (lon, lat, km = 450) => ({ circle: [lon, lat, km] });
  const TOKYO = T("Tokyo", "Tokyo", "Tokio"), NYC = T("New York", "New York", "Nueva York"), CAIRO = T("Cairo", "Kairo", "El Cairo"), CDMX = T("Mexico City", "Mexico City", "Ciudad de México"), LONDON = T("London", "London", "Londres"), STHLM = T("Stockholm", "Stockholm", "Estocolmo");
  const S_CITY = T("Which pin is which city?", "Vilken nål är vilken stad?", "¿Qué punto es cada ciudad?");
  const COUNTRIES = T("Name the coloured countries", "Vilka länder är färgade?", "¿Qué países están coloreados?");
  const CITIES = T("Name the pinned cities", "Vilka städer är markerade?", "¿Qué ciudades están marcadas?");
  const YEAR = T("Which two happened in the same year?", "Vilka två hände samma år?", "¿Qué dos ocurrieron el mismo año?");

  window.QUESTIONS.push(
    // ───────────── Map zones ─────────────
    zones("rice", 2, T("Rank the zones by how much rice they grow, most first", "Rangordna zonerna efter hur mycket ris de odlar, mest först", "Ordena las zonas por la cantidad de arroz que cultivan, de más a menos"), WORLD, [
      [N.southAsia, Z.southAsia, [78, 22], 300, tonnes(300)], [N.eastAsia, Z.eastAsia, [104, 35], 225, tonnes(225)], [N.southEast, Z.southEast, [114, 1], 190, tonnes(190)], [N.south, Z.south, [-58, -12], 25, tonnes(25)], [T("Spain & Italy", "Spanien & Italien", "España e Italia"), ["Spain", "Italy"], [-14, 44], 2, tonnes(2)],
    ], T("India and China alone grow about half of all the world's rice.", "Indien och Kina odlar ensamma ungefär hälften av världens ris.", "India y China cultivan solas cerca de la mitad del arroz del mundo.")),
    zones("coffee", 2, T("Rank the zones by how much coffee they grow, most first", "Rangordna zonerna efter hur mycket kaffe de odlar, mest först", "Ordena las zonas por la cantidad de café que cultivan, de más a menos"), WORLD, [
      [N.south, Z.south, [-58, -12], 4.6, tonnes(4.6)], [N.southEast, Z.southEast, [114, 1], 3, tonnes(3)], [N.east, Z.east, [37, 1], 1.1, tonnes(1.1)], [N.west, Z.west, [0, 13], 0.3, tonnes(0.3)],
    ], T("Coffee comes from Ethiopia, but Brazil grows the most and Vietnam comes second.", "Kaffet kommer från Etiopien, men Brasilien odlar mest och Vietnam näst mest.", "El café viene de Etiopía, pero Brasil es quien más cultiva y Vietnam el segundo.")),
    zones("cocoa", 2, T("Where does chocolate come from? Rank the zones by how much cocoa they grow, most first", "Var kommer chokladen ifrån? Rangordna zonerna efter hur mycket kakao de odlar, mest först", "¿De dónde viene el chocolate? Ordena las zonas por el cacao que cultivan, de más a menos"), WORLD, [
      [N.west, Z.west, [0, 13], 3, tonnes(3)], [N.south, Z.south, [-58, -12], 1, tonnes(1)], [N.southEast, Z.southEast, [114, 1], 0.65, tonnes(0.65)], [N.central, Z.central, [-102, 23], 0.05, tonnes(0.05)],
    ], T("The Aztecs drank it and the tree is American, but today most cocoa grows in Ivory Coast and Ghana.", "Aztekerna drack den och trädet är amerikanskt, men i dag växer den mesta kakaon i Elfenbenskusten och Ghana.", "Los mexicas lo bebían y el árbol es americano, pero hoy la mayor parte del cacao crece en Costa de Marfil y Ghana.")),
    zones("oil", 2, T("Rank the zones by how much oil they pump, most first", "Rangordna zonerna efter hur mycket olja de pumpar upp, mest först", "Ordena las zonas por el petróleo que extraen, de más a menos"), WORLD, [
      [N.gulf, Z.gulf, [48, 25], 30, T("≈ 30 M barrels a day", "≈ 30 milj. fat om dagen", "≈ 30 mill. de barriles al día")], [N.north, Z.north, [-100, 45], 25, T("≈ 25 M barrels a day", "≈ 25 milj. fat om dagen", "≈ 25 mill. de barriles al día")], [N.south, Z.south, [-58, -12], 7, T("≈ 7 M barrels a day", "≈ 7 milj. fat om dagen", "≈ 7 mill. de barriles al día")], [N.nordic, Z.nordic, [17, 64], 2, T("≈ 2 M barrels a day", "≈ 2 milj. fat om dagen", "≈ 2 mill. de barriles al día")],
    ], T("The USA is the biggest single producer, thanks to fracking. In the north it is nearly all Norway.", "USA är den största enskilda producenten, tack vare fracking. I Norden är det nästan bara Norge.", "EE. UU. es el mayor productor individual, gracias al fracking. En el norte es casi todo Noruega.")),
    zones("wine", 2, T("Rank the zones by how much wine they make, most first", "Rangordna zonerna efter hur mycket vin de gör, mest först", "Ordena las zonas por el vino que producen, de más a menos"), WORLD, [
      [T("France & Italy", "Frankrike & Italien", "Francia e Italia"), ["France", "Italy"], [-14, 51], 9000, T("≈ 9 bn litres", "≈ 9 mdr liter", "≈ 9000 mill. de litros")], [N.iberia, Z.iberia, [-22, 36], 3600, T("≈ 3.6 bn litres", "≈ 3,6 mdr liter", "≈ 3600 mill. de litros")], [T("Argentina & Chile", "Argentina & Chile", "Argentina y Chile"), ["Argentina", "Chile"], [-66, -35], 2000, T("≈ 2 bn litres", "≈ 2 mdr liter", "≈ 2000 mill. de litros")], [T("Germany & Austria", "Tyskland & Österrike", "Alemania y Austria"), ["Germany", "Austria"], [32, 54], 900, T("≈ 0.9 bn litres", "≈ 0,9 mdr liter", "≈ 900 mill. de litros")], [N.nordic, Z.nordic, [0, 68], 1, T("Almost none", "Nästan inget", "Casi nada")],
    ]),
    zones("density", 2, T("Where is it most crowded? Rank the zones by people per square kilometre, most first", "Var är det trängst? Rangordna zonerna efter invånare per kvadratkilometer, flest först", "¿Dónde hay más gente por kilómetro cuadrado? Ordena las zonas de más a menos"), EUROPE, [
      ["Benelux", Z.benelux, [-10, 47.5], 410, "≈ 410"], [N.uk, Z.uk, [-4.5, 54.5], 235, "≈ 235"], [N.iberia, Z.iberia, [-4, 40], 100, "≈ 100"], [N.baltic, Z.baltic, [25, 57], 34, "≈ 34"], [N.nordic, Z.nordic, [17, 64], 21, "≈ 21"],
    ]),
    zones("forest", 2, T("Rank the zones by how much of the land is forest, most first", "Rangordna zonerna efter hur stor del av landet som är skog, mest först", "Ordena las zonas según qué parte de la tierra es bosque, de más a menos"), EUROPE, [
      [T("Sweden & Finland", "Sverige & Finland", "Suecia y Finlandia"), ["Sweden", "Finland"], [20, 64], 70, "≈ 70 %"], [N.baltic, Z.baltic, [25, 57], 49, "≈ 50 %"], [N.dach, Z.dach, [11, 50], 34, "≈ 35 %"], [N.uk, Z.uk, [-4.5, 54.5], 13, "≈ 13 %"],
    ], T("Britain and Ireland cut down most of their forests for farms, ships and fuel hundreds of years ago.", "Storbritannien och Irland högg ner det mesta av sin skog till åkrar, skepp och bränsle för hundratals år sedan.", "Gran Bretaña e Irlanda talaron casi todos sus bosques hace siglos para campos, barcos y leña.")),
    zones("age", 2, T("Half the people are older than this age, half are younger. Rank the zones, oldest first", "Hälften av invånarna är äldre än medianåldern, hälften yngre. Rangordna zonerna, äldst först", "La mitad de la gente es mayor que la edad mediana y la otra mitad, menor. Ordena las zonas, la más vieja primero"), WORLD, [
      [N.dach, Z.dach, [-10, 50], 45, years(45)], [N.eastAsia, Z.eastAsia, [104, 35], 40, years(40)], [N.south, Z.south, [-58, -12], 32, years(32)], [N.southAsia, Z.southAsia, [78, 22], 28, years(28)], [N.west, Z.west, [0, 13], 18, years(18)],
    ], T("In West Africa half of the people are children or teenagers.", "I Västafrika är hälften av invånarna barn eller tonåringar.", "En África Occidental la mitad de la población son niños o adolescentes.")),
    zones("spanish", 2, T("Rank the zones by people who have Spanish as their first language, most first", "Rangordna zonerna efter hur många som har spanska som modersmål, flest först", "Ordena las zonas por el número de hablantes nativos de español, de más a menos"), [-120, -57, 15, 48], [
      [N.south, Z.south, [-58, -12], 210, million(210)], [N.central, Z.central, [-102, 23], 170, million(170)], [N.iberia, Z.iberia, [-17, 38], 44, million(44)], [T("Cuba & the Dominican Republic", "Kuba & Dominikanska republiken", "Cuba y República Dominicana"), ["Cuba", "Dominican Rep."], [-66, 29], 21, million(21)],
    ], T("Half of South America speaks Portuguese, or the lead would be even bigger. Mexico alone has more Spanish speakers than any other country.", "Halva Sydamerika talar portugisiska, annars hade ledningen varit ännu större. Mexiko är det land som har flest spansktalande.", "Media Sudamérica habla portugués; si no, la ventaja sería aún mayor. México es el país con más hispanohablantes.")),
    zones("real-size", 2, T("Flat maps stretch the north. Rank the zones by their REAL size, biggest first", "Platta kartor drar ut norr. Rangordna zonerna efter VERKLIG yta, störst först", "Los mapas planos estiran el norte. Ordena las zonas por su tamaño REAL, de mayor a menor"), WORLD, [
      [N.south, Z.south, [-58, -12], 17.8, T("≈ 17.8 M km²", "≈ 17,8 milj. km²", "≈ 17,8 mill. km²")], [T("Australia & New Zealand", "Australien & Nya Zeeland", "Australia y Nueva Zelanda"), ["Australia", "New Zealand"], [134, -25], 8, T("≈ 8 M km²", "≈ 8 milj. km²", "≈ 8 mill. km²")], [N.southAsia, Z.southAsia, [78, 22], 4.5, T("≈ 4.5 M km²", "≈ 4,5 milj. km²", "≈ 4,5 mill. km²")], [N.central, Z.central, [-112, 13], 2.5, T("≈ 2.5 M km²", "≈ 2,5 milj. km²", "≈ 2,5 mill. km²")], [T("Norway, Sweden & Finland", "Norge, Sverige & Finland", "Noruega, Suecia y Finlandia"), ["Norway", "Sweden", "Finland"], [38, 66], 1.2, T("≈ 1.2 M km²", "≈ 1,2 milj. km²", "≈ 1,2 mill. km²")],
    ], T("Mexico and Central America look small, but are twice the size of Norway, Sweden and Finland together.", "Mexiko och Centralamerika ser små ut men är dubbelt så stora som Norge, Sverige och Finland tillsammans.", "México y Centroamérica parecen pequeños, pero miden el doble que Noruega, Suecia y Finlandia juntas.")),
    zones("from-stockholm", 2, T("Each circle holds a city. Rank them by distance from Stockholm, furthest first", "Varje cirkel har en stad. Rangordna dem efter avstånd från Stockholm, längst bort först", "Cada círculo tiene una ciudad. Ordénalas por distancia a Estocolmo, la más lejana primero"), WORLD, [
      [TOKYO, spot(139.7, 35.7), null, 8180, "≈ 8 200 km"], [NYC, spot(-74, 40.7), null, 6320, "≈ 6 300 km"], [T("Dubai", "Dubai", "Dubái"), spot(55.3, 25.2), null, 4790, "≈ 4 800 km"], [CAIRO, spot(31.2, 30), null, 3390, "≈ 3 400 km"], [T("Reykjavík", "Reykjavik", "Reikiavik"), spot(-21.9, 64.1), null, 2140, "≈ 2 100 km"],
    ], T("Tokyo is closer than it looks, because the short way there goes over the far north.", "Tokyo ligger närmare än det ser ut, för den kortaste vägen går långt norrut.", "Tokio está más cerca de lo que parece, porque el camino corto pasa por el extremo norte.")),
    zones("from-mexico", 3, T("Each circle holds a city. Rank them by distance from Mexico City, furthest first", "Varje cirkel har en stad. Rangordna dem efter avstånd från Mexico City, längst bort först", "Cada círculo tiene una ciudad. Ordénalas por distancia a la Ciudad de México, la más lejana primero"), WORLD, [
      [T("Sydney", "Sydney", "Sídney"), spot(151.2, -33.9), null, 12970, "≈ 13 000 km"], [T("Madrid", "Madrid", "Madrid"), spot(-3.7, 40.4), null, 9070, "≈ 9 100 km"], [T("Buenos Aires", "Buenos Aires", "Buenos Aires"), spot(-58.4, -34.6), null, 7400, "≈ 7 400 km"], ["Honolulu", spot(-157.9, 21.3), null, 6090, "≈ 6 100 km"], [NYC, spot(-74, 40.7), null, 3360, "≈ 3 400 km"],
    ]),
    zones("january", 2, T("Each circle holds a capital. Rank them by cold in January, coldest first", "Varje cirkel har en huvudstad. Rangordna dem efter hur kallt det är i januari, kallast först", "Cada círculo tiene una capital. Ordénalas por el frío de enero, la más fría primero"), WORLD, [
      [T("Ulaanbaatar", "Ulaanbaatar", "Ulán Bator"), spot(106.9, 47.9), null, 22, "≈ −22 °C"], [T("Ottawa", "Ottawa", "Ottawa"), spot(-75.7, 45.4), null, 10, "≈ −10 °C"], [T("Moscow", "Moskva", "Moscú"), spot(37.6, 55.8), null, 6, "≈ −6 °C"], [STHLM, spot(18.1, 59.3), null, 1, "≈ −1 °C"], [LONDON, spot(-0.1, 51.5), null, -5, "≈ +5 °C"],
    ], T("Ottawa is as far south as Milan. The warm Atlantic keeps Stockholm mild, while Mongolia is far from any sea.", "Ottawa ligger lika långt söderut som Milano. Den varma Atlanten håller Stockholm milt, medan Mongoliet är långt från alla hav.", "Ottawa está tan al sur como Milán. El Atlántico cálido suaviza Estocolmo, mientras que Mongolia está lejos de cualquier mar.")),
    zones("rain", 2, T("Each circle holds a city. Rank them by rain in a year, wettest first", "Varje cirkel har en stad. Rangordna dem efter hur mycket det regnar på ett år, blötast först", "Cada círculo tiene una ciudad. Ordénalas por la lluvia de un año, la más lluviosa primero"), [-25, 25, 42, 66], [
      ["Bergen", spot(5.3, 60.4, 200), null, 2500, "≈ 2 500 mm"], [T("Rome", "Rom", "Roma"), spot(12.5, 41.9, 200), null, 800, "≈ 800 mm"], [LONDON, spot(-0.1, 51.5, 200), null, 600, "≈ 600 mm"], [T("Athens", "Aten", "Atenas"), spot(23.7, 38, 200), null, 400, "≈ 400 mm"], [CAIRO, spot(31.2, 30, 200), null, 20, "≈ 20 mm"],
    ], T("London has more grey days, but Rome gets more water: it pours there in autumn.", "London har fler grå dagar, men Rom får mer vatten: där öser det ner på hösten.", "Londres tiene más días grises, pero en Roma cae más agua: en otoño llueve a cántaros.")),
    zones("daylight", 2, T("Each circle holds a city. Rank them by hours of daylight on 21 December, most first", "Varje cirkel har en stad. Rangordna dem efter antal timmar dagsljus den 21 december, flest först", "Cada círculo tiene una ciudad. Ordénalas por horas de luz el 21 de diciembre, de más a menos"), WORLD, [
      [T("Sydney", "Sydney", "Sídney"), spot(151.2, -33.9), null, 14.4, hours(14, 25)], [CDMX, spot(-99.1, 19.4), null, 11, hours(11, 0)], [CAIRO, spot(31.2, 30), null, 10.1, hours(10, 5)], [LONDON, spot(-0.1, 51.5), null, 7.8, hours(7, 50)], [STHLM, spot(18.1, 59.3), null, 6.1, hours(6, 5)],
    ], T("In Australia it is midsummer.", "I Australien är det midsommar.", "En Australia es pleno verano.")),
    zones("big-cities", 2, T("Each circle holds a city. Rank them by people, suburbs included, most first", "Varje cirkel har en stad. Rangordna dem efter invånare med förorter, flest först", "Cada círculo tiene una ciudad. Ordénalas por habitantes con sus suburbios, de más a menos"), WORLD, [
      [TOKYO, spot(139.7, 35.7), null, 37, million(37)], [CDMX, spot(-99.1, 19.4), null, 22, million(22)], [T("Paris", "Paris", "París"), spot(2.35, 48.86), null, 11, million(11)], [T("Sydney", "Sydney", "Sídney"), spot(151.2, -33.9), null, 5.5, million(5.5)], [STHLM, spot(18.1, 59.3), null, 1.7, million(1.7)],
    ]),
    zones("skyscrapers", 2, T("Each circle holds a city. Rank them by their tallest building, tallest first", "Varje cirkel har en stad. Rangordna dem efter deras högsta byggnad, högst först", "Cada círculo tiene una ciudad. Ordénalas por su edificio más alto, de mayor a menor"), WORLD, [
      [T("Dubai", "Dubai", "Dubái"), spot(55.3, 25.2), null, 828, "Burj Khalifa, 828 m"], [T("Shanghai", "Shanghai", "Shanghái"), spot(121.5, 31.2), null, 632, "Shanghai Tower, 632 m"], [NYC, spot(-74, 40.7), null, 541, "One World Trade Center, 541 m"], [LONDON, spot(-0.1, 51.5), null, 310, "The Shard, 310 m"], [CDMX, spot(-99.1, 19.4), null, 267, "Mítikah, 267 m"],
    ]),

    // ───────────── Name the pins ─────────────
    named("caribbean", "maps", 2, COUNTRIES, [-86, 15, -64, 25], [
      [21.6, -79, T("Cuba", "Kuba", "Cuba"), "Cuba"], [18.1, -77.3, "Jamaica", "Jamaica"], [19, -72.6, T("Haiti", "Haiti", "Haití"), "Haiti"], [18.9, -70.4, T("Dominican Republic", "Dominikanska republiken", "República Dominicana"), "Dominican Rep."], [18.2, -66.4, "Puerto Rico", "Puerto Rico"],
    ], T("Puerto Rico belongs to the USA. Haiti and the Dominican Republic share one island.", "Puerto Rico tillhör USA. Haiti och Dominikanska republiken delar på en ö.", "Puerto Rico pertenece a EE. UU. Haití y República Dominicana comparten una isla.")),
    named("southern-africa", "maps", 2, COUNTRIES, [10, -36, 52, -10], [
      [-29, 23, T("South Africa", "Sydafrika", "Sudáfrica"), "South Africa"], [-22, 17, "Namibia", "Namibia"], [-22, 24, T("Botswana", "Botswana", "Botsuana"), "Botswana"], [-19, 29.5, T("Zimbabwe", "Zimbabwe", "Zimbabue"), "Zimbabwe"], [-15, 39, T("Mozambique", "Moçambique", "Mozambique"), "Mozambique"], [-19, 46.7, T("Madagascar", "Madagaskar", "Madagascar"), "Madagascar"],
    ]),
    named("north-africa", "maps", 1, COUNTRIES, [-15, 18, 38, 40], [
      [32, -6, T("Morocco", "Marocko", "Marruecos"), "Morocco"], [28, 2.5, T("Algeria", "Algeriet", "Argelia"), "Algeria"], [34.2, 9.4, T("Tunisia", "Tunisien", "Túnez"), "Tunisia"], [27, 17.5, T("Libya", "Libyen", "Libia"), "Libya"], [26.5, 29.5, T("Egypt", "Egypten", "Egipto"), "Egypt"],
    ], T("Algeria is the biggest country in Africa.", "Algeriet är Afrikas största land.", "Argelia es el país más grande de África.")),
    named("south-east-asia", "maps", 2, COUNTRIES, [92, -11, 142, 24], [
      [15.5, 101.5, T("Thailand", "Thailand", "Tailandia"), "Thailand"], [12.6, 104.9, T("Cambodia", "Kambodja", "Camboya"), "Cambodia"], [19.5, 102.5, "Laos", "Laos"], [3, 113.8, T("Malaysia", "Malaysia", "Malasia"), "Malaysia"], [-1, 102, T("Indonesia", "Indonesien", "Indonesia"), "Indonesia"],
    ]),
    named("south-asia", "maps", 1, COUNTRIES, [60, 5, 98, 38], [
      [22, 79, T("India", "Indien", "India"), "India"], [29.5, 68.5, T("Pakistan", "Pakistan", "Pakistán"), "Pakistan"], [24.2, 90, T("Bangladesh", "Bangladesh", "Bangladés"), "Bangladesh"], [28.2, 84, "Nepal", "Nepal"], [7.6, 80.8, "Sri Lanka", "Sri Lanka"],
    ]),
    named("east-europe", "maps", 2, COUNTRIES, [12, 43, 42, 61], [
      [58.8, 25.8, T("Estonia", "Estland", "Estonia"), "Estonia"], [56.9, 25.5, T("Latvia", "Lettland", "Letonia"), "Latvia"], [55.3, 23.9, T("Lithuania", "Litauen", "Lituania"), "Lithuania"], [53.5, 28, T("Belarus", "Belarus", "Bielorrusia"), "Belarus"], [49, 31.5, T("Ukraine", "Ukraina", "Ucrania"), "Ukraine"], [45.8, 25, T("Romania", "Rumänien", "Rumania"), "Romania"],
    ]),
    named("japan", "maps", 2, CITIES, [128, 30, 147, 46], [
      [35.68, 139.69, TOKYO], [34.69, 135.5, "Osaka"], [34.39, 132.46, "Hiroshima"], [43.06, 141.35, "Sapporo"], [32.75, 129.88, "Nagasaki"],
    ]),
    named("med-islands", "geo", 2, T("Name the pinned islands", "Vilka öar är markerade?", "¿Qué islas están marcadas?"), [2, 32, 36, 45], [
      [37.5, 14.2, T("Sicily", "Sicilien", "Sicilia")], [40.1, 9, T("Sardinia", "Sardinien", "Cerdeña")], [42.2, 9.1, T("Corsica", "Korsika", "Córcega")], [35.2, 24.9, T("Crete", "Kreta", "Creta")], [35, 33.2, T("Cyprus", "Cypern", "Chipre")],
    ], T("Corsica is French. Napoleon was born there.", "Korsika är franskt. Napoleon föddes där.", "Córcega es francesa. Allí nació Napoleón.")),
    named("us-states", "maps", 2, T("Name the pinned US states", "Vilka delstater i USA är markerade?", "¿Qué estados de EE. UU. están marcados?"), [-126, 23, -65, 50], [
      [37, -120, T("California", "Kalifornien", "California")], [31.3, -99.3, "Texas"], [28.2, -81.8, "Florida"], [39, -105.5, "Colorado"], [45.3, -69.2, "Maine"],
    ]),
    named("sweden-south", "maps", 2, CITIES, [10, 55, 20, 61], [
      [58.41, 15.62, "Linköping"], [56.66, 16.36, "Kalmar"], [59.27, 15.21, "Örebro"], [59.86, 17.64, "Uppsala"], [56.67, 12.86, "Halmstad"],
    ]),

    // ───────────── Place the pins ─────────────
    place("india", "maps", 3, S_CITY, [66, 6, 98, 36], [
      [28.61, 77.21, T("Delhi", "Delhi", "Delhi")], [19.08, 72.88, T("Mumbai", "Mumbai", "Bombay")], [22.57, 88.36, T("Kolkata", "Kolkata (Calcutta)", "Calcuta")], [13.08, 80.27, "Chennai"], [12.97, 77.59, T("Bengaluru (Bangalore)", "Bengaluru (Bangalore)", "Bangalore")],
    ]),
    place("spain", "maps", 2, S_CITY, [-10, 35, 5, 45], [
      [37.18, -3.6, "Granada"], [43.32, -1.98, "San Sebastián"], [41.65, -0.89, "Zaragoza"], [40.97, -5.66, "Salamanca"], [38.35, -0.48, "Alicante"], [42.88, -8.54, "Santiago de Compostela"],
    ]),
    place("italy", "maps", 2, S_CITY, [6, 36, 20, 48], [
      [43.72, 10.4, "Pisa"], [45.44, 10.99, "Verona"], [38.12, 13.36, "Palermo"], [45.07, 7.69, T("Turin", "Turin", "Turín")], [41.12, 16.87, "Bari"], [44.49, 11.34, T("Bologna", "Bologna", "Bolonia")],
    ]),
    place("natural-wonders", "nature", 2, T("Which pin is which natural wonder?", "Vilken nål är vilket naturunder?", "¿Qué punto es cada maravilla natural?"), WORLD, [
      [36.1, -112.1, T("Grand Canyon", "Grand Canyon", "Gran Cañón")], [-17.92, 25.86, T("Victoria Falls", "Victoriafallen", "Cataratas Victoria")], [-18.3, 147.7, T("Great Barrier Reef", "Stora barriärrevet", "Gran Barrera de Coral")], [-25.69, -54.44, T("Iguazu Falls", "Iguazúfallen", "Cataratas del Iguazú")], [20.9, 107.1, T("Ha Long Bay", "Ha Long-bukten", "Bahía de Ha Long")], [61.9, 7, T("The Norwegian fjords", "De norska fjordarna", "Los fiordos noruegos")],
    ]),
    place("usa-2", "maps", 3, S_CITY, [-126, 23, -65, 50], [
      [33.45, -112.07, "Phoenix"], [36.16, -86.78, "Nashville"], [39.95, -75.17, T("Philadelphia", "Philadelphia", "Filadelfia")], [33.75, -84.39, "Atlanta"], [40.76, -111.89, "Salt Lake City"], [44.98, -93.27, T("Minneapolis", "Minneapolis", "Mineápolis")],
    ]),
    place("mountains", "geo", 2, T("Which pin is which mountain?", "Vilken nål är vilket berg?", "¿Qué punto es cada montaña?"), WORLD, [
      [-3.08, 37.35, T("Kilimanjaro", "Kilimanjaro", "Kilimanjaro")], [-32.65, -70.01, "Aconcagua"], [45.83, 6.86, "Mont Blanc"], [35.36, 138.73, T("Mount Fuji", "Fuji", "Monte Fuji")], [63.07, -151, "Denali"], [27.99, 86.93, T("Mount Everest", "Mount Everest", "Everest")],
    ]),
    place("battles", "history", 3, T("Which pin is which battle?", "Vilken nål är vilket slag?", "¿Qué punto es cada batalla?"), [-6, 36, 50, 61], [
      [50.68, 4.41, "Waterloo · 1815"], [49.35, -0.9, T("D-Day, Normandy · 1944", "D-dagen, Normandie · 1944", "Día D, Normandía · 1944")], [48.7, 44.5, "Stalingrad · 1942"], [49.6, 34.55, "Poltava · 1709"], [40.2, 26.3, T("Gallipoli · 1915", "Gallipoli · 1915", "Galípoli · 1915")], [51.35, 12.4, "Leipzig · 1813"],
    ], T("Sweden stopped being a great power after Poltava, in today's Ukraine.", "Efter Poltava, i dagens Ukraina, var Sveriges tid som stormakt på väg att ta slut.", "Tras Poltava, en la actual Ucrania, Suecia dejó de ser una gran potencia.")),
    place("baltic-sea", "maps", 2, S_CITY, [9, 53, 32, 61.5], [
      [59.44, 24.75, T("Tallinn", "Tallinn", "Tallin")], [56.95, 24.11, "Riga"], [54.35, 18.65, T("Gdańsk", "Gdansk", "Gdansk")], [60.45, 22.27, T("Turku", "Åbo", "Turku")], [54.09, 12.1, "Rostock"], [59.93, 30.34, T("Saint Petersburg", "Sankt Petersburg", "San Petersburgo")],
    ]),
    place("deserts", "nature", 2, T("Which pin is which desert?", "Vilken nål är vilken öken?", "¿Qué punto es cada desierto?"), WORLD, [
      [23, 10, T("Sahara", "Sahara", "Sahara")], [43, 105, T("Gobi", "Gobi", "Gobi")], [-23.5, -69.2, "Atacama"], [-23, 21.5, T("Kalahari", "Kalahari", "Kalahari")], [30.5, -108, T("Chihuahuan Desert", "Chihuahuaöknen", "Desierto de Chihuahua")], [-28, 129, T("Great Victoria Desert", "Stora Victoriaöknen", "Gran Desierto de Victoria")],
    ], T("In parts of the Atacama no rain has been measured for years.", "I delar av Atacama har man inte mätt upp något regn på flera år.", "En partes del Atacama no se ha registrado lluvia durante años.")),
    place("mexico-ruins", "history", 2, T("Which pin is which ancient city?", "Vilken nål är vilken forntida stad?", "¿Qué punto es cada ciudad antigua?"), [-112, 14, -86, 32], [
      [20.68, -88.57, "Chichén Itzá"], [17.48, -92.05, "Palenque"], [19.69, -98.84, "Teotihuacan"], [17.04, -96.77, "Monte Albán"], [30.37, -107.95, "Paquimé"], [17.22, -89.62, T("Tikal (Guatemala)", "Tikal (Guatemala)", "Tikal (Guatemala)")],
    ]),

    // ───────────── Could they have met? ─────────────
    met("everyday", "science", [
      [[T("The telephone", "Telefonen", "El teléfono"), T("since it was invented", "sedan den uppfanns", "desde que se inventó"), 1876, null], ["Abraham Lincoln", T("US president", "amerikansk president", "presidente de EE. UU."), 1809, 1865]],
      [[T("Edison's light bulb", "Edisons glödlampa", "La bombilla de Edison"), T("invention", "uppfinning", "invento"), 1879, null], ["Charles Darwin", T("naturalist", "naturforskare", "naturalista"), 1809, 1882]],
      [[T("The microwave oven", "Mikrovågsugnen", "El horno de microondas"), T("invention", "uppfinning", "invento"), 1946, null], ["Albert Einstein", T("physicist", "fysiker", "físico"), 1879, 1955]],
      [[T("The smallpox vaccine", "Smittkoppsvaccinet", "La vacuna contra la viruela"), T("the first vaccine", "det första vaccinet", "la primera vacuna"), 1796, null], ["Wolfgang Amadeus Mozart", T("composer", "kompositör", "compositor"), 1756, 1791]],
      [[T("The double helix", "Dubbelspiralen", "La doble hélice"), T("the shape of DNA is known", "dna-formen är känd", "se conoce la forma del ADN"), 1953, null], ["Mahatma Gandhi", T("led India's independence", "ledde Indiens självständighet", "líder de la independencia de la India"), 1869, 1948]],
    ], T("Mozart caught smallpox as a boy and survived, about 30 years before the vaccine.", "Mozart fick smittkoppor som pojke och överlevde, ungefär 30 år före vaccinet.", "Mozart tuvo viruela de niño y sobrevivió, unos 30 años antes de la vacuna.")),
    met("digital", "science", [
      [["Google", T("search engine", "sökmotor", "buscador"), 1998, null], [T("Princess Diana", "Prinsessan Diana", "La princesa Diana"), T("British princess", "brittisk prinsessa", "princesa británica"), 1961, 1997]],
      [["Apple", T("computer company", "datorföretag", "empresa de computadoras"), 1976, null], ["Elvis Presley", T("singer", "sångare", "cantante"), 1935, 1977]],
      [["Microsoft", T("software company", "mjukvaruföretag", "empresa de software"), 1975, null], ["Mao Zedong", T("Chinese leader", "kinesisk ledare", "líder chino"), 1893, 1976]],
      [["Wikipedia", T("encyclopedia", "uppslagsverk", "enciclopedia"), 2001, null], ["Frank Sinatra", T("singer", "sångare", "cantante"), 1915, 1998]],
      [["Instagram", T("app", "app", "aplicación"), 2010, null], ["Nelson Mandela", T("South African president", "sydafrikansk president", "presidente de Sudáfrica"), 1918, 2013]],
    ]),
    met("brands", "culture", [
      [["Louis Vuitton", T("bag maker", "väskmärke", "marca de bolsos"), 1854, null], [T("Queen Victoria", "Drottning Victoria", "La reina Victoria"), T("British queen", "brittisk drottning", "reina británica"), 1819, 1901]],
      [["H&M", T("clothes shops", "klädkedja", "tiendas de ropa"), 1947, null], ["Mahatma Gandhi", T("led India's independence", "ledde Indiens självständighet", "líder de la independencia de la India"), 1869, 1948]],
      [["Adidas", T("sports brand", "sportmärke", "marca deportiva"), 1949, null], ["Anne Frank", T("diary writer", "dagboksförfattare", "autora del diario"), 1929, 1945]],
      [["Rolex", T("watchmaker", "klockmärke", "marca de relojes"), 1905, null], [T("Geronimo", "Geronimo", "Gerónimo"), T("Apache leader", "apacheledare", "líder apache"), 1829, 1909]],
      [["Zara", T("clothes shops", "klädkedja", "tiendas de ropa"), 1975, null], ["Pablo Picasso", T("artist", "konstnär", "artista"), 1881, 1973]],
    ]),
    met("travel", "history", [
      [[T("The London Underground", "Londons tunnelbana", "El metro de Londres"), T("since the first line", "sedan den första linjen", "desde la primera línea"), 1863, null], ["Abraham Lincoln", T("US president", "amerikansk president", "presidente de EE. UU."), 1809, 1865]],
      [[T("The Suez Canal", "Suezkanalen", "El canal de Suez"), T("shipping canal", "kanal för fartyg", "canal para barcos"), 1869, null], [T("Napoleon", "Napoleon", "Napoleón"), T("emperor", "kejsare", "emperador"), 1769, 1821]],
      [[T("The Orient Express", "Orientexpressen", "El Orient Express"), T("luxury train", "lyxtåg", "tren de lujo"), 1883, null], ["Victor Hugo", T("writer", "författare", "escritor"), 1802, 1885]],
      [[T("The Panama Canal", "Panamakanalen", "El canal de Panamá"), T("shipping canal", "kanal för fartyg", "canal para barcos"), 1914, null], ["Mark Twain", T("writer", "författare", "escritor"), 1835, 1910]],
      [[T("The Jumbo Jet", "Jumbojeten", "El Jumbo"), "Boeing 747", 1969, null], ["Jimi Hendrix", T("guitarist", "gitarrist", "guitarrista"), 1942, 1970]],
    ], T("Napoleon thought about digging a canal at Suez, but his surveyors wrongly believed the Red Sea was 10 metres higher.", "Napoleon funderade på att gräva en kanal vid Suez, men hans lantmätare trodde felaktigt att Röda havet låg 10 meter högre.", "Napoleón pensó en excavar un canal en Suez, pero sus topógrafos creyeron por error que el mar Rojo estaba 10 metros más alto.")),
    met("countries", "history", [
      [[T("Italy as one country", "Italien som ett land", "Italia como un solo país"), T("since it was united", "sedan det enades", "desde su unificación"), 1861, null], ["Abraham Lincoln", T("US president", "amerikansk president", "presidente de EE. UU."), 1809, 1865]],
      [[T("Germany as one country", "Tyskland som ett land", "Alemania como un solo país"), T("since it was united", "sedan det enades", "desde su unificación"), 1871, null], ["Charles Dickens", T("writer", "författare", "escritor"), 1812, 1870]],
      [[T("Independent Mexico", "Det självständiga Mexiko", "México independiente"), T("free from Spain", "fritt från Spanien", "libre de España"), 1821, null], ["Ludwig van Beethoven", T("composer", "kompositör", "compositor"), 1770, 1827]],
      [[T("Belgium", "Belgien", "Bélgica"), T("as a country", "som land", "como país"), 1830, null], ["Francisco Goya", T("painter", "målare", "pintor"), 1746, 1828]],
      [[T("East Germany", "Östtyskland", "Alemania Oriental"), T("communist country", "kommunistiskt land", "país comunista"), 1949, 1990], ["Taylor Swift", T("singer", "sångare", "cantante"), 1989, null]],
    ], T("Neither Mozart nor Leonardo ever lived in a country called Germany, Austria-Hungary or Italy.", "Varken Mozart eller Leonardo levde någonsin i ett land som hette Tyskland eller Italien.", "Ni Mozart ni Leonardo vivieron nunca en un país llamado Alemania o Italia.")),
    met("sights", "mixed", [
      [["Tivoli", T("amusement park in Copenhagen", "nöjespark i Köpenhamn", "parque de diversiones en Copenhague"), 1843, null], ["Hans Christian Andersen", T("writer", "författare", "escritor"), 1805, 1875]],
      [["Skansen", T("open-air museum in Stockholm", "friluftsmuseum i Stockholm", "museo al aire libre en Estocolmo"), 1891, null], ["Alfred Nobel", T("inventor", "uppfinnare", "inventor"), 1833, 1896]],
      [["Disneyland", T("theme park in California", "nöjespark i Kalifornien", "parque temático en California"), 1955, null], [T("Joseph Stalin", "Josef Stalin", "Iósif Stalin"), T("Soviet leader", "sovjetisk ledare", "líder soviético"), 1878, 1953]],
      [["Central Park", T("park in New York", "park i New York", "parque en Nueva York"), 1858, null], ["Abraham Lincoln", T("US president", "amerikansk president", "presidente de EE. UU."), 1809, 1865]],
      [[T("The Louvre museum", "Museet Louvren", "El museo del Louvre"), T("open to the public", "öppet för alla", "abierto al público"), 1793, null], ["Wolfgang Amadeus Mozart", T("composer", "kompositör", "compositor"), 1756, 1791]],
    ]),
    met("events", "history", [
      [[T("The Black Death", "Digerdöden", "La peste negra"), T("in Europe", "i Europa", "en Europa"), 1347, 1351], [T("Dante Alighieri", "Dante Alighieri", "Dante Alighieri"), T("poet", "poet", "poeta"), 1265, 1321]],
      [[T("The Spanish Inquisition", "Spanska inkvisitionen", "La Inquisición española"), T("religious court", "religiös domstol", "tribunal religioso"), 1478, 1834], [T("Napoleon", "Napoleon", "Napoleón"), T("emperor", "kejsare", "emperador"), 1769, 1821]],
      [[T("The Salem witch trials", "Häxprocesserna i Salem", "Los juicios de Salem"), T("in America", "i Amerika", "en América"), 1692, 1693], ["Isaac Newton", T("physicist", "fysiker", "físico"), 1643, 1727]],
      [[T("The California Gold Rush", "Guldrushen i Kalifornien", "La fiebre del oro de California"), T("gold diggers", "guldgrävare", "buscadores de oro"), 1848, 1855], ["Billy the Kid", T("outlaw", "fredlös", "forajido"), 1859, 1881]],
      [[T("Prohibition in the USA", "Förbudstiden i USA", "La ley seca en EE. UU."), T("alcohol was banned", "alkohol var förbjudet", "el alcohol estaba prohibido"), 1920, 1933], ["Marilyn Monroe", T("actress", "skådespelare", "actriz"), 1926, 1962]],
    ], T("The Inquisition was still going in the age of steam engines.", "Inkvisitionen fanns kvar in i ångmaskinernas tid.", "La Inquisición seguía existiendo en la época de las máquinas de vapor.")),
    met("characters", "screen", [
      [["Superman", T("comic hero", "seriehjälte", "héroe de cómic"), 1938, null], ["Sigmund Freud", T("psychoanalyst", "psykoanalytiker", "psicoanalista"), 1856, 1939]],
      [["Tintin", T("comic hero", "seriehjälte", "héroe de cómic"), 1929, null], ["Al Capone", T("gangster", "gangster", "gánster"), 1899, 1947]],
      [[T("Sesame Street", "Sesame Street", "Plaza Sésamo"), T("children's TV", "barnprogram", "programa infantil"), 1969, null], ["Walt Disney", T("film maker", "filmskapare", "cineasta"), 1901, 1966]],
      [[T("The Oscars", "Oscarsgalan", "Los Óscar"), T("film awards", "filmpris", "premios de cine"), 1929, null], ["Rudolph Valentino", T("silent film star", "stumfilmsstjärna", "estrella del cine mudo"), 1895, 1926]],
      [[T("Films with sound", "Ljudfilmer", "El cine sonoro"), T("since The Jazz Singer", "sedan Jazzsångaren", "desde El cantor de jazz"), 1927, null], ["Harry Houdini", T("escape artist", "utbrytarkung", "escapista"), 1874, 1926]],
    ]),
    met("sweden-mexico-2", "culture", [
      [["Systembolaget", T("Swedish alcohol shops", "statens spritbutiker", "tiendas suecas de alcohol"), 1955, null], ["Frida Kahlo", T("painter", "konstnär", "pintora"), 1907, 1954]],
      [[T("Sing-along at Skansen", "Allsång på Skansen", "Allsång på Skansen"), T("summer concerts in Stockholm", "sommarkonserter i Stockholm", "conciertos de verano en Estocolmo"), 1935, null], ["Selma Lagerlöf", T("writer", "författare", "escritora"), 1858, 1940]],
      [["Corona", T("Mexican beer", "mexikansk öl", "cerveza mexicana"), 1925, null], ["Pancho Villa", T("revolutionary", "revolutionär", "revolucionario"), 1878, 1923]],
      [["Ericsson", T("phone company", "telefonföretag", "empresa de teléfonos"), 1876, null], ["Benito Juárez", T("Mexican president", "mexikansk president", "presidente de México"), 1806, 1872]],
      [["ABBA", T("until they split up", "tills de slutade", "hasta que se separaron"), 1972, 1982], [T("King Gustaf VI Adolf", "Kung Gustaf VI Adolf", "El rey Gustavo VI Adolfo"), T("the present king's grandfather", "dagens kungs farfar", "abuelo del rey actual"), 1882, 1973]],
    ]),

    // ───────────── Odd one out ─────────────
    odd("mediterranean", "geo", T("Which country has NO coast on the Mediterranean?", "Vilket land har INGEN kust mot Medelhavet?", "¿Qué país NO tiene costa en el Mediterráneo?"), "Portugal", [T("Slovenia", "Slovenien", "Eslovenia"), T("Syria", "Syrien", "Siria"), T("Albania", "Albanien", "Albania"), T("Algeria", "Algeriet", "Argelia")],
      T("Portugal only faces the Atlantic. Slovenia has just under 50 km of coast, on the Adriatic.", "Portugal har bara kust mot Atlanten. Slovenien har knappt 5 mil kust, vid Adriatiska havet.", "Portugal solo da al Atlántico. Eslovenia tiene casi 50 km de costa, en el Adriático.")),
    odd("landlocked", "geo", T("Which country DOES have a coast?", "Vilket land HAR en kust?", "¿Qué país SÍ tiene costa?"), T("Georgia", "Georgien", "Georgia"), [T("Armenia", "Armenien", "Armenia"), T("Serbia", "Serbien", "Serbia"), "Laos", "Bolivia"],
      T("Georgia is on the Black Sea. Bolivia lost its coast to Chile in a war in the 1880s and still has a navy.", "Georgien ligger vid Svarta havet. Bolivia förlorade sin kust till Chile i ett krig på 1880-talet men har fortfarande en flotta.", "Georgia da al mar Negro. Bolivia perdió su costa ante Chile en una guerra en la década de 1880, pero aún tiene armada.")),
    odd("pixar", "screen", T("Which film was NOT made by Pixar?", "Vilken film är INTE gjord av Pixar?", "¿Qué película NO es de Pixar?"), T("Zootopia", "Zootropolis", "Zootopia"), [T("Ratatouille", "Råttatouille", "Ratatouille"), T("Cars", "Bilar", "Cars"), "Coco", T("Up", "Upp", "Up")],
      T("Zootopia was made by Disney's own animation studio, like Frozen.", "Zootropolis gjordes av Disneys egen studio, precis som Frost.", "Zootopia la hizo el propio estudio de animación de Disney, como Frozen.")),
    odd("noble-gas", "science", T("Which gas is NOT a noble gas?", "Vilken gas är INTE en ädelgas?", "¿Qué gas NO es un gas noble?"), T("Nitrogen", "Kväve", "Nitrógeno"), [T("Helium", "Helium", "Helio"), "Neon", T("Argon", "Argon", "Argón"), T("Krypton", "Krypton", "Kriptón")].map((x) => (x === "Neon" ? T("Neon", "Neon", "Neón") : x)),
      T("Noble gases hardly react with anything. Nitrogen makes up 78 percent of the air.", "Ädelgaser reagerar knappt med något. Kväve utgör 78 procent av luften.", "Los gases nobles casi no reaccionan con nada. El nitrógeno es el 78 por ciento del aire.")),

    // ───────────── Find the pair ─────────────
    pair("equator", "geo", T("Which two countries does the Equator run through?", "Vilka två länder går ekvatorn igenom?", "¿Por qué dos países pasa el ecuador?"), [T("Kenya", "Kenya", "Kenia"), T("Brazil", "Brasilien", "Brasil")], ["Nigeria", T("Panama", "Panama", "Panamá"), T("India", "Indien", "India")]),
    pair("bigger-than-mexico", "geo", T("Which two countries are bigger than Mexico?", "Vilka två länder är större än Mexiko?", "¿Qué dos países son más grandes que México?"), ["Argentina", T("Kazakhstan", "Kazakstan", "Kazajistán")], [T("Iran", "Iran", "Irán"), T("South Africa", "Sydafrika", "Sudáfrica"), T("Egypt", "Egypten", "Egipto")],
      T("Mexico is almost 2 million km², more than four times the size of Sweden.", "Mexiko är nästan 2 miljoner km², mer än fyra gånger så stort som Sverige.", "México tiene casi 2 millones de km², más de cuatro veces Suecia.")),
    pair("southern-capitals", "geo", T("Which two capitals are south of the Equator?", "Vilka två huvudstäder ligger söder om ekvatorn?", "¿Qué dos capitales están al sur del ecuador?"), ["Nairobi", "Lima"], [T("Bogotá", "Bogotá", "Bogotá"), "Kuala Lumpur", T("Accra", "Accra", "Acra")],
      T("Nairobi is only about 140 km south of the line.", "Nairobi ligger bara ungefär 14 mil söder om linjen.", "Nairobi está solo a unos 140 km al sur de la línea.")),
    pair("melting-metals", "science", T("Which two metals are liquid on a really hot summer day (35 °C)?", "Vilka två metaller är flytande en riktigt varm sommardag (35 °C)?", "¿Qué dos metales son líquidos en un día muy caluroso (35 °C)?"), [T("Mercury", "Kvicksilver", "Mercurio"), T("Gallium", "Gallium", "Galio")], [T("Tin", "Tenn", "Estaño"), T("Lead", "Bly", "Plomo"), T("Aluminium", "Aluminium", "Aluminio")],
      T("Gallium melts at 30 °C, so it turns liquid in your hand.", "Gallium smälter vid 30 °C, så det blir flytande i handen.", "El galio se funde a 30 °C, así que se derrite en la mano.")),
    pair("1969", "history", YEAR, [T("The first Moon landing", "Den första månlandningen", "El primer alunizaje"), T("The Woodstock festival", "Woodstockfestivalen", "El festival de Woodstock")], [T("The Berlin Wall is built", "Berlinmuren byggs", "Se construye el Muro de Berlín"), T("John F. Kennedy is shot", "John F. Kennedy skjuts", "Matan a John F. Kennedy"), T("ABBA win Eurovision", "ABBA vinner Eurovision", "ABBA gana Eurovisión")],
      T("July and August 1969. The others: 1961, 1963 and 1974.", "Juli och augusti 1969. De andra: 1961, 1963 och 1974.", "Julio y agosto de 1969. Los otros: 1961, 1963 y 1974.")),
    pair("presidents", "history", T("Which two US presidents were murdered?", "Vilka två amerikanska presidenter mördades?", "¿Qué dos presidentes de EE. UU. fueron asesinados?"), ["William McKinley", "James Garfield"], ["Ronald Reagan", "Theodore Roosevelt", "Franklin D. Roosevelt"],
      T("The other two are Lincoln and Kennedy. Theodore Roosevelt was shot in 1912 and still gave his speech, with the bullet in his chest.", "De andra två är Lincoln och Kennedy. Theodore Roosevelt sköts 1912 och höll ändå sitt tal, med kulan i bröstet.", "Los otros dos son Lincoln y Kennedy. A Theodore Roosevelt le dispararon en 1912 y aun así dio su discurso, con la bala en el pecho.")),
    pair("spielberg", "screen", T("Which two films have the same director?", "Vilka två filmer har samma regissör?", "¿Qué dos películas tienen el mismo director?"), [T("Jaws", "Hajen", "Tiburón"), "Jurassic Park"], [T("Star Wars (1977)", "Stjärnornas krig (1977)", "La guerra de las galaxias (1977)"), "Titanic", T("Back to the Future", "Tillbaka till framtiden", "Volver al futuro")],
      T("Steven Spielberg. The others are by George Lucas, James Cameron and Robert Zemeckis.", "Steven Spielberg. De andra är av George Lucas, James Cameron och Robert Zemeckis.", "Steven Spielberg. Las otras son de George Lucas, James Cameron y Robert Zemeckis.")),
    pair("egg-mammals", "nature", T("Which two mammals lay eggs?", "Vilka två däggdjur lägger ägg?", "¿Qué dos mamíferos ponen huevos?"), [T("Platypus", "Näbbdjur", "Ornitorrinco"), T("Echidna", "Myrpiggsvin", "Equidna")], [T("Armadillo", "Bältdjur", "Armadillo"), T("Koala", "Koala", "Koala"), T("Hedgehog", "Igelkott", "Erizo")]),
    pair("woodwind", "music", T("Which two are woodwind instruments?", "Vilka två är träblåsinstrument?", "¿Qué dos son instrumentos de viento madera?"), [T("Saxophone", "Saxofon", "Saxofón"), T("Flute", "Tvärflöjt", "Flauta")], [T("Trumpet", "Trumpet", "Trompeta"), T("Trombone", "Trombon", "Trombón"), T("French horn", "Valthorn", "Corno francés")],
      T("It's about how the sound is made, not the material: a saxophone is brass, but it has a wooden reed.", "Det handlar om hur ljudet bildas, inte om materialet: saxofonen är av mässing men har ett rörblad.", "Depende de cómo se produce el sonido, no del material: el saxofón es de latón, pero tiene una lengüeta de caña.")),
    pair("not-in-eu", "culture", T("Which two countries are NOT in the EU?", "Vilka två länder är INTE med i EU?", "¿Qué dos países NO están en la UE?"), [T("Norway", "Norge", "Noruega"), T("Switzerland", "Schweiz", "Suiza")], [T("Croatia", "Kroatien", "Croacia"), T("Austria", "Österrike", "Austria"), T("Estonia", "Estland", "Estonia")]),
    pair("six-players", "sport", T("Which two sports have the same number of players per team in play?", "I vilka två sporter är man lika många per lag på planen?", "¿En qué dos deportes hay el mismo número de jugadores por equipo en juego?"), [T("Volleyball", "Volleyboll", "Voleibol"), T("Ice hockey", "Ishockey", "Hockey sobre hielo")], [T("Basketball", "Basket", "Basquetbol"), T("Handball", "Handboll", "Balonmano"), T("Baseball", "Baseboll", "Beisbol")],
      T("Six each. Basketball has 5, handball 7 and baseball 9.", "Sex var. Basket har 5, handboll 7 och baseboll 9.", "Seis cada uno. El basquetbol tiene 5, el balonmano 7 y el beisbol 9.")),
  );
})();
