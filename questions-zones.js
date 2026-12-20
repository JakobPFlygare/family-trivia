/*
 * Map zones (`mapzones`): the map is split into lettered zones and players rank them
 * (`rank: true`, write the letters from most to least) or name the top one.
 *   zones: [{ label, value, show, countries?: [names] | box?: [lonW, latS, lonE, latN], at?: [lon, lat] }]
 * `countries` colours those countries (Natural Earth 1:110m names); `box` draws a tinted
 * lon/lat box. `at` is where the zone's letter goes (default: the middle of the box).
 * `value` is what is compared; `show` is the figure shown with the answer.
 * Figures are rounded and stable on purpose (no medal tables or titles that change yearly).
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const WORLD = [-170, -57, 180, 80];
  const M = (n) => T(`≈ ${n} M`, `≈ ${n} milj.`, `≈ ${n} mill.`);

  window.QUESTIONS.push(
    {
      id: "zones-world-quarters",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 2,
      rank: true,
      prompt: T(
        "The Equator and the Prime Meridian cut the world into four. Rank the quarters from most to fewest people.",
        "Ekvatorn och nollmeridianen delar världen i fyra. Rangordna fjärdedelarna från flest till minst invånare.",
        "El ecuador y el meridiano de Greenwich dividen el mundo en cuatro. Ordena los cuartos de más a menos habitantes."
      ),
      view: WORLD,
      zones: [
        { label: T("North-west", "Nordväst", "Noroeste"), box: [-180, 0, 0, 85], at: [-40, 38], value: 1000, show: T("≈ 1 bn", "≈ 1 mdr", "≈ 1000 mill.") },
        { label: T("North-east", "Nordost", "Noreste"), box: [0, 0, 180, 85], at: [95, 58], value: 6200, show: T("≈ 6.2 bn", "≈ 6,2 mdr", "≈ 6200 mill.") },
        { label: T("South-west", "Sydväst", "Suroeste"), box: [-180, -60, 0, 0], at: [-110, -28], value: 360, show: T("≈ 0.35 bn", "≈ 0,35 mdr", "≈ 350 mill.") },
        { label: T("South-east", "Sydost", "Sureste"), box: [0, -60, 180, 0], at: [80, -32], value: 700, show: T("≈ 0.7 bn", "≈ 0,7 mdr", "≈ 700 mill.") },
      ],
      note: T(
        "About 9 in 10 people live north of the Equator, and the north-east quarter alone (Europe, most of Asia and much of Africa) holds about three in four. Figures are rough.",
        "Ungefär 9 av 10 människor bor norr om ekvatorn, och den nordöstra fjärdedelen (Europa, större delen av Asien och mycket av Afrika) rymmer ensam ungefär tre av fyra. Siffrorna är ungefärliga.",
        "Unas 9 de cada 10 personas viven al norte del ecuador, y el cuarto noreste (Europa, casi toda Asia y buena parte de África) tiene por sí solo unas tres de cada cuatro. Cifras aproximadas."
      ),
    },
    {
      id: "zones-world-strips",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 3,
      rank: true,
      prompt: T(
        "The world in four equal strips, 90° of longitude each. Rank them from most to fewest people.",
        "Världen i fyra lika breda band, 90 längdgrader vardera. Rangordna dem från flest till minst invånare.",
        "El mundo en cuatro franjas iguales de 90° de longitud. Ordénalas de más a menos habitantes."
      ),
      view: WORLD,
      zones: [
        { label: T("180°–90° W", "180°–90° V", "180°–90° O"), box: [-180, -60, -90, 85], at: [-135, 20], value: 300, show: T("≈ 0.3 bn", "≈ 0,3 mdr", "≈ 300 mill.") },
        { label: T("90° W–0°", "90° V–0°", "90° O–0°"), box: [-90, -60, 0, 85], at: [-38, 20], value: 1050, show: T("≈ 1 bn", "≈ 1 mdr", "≈ 1000 mill.") },
        { label: T("0°–90° E", "0°–90° Ö", "0°–90° E"), box: [0, -60, 90, 85], at: [65, -35], value: 4350, show: T("≈ 4.3 bn", "≈ 4,3 mdr", "≈ 4300 mill.") },
        { label: T("90° E–180°", "90° Ö–180°", "90° E–180°"), box: [90, -60, 180, 85], at: [160, 20], value: 2500, show: T("≈ 2.5 bn", "≈ 2,5 mdr", "≈ 2500 mill.") },
      ],
      note: T(
        "The 0°–90° E strip has Europe, Africa, the Middle East and nearly all of India. China sits almost entirely east of 90° E.",
        "Bandet 0°–90° Ö rymmer Europa, Afrika, Mellanöstern och nästan hela Indien. Kina ligger nästan helt öster om 90° Ö.",
        "La franja 0°–90° E incluye Europa, África, Oriente Medio y casi toda la India. China queda casi entera al este de 90° E."
      ),
    },
    {
      id: "zones-europe-people",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 2,
      rank: true,
      prompt: T("Rank the zones from most to fewest people", "Rangordna zonerna från flest till minst invånare", "Ordena las zonas de más a menos habitantes"),
      view: [-25, 35, 32, 71],
      zones: [
        { label: T("Nordic countries", "Norden", "Países nórdicos"), countries: ["Sweden", "Norway", "Finland", "Denmark", "Iceland"], at: [17, 64], value: 28, show: M(28) },
        { label: T("Spain & Portugal", "Spanien & Portugal", "España y Portugal"), countries: ["Spain", "Portugal"], at: [-4, 40], value: 59, show: M(59) },
        { label: T("UK & Ireland", "Storbritannien & Irland", "Reino Unido e Irlanda"), countries: ["United Kingdom", "Ireland"], at: [-4.5, 54.5], value: 74, show: M(74) },
        { label: T("Benelux", "Benelux", "Benelux"), countries: ["Netherlands", "Belgium", "Luxembourg"], at: [3, 54.3], value: 30.5, show: M(30) },
      ],
      note: T(
        "Netherlands, Belgium and Luxembourg have slightly more people than all five Nordic countries together, on about a seventeenth of the area.",
        "Nederländerna, Belgien och Luxemburg har lite fler invånare än alla fem nordiska länder tillsammans, på ungefär en sjuttondel av ytan.",
        "Países Bajos, Bélgica y Luxemburgo tienen algo más de habitantes que los cinco países nórdicos juntos, en una diecisieteava parte de la superficie."
      ),
    },
    {
      id: "zones-asia-people",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 1,
      rank: true,
      prompt: T("Rank the zones from most to fewest people", "Rangordna zonerna från flest till minst invånare", "Ordena las zonas de más a menos habitantes"),
      view: [40, -12, 150, 75],
      zones: [
        { label: T("India", "Indien", "India"), countries: ["India"], at: [78, 21], value: 1450, show: T("≈ 1.45 bn", "≈ 1,45 mdr", "≈ 1450 mill.") },
        { label: T("China", "Kina", "China"), countries: ["China"], at: [103, 34], value: 1410, show: T("≈ 1.41 bn", "≈ 1,41 mdr", "≈ 1410 mill.") },
        { label: T("Southeast Asia", "Sydostasien", "Sudeste asiático"), countries: ["Indonesia", "Philippines", "Vietnam", "Thailand", "Myanmar", "Malaysia", "Cambodia", "Laos", "Timor-Leste", "Brunei"], at: [114, 0], value: 690, show: M(690) },
        { label: T("Russia & Central Asia", "Ryssland & Centralasien", "Rusia y Asia Central"), countries: ["Russia", "Kazakhstan", "Uzbekistan", "Turkmenistan", "Kyrgyzstan", "Tajikistan"], at: [85, 60], value: 225, show: M(225) },
      ],
      note: T(
        "India passed China in 2023 as the country with the most people. All of Russia and Central Asia together has fewer people than Indonesia and the Philippines.",
        "Indien gick om Kina 2023 som landet med flest invånare. Hela Ryssland och Centralasien har tillsammans färre invånare än Indonesien och Filippinerna.",
        "India superó a China en 2023 como el país más poblado. Toda Rusia y Asia Central juntas tienen menos habitantes que Indonesia y Filipinas."
      ),
    },
    {
      id: "zones-africa-people",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 2,
      rank: true,
      prompt: T("Rank the zones from most to fewest people", "Rangordna zonerna från flest till minst invånare", "Ordena las zonas de más a menos habitantes"),
      view: [-20, -36, 55, 38],
      zones: [
        { label: T("Nigeria", "Nigeria", "Nigeria"), countries: ["Nigeria"], at: [8, 9.5], value: 230, show: M(230) },
        { label: T("Horn of Africa", "Afrikas horn", "Cuerno de África"), countries: ["Ethiopia", "Somalia", "Somaliland", "Eritrea", "Djibouti"], at: [41, 8], value: 153, show: M(153) },
        { label: T("Southern Africa", "Södra Afrika", "África austral"), countries: ["South Africa", "Namibia", "Botswana", "Zimbabwe", "Mozambique", "Lesotho", "eSwatini"], at: [25, -24], value: 122, show: M(122) },
        { label: T("North-west Africa", "Nordvästafrika", "Noroeste de África"), countries: ["Morocco", "W. Sahara", "Algeria", "Tunisia", "Libya"], at: [4, 28], value: 105, show: M(105) },
      ],
      note: T(
        "Nigeria alone has more people than Russia. The huge north-west of Africa is mostly Sahara, so its people live along the coasts.",
        "Nigeria ensamt har fler invånare än Ryssland. Afrikas enorma nordväst är mest Sahara, så folk bor längs kusterna.",
        "Solo Nigeria tiene más habitantes que Rusia. El enorme noroeste de África es casi todo Sáhara, así que la gente vive en las costas."
      ),
    },
    {
      id: "zones-coffee",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 3,
      rank: true,
      prompt: T("Rank the countries by how much coffee they grow, most first", "Rangordna länderna efter hur mycket kaffe de odlar, mest först", "Ordena los países por cuánto café producen, de más a menos"),
      view: [-95, -35, 125, 38],
      zones: [
        { label: T("Brazil", "Brasilien", "Brasil"), countries: ["Brazil"], at: [-52, -10], value: 35, show: T("≈ 35 % of the world's", "≈ 35 % av världens", "≈ 35 % del mundo") },
        { label: T("Vietnam", "Vietnam", "Vietnam"), countries: ["Vietnam"], at: [107, 14], value: 17, show: T("≈ 17 %", "≈ 17 %", "≈ 17 %") },
        { label: T("Colombia", "Colombia", "Colombia"), countries: ["Colombia"], at: [-73, 4], value: 7, show: T("≈ 7 %", "≈ 7 %", "≈ 7 %") },
        { label: T("Ethiopia", "Etiopien", "Etiopía"), countries: ["Ethiopia"], at: [39, 8], value: 5, show: T("≈ 5 %", "≈ 5 %", "≈ 5 %") },
      ],
      note: T(
        "Vietnam is second mostly thanks to robusta, the stronger bean used in instant coffee and espresso blends. Ethiopia is where coffee comes from originally.",
        "Vietnam är tvåa mest tack vare robusta, den starkare bönan i snabbkaffe och espressoblandningar. Etiopien är kaffets ursprungsland.",
        "Vietnam es segundo sobre todo por la robusta, el grano más fuerte del café soluble y las mezclas de espresso. Etiopía es la cuna del café."
      ),
    },
    {
      id: "zones-languages",
      cat: "maps",
      type: "mapzones",
      points: 1,
      level: 2,
      prompt: T("Which country has the most living languages?", "Vilket land har flest levande språk?", "¿Qué país tiene más lenguas vivas?"),
      view: [-5, -14, 160, 38],
      zones: [
        { label: T("Papua New Guinea", "Papua Nya Guinea", "Papúa Nueva Guinea"), countries: ["Papua New Guinea"], at: [144, -6], value: 840, show: T("≈ 840", "≈ 840", "≈ 840") },
        { label: T("Indonesia", "Indonesien", "Indonesia"), countries: ["Indonesia"], at: [120, -2], value: 710, show: T("≈ 710", "≈ 710", "≈ 710") },
        { label: T("Nigeria", "Nigeria", "Nigeria"), countries: ["Nigeria"], at: [8, 9.5], value: 520, show: T("≈ 520", "≈ 520", "≈ 520") },
        { label: T("India", "Indien", "India"), countries: ["India"], at: [78, 21], value: 450, show: T("≈ 450", "≈ 450", "≈ 450") },
      ],
      note: T(
        "Papua New Guinea has around 840 languages for about 10 million people: roughly one language for every 12,000 people. Mountains and jungle kept valleys apart for thousands of years.",
        "Papua Nya Guinea har runt 840 språk på ungefär 10 miljoner invånare: ungefär ett språk per 12 000 personer. Berg och djungel höll dalarna isär i tusentals år.",
        "Papúa Nueva Guinea tiene unas 840 lenguas para unos 10 millones de personas: más o menos una lengua por cada 12 000. Montañas y selva aislaron los valles durante milenios."
      ),
    },
    {
      id: "zones-neighbours",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 3,
      rank: true,
      prompt: T("Rank the countries by how many countries they border on land, most first", "Rangordna länderna efter hur många länder de gränsar till på land, flest först", "Ordena los países por cuántos países limitan con ellos por tierra, de más a menos"),
      view: WORLD,
      zones: [
        { label: T("China", "Kina", "China"), countries: ["China"], at: [103, 34], value: 14, show: T("14 neighbours", "14 grannar", "14 vecinos") },
        { label: T("Brazil", "Brasilien", "Brasil"), countries: ["Brazil"], at: [-52, -10], value: 10, show: T("10 neighbours", "10 grannar", "10 vecinos") },
        { label: T("Germany", "Tyskland", "Alemania"), countries: ["Germany"], at: [10, 51], value: 9, show: T("9 neighbours", "9 grannar", "9 vecinos") },
        { label: T("Turkey", "Turkiet", "Turquía"), countries: ["Turkey"], at: [35, 39], value: 8, show: T("8 neighbours", "8 grannar", "8 vecinos") },
      ],
      note: T(
        "China and Russia share the record with 14 land neighbours each. Brazil borders every South American country except Chile and Ecuador (French Guiana counts as France).",
        "Kina och Ryssland delar rekordet med 14 grannländer var. Brasilien gränsar till alla sydamerikanska länder utom Chile och Ecuador (Franska Guyana räknas som Frankrike).",
        "China y Rusia comparten el récord con 14 vecinos terrestres cada una. Brasil limita con todos los países sudamericanos salvo Chile y Ecuador (la Guayana Francesa cuenta como Francia)."
      ),
    }
  );
})();
