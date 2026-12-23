/*
 * Questions a team can reason its way through. Two types (mystery graphs are in questions-graphs.js):
 *   flight – a plane takes the shortest way `from` one city `to` another ({ lat, lon, label });
 *            `items` are six countries, three with `over: true`. Teams write three letters and get a
 *            point for each right one. Only use routes that cross exactly three countries between the
 *            two end countries, so that no country on the way is missing from the options, and not right
 *            over a pole (the map cannot show it). Keep a margin: at least 60 km inside a right country,
 *            90 km clear of a wrong one.
 *   met    – `pairs: [[a, b], …]` of people or things with `born` and `died` (negative = BC, `circa`
 *            for ≈, `died: null` = still here, `life` to write the years in words): were they around at
 *            the same time? met() is for people only, exist() for sets with things.
 *            Never a pair where it hangs on a single year.
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => (typeof s === "string" ? T(s, s, s) : s);

  // ───────────── Flight path ─────────────
  const CITY = {
    stockholm: [59.33, 18.07, "Stockholm", "Stockholm", "Estocolmo"], beijing: [39.9, 116.4, "Beijing", "Peking", "Pekín"],
    losAngeles: [34.05, -118.24, "Los Angeles", "Los Angeles", "Los Ángeles"], istanbul: [41.01, 28.98, "Istanbul", "Istanbul", "Estambul"],
    algiers: [36.75, 3.06, "Algiers", "Alger", "Argel"], rome: [41.9, 12.5, "Rome", "Rom", "Roma"], addisAbaba: [9.03, 38.74, "Addis Ababa", "Addis Abeba", "Adís Abeba"],
    cairo: [30.04, 31.24, "Cairo", "Kairo", "El Cairo"], marrakesh: [31.63, -7.99, "Marrakesh", "Marrakech", "Marrakech"], lagos: [6.52, 3.38, "Lagos", "Lagos", "Lagos"],
    nairobi: [-1.29, 36.82, "Nairobi", "Nairobi", "Nairobi"], dubai: [25.2, 55.27, "Dubai", "Dubai", "Dubái"], athens: [37.98, 23.73, "Athens", "Aten", "Atenas"],
    kyiv: [50.45, 30.52, "Kyiv", "Kyjiv", "Kiev"], berlin: [52.52, 13.4, "Berlin", "Berlin", "Berlín"], moscow: [55.76, 37.62, "Moscow", "Moskva", "Moscú"],
    dublin: [53.35, -6.26, "Dublin", "Dublin", "Dublín"], lisbon: [38.72, -9.14, "Lisbon", "Lissabon", "Lisboa"], amsterdam: [52.37, 4.9, "Amsterdam", "Amsterdam", "Ámsterdam"],
    oslo: [59.91, 10.75, "Oslo", "Oslo", "Oslo"], reykjavik: [64.15, -21.9, "Reykjavik", "Reykjavik", "Reikiavik"], tunis: [36.8, 10.18, "Tunis", "Tunis", "Túnez (ciudad)"],
    london: [51.51, -0.13, "London", "London", "Londres"], mexicoCity: [19.43, -99.13, "Mexico City", "Mexico City", "Ciudad de México"],
    saoPaulo: [-23.55, -46.63, "São Paulo", "São Paulo", "São Paulo"], santiago: [-33.45, -70.65, "Santiago, Chile", "Santiago i Chile", "Santiago de Chile"], panamaCity: [8.98, -79.52, "Panama City", "Panama City", "Ciudad de Panamá"],
    bogota: [4.71, -74.07, "Bogotá", "Bogotá", "Bogotá"], buenosAires: [-34.6, -58.38, "Buenos Aires", "Buenos Aires", "Buenos Aires"], barcelona: [41.39, 2.17, "Barcelona", "Barcelona", "Barcelona"],
    johannesburg: [-26.2, 28.05, "Johannesburg", "Johannesburg", "Johannesburgo"], darEsSalaam: [-6.79, 39.21, "Dar es Salaam", "Dar es-Salaam", "Dar es-Salam"], bangkok: [13.75, 100.5, "Bangkok", "Bangkok", "Bangkok"],
    seoul: [37.57, 126.98, "Seoul", "Seoul", "Seúl"], newDelhi: [28.61, 77.21, "New Delhi", "New Delhi", "Nueva Delhi"], tokyo: [35.69, 139.69, "Tokyo", "Tokyo", "Tokio"], baghdad: [33.31, 44.37, "Baghdad", "Bagdad", "Bagdad"],
  };
  // Keyed by the name in the map data.
  const LAND = {
    Finland: ["Finland", "Finlandia"], Russia: ["Ryssland", "Rusia"], Mongolia: ["Mongoliet", "Mongolia"], Estonia: ["Estland", "Estonia"], Kazakhstan: ["Kazakstan", "Kazajistán"], "North Korea": ["Nordkorea", "Corea del Norte"],
    Norway: ["Norge", "Noruega"], Greenland: ["Grönland", "Groenlandia"], Canada: ["Kanada", "Canadá"], Iceland: ["Island", "Islandia"], "United Kingdom": ["Storbritannien", "Reino Unido"], Mexico: ["Mexiko", "México"],
    Greece: ["Grekland", "Grecia"], Albania: ["Albanien", "Albania"], Italy: ["Italien", "Italia"], Tunisia: ["Tunisien", "Túnez"], Croatia: ["Kroatien", "Croacia"], Spain: ["Spanien", "España"],
    Libya: ["Libyen", "Libia"], Egypt: ["Egypten", "Egipto"], Sudan: ["Sudan", "Sudán"], Eritrea: ["Eritrea", "Eritrea"], Algeria: ["Algeriet", "Argelia"], Mali: ["Mali", "Malí"], Chad: ["Tchad", "Chad"], Niger: ["Niger", "Níger"],
    Cameroon: ["Kamerun", "Camerún"], Ethiopia: ["Etiopien", "Etiopía"], "Saudi Arabia": ["Saudiarabien", "Arabia Saudita"], Uganda: ["Uganda", "Uganda"], Syria: ["Syrien", "Siria"], Iraq: ["Irak", "Irak"], Iran: ["Iran", "Irán"], Jordan: ["Jordanien", "Jordania"],
    Bulgaria: ["Bulgarien", "Bulgaria"], Romania: ["Rumänien", "Rumania"], Moldova: ["Moldavien", "Moldavia"], Serbia: ["Serbien", "Serbia"], Hungary: ["Ungern", "Hungría"], Poland: ["Polen", "Polonia"], Lithuania: ["Litauen", "Lituania"],
    Belarus: ["Belarus", "Bielorrusia"], Ukraine: ["Ukraina", "Ucrania"], Czechia: ["Tjeckien", "Chequia"], France: ["Frankrike", "Francia"], Switzerland: ["Schweiz", "Suiza"], Germany: ["Tyskland", "Alemania"], Belgium: ["Belgien", "Bélgica"],
    Austria: ["Österrike", "Austria"], Ireland: ["Irland", "Irlanda"], Netherlands: ["Nederländerna", "Países Bajos"], Denmark: ["Danmark", "Dinamarca"], Japan: ["Japan", "Japón"], "South Korea": ["Sydkorea", "Corea del Sur"],
    "United States of America": ["USA", "EE. UU.", "USA"], Cuba: ["Kuba", "Cuba"], Colombia: ["Colombia", "Colombia"], Ecuador: ["Ecuador", "Ecuador"], Peru: ["Peru", "Perú"], Venezuela: ["Venezuela", "Venezuela"], Panama: ["Panama", "Panamá"],
    Paraguay: ["Paraguay", "Paraguay"], Bolivia: ["Bolivia", "Bolivia"], Brazil: ["Brasilien", "Brasil"], Chile: ["Chile", "Chile"], Morocco: ["Marocko", "Marruecos"], Uruguay: ["Uruguay", "Uruguay"], Portugal: ["Portugal", "Portugal"], Senegal: ["Senegal", "Senegal"],
    Zimbabwe: ["Zimbabwe", "Zimbabue"], Mozambique: ["Moçambique", "Mozambique"], Malawi: ["Malawi", "Malaui"], Zambia: ["Zambia", "Zambia"], Botswana: ["Botswana", "Botsuana"], Kenya: ["Kenya", "Kenia"],
    Laos: ["Laos", "Laos"], Vietnam: ["Vietnam", "Vietnam"], China: ["Kina", "China"], Myanmar: ["Myanmar", "Myanmar"], Cambodia: ["Kambodja", "Camboya"], Nepal: ["Nepal", "Nepal"], Pakistan: ["Pakistan", "Pakistán"], Bhutan: ["Bhutan", "Bután"],
    Afghanistan: ["Afghanistan", "Afganistán"], Turkmenistan: ["Turkmenistan", "Turkmenistán"],
  };
  const city = (k) => { const [lat, lon, ...n] = CITY[k]; return { lat, lon, label: T(...n) }; };
  const flight = (id, a, b, over, not, note) => {
    const from = city(a), to = city(b), name = (l) => `${from.label[l]} → ${to.label[l]}`;
    const card = (yes) => (n) => { const [sv, es, en] = LAND[n]; return { label: T(en || n, sv, es), country: n, over: yes }; };
    return {
      id: `flight-${id}`, cat: "maps", type: "flight", from, to,
      prompt: T(`${name("en")}: which three countries does the plane fly over on the way?`, `${name("sv")}: vilka tre länder flyger planet över på vägen?`, `${name("es")}: ¿qué tres países sobrevuela el avión en el camino?`),
      items: [...over.map(card(true)), ...not.map(card(false))], note,
    };
  };

  // ───────────── Could they have met? ─────────────
  const who = ([label, sub, born, died, circa, life]) => ({ label: same(label), sub, born, died, circa, life });
  const met = (id, cat, pairs, note) => ({
    id: `met-${id}`, cat, type: "met",
    prompt: T("Were they alive at the same time?", "Levde de samtidigt?", "¿Vivieron al mismo tiempo?"),
    pairs: pairs.map(([a, b]) => [who(a), who(b)]), note,
  });
  const exist = (...a) => ({ ...met(...a), prompt: T("Did they exist at the same time?", "Fanns de samtidigt?", "¿Existieron al mismo tiempo?") });
  const R = {
    composer: T("composer", "kompositör", "compositor"), painter: T("painter", "målare", "pintor"), painterF: T("painter", "målare", "pintora"), physicist: T("physicist", "fysiker", "físico"),
    actor: T("actor", "skådespelare", "actor"), actress: T("actress", "skådespelare", "actriz"), writer: T("writer", "författare", "escritor"), writerF: T("crime writer", "deckarförfattare", "escritora"),
    emperor: T("emperor", "kejsare", "emperador"), explorer: T("explorer", "upptäcktsresande", "explorador"), astronomer: T("astronomer", "astronom", "astrónomo"), singer: T("singer", "sångare", "cantante"),
    naturalist: T("naturalist", "naturforskare", "naturalista"), king: T("king", "kung", "rey"), president: T("US president", "USA:s president", "presidente de EE. UU."), general: T("Roman general", "romersk fältherre", "general romano"),
  };
  const P = {
    shakespeare: ["William Shakespeare", R.writer, 1564, 1616], einstein: ["Albert Einstein", R.physicist, 1879, 1955], newton: ["Isaac Newton", R.physicist, 1643, 1727],
    beethoven: ["Ludwig van Beethoven", R.composer, 1770, 1827], vanGogh: ["Vincent van Gogh", R.painter, 1853, 1890], chaplin: ["Charlie Chaplin", R.actor, 1889, 1977],
    cleopatra: [T("Cleopatra", "Kleopatra", "Cleopatra"), T("queen of Egypt", "drottning av Egypten", "reina de Egipto"), -69, -30],
    columbus: [T("Christopher Columbus", "Christofer Columbus", "Cristóbal Colón"), R.explorer, 1451, 1506], elvis: ["Elvis Presley", R.singer, 1935, 1977],
    mozart: ["Wolfgang Amadeus Mozart", R.composer, 1756, 1791], bach: ["Johann Sebastian Bach", R.composer, 1685, 1750], napoleon: [T("Napoleon", "Napoleon", "Napoleón"), R.emperor, 1769, 1821],
    galileo: [T("Galileo Galilei", "Galileo Galilei", "Galileo Galilei"), R.astronomer, 1564, 1642], disney: ["Walt Disney", T("film maker", "filmskapare", "cineasta"), 1901, 1966],
    darwin: ["Charles Darwin", R.naturalist, 1809, 1882], victoria: [T("Queen Victoria", "Drottning Victoria", "La reina Victoria"), T("British queen", "brittisk drottning", "reina británica"), 1819, 1901],
    lincoln: ["Abraham Lincoln", R.president, 1809, 1865], washington: ["George Washington", R.president, 1732, 1799], frida: ["Frida Kahlo", R.painterF, 1907, 1954], picasso: ["Pablo Picasso", R.painter, 1881, 1973],
    rembrandt: ["Rembrandt", R.painter, 1606, 1669], chopin: ["Frédéric Chopin", R.composer, 1810, 1849], hawking: ["Stephen Hawking", R.physicist, 1942, 2018],
    nobel: ["Alfred Nobel", T("Swedish inventor", "svensk uppfinnare", "inventor sueco"), 1833, 1896], juarez: ["Benito Juárez", T("president of Mexico", "Mexikos president", "presidente de México"), 1806, 1872],
    curie: ["Marie Curie", T("physicist and chemist", "fysiker och kemist", "física y química"), 1867, 1934], marx: [T("Karl Marx", "Karl Marx", "Karl Marx"), T("wrote Capital", "skrev Kapitalet", "autor de El capital"), 1818, 1883],
    tolstoy: [T("Leo Tolstoy", "Lev Tolstoj", "León Tolstói"), T("Russian writer", "rysk författare", "escritor ruso"), 1828, 1910], dickens: ["Charles Dickens", R.writer, 1812, 1870],
    doyle: ["Arthur Conan Doyle", T("wrote Sherlock Holmes", "skrev Sherlock Holmes", "autor de Sherlock Holmes"), 1859, 1930],
    archimedes: [T("Archimedes", "Arkimedes", "Arquímedes"), T("Greek mathematician", "grekisk matematiker", "matemático griego"), -287, -212, true],
    socrates: [T("Socrates", "Sokrates", "Sócrates"), T("Greek philosopher", "grekisk filosof", "filósofo griego"), -470, -399, true],
  };
  // Things and texts used more than once.
  const X = {
    ussr: [T("The Soviet Union", "Sovjetunionen", "La Unión Soviética"), T("country", "land", "país"), 1922, 1991], aztecs: [T("The Aztec Empire", "Aztekriket", "El Imperio azteca"), T("Mexico", "Mexiko", "México"), 1428, 1521],
    vikings: [T("The Viking Age", "Vikingatiden", "La era vikinga"), T("northern Europe", "Nordeuropa", "norte de Europa"), 793, 1066], beatles: ["The Beatles", T("band", "band", "banda"), 1960, 1970],
    band: T("band", "band", "banda"), site: T("website", "webbplats", "sitio web"), philosopher: T("Greek philosopher", "grekisk filosof", "filósofo griego"), pharaoh: T("pharaoh", "farao", "faraón"),
    independence: T("led India's independence", "ledde Indiens självständighet", "líder de la independencia de la India"),
  };

  window.QUESTIONS.push(
    flight("stockholm-beijing", "stockholm", "beijing", ["Finland", "Russia", "Mongolia"], ["Estonia", "Kazakhstan", "North Korea"],
      T("Two thirds of the flight is over Russia. The shortest way bends far north of Kazakhstan.", "Två tredjedelar av flygningen går över Ryssland. Den kortaste vägen böjer av långt norr om Kazakstan.", "Dos tercios del vuelo son sobre Rusia. El camino más corto se curva muy al norte de Kazajistán.")),
    flight("stockholm-los-angeles", "stockholm", "losAngeles", ["Norway", "Greenland", "Canada"], ["Iceland", "United Kingdom", "Mexico"],
      T("On a flat map you would cross the Atlantic. On the round Earth the shortest way goes so far north that it passes well above Iceland.", "På en platt karta skulle man korsa Atlanten. På den runda jorden går den kortaste vägen så långt norrut att den passerar en bra bit ovanför Island.", "En un mapa plano se cruzaría el Atlántico. En la Tierra redonda el camino más corto va tan al norte que pasa muy por encima de Islandia.")),
    flight("istanbul-algiers", "istanbul", "algiers", ["Greece", "Albania", "Italy"], ["Tunisia", "Croatia", "Spain"],
      T("Over northern Greece, southern Albania and the heel of Italy, then along the Mediterranean north of Tunisia.", "Över norra Grekland, södra Albanien och Italiens klack, och sedan över Medelhavet norr om Tunisien.", "Por el norte de Grecia, el sur de Albania y el tacón de Italia, y luego por el Mediterráneo al norte de Túnez.")),
    flight("rome-addis-ababa", "rome", "addisAbaba", ["Libya", "Egypt", "Sudan"], ["Greece", "Eritrea", "Tunisia"],
      T("The plane cuts the north-eastern corner of Libya, then follows Egypt and Sudan south.", "Planet skär över Libyens nordöstra hörn och följer sedan Egypten och Sudan söderut.", "El avión corta la esquina noreste de Libia y luego sigue por Egipto y Sudán hacia el sur.")),
    flight("cairo-marrakesh", "cairo", "marrakesh", ["Libya", "Tunisia", "Algeria"], ["Mali", "Spain", "Chad"],
      T("Almost straight west through North Africa. Libya and Algeria take up nearly half the flight.", "Nästan rakt västerut genom Nordafrika. Libyen och Algeriet utgör nästan halva flygningen.", "Casi recto hacia el oeste por el norte de África. Libia y Argelia ocupan casi la mitad del vuelo.")),
    flight("cairo-lagos", "cairo", "lagos", ["Libya", "Chad", "Niger"], ["Sudan", "Cameroon", "Algeria"],
      T("Diagonally across the Sahara. Sudan lies south of Egypt, but Lagos is far to the west.", "Diagonalt över Sahara. Sudan ligger söder om Egypten, men Lagos ligger långt västerut.", "En diagonal por el Sahara. Sudán queda al sur de Egipto, pero Lagos está muy al oeste.")),
    flight("istanbul-nairobi", "istanbul", "nairobi", ["Egypt", "Sudan", "Ethiopia"], ["Saudi Arabia", "Uganda", "Libya"],
      T("Almost straight south, along the African side of the Red Sea.", "Nästan rakt söderut, på den afrikanska sidan av Röda havet.", "Casi recto hacia el sur, por el lado africano del mar Rojo.")),
    flight("istanbul-dubai", "istanbul", "dubai", ["Syria", "Iraq", "Iran"], ["Saudi Arabia", "Jordan", "Egypt"],
      T("The plane follows the Euphrates and Tigris through Iraq, then crosses a corner of Iran to the Persian Gulf.", "Planet följer Eufrat och Tigris genom Irak och skär sedan över ett hörn av Iran till Persiska viken.", "El avión sigue el Éufrates y el Tigris por Irak y luego cruza una esquina de Irán hasta el golfo Pérsico.")),
    flight("athens-kyiv", "athens", "kyiv", ["Bulgaria", "Romania", "Moldova"], ["Serbia", "Hungary", "Albania"],
      T("North-north-east through the eastern Balkans. Serbia and Hungary are further west.", "Mot nordnordost genom östra Balkan. Serbien och Ungern ligger längre västerut.", "Hacia el nornoreste por el este de los Balcanes. Serbia y Hungría quedan más al oeste.")),
    flight("berlin-moscow", "berlin", "moscow", ["Poland", "Lithuania", "Belarus"], ["Ukraine", "Czechia", "Estonia"],
      T("Moscow is further north than Berlin, so the plane goes through Lithuania rather than Ukraine.", "Moskva ligger längre norrut än Berlin, så planet går genom Litauen och inte Ukraina.", "Moscú está más al norte que Berlín, así que el avión pasa por Lituania y no por Ucrania.")),
    flight("dublin-rome", "dublin", "rome", ["United Kingdom", "France", "Switzerland"], ["Germany", "Belgium", "Austria"],
      T("Over Wales and England, across France and then over the western Alps.", "Över Wales och England, tvärs genom Frankrike och sedan över västra Alperna.", "Por Gales e Inglaterra, a través de Francia y luego por el oeste de los Alpes.")),
    flight("lisbon-amsterdam", "lisbon", "amsterdam", ["Spain", "France", "Belgium"], ["United Kingdom", "Germany", "Switzerland"],
      T("The plane crosses the Bay of Biscay and then goes through western France and Belgium.", "Planet korsar Biscayabukten och går sedan genom västra Frankrike och Belgien.", "El avión cruza el golfo de Vizcaya y luego pasa por el oeste de Francia y Bélgica.")),
    flight("oslo-lisbon", "oslo", "lisbon", ["United Kingdom", "France", "Spain"], ["Ireland", "Netherlands", "Denmark"],
      T("Mostly over the North Sea at first, then eastern England, Brittany and north-western Spain.", "Först mest över Nordsjön, sedan östra England, Bretagne och nordvästra Spanien.", "Primero casi todo sobre el mar del Norte; luego el este de Inglaterra, Bretaña y el noroeste de España.")),
    flight("reykjavik-tunis", "reykjavik", "tunis", ["United Kingdom", "France", "Italy"], ["Spain", "Switzerland", "Algeria"],
      T("Britain, France and then the Italian island of Sardinia, just before Tunisia.", "Storbritannien, Frankrike och sedan den italienska ön Sardinien, strax före Tunisien.", "Gran Bretaña, Francia y luego la isla italiana de Cerdeña, justo antes de Túnez.")),
    flight("london-mexico-city", "london", "mexicoCity", ["Ireland", "Canada", "United States of America"], ["Greenland", "Iceland", "Cuba"],
      T("The plane reaches America in eastern Canada and then flies down through the USA. It passes far from Cuba.", "Planet når Amerika i östra Kanada och flyger sedan ner genom USA. Det passerar långt från Kuba.", "El avión llega a América por el este de Canadá y luego baja por EE. UU. Pasa lejos de Cuba.")),
    flight("mexico-city-sao-paulo", "mexicoCity", "saoPaulo", ["Colombia", "Ecuador", "Peru"], ["Venezuela", "Panama", "Paraguay"],
      T("The plane crosses the Pacific west of Central America. South America lies much further east than North America.", "Planet korsar Stilla havet väster om Centralamerika. Sydamerika ligger mycket längre österut än Nordamerika.", "El avión cruza el Pacífico al oeste de Centroamérica. Sudamérica queda mucho más al este que Norteamérica.")),
    flight("santiago-panama-city", "santiago", "panamaCity", ["Peru", "Ecuador", "Colombia"], ["Bolivia", "Brazil", "Venezuela"],
      T("Straight up the west coast: first over the Pacific, then almost 1 500 km of Peru.", "Rakt upp längs västkusten: först över Stilla havet, sedan nästan 1 500 km Peru.", "Directo por la costa oeste: primero sobre el Pacífico y luego casi 1 500 km de Perú.")),
    flight("bogota-buenos-aires", "bogota", "buenosAires", ["Peru", "Brazil", "Bolivia"], ["Ecuador", "Paraguay", "Chile"],
      T("The plane clips the corner where Peru meets Brazil, then crosses all of Bolivia. Paraguay is about 150 km to the east.", "Planet skär över hörnet där Peru möter Brasilien och korsar sedan hela Bolivia. Paraguay ligger runt 150 km österut.", "El avión corta la esquina donde Perú se une con Brasil y luego cruza toda Bolivia. Paraguay queda a unos 150 km al este.")),
    flight("barcelona-buenos-aires", "barcelona", "buenosAires", ["Morocco", "Brazil", "Uruguay"], ["Portugal", "Senegal", "Paraguay"],
      T("Down through Morocco, across the Atlantic and then 3 500 km over Brazil.", "Ner genom Marocko, över Atlanten och sedan 3 500 km över Brasilien.", "Baja por Marruecos, cruza el Atlántico y luego recorre 3 500 km sobre Brasil.")),
    flight("johannesburg-dar-es-salaam", "johannesburg", "darEsSalaam", ["Zimbabwe", "Mozambique", "Malawi"], ["Zambia", "Botswana", "Kenya"],
      T("Mozambique is shaped like a Y, and the plane crosses it on the way to long, narrow Malawi.", "Moçambique är format som ett Y, och planet korsar det på väg mot långsmala Malawi.", "Mozambique tiene forma de Y, y el avión lo cruza camino del largo y estrecho Malaui.")),
    flight("bangkok-seoul", "bangkok", "seoul", ["Laos", "Vietnam", "China"], ["Myanmar", "Cambodia", "Japan"],
      T("North-east over Laos and northern Vietnam, then up through eastern China. Myanmar and Cambodia lie on either side of Thailand.", "Mot nordost över Laos och norra Vietnam, sedan upp genom östra Kina. Myanmar och Kambodja ligger på var sin sida om Thailand.", "Hacia el noreste por Laos y el norte de Vietnam, luego por el este de China. Myanmar y Camboya quedan a cada lado de Tailandia.")),
    flight("new-delhi-tokyo", "newDelhi", "tokyo", ["Nepal", "China", "South Korea"], ["Pakistan", "Bhutan", "Mongolia"],
      T("Over western Nepal and the Himalayas, then 3 800 km of China. Bhutan is further east along the mountains.", "Över västra Nepal och Himalaya, sedan 3 800 km Kina. Bhutan ligger längre österut längs bergen.", "Por el oeste de Nepal y el Himalaya, luego 3 800 km de China. Bután queda más al este, siguiendo las montañas.")),
    flight("baghdad-new-delhi", "baghdad", "newDelhi", ["Iran", "Afghanistan", "Pakistan"], ["Saudi Arabia", "Turkmenistan", "Nepal"],
      T("Four neighbours in a row: Iraq, Iran, Afghanistan and Pakistan, and then India.", "Fyra grannar i rad: Irak, Iran, Afghanistan och Pakistan, och sedan Indien.", "Cuatro vecinos en fila: Irak, Irán, Afganistán y Pakistán, y después la India.")),

    met("famous", "history", [
      [P.darwin, P.einstein],
      [P.shakespeare, P.newton],
      [P.beethoven, P.victoria],
      [P.cleopatra, ["Nero", R.emperor, 37, 68]],
      [P.vanGogh, P.chaplin],
    ], T("Chaplin was one year old when van Gogh died. Einstein was three when Darwin died.", "Chaplin var ett år när van Gogh dog. Einstein var tre när Darwin dog.", "Chaplin tenía un año cuando murió van Gogh. Einstein tenía tres cuando murió Darwin.")),
    met("artists", "culture", [
      [["Leonardo da Vinci", R.painter, 1452, 1519], P.columbus],
      [["Michelangelo", R.painter, 1475, 1564], P.rembrandt],
      [["Claude Monet", R.painter, 1840, 1926], P.frida],
      [P.picasso, P.vanGogh],
      [["Johannes Vermeer", R.painter, 1632, 1675], ["Francisco Goya", R.painter, 1746, 1828]],
    ], T("Leonardo and Columbus were born in Italy only a year apart.", "Leonardo och Columbus föddes i Italien med bara ett års mellanrum.", "Leonardo y Colón nacieron en Italia con solo un año de diferencia.")),
    met("sweden-mexico", "culture", [
      [["Gustav Vasa", T("king of Sweden", "svensk kung", "rey de Suecia"), 1496, 1560], ["Moctezuma II", T("Aztec emperor", "aztekisk kejsare", "emperador mexica"), 1466, 1520, true]],
      [[T("Queen Christina", "Drottning Kristina", "La reina Cristina"), T("queen of Sweden", "svensk drottning", "reina de Suecia"), 1626, 1689], ["Sor Juana Inés de la Cruz", T("Mexican poet and nun", "mexikansk poet och nunna", "poeta y monja mexicana"), 1648, 1695]],
      [[T("Carl Linnaeus", "Carl von Linné", "Carlos Linneo"), T("Swedish botanist", "svensk botaniker", "botánico sueco"), 1707, 1778], P.juarez],
      [P.nobel, ["Pancho Villa", T("Mexican revolutionary", "mexikansk revolutionär", "revolucionario mexicano"), 1878, 1923]],
      [[T("Charles XII", "Karl XII", "Carlos XII"), T("king of Sweden", "svensk kung", "rey de Suecia"), 1682, 1718], ["Miguel Hidalgo", T("leader of Mexico's independence", "ledde Mexikos självständighet", "líder de la independencia de México"), 1753, 1811]],
    ], T("Pancho Villa was 18 when Alfred Nobel, the inventor of dynamite, died.", "Pancho Villa var 18 när Alfred Nobel, dynamitens uppfinnare, dog.", "Pancho Villa tenía 18 años cuando murió Alfred Nobel, el inventor de la dinamita.")),
    met("music", "music", [
      [P.mozart, P.beethoven],
      [P.bach, P.mozart],
      [P.chopin, ["Pyotr Tchaikovsky", R.composer, 1840, 1893]],
      [["Jimi Hendrix", T("guitarist", "gitarrist", "guitarrista"), 1942, 1970], ["Freddie Mercury", R.singer, 1946, 1991]],
      [["Bob Marley", R.singer, 1945, 1981], ["Amy Winehouse", R.singer, 1983, 2011]],
    ], T("Mozart was born six years after Bach died. Freddie Mercury was only four years younger than Jimi Hendrix.", "Mozart föddes sex år efter att Bach dog. Freddie Mercury var bara fyra år yngre än Jimi Hendrix.", "Mozart nació seis años después de la muerte de Bach. Freddie Mercury era solo cuatro años menor que Jimi Hendrix.")),
    met("rulers", "history", [
      [[T("Alexander the Great", "Alexander den store", "Alejandro Magno"), T("king of Macedon", "kung av Makedonien", "rey de Macedonia"), -356, -323], [T("Julius Caesar", "Julius Caesar", "Julio César"), R.general, -100, -44]],
      [[T("Genghis Khan", "Djingis khan", "Gengis Kan"), T("Mongol ruler", "mongolisk härskare", "líder mongol"), 1162, 1227, true], ["Marco Polo", R.explorer, 1254, 1324]],
      [P.napoleon, P.lincoln],
      [P.washington, [T("Marie Antoinette", "Marie-Antoinette", "María Antonieta"), T("queen of France", "drottning av Frankrike", "reina de Francia"), 1755, 1793]],
      [[T("Henry VIII", "Henrik VIII", "Enrique VIII"), T("king of England", "kung av England", "rey de Inglaterra"), 1491, 1547], [T("Suleiman the Magnificent", "Süleyman den store", "Solimán el Magnífico"), T("Ottoman sultan", "osmansk sultan", "sultán otomano"), 1494, 1566]],
    ], T("When Lincoln was born, Napoleon was at the height of his power. Alexander died more than 200 years before Caesar was born.", "När Lincoln föddes stod Napoleon på höjden av sin makt. Alexander dog mer än 200 år innan Caesar föddes.", "Cuando nació Lincoln, Napoleón estaba en la cima de su poder. Alejandro murió más de 200 años antes de que naciera César.")),
    met("science", "science", [
      [P.galileo, P.shakespeare],
      [["Nicolaus Copernicus", R.astronomer, 1473, 1543], P.galileo],
      [P.newton, P.bach],
      [P.curie, P.hawking],
      [["Nikola Tesla", T("inventor", "uppfinnare", "inventor"), 1856, 1943], P.elvis],
    ], T("Galileo and Shakespeare were born in the same year, 1564. Elvis was eight when Tesla died.", "Galileo och Shakespeare föddes samma år, 1564. Elvis var åtta när Tesla dog.", "Galileo y Shakespeare nacieron el mismo año, 1564. Elvis tenía ocho años cuando murió Tesla.")),
    met("screen", "screen", [
      [["Marilyn Monroe", R.actress, 1926, 1962], [T("Princess Diana", "Prinsessan Diana", "La princesa Diana"), T("Princess of Wales", "prinsessa av Wales", "princesa de Gales"), 1961, 1997]],
      [P.disney, ["Kurt Cobain", R.singer, 1967, 1994]],
      [P.chaplin, ["Heath Ledger", R.actor, 1979, 2008]],
      [["Alfred Hitchcock", T("film director", "filmregissör", "director de cine"), 1899, 1980], ["Oscar Wilde", R.writer, 1854, 1900]],
      [["Agatha Christie", R.writerF, 1890, 1976], ["Jules Verne", R.writer, 1828, 1905]],
    ], T("Diana was one year old when Marilyn Monroe died, and Hitchcock was one when Oscar Wilde did.", "Diana var ett år när Marilyn Monroe dog, och Hitchcock var ett år när Oscar Wilde dog.", "Diana tenía un año cuando murió Marilyn Monroe, y Hitchcock también uno cuando murió Oscar Wilde.")),
    met("surprises", "mixed", [
      [["Anne Frank", T("wrote a famous diary", "skrev en berömd dagbok", "escribió un diario famoso"), 1929, 1945], ["Martin Luther King Jr.", T("civil rights leader", "medborgarrättsledare", "líder de derechos civiles"), 1929, 1968]],
      [["Geronimo", T("Apache leader", "apacheledare", "líder apache"), 1829, 1909], P.elvis],
      [["Nostradamus", T("wrote prophecies", "skrev profetior", "escribió profecías"), 1503, 1566], [T("Martin Luther", "Martin Luther", "Martín Lutero"), T("reformer", "reformator", "reformador"), 1483, 1546]],
      [[T("Joan of Arc", "Jeanne d'Arc", "Juana de Arco"), T("French heroine", "fransk hjältinna", "heroína francesa"), 1412, 1431, true], P.columbus],
      [["James Cook", R.explorer, 1728, 1779], P.napoleon],
    ], T("Anne Frank and Martin Luther King Jr. were born in the same year, 1929. Geronimo died in 1909, when there were already cars and aeroplanes.", "Anne Frank och Martin Luther King Jr. föddes samma år, 1929. Geronimo dog 1909, när det redan fanns bilar och flygplan.", "Ana Frank y Martin Luther King Jr. nacieron el mismo año, 1929. Gerónimo murió en 1909, cuando ya había coches y aviones.")),
    exist("empires", "history", [
      [[T("Puyi", "Puyi", "Puyi"), T("last emperor of China", "Kinas sista kejsare", "último emperador de China"), 1906, 1967], X.ussr],
      [X.aztecs, [T("Oxford University", "Oxfords universitet", "La Universidad de Oxford"), T("England", "England", "Inglaterra"), 1096, null, true]],
      [[T("The Western Roman Empire", "Västromerska riket", "El Imperio romano de Occidente"), T("ruled from Italy", "styrdes från Italien", "gobernado desde Italia"), 395, 476], X.vikings],
      [[T("The Ottoman Empire", "Osmanska riket", "El Imperio otomano"), T("ruled from Istanbul", "styrdes från Istanbul", "gobernado desde Estambul"), 1299, 1922], ["Nintendo", T("games company", "spelföretag", "empresa de juegos"), 1889, null]],
      [[T("The Inca Empire", "Inkariket", "El Imperio inca"), T("South America", "Sydamerika", "Sudamérica"), 1438, 1533], ["Buckingham Palace", T("London", "London", "Londres"), 1703, null]],
    ], T("Nintendo began in 1889, making playing cards. Oxford was already teaching students more than 300 years before the Aztec Empire was formed.", "Nintendo började 1889 med att tillverka spelkort. I Oxford undervisade man redan över 300 år innan Aztekriket bildades.", "Nintendo empezó en 1889 fabricando naipes. En Oxford ya se enseñaba más de 300 años antes de que se formara el Imperio azteca.")),
    exist("modern", "history", [
      [[T("The Berlin Wall", "Berlinmuren", "El Muro de Berlín"), T("divided the city", "delade staden", "dividió la ciudad"), 1961, 1989], ["Nirvana", X.band, 1987, 1994]],
      [["Titanic", T("the ship", "fartyget", "el barco"), 1911, 1912], X.ussr],
      [X.beatles, ["Che Guevara", T("revolutionary", "revolutionär", "revolucionario"), 1928, 1967]],
      [["Concorde", T("supersonic airliner, in service", "överljudsplan, i trafik", "avión supersónico, en servicio"), 1976, 2003], ["YouTube", X.site, 2005, null]],
      [[T("Yugoslavia", "Jugoslavien", "Yugoslavia"), T("until it broke apart", "tills landet föll sönder", "hasta su disolución"), 1918, 1992], ["Google", X.site, 1998, null]],
    ], T("Nirvana released their first album in 1989, the year the Wall fell. Concorde's last flight was in 2003, two years before YouTube.", "Nirvana släppte sitt första album 1989, samma år som muren föll. Concordes sista flygning var 2003, två år före Youtube.", "Nirvana sacó su primer disco en 1989, el año en que cayó el Muro. El último vuelo del Concorde fue en 2003, dos años antes de YouTube.")),
    exist("inventions", "science", [
      [[T("The guillotine", "Giljotinen", "La guillotina"), T("in use in France", "användes i Frankrike", "en uso en Francia"), 1792, 1977], P.elvis],
      [[T("Samurai", "Samurajer", "Los samuráis"), T("Japanese warriors", "japanska krigare", "guerreros japoneses"), 900, 1876, true], P.lincoln],
      [[T("Steam locomotives", "Ånglok", "Locomotoras de vapor"), T("since the first one", "sedan det första", "desde la primera"), 1804, null], P.newton],
      [[T("Harvard University", "Harvarduniversitetet", "La Universidad de Harvard"), T("USA", "USA", "EE. UU."), 1636, null], P.galileo],
      [[T("Photographs", "Fotografier", "Las fotografías"), T("since the oldest surviving one", "sedan det äldsta bevarade", "desde la más antigua que se conserva"), 1826, null, true], P.mozart],
    ], T("France used the guillotine for the last time in September 1977, a few weeks after Elvis died. There is no photograph of Mozart.", "Frankrike använde giljotinen för sista gången i september 1977, några veckor efter att Elvis dog. Det finns inget fotografi av Mozart.", "Francia usó la guillotina por última vez en septiembre de 1977, unas semanas después de la muerte de Elvis. No existe ninguna fotografía de Mozart.")),
    exist("sweden", "culture", [
      [["Ikea", T("furniture company", "möbelföretag", "empresa de muebles"), 1943, null], [T("Gustaf V", "Gustaf V", "Gustavo V"), T("king of Sweden", "svensk kung", "rey de Suecia"), 1858, 1950]],
      [["Volvo", T("car maker", "biltillverkare", "fabricante de coches"), 1927, null], P.nobel],
      [[T("Uppsala University", "Uppsala universitet", "La Universidad de Upsala"), T("Sweden", "Sverige", "Suecia"), 1477, null], X.aztecs],
      [X.vikings, [T("Stockholm", "Stockholm", "Estocolmo"), T("since it was first mentioned", "sedan staden först nämndes", "desde su primera mención"), 1252, null]],
      [["August Strindberg", R.writer, 1849, 1912], [T("The Nobel Prize", "Nobelpriset", "El Premio Nobel"), T("since the first award", "sedan första utdelningen", "desde la primera entrega"), 1901, null]],
    ], T("Gustaf V was born in 1858 and was still king when Ikea was founded. Strindberg lived to see 11 rounds of the Nobel Prize but never got one.", "Gustaf V föddes 1858 och var fortfarande kung när Ikea grundades. Strindberg hann uppleva 11 Nobelprisutdelningar men fick aldrig priset.", "Gustavo V nació en 1858 y seguía siendo rey cuando se fundó Ikea. Strindberg vivió 11 entregas del Nobel, pero nunca lo ganó.")),
    exist("mexico", "history", [
      [["Teotihuacan", T("great city in Mexico", "storstad i Mexiko", "gran ciudad de México"), -100, 550, true], [T("The Colosseum", "Colosseum", "El Coliseo"), T("Rome", "Rom", "Roma"), 80, null]],
      [[T("Maximilian I", "Maximilian I", "Maximiliano I"), T("emperor of Mexico", "kejsare av Mexiko", "emperador de México"), 1832, 1867], P.napoleon],
      [P.frida, [T("The Mexican Revolution", "Mexikanska revolutionen", "La Revolución mexicana"), T("civil war", "inbördeskrig", "guerra civil"), 1910, 1920]],
      [X.aztecs, P.columbus],
      [[T("Hernán Cortés", "Hernán Cortés", "Hernán Cortés"), T("conquered the Aztecs", "erövrade Aztekriket", "conquistó a los mexicas"), 1485, 1547], P.shakespeare],
    ], T("Frida Kahlo was three when the revolution began, but liked to say she was born in 1910, together with it. Maximilian was sent by another Napoleon: Napoleon III.", "Frida Kahlo var tre år när revolutionen började, men sade gärna att hon föddes 1910, samtidigt som den. Maximilian skickades av en annan Napoleon: Napoleon III.", "Frida Kahlo tenía tres años cuando empezó la Revolución, pero le gustaba decir que había nacido en 1910, junto con ella. A Maximiliano lo envió otro Napoleón: Napoleón III.")),
    exist("space", "space", [
      [[T("The Space Shuttle", "Rymdfärjan", "El transbordador espacial"), T("from first to last flight", "från första till sista färden", "del primer al último vuelo"), 1981, 2011], X.ussr],
      [["Sputnik 1", T("first satellite", "första satelliten", "primer satélite"), 1957, 1958], P.einstein],
      [[T("Pluto as a planet", "Pluto som planet", "Plutón como planeta"), T("from discovery to dwarf planet", "från upptäckt till dvärgplanet", "de su descubrimiento a planeta enano"), 1930, 2006], ["Facebook", X.site, 2004, null]],
      [[T("People walking on the Moon", "Människor på månen", "Personas en la Luna"), T("Apollo 11 to 17", "Apollo 11 till 17", "del Apolo 11 al 17"), 1969, 1972], P.picasso],
      [["Yuri Gagarin", T("first person in space", "första människan i rymden", "primera persona en el espacio"), 1934, 1968], [T("The International Space Station", "Internationella rymdstationen", "La Estación Espacial Internacional"), "ISS", 1998, null]],
    ], T("Pluto lost its place as a planet in 2006, when Facebook was two years old. Gagarin died before anyone had walked on the Moon.", "Pluto slutade räknas som planet 2006, när Facebook var två år gammalt. Gagarin dog innan någon hade gått på månen.", "Plutón dejó de ser planeta en 2006, cuando Facebook tenía dos años. Gagarin murió antes de que alguien caminara en la Luna.")),
    exist("music-things", "music", [
      [X.beatles, ["Igor Stravinsky", R.composer, 1882, 1971]],
      [[T("CDs", "Cd-skivor", "Los CD"), T("in the shops", "i butikerna", "en las tiendas"), 1982, null], ["John Lennon", R.singer, 1940, 1980]],
      [["Eurovision", T("song contest", "schlagertävling", "festival de la canción"), 1956, null], ["Édith Piaf", T("singer", "sångare", "cantante"), 1915, 1963]],
      [["Antonio Stradivari", T("violin maker", "fiolbyggare", "constructor de violines"), 1644, 1737], ["Antonio Vivaldi", R.composer, 1678, 1741]],
      [[T("The phonograph", "Fonografen", "El fonógrafo"), T("first machine to play back sound", "första maskinen som spelade upp ljud", "primera máquina que reprodujo sonido"), 1877, null], P.chopin],
    ], T("Stravinsky, who shocked Paris with The Rite of Spring in 1913, outlived The Beatles as a band. Nobody has heard Chopin play since 1849: sound could not be played back yet.", "Stravinsky, som chockade Paris med Våroffer 1913, överlevde The Beatles som band. Ingen har hört Chopin spela sedan 1849: ljud gick ännu inte att spela upp.", "Stravinski, que escandalizó París con La consagración de la primavera en 1913, vivió más que los Beatles como banda. Nadie ha oído tocar a Chopin desde 1849: aún no se podía reproducir el sonido.")),
    exist("screen-things", "screen", [
      [[T("The Hollywood Sign", "Hollywoodskylten", "El letrero de Hollywood"), "Los Angeles", 1923, null], [T("Buffalo Bill", "Buffalo Bill", "Buffalo Bill"), T("Wild West showman", "vilda västern-artist", "showman del Viejo Oeste"), 1846, 1917]],
      [["The Simpsons", T("TV series", "tv-serie", "serie de TV"), 1989, null], X.ussr],
      [[T("Mickey Mouse", "Musse Pigg", "Mickey Mouse"), T("on film", "på film", "en el cine"), 1928, null], P.doyle],
      [[T("James Bond films", "Bondfilmer", "Las películas de James Bond"), T("since the first", "sedan den första", "desde la primera"), 1962, null], ["Ian Fleming", T("wrote the Bond books", "skrev Bondböckerna", "escribió los libros de Bond"), 1908, 1964]],
      [["Star Wars", T("since the first film", "sedan första filmen", "desde la primera película"), 1977, null], ["Bruce Lee", R.actor, 1940, 1973]],
    ], T("Ian Fleming lived to see the first two Bond films. The Simpsons had been on air for two years when the Soviet Union broke up.", "Ian Fleming hann se de två första Bondfilmerna. Simpsons hade sänts i två år när Sovjetunionen upplöstes.", "Ian Fleming alcanzó a ver las dos primeras películas de Bond. Los Simpson llevaban dos años al aire cuando se disolvió la Unión Soviética.")),
    exist("prehistoric", "nature", [
      [["Stegosaurus", T("dinosaur with back plates", "dinosaurie med ryggplattor", "dinosaurio con placas"), -155e6, -145e6, true, T("155–145 million years ago", "155–145 miljoner år sedan", "hace 155–145 millones de años")], [T("Tyrannosaurus rex", "Tyrannosaurus rex", "Tyrannosaurus rex"), T("dinosaur", "dinosaurie", "dinosaurio"), -68e6, -66e6, true, T("68–66 million years ago", "68–66 miljoner år sedan", "hace 68–66 millones de años")]],
      [["Triceratops", T("dinosaur with three horns", "dinosaurie med tre horn", "dinosaurio de tres cuernos"), -68e6, -66e6, true, T("68–66 million years ago", "68–66 miljoner år sedan", "hace 68–66 millones de años")], [T("Flowers", "Blommor", "Las flores"), T("flowering plants", "blomväxter", "plantas con flor"), -130e6, null, true, T("for 130 million years", "i 130 miljoner år", "desde hace 130 millones de años")]],
      [[T("Megalodon", "Megalodon", "El megalodón"), T("giant shark", "jättehaj", "tiburón gigante"), -20e6, -3.6e6, true, T("20–3.6 million years ago", "20–3,6 miljoner år sedan", "hace 20–3,6 millones de años")], [T("Modern humans", "Moderna människor", "Los humanos modernos"), "Homo sapiens", -300000, null, true, T("for 300,000 years", "i 300 000 år", "desde hace 300 000 años")]],
      [[T("Woolly mammoths", "Ulliga mammutar", "Los mamuts lanudos"), T("until the last ones died", "tills de sista dog", "hasta los últimos"), -9000, -2000, true, T("until about 4,000 years ago", "tills för cirka 4 000 år sedan", "hasta hace unos 4 000 años")], [T("The Great Pyramid", "Cheopspyramiden", "La Gran Pirámide"), "Giza", -2560, null, true, T("for about 4,600 years", "i cirka 4 600 år", "desde hace unos 4 600 años")]],
      [[T("Neanderthals", "Neandertalare", "Los neandertales"), T("extinct humans", "utdöda människor", "humanos extintos"), -400000, -38000, true, T("until about 40,000 years ago", "tills för cirka 40 000 år sedan", "hasta hace unos 40 000 años")], ["Stonehenge", T("England", "England", "Inglaterra"), -3000, null, true, T("for about 5,000 years", "i cirka 5 000 år", "desde hace unos 5 000 años")]],
    ], T("T. rex lived closer in time to us than to Stegosaurus. The last mammoths lived on Wrangel Island in the Arctic, long after the pyramids were built.", "T. rex levde närmare oss i tiden än Stegosaurus. De sista mammutarna levde på Wrangels ö i Arktis, långt efter att pyramiderna byggdes.", "El T. rex vivió más cerca en el tiempo de nosotros que del Stegosaurus. Los últimos mamuts vivieron en la isla de Wrangel, en el Ártico, mucho después de construirse las pirámides.")),
    exist("food", "food", [
      [["Guinness", T("Irish beer", "irländskt öl", "cerveza irlandesa"), 1759, null], P.washington],
      [["Coca-Cola", T("soft drink", "läsk", "refresco"), 1886, null], P.marx],
      [["McDonald's", T("burger restaurant", "hamburgerrestaurang", "restaurante de hamburguesas"), 1940, null], ["Al Capone", T("gangster", "gangster", "gánster"), 1899, 1947]],
      [[T("Heinz ketchup", "Heinz ketchup", "La cátsup Heinz"), T("in bottles", "på flaska", "en botella"), 1876, null], ["Billy the Kid", T("Wild West outlaw", "laglös i vilda västern", "forajido del Viejo Oeste"), 1859, 1881]],
      [["Nutella", T("chocolate spread", "chokladkräm", "crema de chocolate"), 1964, null], [T("Joseph Stalin", "Josef Stalin", "Iósif Stalin"), T("Soviet leader", "sovjetisk ledare", "líder soviético"), 1878, 1953]],
    ], T("Heinz ketchup came out in 1876, in the middle of the Wild West. Marx, the great critic of capitalism, died three years before Coca-Cola.", "Heinz ketchup kom 1876, mitt under vilda västern. Marx, kapitalismens store kritiker, dog tre år före Coca-Cola.", "La cátsup Heinz salió en 1876, en pleno Viejo Oeste. Marx, el gran crítico del capitalismo, murió tres años antes de la Coca-Cola.")),
    exist("sport", "sport", [
      [["Wimbledon", T("tennis tournament", "tennisturnering", "torneo de tenis"), 1877, null], P.victoria],
      [[T("The modern Olympics", "Moderna OS", "Los Juegos Olímpicos modernos"), T("since Athens", "sedan Aten", "desde Atenas"), 1896, null], ["Jesse James", T("Wild West outlaw", "laglös i vilda västern", "forajido del Viejo Oeste"), 1847, 1882]],
      [["Real Madrid", T("football club", "fotbollsklubb", "club de futbol"), 1902, null], P.tolstoy],
      [["NBA", T("basketball league", "basketliga", "liga de basquetbol"), 1946, null], ["Babe Ruth", T("baseball player", "basebollspelare", "beisbolista"), 1895, 1948]],
      [[T("Formula 1", "Formel 1", "La Fórmula 1"), T("world championship", "världsmästerskap", "campeonato mundial"), 1950, null], ["Henry Ford", T("car maker", "biltillverkare", "fabricante de coches"), 1863, 1947]],
    ], T("Tolstoy, who wrote War and Peace, was alive for the first eight years of Real Madrid. Henry Ford raced cars himself but never saw Formula 1.", "Tolstoj, som skrev Krig och fred, levde under Real Madrids första åtta år. Henry Ford körde själv bilrace men fick aldrig se Formel 1.", "Tolstói, autor de Guerra y paz, vivió los primeros ocho años del Real Madrid. Henry Ford corrió en autos, pero nunca vio la Fórmula 1.")),
    exist("buildings", "culture", [
      [[T("The Eiffel Tower", "Eiffeltornet", "La Torre Eiffel"), "Paris", 1889, null], ["Victor Hugo", R.writer, 1802, 1885]],
      [["Big Ben", T("London", "London", "Londres"), 1859, null], P.dickens],
      [[T("The Statue of Liberty", "Frihetsgudinnan", "La Estatua de la Libertad"), "New York", 1886, null], P.darwin],
      [[T("The Colosseum", "Colosseum", "El Coliseo"), T("Rome", "Rom", "Roma"), 80, null], P.cleopatra],
      [["Taj Mahal", T("India", "Indien", "India"), 1653, null, true], P.rembrandt],
    ], T("Cleopatra visited Rome, but more than a hundred years before the Colosseum. Victor Hugo wrote about Notre-Dame and never saw the Eiffel Tower.", "Kleopatra besökte Rom, men mer än hundra år före Colosseum. Victor Hugo skrev om Notre-Dame och såg aldrig Eiffeltornet.", "Cleopatra visitó Roma, pero más de cien años antes del Coliseo. Victor Hugo escribió sobre Notre-Dame y nunca vio la Torre Eiffel.")),
    met("leaders", "history", [
      [[T("Mahatma Gandhi", "Mahatma Gandhi", "Mahatma Gandhi"), X.independence, 1869, 1948], P.tolstoy],
      [P.marx, [T("Vladimir Lenin", "Vladimir Lenin", "Vladímir Lenin"), T("Russian revolutionary", "rysk revolutionär", "revolucionario ruso"), 1870, 1924]],
      [P.lincoln, [T("Mahatma Gandhi", "Mahatma Gandhi", "Mahatma Gandhi"), X.independence, 1869, 1948]],
      [["Simón Bolívar", T("freed South America from Spain", "befriade Sydamerika från Spanien", "libertador de Sudamérica"), 1783, 1830], P.juarez],
      [["Rasputin", T("Russian mystic", "rysk mystiker", "místico ruso"), 1869, 1916], [T("Catherine the Great", "Katarina den stora", "Catalina la Grande"), T("empress of Russia", "kejsarinna av Ryssland", "emperatriz de Rusia"), 1729, 1796]],
    ], T("Gandhi and Tolstoy wrote letters to each other in 1909 and 1910. Lenin was 12 when Marx died.", "Gandhi och Tolstoj skrev brev till varandra 1909 och 1910. Lenin var 12 när Marx dog.", "Gandhi y Tolstói se escribieron cartas en 1909 y 1910. Lenin tenía 12 años cuando murió Marx.")),
    met("writers", "culture", [
      [["Jane Austen", T("writer", "författare", "escritora"), 1775, 1817], P.dickens],
      [["Miguel de Cervantes", T("wrote Don Quixote", "skrev Don Quijote", "autor de Don Quijote"), 1547, 1616], P.shakespeare],
      [[T("Dante Alighieri", "Dante Alighieri", "Dante Alighieri"), T("Italian poet", "italiensk poet", "poeta italiano"), 1265, 1321], ["Geoffrey Chaucer", T("English poet", "engelsk poet", "poeta inglés"), 1343, 1400, true]],
      [["Edgar Allan Poe", T("horror writer", "skräckförfattare", "autor de terror"), 1809, 1849], P.doyle],
      [["Hans Christian Andersen", T("fairy-tale writer", "sagoförfattare", "autor de cuentos"), 1805, 1875], ["Selma Lagerlöf", T("Swedish writer", "svensk författare", "escritora sueca"), 1858, 1940]],
    ], T("Cervantes and Shakespeare died within days of each other in April 1616. Dickens was five when Jane Austen died.", "Cervantes och Shakespeare dog med bara några dagars mellanrum i april 1616. Dickens var fem när Jane Austen dog.", "Cervantes y Shakespeare murieron con pocos días de diferencia en abril de 1616. Dickens tenía cinco años cuando murió Jane Austen.")),
    met("science-2", "science", [
      [P.archimedes, [T("Aristotle", "Aristoteles", "Aristóteles"), X.philosopher, -384, -322]],
      [["Ada Lovelace", T("programming pioneer", "programmeringspionjär", "pionera de la programación"), 1815, 1852], P.curie],
      [["Louis Pasteur", T("chemist", "kemist", "químico"), 1822, 1895], P.curie],
      [["Thomas Edison", T("inventor", "uppfinnare", "inventor"), 1847, 1931], P.einstein],
      [["Robert Oppenheimer", T("led the making of the atomic bomb", "ledde arbetet med atombomben", "dirigió la creación de la bomba atómica"), 1904, 1967], P.hawking],
    ], T("Marie Curie was living in Paris when Pasteur died in 1895. Ada Lovelace wrote about a computer program about a hundred years before there were electronic computers.", "Marie Curie bodde i Paris när Pasteur dog 1895. Ada Lovelace beskrev ett datorprogram ungefär hundra år innan det fanns elektroniska datorer.", "Marie Curie vivía en París cuando murió Pasteur en 1895. Ada Lovelace describió un programa unos cien años antes de que hubiera computadoras electrónicas.")),
    met("ancient", "history", [
      [P.socrates, [T("Plato", "Platon", "Platón"), X.philosopher, -427, -347, true]],
      [[T("Confucius", "Konfucius", "Confucio"), T("Chinese philosopher", "kinesisk filosof", "filósofo chino"), -551, -479], P.socrates],
      [[T("Tutankhamun", "Tutankhamon", "Tutankamón"), X.pharaoh, -1341, -1323, true], [T("Ramesses II", "Ramses II", "Ramsés II"), X.pharaoh, -1303, -1213, true]],
      [[T("Hannibal", "Hannibal", "Aníbal"), T("general from Carthage", "fältherre från Karthago", "general de Cartago"), -247, -183, true], P.archimedes],
      [[T("Charlemagne", "Karl den store", "Carlomagno"), T("Frankish emperor", "frankisk kejsare", "emperador franco"), 748, 814, true], [T("Harun al-Rashid", "Harun al-Rashid", "Harún al-Rashid"), T("caliph in Baghdad", "kalif i Bagdad", "califa en Bagdad"), 766, 809, true]],
    ], T("Plato was Socrates' pupil. Harun al-Rashid, the caliph in One Thousand and One Nights, sent Charlemagne an elephant.", "Platon var elev till Sokrates. Harun al-Rashid, kalifen i Tusen och en natt, skickade en elefant till Karl den store.", "Platón fue alumno de Sócrates. Harún al-Rashid, el califa de Las mil y una noches, le envió un elefante a Carlomagno.")),
  );
})();
