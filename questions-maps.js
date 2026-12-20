/*
 * Map questions. Three types:
 *   mapname  – numbered pins (`pins: [{ lat, lon, label, country? }]`); players
 *              write the name for each number. `country` also colours that country.
 *   mapplace – the same pins get letters, the names get numbers; players match them.
 *   mapcolor – `highlight` lists countries to colour (Natural Earth 1:110m names,
 *              e.g. "Dem. Rep. Congo", "eSwatini"); `items` are options, one `odd: true`.
 * `view: [lonMin, latMin, lonMax, latMax]` picks the part of the world to show.
 * Very small countries (Malta, Singapore, Monaco…) are not in the map data.
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const WORLD = [-170, -57, 180, 80];
  const NAME_CITIES = T("Name the pinned cities", "Vilka städer är markerade?", "¿Qué ciudades están marcadas?");
  const NAME_COUNTRIES = T("Name the coloured countries", "Vilka länder är färgade?", "¿Qué países están coloreados?");
  const PLACE_CITIES = T("Which pin is which city?", "Vilken nål är vilken stad?", "¿Qué punto es cada ciudad?");
  const IN_COMMON = T("What do the coloured countries have in common?", "Vad har de färgade länderna gemensamt?", "¿Qué tienen en común los países coloreados?");

  window.QUESTIONS.push(
    // ───────────── NAME THE PINS ─────────────
    {
      id: "map-name-eu-capitals-2",
      cat: "maps",
      type: "mapname",
      points: 2,
      level: 3,
      prompt: T("Name the pinned capitals", "Vilka huvudstäder är markerade?", "¿Qué capitales están marcadas?"),
      view: [-5, 38, 34, 62],
      pins: [
        { lat: 48.15, lon: 17.11, label: T("Bratislava", "Bratislava", "Bratislava") },
        { lat: 46.05, lon: 14.51, label: T("Ljubljana", "Ljubljana", "Liubliana") },
        { lat: 54.69, lon: 25.28, label: T("Vilnius", "Vilnius", "Vilna") },
        { lat: 59.44, lon: 24.75, label: T("Tallinn", "Tallinn", "Tallin") },
        { lat: 41.99, lon: 21.43, label: T("Skopje", "Skopje", "Skopie") },
      ],
      note: T("Score tip: half points for three or four right.", "Poängtips: halv pott för tre eller fyra rätt.", "Puntuación: medio punto con tres o cuatro aciertos."),
    },
    {
      id: "map-name-africa",
      cat: "maps",
      type: "mapname",
      points: 2,
      prompt: NAME_COUNTRIES,
      view: [-20, -36, 53, 38],
      pins: [
        { lat: 9.1, lon: 8.7, label: T("Nigeria", "Nigeria", "Nigeria"), country: "Nigeria" },
        { lat: 0.2, lon: 37.9, label: T("Kenya", "Kenya", "Kenia"), country: "Kenya" },
        { lat: -13.5, lon: 27.8, label: T("Zambia", "Zambia", "Zambia"), country: "Zambia" },
        { lat: 17.4, lon: -3.5, label: T("Mali", "Mali", "Malí"), country: "Mali" },
        { lat: -12.3, lon: 17.5, label: T("Angola", "Angola", "Angola"), country: "Angola" },
      ],
    },
    {
      id: "map-name-south-america",
      cat: "maps",
      type: "mapname",
      points: 2,
      prompt: NAME_COUNTRIES,
      view: [-85, -56, -33, 13],
      pins: [
        { lat: -16.5, lon: -64.5, label: T("Bolivia", "Bolivia", "Bolivia"), country: "Bolivia" },
        { lat: -23.4, lon: -58.4, label: T("Paraguay", "Paraguay", "Paraguay"), country: "Paraguay" },
        { lat: -32.8, lon: -56.0, label: T("Uruguay", "Uruguay", "Uruguay"), country: "Uruguay" },
        { lat: -1.5, lon: -78.4, label: T("Ecuador", "Ecuador", "Ecuador"), country: "Ecuador" },
        { lat: 7.1, lon: -66.2, label: T("Venezuela", "Venezuela", "Venezuela"), country: "Venezuela" },
      ],
    },
    {
      id: "map-name-asia",
      cat: "maps",
      type: "mapname",
      points: 2,
      prompt: NAME_COUNTRIES,
      view: [55, -10, 150, 55],
      pins: [
        { lat: 46.9, lon: 103.8, label: T("Mongolia", "Mongoliet", "Mongolia"), country: "Mongolia" },
        { lat: 21.9, lon: 95.9, label: T("Myanmar", "Myanmar", "Birmania (Myanmar)"), country: "Myanmar" },
        { lat: 12.9, lon: 121.8, label: T("Philippines", "Filippinerna", "Filipinas"), country: "Philippines" },
        { lat: 48.0, lon: 67.0, label: T("Kazakhstan", "Kazakstan", "Kazajistán"), country: "Kazakhstan" },
        { lat: 14.1, lon: 108.3, label: T("Vietnam", "Vietnam", "Vietnam"), country: "Vietnam" },
      ],
    },
    {
      id: "map-name-mexico",
      cat: "maps",
      type: "mapname",
      prompt: NAME_CITIES,
      view: [-118, 14, -86, 33],
      pins: [
        { lat: 32.51, lon: -117.04, label: "Tijuana" },
        { lat: 16.85, lon: -99.88, label: "Acapulco" },
        { lat: 19.17, lon: -96.13, label: "Veracruz" },
        { lat: 20.97, lon: -89.62, label: "Mérida" },
      ],
    },
    {
      id: "map-name-sweden",
      cat: "maps",
      type: "mapname",
      prompt: NAME_CITIES,
      view: [8, 55, 27, 69.5],
      pins: [
        { lat: 57.71, lon: 11.97, label: T("Gothenburg", "Göteborg", "Gotemburgo") },
        { lat: 55.6, lon: 13.0, label: "Malmö" },
        { lat: 67.86, lon: 20.23, label: "Kiruna" },
        { lat: 59.86, lon: 17.64, label: "Uppsala" },
        { lat: 57.64, lon: 18.3, label: "Visby" },
      ],
    },

    // ───────────── PLACE ON THE MAP ─────────────
    {
      id: "map-place-central-europe",
      cat: "maps",
      type: "mapplace",
      points: 2,
      prompt: T("Which pin is which capital?", "Vilken nål är vilken huvudstad?", "¿Qué punto es cada capital?"),
      view: [8, 38, 32, 54],
      pins: [
        { lat: 50.08, lon: 14.44, label: T("Prague", "Prag", "Praga") },
        { lat: 47.5, lon: 19.04, label: "Budapest" },
        { lat: 44.43, lon: 26.1, label: T("Bucharest", "Bukarest", "Bucarest") },
        { lat: 44.79, lon: 20.45, label: T("Belgrade", "Belgrad", "Belgrado") },
        { lat: 42.7, lon: 23.32, label: "Sofia" },
        { lat: 48.21, lon: 16.37, label: T("Vienna", "Wien", "Viena") },
      ],
    },
    {
      id: "map-place-usa",
      cat: "maps",
      type: "mapplace",
      prompt: PLACE_CITIES,
      view: [-127, 24, -66, 50],
      pins: [
        { lat: 41.88, lon: -87.63, label: "Chicago" },
        { lat: 39.74, lon: -104.99, label: "Denver" },
        { lat: 25.76, lon: -80.19, label: "Miami" },
        { lat: 47.61, lon: -122.33, label: "Seattle" },
        { lat: 29.76, lon: -95.37, label: "Houston" },
        { lat: 36.17, lon: -115.14, label: "Las Vegas" },
      ],
    },
    {
      id: "map-place-f1",
      cat: "f1",
      type: "mapplace",
      points: 2,
      prompt: T("Which pin is which F1 circuit?", "Vilken nål är vilken F1-bana?", "¿Qué punto es cada circuito de F1?"),
      view: [-130, -50, 160, 62],
      pins: [
        { lat: 52.07, lon: -1.02, label: "Silverstone" },
        { lat: -23.7, lon: -46.7, label: "Interlagos" },
        { lat: 34.84, lon: 136.54, label: "Suzuka" },
        { lat: 19.4, lon: -99.09, label: "Autódromo Hermanos Rodríguez" },
        { lat: -37.85, lon: 144.97, label: "Albert Park" },
        { lat: 45.5, lon: -73.53, label: "Circuit Gilles Villeneuve" },
        { lat: 1.29, lon: 103.86, label: "Marina Bay" },
      ],
    },
    {
      id: "map-place-mexico",
      cat: "maps",
      type: "mapplace",
      prompt: PLACE_CITIES,
      view: [-118, 14, -86, 33],
      pins: [
        { lat: 20.67, lon: -103.35, label: "Guadalajara" },
        { lat: 25.69, lon: -100.32, label: "Monterrey" },
        { lat: 21.16, lon: -86.85, label: "Cancún" },
        { lat: 17.07, lon: -96.72, label: "Oaxaca" },
        { lat: 28.63, lon: -106.07, label: "Chihuahua" },
        { lat: 19.43, lon: -99.13, label: T("Mexico City", "Mexico City", "Ciudad de México") },
      ],
    },
    {
      id: "map-place-asia",
      cat: "maps",
      type: "mapplace",
      prompt: T("Which pin is which capital?", "Vilken nål är vilken huvudstad?", "¿Qué punto es cada capital?"),
      view: [90, -12, 145, 45],
      pins: [
        { lat: 35.68, lon: 139.69, label: T("Tokyo", "Tokyo", "Tokio") },
        { lat: 37.57, lon: 126.98, label: T("Seoul", "Seoul", "Seúl") },
        { lat: 13.76, lon: 100.5, label: "Bangkok" },
        { lat: 14.6, lon: 120.98, label: T("Manila", "Manila", "Manila") },
        { lat: 21.03, lon: 105.85, label: "Hanoi" },
        { lat: -6.21, lon: 106.85, label: T("Jakarta", "Jakarta", "Yakarta") },
      ],
    },
    {
      id: "map-place-wonders",
      cat: "history",
      type: "mapplace",
      points: 2,
      prompt: T("Place the New Seven Wonders of the World", "Placera världens sju nya underverk", "Ubica las nuevas siete maravillas del mundo"),
      view: WORLD,
      pins: [
        { lat: -13.16, lon: -72.55, label: "Machu Picchu" },
        { lat: 20.68, lon: -88.57, label: "Chichén Itzá" },
        { lat: 27.18, lon: 78.04, label: "Taj Mahal" },
        { lat: 40.36, lon: 116.02, label: T("The Great Wall", "Kinesiska muren", "La Gran Muralla") },
        { lat: 41.89, lon: 12.49, label: T("The Colosseum", "Colosseum", "El Coliseo") },
        { lat: 30.33, lon: 35.44, label: "Petra" },
        { lat: -22.95, lon: -43.21, label: T("Christ the Redeemer", "Kristusstatyn i Rio", "Cristo Redentor") },
      ],
    },

    // ───────────── WHAT DO THE COLOURS MEAN ─────────────
    {
      id: "map-color-left",
      cat: "maps",
      type: "mapcolor",
      prompt: IN_COMMON,
      view: WORLD,
      highlight: ["United Kingdom", "Ireland", "Japan", "India", "Australia", "New Zealand", "South Africa", "Indonesia", "Thailand", "Malaysia", "Kenya", "Tanzania", "Uganda", "Zambia", "Zimbabwe", "Mozambique", "Botswana", "Namibia", "Pakistan", "Bangladesh", "Sri Lanka", "Guyana", "Suriname", "Nepal", "Bhutan", "Malawi", "Lesotho", "eSwatini", "Papua New Guinea", "Jamaica", "Trinidad and Tobago", "Timor-Leste", "Brunei", "Cyprus", "N. Cyprus", "Bahamas", "Solomon Is.", "Fiji"],
      items: [
        { label: T("They drive on the left", "De kör på vänster sida", "Manejan por la izquierda"), odd: true },
        { label: T("They were all British colonies", "De var alla brittiska kolonier", "Todos fueron colonias británicas") },
        { label: T("They are all monarchies", "De är alla monarkier", "Todos son monarquías") },
        { label: T("English is an official language", "Engelska är officiellt språk", "El inglés es idioma oficial") },
      ],
      note: T("Japan, Thailand and Indonesia were never British – and the USA and Canada were, but drive on the right.", "Japan, Thailand och Indonesien var aldrig brittiska – och USA och Kanada var det, men kör på höger sida.", "Japón, Tailandia e Indonesia nunca fueron británicos; EE. UU. y Canadá sí, pero manejan por la derecha."),
    },
    {
      id: "map-color-spanish",
      cat: "maps",
      type: "mapcolor",
      prompt: IN_COMMON,
      view: [-120, -57, 30, 60],
      highlight: ["Mexico", "Guatemala", "Honduras", "El Salvador", "Nicaragua", "Costa Rica", "Panama", "Cuba", "Dominican Rep.", "Puerto Rico", "Colombia", "Venezuela", "Ecuador", "Peru", "Bolivia", "Chile", "Argentina", "Paraguay", "Uruguay", "Spain", "Eq. Guinea"],
      items: [
        { label: T("Spanish is an official language", "Spanska är officiellt språk", "El español es idioma oficial"), odd: true },
        { label: T("They use the peso", "De använder peso", "Usan el peso") },
        { label: T("Catholic majority", "Katolsk majoritet", "Mayoría católica") },
        { label: T("They all have a coastline on the Pacific", "Alla har kust mot Stilla havet", "Todos tienen costa en el Pacífico") },
      ],
      note: T("The small one in Africa is Equatorial Guinea, a Spanish colony until 1968.", "Den lilla i Afrika är Ekvatorialguinea, spansk koloni fram till 1968.", "El pequeño de África es Guinea Ecuatorial, colonia española hasta 1968."),
    },
    {
      id: "map-color-monarchies",
      cat: "maps",
      type: "mapcolor",
      prompt: IN_COMMON,
      view: WORLD,
      highlight: ["United Kingdom", "Spain", "Sweden", "Norway", "Denmark", "Greenland", "Netherlands", "Belgium", "Luxembourg", "Japan", "Thailand", "Saudi Arabia", "Morocco", "Jordan", "Cambodia", "Bhutan", "Malaysia", "Brunei", "Oman", "Qatar", "Kuwait", "United Arab Emirates", "eSwatini", "Lesotho", "Canada", "Australia", "New Zealand", "Papua New Guinea", "Jamaica", "Bahamas", "Belize", "Solomon Is."],
      items: [
        { label: T("They have a king, queen, emperor, sultan or emir", "De har en kung, drottning, kejsare, sultan eller emir", "Tienen rey, reina, emperador, sultán o emir"), odd: true },
        { label: T("They drive on the left", "De kör på vänster sida", "Manejan por la izquierda") },
        { label: T("They were never colonised", "De har aldrig koloniserats", "Nunca fueron colonizados") },
        { label: T("They are members of NATO", "De är med i Nato", "Son miembros de la OTAN") },
      ],
      note: T("Canada, Australia and others count because King Charles III is their head of state. Greenland is part of the Danish realm.", "Kanada, Australien med flera räknas eftersom kung Charles III är deras statschef. Grönland hör till det danska riket.", "Canadá, Australia y otros cuentan porque el rey Carlos III es su jefe de Estado. Groenlandia forma parte del reino danés."),
    },
    {
      id: "map-color-equator",
      cat: "maps",
      type: "mapcolor",
      prompt: IN_COMMON,
      view: WORLD,
      highlight: ["Ecuador", "Colombia", "Brazil", "Gabon", "Congo", "Dem. Rep. Congo", "Uganda", "Kenya", "Somalia", "Indonesia"],
      items: [
        { label: T("The equator runs through them", "Ekvatorn går genom dem", "El ecuador los atraviesa"), odd: true },
        { label: T("They have rainforest", "De har regnskog", "Tienen selva tropical") },
        { label: T("Portuguese is spoken there", "Där talas portugisiska", "Allí se habla portugués") },
        { label: T("They have the world's highest average temperatures", "De har världens högsta medeltemperaturer", "Tienen las temperaturas medias más altas del mundo") },
      ],
    },
    {
      id: "map-color-worldcup",
      cat: "maps",
      type: "mapcolor",
      points: 2,
      prompt: IN_COMMON,
      view: WORLD,
      highlight: ["Uruguay", "Italy", "France", "Brazil", "Switzerland", "Sweden", "Chile", "United Kingdom", "Mexico", "Germany", "Argentina", "Spain", "United States of America", "South Korea", "Japan", "South Africa", "Russia", "Qatar", "Canada"],
      items: [
        { label: T("They have hosted the men's football World Cup", "De har arrangerat herrarnas fotbolls-VM", "Han sido sede del Mundial de fútbol masculino"), odd: true },
        { label: T("They have won the men's football World Cup", "De har vunnit herrarnas fotbolls-VM", "Han ganado el Mundial de fútbol masculino") },
        { label: T("They have hosted the Summer Olympics", "De har arrangerat sommar-OS", "Han sido sede de los Juegos Olímpicos de verano") },
        { label: T("They are members of the G20", "De är med i G20", "Son miembros del G20") },
      ],
      note: T("Sweden hosted in 1958 and reached the final. Mexico is the only country to host three times (1970, 1986, 2026).", "Sverige var värd 1958 och gick till final. Mexiko är enda landet som varit värd tre gånger (1970, 1986, 2026).", "Suecia fue sede en 1958 y llegó a la final. México es el único país que ha sido sede tres veces (1970, 1986, 2026)."),
    },
    {
      id: "map-color-landlocked",
      cat: "maps",
      type: "mapcolor",
      prompt: IN_COMMON,
      view: WORLD,
      highlight: ["Bolivia", "Paraguay", "Switzerland", "Austria", "Czechia", "Slovakia", "Hungary", "Serbia", "Macedonia", "Kosovo", "Belarus", "Moldova", "Luxembourg", "Mongolia", "Kazakhstan", "Uzbekistan", "Turkmenistan", "Kyrgyzstan", "Tajikistan", "Afghanistan", "Nepal", "Bhutan", "Laos", "Mali", "Niger", "Chad", "Burkina Faso", "Central African Rep.", "S. Sudan", "Ethiopia", "Uganda", "Rwanda", "Burundi", "Zambia", "Malawi", "Zimbabwe", "Botswana", "Lesotho", "eSwatini", "Azerbaijan", "Armenia"],
      items: [
        { label: T("They have no coastline", "De saknar kust", "No tienen costa"), odd: true },
        { label: T("They have fewer than 20 million people", "De har färre än 20 miljoner invånare", "Tienen menos de 20 millones de habitantes") },
        { label: T("They were never colonised", "De har aldrig koloniserats", "Nunca fueron colonizados") },
        { label: T("They are mostly mountains", "De består mest av berg", "Son sobre todo montañosos") },
      ],
      note: T("The Caspian Sea is a lake, so Kazakhstan, Turkmenistan and Azerbaijan count as landlocked.", "Kaspiska havet är en sjö, så Kazakstan, Turkmenistan och Azerbajdzjan räknas som kustlösa.", "El mar Caspio es un lago, así que Kazajistán, Turkmenistán y Azerbaiyán cuentan como países sin litoral."),
    },
    {
      id: "map-color-euro",
      cat: "maps",
      type: "mapcolor",
      prompt: IN_COMMON,
      view: [-25, 34, 45, 71],
      highlight: ["Austria", "Belgium", "Croatia", "Cyprus", "Estonia", "Finland", "France", "Germany", "Greece", "Ireland", "Italy", "Latvia", "Lithuania", "Luxembourg", "Netherlands", "Portugal", "Slovakia", "Slovenia", "Spain", "Bulgaria", "Montenegro", "Kosovo"],
      items: [
        { label: T("They pay with euros", "De betalar med euro", "Pagan con euros"), odd: true },
        { label: T("They are EU members", "De är med i EU", "Son miembros de la UE") },
        { label: T("They are in NATO", "De är med i Nato", "Están en la OTAN") },
        { label: T("They drive on the right", "De kör på höger sida", "Manejan por la derecha") },
      ],
      note: T("Sweden, Denmark and Poland are in the EU but kept their own money. Montenegro and Kosovo use the euro without being EU members, and Bulgaria switched in 2026.", "Sverige, Danmark och Polen är med i EU men har kvar sina egna valutor. Montenegro och Kosovo använder euro utan att vara med i EU, och Bulgarien bytte 2026.", "Suecia, Dinamarca y Polonia están en la UE pero conservan su moneda. Montenegro y Kosovo usan el euro sin ser de la UE, y Bulgaria lo adoptó en 2026."),
    },
    {
      id: "map-color-france",
      cat: "maps",
      type: "mapcolor",
      prompt: T("These were all once ruled by the same European country. Which?", "Alla dessa styrdes en gång av samma europeiska land. Vilket?", "Todos estos fueron gobernados por el mismo país europeo. ¿Cuál?"),
      view: [-90, -30, 115, 52],
      highlight: ["Morocco", "Algeria", "Tunisia", "Mauritania", "Senegal", "Mali", "Guinea", "Côte d'Ivoire", "Burkina Faso", "Niger", "Benin", "Togo", "Chad", "Central African Rep.", "Congo", "Gabon", "Cameroon", "Madagascar", "Djibouti", "Vietnam", "Laos", "Cambodia", "Haiti", "Syria", "Lebanon"],
      items: [
        { label: T("France", "Frankrike", "Francia"), odd: true, emoji: "🇫🇷" },
        { label: T("Belgium", "Belgien", "Bélgica"), emoji: "🇧🇪" },
        { label: T("Portugal", "Portugal", "Portugal"), emoji: "🇵🇹" },
        { label: T("Italy", "Italien", "Italia"), emoji: "🇮🇹" },
      ],
      note: T("French is still widely spoken in most of them.", "Franska talas fortfarande mycket i de flesta av dem.", "El francés todavía se habla mucho en la mayoría de ellos."),
    }
  );
})();
