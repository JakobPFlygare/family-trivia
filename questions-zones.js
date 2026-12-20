/*
 * Map zones (`mapzones`): the map is split into lettered zones, always regions (never one
 * country), and players rank them (`rank: true`, letters from most to least) or name the
 * top one. Zone names stay hidden until the reveal: working out what is inside is the game.
 *   zones: [{ label, value, show, at?: [lon, lat], and one of:
 *     countries: [names]                       colour these countries
 *     within: [lonW, latS, lonE, latN]         colour every country centred in this area
 *       (with add / drop lists to adjust)
 *     box: [lonW, latS, lonE, latN]            a tinted lon/lat box
 *     circle: [lon, lat, km]                   a tinted circle ("lasso") }]
 * Country names are Natural Earth 1:110m. `at` is where the zone's letter goes (default: the
 * middle of the box or circle). `value` is compared; `show` is the figure given with the answer.
 * Figures are rounded and chosen to be stable (summer Olympics run to Paris 2024; the next
 * Games are 2028).
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const WORLD = [-170, -57, 180, 80];
  const M = (n) => T(`≈ ${n} M`, `≈ ${n} milj.`, `≈ ${n} mill.`);
  const BN = (n) => T(`≈ ${n} bn`, `≈ ${String(n).replace(".", ",")} mdr`, `≈ ${Math.round(n * 1000)} mill.`);
  const RANK_PEOPLE = T("Rank the zones from most to fewest people", "Rangordna zonerna från flest till minst invånare", "Ordena las zonas de más a menos habitantes");

  window.QUESTIONS.push(
    {
      id: "zones-world-quarters",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 1,
      rank: true,
      prompt: T(
        "The Equator and the Prime Meridian cut the world into four. Rank the quarters from most to fewest people.",
        "Ekvatorn och nollmeridianen delar världen i fyra. Rangordna fjärdedelarna från flest till minst invånare.",
        "El ecuador y el meridiano de Greenwich dividen el mundo en cuatro. Ordena los cuartos de más a menos habitantes."
      ),
      view: WORLD,
      zones: [
        { label: T("North-west", "Nordväst", "Noroeste"), box: [-180, 0, 0, 85], at: [-40, 38], value: 1000, show: BN(1) },
        { label: T("North-east", "Nordost", "Noreste"), box: [0, 0, 180, 85], at: [95, 58], value: 6200, show: BN(6.2) },
        { label: T("South-west", "Sydväst", "Suroeste"), box: [-180, -60, 0, 0], at: [-110, -28], value: 360, show: BN(0.35) },
        { label: T("South-east", "Sydost", "Sureste"), box: [0, -60, 180, 0], at: [80, -32], value: 700, show: BN(0.7) },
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
        { label: T("180°–90° W", "180°–90° V", "180°–90° O"), box: [-180, -60, -90, 85], at: [-135, 20], value: 300, show: BN(0.3) },
        { label: T("90° W–0°", "90° V–0°", "90° O–0°"), box: [-90, -60, 0, 85], at: [-38, 20], value: 1050, show: BN(1) },
        { label: T("0°–90° E", "0°–90° Ö", "0°–90° E"), box: [0, -60, 90, 85], at: [65, -35], value: 4300, show: BN(4.3) },
        { label: T("90° E–180°", "90° Ö–180°", "90° E–180°"), box: [90, -60, 180, 85], at: [160, 20], value: 2500, show: BN(2.5) },
      ],
      note: T(
        "The 0°–90° E strip has Europe, Africa, the Middle East and nearly all of India. China sits almost entirely east of 90° E. Figures are rough.",
        "Bandet 0°–90° Ö rymmer Europa, Afrika, Mellanöstern och nästan hela Indien. Kina ligger nästan helt öster om 90° Ö. Siffrorna är ungefärliga.",
        "La franja 0°–90° E incluye Europa, África, Oriente Medio y casi toda la India. China queda casi entera al este de 90° E. Cifras aproximadas."
      ),
    },
    {
      id: "zones-latitude-bands",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 2,
      rank: true,
      prompt: T(
        "Four bands, 20 degrees of latitude each. Rank them from most to fewest people.",
        "Fyra band, 20 breddgrader vardera. Rangordna dem från flest till minst invånare.",
        "Cuatro franjas de 20 grados de latitud cada una. Ordénalas de más a menos habitantes."
      ),
      view: WORLD,
      zones: [
        { label: T("40° N–60° N", "40° N–60° N", "40° N–60° N"), box: [-180, 40, 180, 60], at: [-150, 50], value: 1150, show: BN(1.15) },
        { label: T("20° N–40° N", "20° N–40° N", "20° N–40° N"), box: [-180, 20, 180, 40], at: [-150, 30], value: 4000, show: BN(4) },
        { label: T("Equator–20° N", "Ekvatorn–20° N", "Ecuador–20° N"), box: [-180, 0, 180, 20], at: [-150, 10], value: 1750, show: BN(1.75) },
        { label: T("20° S–Equator", "20° S–ekvatorn", "20° S–ecuador"), box: [-180, -20, 180, 0], at: [-150, -10], value: 650, show: BN(0.65) },
      ],
      note: T(
        "About half of humanity lives between 20° and 40° north: most of China and India, the Middle East, North Africa, Mexico and the southern USA. Figures are rough.",
        "Ungefär halva mänskligheten bor mellan 20° och 40° nord: större delen av Kina och Indien, Mellanöstern, Nordafrika, Mexiko och södra USA. Siffrorna är ungefärliga.",
        "Cerca de la mitad de la humanidad vive entre los 20° y 40° norte: casi toda China e India, Oriente Medio, el norte de África, México y el sur de EE. UU. Cifras aproximadas."
      ),
    },
    {
      id: "zones-circle",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 2,
      rank: true,
      prompt: RANK_PEOPLE,
      view: WORLD,
      zones: [
        { label: T("The circle", "Cirkeln", "El círculo"), circle: [101, 25, 4000], value: 4400, show: T("> 4 bn", "> 4 mdr", "> 4000 mill.") },
        { label: T("Africa", "Afrika", "África"), within: [-20, -36, 52, 37.5], drop: ["Yemen", "Saudi Arabia", "Israel", "Palestine", "Jordan", "Lebanon", "Syria", "Iraq", "Kuwait", "Qatar", "Cyprus", "N. Cyprus"], at: [20, 5], value: 1500, show: BN(1.5) },
        { label: T("The Americas", "Amerika", "América"), within: [-170, -57, -30, 84], drop: ["Greenland"], at: [-100, 42], value: 1050, show: BN(1) },
        { label: T("Europe (without Russia)", "Europa (utan Ryssland)", "Europa (sin Rusia)"), within: [-25, 35, 45, 72], drop: ["Russia", "Turkey", "Syria", "Georgia", "Armenia", "Azerbaijan", "Iraq", "Iran"], at: [10, 50], value: 600, show: BN(0.6) },
      ],
      note: T(
        "More than half the world's people live inside that circle, 4,000 km out from the middle of Asia, even though it holds only a small share of the planet's land.",
        "Mer än hälften av världens människor bor inne i cirkeln, som når 4 000 km ut från mitten av Asien, trots att den bara rymmer en liten del av jordens land.",
        "Más de la mitad de la población mundial vive dentro de ese círculo de 4000 km de radio en el centro de Asia, aunque abarca poca de la tierra del planeta."
      ),
    },
    {
      id: "zones-europe-people",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 2,
      rank: true,
      prompt: RANK_PEOPLE,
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
      id: "zones-olympic-golds",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 3,
      rank: true,
      prompt: T(
        "Rank the zones by Summer Olympic gold medals of all time, most first",
        "Rangordna zonerna efter antal guldmedaljer i sommar-OS genom tiderna, flest först",
        "Ordena las zonas por medallas de oro olímpicas de verano de la historia, de más a menos"
      ),
      view: [-25, 35, 32, 71],
      zones: [
        { label: T("Nordic countries", "Norden", "Países nórdicos"), countries: ["Sweden", "Norway", "Finland", "Denmark", "Iceland"], at: [17, 64], value: 370, show: T("≈ 370 golds", "≈ 370 guld", "≈ 370 oros") },
        { label: T("UK & Ireland", "Storbritannien & Irland", "Reino Unido e Irlanda"), countries: ["United Kingdom", "Ireland"], at: [-4.5, 54.5], value: 315, show: T("≈ 315 golds", "≈ 315 guld", "≈ 315 oros") },
        { label: T("Benelux", "Benelux", "Benelux"), countries: ["Netherlands", "Belgium", "Luxembourg"], at: [3, 54.3], value: 155, show: T("≈ 155 golds", "≈ 155 guld", "≈ 155 oros") },
        { label: T("Spain & Portugal", "Spanien & Portugal", "España y Portugal"), countries: ["Spain", "Portugal"], at: [-4, 40], value: 60, show: T("≈ 60 golds", "≈ 60 guld", "≈ 60 oros") },
      ],
      note: T(
        "Counted up to Paris 2024. Sweden alone has about 150 summer golds, many from the early Games (Stockholm hosted in 1912), and Finland has about 100, largely from distance running and wrestling.",
        "Räknat till och med Paris 2024. Sverige ensamt har runt 150 sommarguld, många från de tidiga spelen (Stockholm 1912), och Finland runt 100, mest från långdistanslöpning och brottning.",
        "Contado hasta París 2024. Solo Suecia tiene unos 150 oros de verano, muchos de los primeros Juegos (Estocolmo 1912), y Finlandia unos 100, sobre todo en fondo y lucha."
      ),
    },
    {
      id: "zones-asia-people",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 2,
      rank: true,
      prompt: RANK_PEOPLE,
      view: [25, -12, 150, 55],
      zones: [
        { label: T("South Asia", "Sydasien", "Asia del Sur"), countries: ["India", "Pakistan", "Bangladesh", "Nepal", "Sri Lanka", "Bhutan"], at: [78, 21], value: 1920, show: BN(1.9) },
        { label: T("East Asia", "Östasien", "Asia Oriental"), countries: ["China", "Japan", "South Korea", "North Korea", "Mongolia", "Taiwan"], at: [105, 35], value: 1640, show: BN(1.65) },
        { label: T("Southeast Asia", "Sydostasien", "Sudeste asiático"), countries: ["Indonesia", "Philippines", "Vietnam", "Thailand", "Myanmar", "Malaysia", "Cambodia", "Laos", "Timor-Leste", "Brunei"], at: [114, 0], value: 690, show: M(690) },
        { label: T("Middle East", "Mellanöstern", "Oriente Medio"), countries: ["Turkey", "Iran", "Iraq", "Saudi Arabia", "Syria", "Jordan", "Israel", "Palestine", "Lebanon", "Yemen", "Oman", "United Arab Emirates", "Kuwait", "Qatar"], at: [46, 27], value: 375, show: M(375) },
      ],
      note: T(
        "South Asia passed East Asia when India overtook China (2023), and the gap keeps growing because China's population is now shrinking.",
        "Sydasien gick om Östasien när Indien passerade Kina (2023), och skillnaden växer eftersom Kinas befolkning nu minskar.",
        "Asia del Sur superó a Asia Oriental cuando India adelantó a China (2023), y la diferencia crece porque la población china ya disminuye."
      ),
    },
    {
      id: "zones-africa-people",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 2,
      rank: true,
      prompt: RANK_PEOPLE,
      view: [-20, -36, 55, 38],
      zones: [
        { label: T("West Africa", "Västafrika", "África Occidental"), countries: ["Nigeria", "Ghana", "Côte d'Ivoire", "Senegal", "Mali", "Burkina Faso", "Niger", "Guinea", "Benin", "Togo", "Sierra Leone", "Liberia", "Guinea-Bissau", "Gambia", "Mauritania"], at: [-2, 13], value: 440, show: M(440) },
        { label: T("Horn of Africa", "Afrikas horn", "Cuerno de África"), countries: ["Ethiopia", "Somalia", "Somaliland", "Eritrea", "Djibouti"], at: [41, 8], value: 153, show: M(153) },
        { label: T("Southern Africa", "Södra Afrika", "África austral"), countries: ["South Africa", "Namibia", "Botswana", "Zimbabwe", "Mozambique", "Lesotho", "eSwatini"], at: [25, -24], value: 122, show: M(122) },
        { label: T("North-west Africa", "Nordvästafrika", "Noroeste de África"), countries: ["Morocco", "W. Sahara", "Algeria", "Tunisia", "Libya"], at: [4, 28], value: 105, show: M(105) },
      ],
      note: T(
        "Nigeria alone is about half of West Africa. The huge north-west is mostly Sahara, so its people live along the coasts.",
        "Nigeria ensamt är ungefär halva Västafrika. Det enorma nordvästra Afrika är mest Sahara, så folk bor längs kusterna.",
        "Solo Nigeria es casi la mitad de África Occidental. El enorme noroeste es casi todo Sáhara, así que la gente vive en las costas."
      ),
    },
    {
      id: "zones-americas-people",
      cat: "maps",
      type: "mapzones",
      points: 2,
      level: 1,
      rank: true,
      prompt: RANK_PEOPLE,
      view: [-130, -57, -30, 60],
      zones: [
        { label: T("USA & Canada", "USA & Kanada", "EE. UU. y Canadá"), countries: ["United States of America", "Canada"], at: [-100, 42], value: 380, show: M(380) },
        { label: T("Mexico & Central America", "Mexiko & Centralamerika", "México y Centroamérica"), countries: ["Mexico", "Guatemala", "Belize", "Honduras", "El Salvador", "Nicaragua", "Costa Rica", "Panama"], at: [-102, 23], value: 182, show: M(182) },
        { label: T("Andean countries", "Andinska länder", "Países andinos"), countries: ["Colombia", "Venezuela", "Ecuador", "Peru", "Bolivia"], at: [-72, -6], value: 145, show: M(145) },
        { label: T("Southern Cone", "Södra konen", "Cono Sur"), countries: ["Argentina", "Chile", "Uruguay", "Paraguay"], at: [-65, -36], value: 76, show: M(76) },
      ],
      note: T(
        "Mexico (≈ 130 M) makes up most of its zone. The Southern Cone is huge on the map but has fewer people than Mexico alone.",
        "Mexiko (≈ 130 milj.) står för det mesta av sin zon. Södra konen är enorm på kartan men har färre invånare än bara Mexiko.",
        "México (≈ 130 mill.) es la mayor parte de su zona. El Cono Sur es enorme en el mapa pero tiene menos habitantes que solo México."
      ),
    }
  );
})();
