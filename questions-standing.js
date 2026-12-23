/*
 * Last team standing (type "standing"): ten items with their answers covered. Teams take turns to pick
 * an item and say its answer, the host taps the item to uncover it, and a wrong answer knocks the team out.
 *
 *   kind: "rank"   items are listed here in the right order, first place first: [label, show]
 *   kind: "yesno"  items are [label, true or false, show]
 *
 * `show` is what the answer screen adds beside the item. The game shuffles the items.
 * Facts as of December 2026; rankings that move say their year in the question.
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  // A plain string is the same in all languages, but Swedish and Spanish write decimals with a comma.
  const same = (s) => (typeof s === "string" ? T(s, s.replace(/(\d)\.(\d)/g, "$1,$2"), s.replace(/(\d)\.(\d)/g, "$1,$2")) : s);
  const base = (cat, id, kind, prompt, items, note) => ({ id: `stand-${id}`, cat, type: "standing", kind, points: 3, level: 2, prompt, items, note });
  const rank = (cat, id, prompt, items, note) => base(cat, id, "rank", prompt, items.map(([label, show], i) => ({ label: same(label), place: i + 1, show: same(show) })), note);
  const yesno = (cat, id, prompt, items, note) => base(cat, id, "yesno", prompt, items.map(([label, yes, show]) => ({ label: same(label), yes, show: same(show) })), note);
  const C = {
    argentina: "Argentina", india: T("India", "Indien", "India"), sweden: T("Sweden", "Sverige", "Suecia"), spain: T("Spain", "Spanien", "España"),
    mexico: T("Mexico", "Mexiko", "México"), brazil: T("Brazil", "Brasilien", "Brasil"), usa: T("USA", "USA", "Estados Unidos"), japan: T("Japan", "Japan", "Japón"),
    germany: T("Germany", "Tyskland", "Alemania"), france: T("France", "Frankrike", "Francia"), norway: T("Norway", "Norge", "Noruega"),
  };
  const year = (y) => String(y);
  const mkm = (en) => T(`${en} M km²`, `${en.replace(".", ",")} milj. km²`, `${en.replace(".", ",")} mill. km²`);
  const mil = (en) => T(`${en} million`, `${en.replace(".", ",")} miljoner`, `${en.replace(".", ",")} millones`);

  window.QUESTIONS.push(
    // ───────── Ranking: say the place, 1 to 10 ─────────
    rank("geo", "area", T("Rank these countries by area, 1 is the biggest", "Rangordna länderna efter yta, 1 är störst", "Ordena estos países por superficie, el 1 es el más grande"), [
      [T("Russia", "Ryssland", "Rusia"), mkm("17.1")], [T("Canada", "Kanada", "Canadá"), mkm("10.0")], [T("China", "Kina", "China"), mkm("9.6")], [C.brazil, mkm("8.5")],
      [T("Australia", "Australien", "Australia"), mkm("7.7")], [C.india, mkm("3.3")], [C.argentina, mkm("2.8")], [C.mexico, mkm("2.0")], [C.spain, mkm("0.51")], [C.sweden, mkm("0.45")],
    ]),
    rank("geo", "people", T("Rank these countries by population in 2025, 1 has the most people", "Rangordna länderna efter folkmängd 2025, 1 har flest invånare", "Ordena estos países por población en 2025, el 1 tiene más habitantes"), [
      [C.india, mil("1 464")], [C.usa, mil("347")], [T("Indonesia", "Indonesien", "Indonesia"), mil("286")], [C.brazil, mil("213")], [C.mexico, mil("132")],
      [C.japan, mil("123")], [C.germany, mil("84")], [C.spain, mil("48")], [C.sweden, mil("10.7")], [T("Iceland", "Island", "Islandia"), mil("0.4")],
    ]),
    rank("geo", "north", T("Rank these cities from north to south, 1 is furthest north", "Rangordna städerna från norr till söder, 1 ligger längst norrut", "Ordena estas ciudades de norte a sur, la 1 es la más al norte"), [
      ["Reykjavik", "64° N"], ["Stockholm", "59° N"], [T("Edinburgh", "Edinburgh", "Edimburgo"), "56° N"], [T("Berlin", "Berlin", "Berlín"), "52.5° N"], [T("Paris", "Paris", "París"), "49° N"],
      [T("New York", "New York", "Nueva York"), "41° N"], [T("Tokyo", "Tokyo", "Tokio"), "36° N"], [T("Cairo", "Kairo", "El Cairo"), "30° N"], [T("Mexico City", "Mexico City", "Ciudad de México"), "19° N"], [T("Singapore", "Singapore", "Singapur"), "1° N"],
    ]),
    rank("geo", "from-stockholm", T("How far is it from Stockholm in a straight line? 1 is the closest", "Hur långt är det från Stockholm fågelvägen? 1 är närmast", "¿A qué distancia está de Estocolmo en línea recta? El 1 es el más cercano"), [
      [T("Helsinki", "Helsingfors", "Helsinki"), "≈ 400 km"], [T("Copenhagen", "Köpenhamn", "Copenhague"), "≈ 520 km"], [T("Berlin", "Berlin", "Berlín"), "≈ 810 km"], [T("London", "London", "Londres"), "≈ 1 430 km"], [T("Rome", "Rom", "Roma"), "≈ 1 980 km"],
      ["Madrid", "≈ 2 590 km"], [T("Cairo", "Kairo", "El Cairo"), "≈ 3 400 km"], [T("New York", "New York", "Nueva York"), "≈ 6 300 km"], [T("Mexico City", "Mexico City", "Ciudad de México"), "≈ 9 600 km"], [T("Sydney", "Sydney", "Sídney"), "≈ 15 600 km"],
    ]),
    rank("space", "sizes", T("Rank these by size, 1 is the biggest", "Rangordna efter storlek, 1 är störst", "Ordena por tamaño, el 1 es el más grande"), [
      [T("The Sun", "Solen", "El Sol"), "1 390 000 km"], ["Jupiter", "143 000 km"], [T("Saturn", "Saturnus", "Saturno"), "121 000 km"], [T("Uranus", "Uranus", "Urano"), "51 000 km"], [T("Neptune", "Neptunus", "Neptuno"), "49 500 km"],
      [T("The Earth", "Jorden", "La Tierra"), "12 756 km"], [T("Venus", "Venus", "Venus"), "12 104 km"], [T("Mars", "Mars", "Marte"), "6 792 km"], [T("Mercury", "Merkurius", "Mercurio"), "4 879 km"], [T("The Moon", "Månen", "La Luna"), "3 475 km"],
    ], T("The figures are the width across the middle.", "Siffrorna är bredden tvärs igenom på mitten.", "Las cifras son el diámetro en el ecuador.")),
    rank("nature", "pregnant", T("How long are they pregnant? 1 is the longest", "Hur länge är de dräktiga? 1 är längst", "¿Cuánto dura el embarazo? El 1 es el más largo"), [
      [T("Elephant", "Elefant", "Elefante"), T("≈ 22 months", "≈ 22 månader", "≈ 22 meses")], [T("Giraffe", "Giraff", "Jirafa"), T("≈ 15 months", "≈ 15 månader", "≈ 15 meses")], [T("Horse", "Häst", "Caballo"), T("≈ 11 months", "≈ 11 månader", "≈ 11 meses")],
      [T("Human", "Människa", "Ser humano"), T("≈ 9 months", "≈ 9 månader", "≈ 9 meses")], [T("Chimpanzee", "Schimpans", "Chimpancé"), T("≈ 7.5 months", "≈ 7,5 månader", "≈ 7,5 meses")], [T("Sheep", "Får", "Oveja"), T("≈ 5 months", "≈ 5 månader", "≈ 5 meses")],
      [T("Lion", "Lejon", "León"), T("≈ 110 days", "≈ 110 dagar", "≈ 110 días")], [T("Dog", "Hund", "Perro"), T("≈ 63 days", "≈ 63 dagar", "≈ 63 días")], [T("Rabbit", "Kanin", "Conejo"), T("≈ 31 days", "≈ 31 dagar", "≈ 31 días")], [T("Mouse", "Mus", "Ratón"), T("≈ 20 days", "≈ 20 dagar", "≈ 20 días")],
    ]),
    rank("nature", "weight", T("Rank by the weight of a typical adult male, 1 is the heaviest", "Rangordna efter vad en vanlig vuxen hane väger, 1 är tyngst", "Ordena por el peso de un macho adulto típico, el 1 es el más pesado"), [
      [T("Blue whale", "Blåval", "Ballena azul"), "≈ 120 000 kg"], [T("African elephant", "Afrikansk elefant", "Elefante africano"), "≈ 6 000 kg"], [T("White rhino", "Vit noshörning", "Rinoceronte blanco"), "≈ 2 200 kg"], [T("Giraffe", "Giraff", "Jirafa"), "≈ 1 200 kg"], [T("Riding horse", "Ridhäst", "Caballo de montar"), "≈ 500 kg"],
      [T("Lion", "Lejon", "León"), "≈ 190 kg"], [T("Wolf", "Varg", "Lobo"), "≈ 40 kg"], [T("Beaver", "Bäver", "Castor"), "≈ 20 kg"], [T("House cat", "Huskatt", "Gato doméstico"), "≈ 4.5 kg"], [T("Hedgehog", "Igelkott", "Erizo"), "≈ 0.9 kg"],
    ]),
    rank("science", "hot", T("Rank these by temperature, 1 is the hottest", "Rangordna efter temperatur, 1 är varmast", "Ordena por temperatura, el 1 es lo más caliente"), [
      [T("The surface of the Sun", "Solens yta", "La superficie del Sol"), "≈ 5 500 °C"], [T("Iron melts", "Järn smälter", "El hierro se funde"), "1 538 °C"], [T("Gold melts", "Guld smälter", "El oro se funde"), "1 064 °C"], [T("A wood-fired pizza oven", "En vedeldad pizzaugn", "Un horno de leña para pizza"), "≈ 450 °C"],
      [T("Water boils", "Vatten kokar", "El agua hierve"), "100 °C"], [T("A Swedish sauna", "En svensk bastu", "Una sauna sueca"), "≈ 80 °C"], [T("The hottest day ever measured", "Den varmaste dagen som uppmätts", "El día más caluroso medido"), "56.7 °C"], [T("The human body", "Människokroppen", "El cuerpo humano"), "≈ 37 °C"],
      [T("A home freezer", "En vanlig frys", "Un congelador de casa"), "≈ −18 °C"], [T("Dry ice", "Kolsyreis", "Hielo seco"), "≈ −78 °C"],
    ]),
    rank("science", "speed", T("Rank by top speed, 1 is the fastest", "Rangordna efter toppfart, 1 är snabbast", "Ordena por velocidad máxima, el 1 es el más rápido"), [
      [T("Light", "Ljuset", "La luz"), T("300 000 km a second", "300 000 km i sekunden", "300 000 km por segundo")], [T("The International Space Station", "Internationella rymdstationen", "La Estación Espacial Internacional"), "≈ 27 600 km/h"], [T("Sound in air", "Ljud i luft", "El sonido en el aire"), "≈ 1 230 km/h"], [T("An airliner", "Ett passagerarplan", "Un avión de pasajeros"), "≈ 900 km/h"], [T("A Japanese bullet train", "Ett japanskt snabbtåg", "Un tren bala japonés"), "320 km/h"],
      [T("A cheetah", "En gepard", "Un guepardo"), "≈ 100 km/h"], ["Usain Bolt", "≈ 44 km/h"], [T("The fastest swimmers", "De snabbaste simmarna", "Los nadadores más rápidos"), "≈ 8 km/h"], [T("Someone walking", "Någon som går", "Alguien caminando"), "≈ 5 km/h"], [T("A garden snail", "En trädgårdssnigel", "Un caracol de jardín"), "≈ 0.05 km/h"],
    ]),
    rank("history", "tall", T("Rank these by height, 1 is the tallest", "Rangordna efter höjd, 1 är högst", "Ordena por altura, el 1 es el más alto"), [
      [T("Burj Khalifa, Dubai", "Burj Khalifa, Dubai", "Burj Khalifa, Dubái"), "828 m"], [T("CN Tower, Toronto", "CN Tower, Toronto", "Torre CN, Toronto"), "553 m"], [T("Empire State Building, with its antenna", "Empire State Building, med antenn", "Empire State, con su antena"), "443 m"], [T("Eiffel Tower", "Eiffeltornet", "Torre Eiffel"), "330 m"], [T("Golden Gate Bridge, its towers", "Golden Gate-bron, tornen", "Puente Golden Gate, sus torres"), "227 m"],
      [T("Turning Torso, Malmö", "Turning Torso, Malmö", "Turning Torso, Malmö"), "190 m"], [T("Great Pyramid of Giza", "Cheopspyramiden", "Gran Pirámide de Guiza"), "≈ 139 m"], [T("Big Ben", "Big Ben", "Big Ben"), "96 m"], [T("Leaning Tower of Pisa", "Lutande tornet i Pisa", "Torre inclinada de Pisa"), "≈ 56 m"], [T("Christ the Redeemer, Rio", "Kristusstatyn, Rio", "Cristo Redentor, Río"), "38 m"],
    ], T("The statue in Rio is measured with its base, but not the mountain.", "Statyn i Rio är mätt med sockeln, men inte berget.", "La estatua de Río se mide con su pedestal, pero sin la montaña.")),
    rank("history", "inventions", T("Which came first? 1 is the oldest", "Vad kom först? 1 är äldst", "¿Qué fue primero? El 1 es el más antiguo"), [
      [T("The wheel", "Hjulet", "La rueda"), T("≈ 3500 BC", "≈ 3500 f.Kr.", "≈ 3500 a. C.")], [T("Paper", "Papper", "El papel"), T("≈ 100 BC", "≈ 100 f.Kr.", "≈ 100 a. C.")], [T("Gutenberg's printing press", "Gutenbergs tryckpress", "La imprenta de Gutenberg"), "≈ 1450"], [T("The telescope", "Teleskopet", "El telescopio"), "1608"], [T("The steam locomotive", "Ångloket", "La locomotora de vapor"), "1804"],
      [T("The telephone", "Telefonen", "El teléfono"), "1876"], [T("The aeroplane", "Flygplanet", "El avión"), "1903"], [T("Television", "Tv:n", "La televisión"), "1926"], [T("The microwave oven", "Mikrovågsugnen", "El microondas"), "1946"], [T("The World Wide Web", "Webben", "La World Wide Web"), "1989"],
    ]),
    rank("history", "votes", T("When could women first vote in national elections? 1 is the earliest", "När fick kvinnor först rösta i nationella val? 1 är tidigast", "¿Dónde pudieron votar antes las mujeres en elecciones nacionales? El 1 es el primero"), [
      [T("New Zealand", "Nya Zeeland", "Nueva Zelanda"), "1893"], ["Finland", "1906"], [C.norway, "1913"], [C.usa, "1920"], [C.sweden, "1921"],
      [C.spain, "1931"], [C.france, "1944"], [C.mexico, "1953"], [T("Switzerland", "Schweiz", "Suiza"), "1971"], [T("Kuwait", "Kuwait", "Kuwait"), "2005"],
    ], T("In some of these countries not all women got the vote at once.", "I några av länderna fick inte alla kvinnor rösta på en gång.", "En algunos de estos países no todas las mujeres pudieron votar a la vez.")),
    rank("history", "companies", T("Which company is oldest? 1 is the oldest", "Vilket företag är äldst? 1 är äldst", "¿Qué empresa es más antigua? La 1 es la más antigua"), [
      ["Husqvarna", "1689"], ["Levi's", "1853"], ["Ericsson", "1876"], ["Nintendo", "1889"], ["Volvo", "1927"], ["LEGO", "1932"], ["IKEA", "1943"], ["Apple", "1976"], ["Google", "1998"], ["Spotify", "2006"],
    ], T("Husqvarna began as a weapons factory, and Nintendo made playing cards.", "Husqvarna började som vapenfabrik, och Nintendo gjorde spelkort.", "Husqvarna empezó como fábrica de armas y Nintendo hacía naipes.")),
    rank("screen", "animated", T("Which Disney or Pixar film came first? 1 is the oldest", "Vilken Disney- eller Pixarfilm kom först? 1 är äldst", "¿Qué película de Disney o Pixar salió primero? La 1 es la más antigua"), [
      [T("Snow White", "Snövit", "Blancanieves"), "1937"], ["Bambi", "1942"], [T("Cinderella", "Askungen", "Cenicienta"), "1950"], [T("The Jungle Book", "Djungelboken", "El libro de la selva"), "1967"], [T("The Little Mermaid", "Den lilla sjöjungfrun", "La sirenita"), "1989"],
      [T("The Lion King", "Lejonkungen", "El rey león"), "1994"], ["Toy Story", "1995"], [T("Finding Nemo", "Hitta Nemo", "Buscando a Nemo"), "2003"], [T("Frozen", "Frost", "Frozen"), "2013"], ["Encanto", "2021"],
    ], T("The original animated films, by the year they opened in the USA.", "De tecknade originalen, efter premiäråret i USA.", "Las versiones animadas originales, por su año de estreno en Estados Unidos.")),
    rank("food", "calories", T("Which has the most calories per 100 grams? 1 has the most", "Vad har flest kalorier per 100 gram? 1 har flest", "¿Qué tiene más calorías por 100 gramos? El 1 tiene más"), [
      [T("Olive oil", "Olivolja", "Aceite de oliva"), "≈ 880 kcal"], [T("Butter", "Smör", "Mantequilla"), "≈ 720 kcal"], [T("Milk chocolate", "Mjölkchoklad", "Chocolate con leche"), "≈ 535 kcal"], [T("Sugar", "Socker", "Azúcar"), "≈ 390 kcal"], [T("White bread", "Vitt bröd", "Pan blanco"), "≈ 265 kcal"],
      [T("Avocado", "Avokado", "Aguacate"), "≈ 160 kcal"], [T("Boiled rice", "Kokt ris", "Arroz cocido"), "≈ 130 kcal"], [T("Banana", "Banan", "Plátano"), "≈ 89 kcal"], [T("Apple", "Äpple", "Manzana"), "≈ 52 kcal"], [T("Cucumber", "Gurka", "Pepino"), "≈ 15 kcal"],
    ]),
    rank("sport", "field", T("How long is it? 1 is the longest", "Hur lång är den? 1 är längst", "¿Cuánto mide de largo? El 1 es el más largo"), [
      [T("A marathon", "Ett maratonlopp", "Un maratón"), "42.2 km"], [T("A half marathon", "Ett halvmaraton", "Un medio maratón"), "21.1 km"], [T("The swim in an Ironman", "Simningen i en Ironman", "La natación de un Ironman"), "3.9 km"], [T("One lap of a running track", "Ett varv på löparbanan", "Una vuelta a la pista de atletismo"), "400 m"], [T("A World Cup football pitch", "En fotbollsplan i VM", "Un campo de fútbol del Mundial"), "105 m"],
      [T("An ice hockey rink", "En ishockeyrink", "Una pista de hockey sobre hielo"), "≈ 60 m"], [T("An Olympic swimming pool", "En OS-simbassäng", "Una piscina olímpica"), "50 m"], [T("A basketball court", "En basketplan", "Una cancha de baloncesto"), "28 m"], [T("A tennis court", "En tennisbana", "Una pista de tenis"), "23.8 m"], [T("A ten-pin bowling lane, to the first pin", "En bowlingbana, fram till första käglan", "Una pista de bolos, hasta el primer bolo"), "18.3 m"],
    ]),

    // ───────── Yes or no ─────────
    yesno("geo", "south", T("Is the city south of the equator?", "Ligger staden söder om ekvatorn?", "¿Está la ciudad al sur del ecuador?"), [
      ["Nairobi", true, "1° S"], ["Lima", true, "12° S"], [T("Jakarta", "Jakarta", "Yakarta"), true, "6° S"], [T("Rio de Janeiro", "Rio de Janeiro", "Río de Janeiro"), true, "23° S"], ["Dar es Salaam", true, "7° S"],
      [T("Singapore", "Singapore", "Singapur"), false, "1° N"], [T("Bogotá", "Bogotá", "Bogotá"), false, "5° N"], [T("Manila", "Manila", "Manila"), false, "15° N"], [T("Addis Ababa", "Addis Abeba", "Adís Abeba"), false, "9° N"], ["Caracas", false, "10° N"],
    ]),
    yesno("geo", "capitals", T("Is it the capital of its country?", "Är det landets huvudstad?", "¿Es la capital de su país?"), [
      [T("Canberra", "Canberra", "Canberra"), true, T("Australia", "Australien", "Australia")], ["Ottawa", true, T("Canada", "Kanada", "Canadá")], [T("Ankara", "Ankara", "Ankara"), true, T("Turkey", "Turkiet", "Turquía")], ["Wellington", true, T("New Zealand", "Nya Zeeland", "Nueva Zelanda")], [T("Hanoi", "Hanoi", "Hanói"), true, "Vietnam"],
      [T("Istanbul", "Istanbul", "Estambul"), false, "Ankara"], [T("Rio de Janeiro", "Rio de Janeiro", "Río de Janeiro"), false, "Brasília"], [T("Zurich", "Zürich", "Zúrich"), false, T("Bern", "Bern", "Berna")], ["Casablanca", false, "Rabat"], [T("Shanghai", "Shanghai", "Shanghái"), false, T("Beijing", "Peking", "Pekín")],
    ]),
    yesno("geo", "bigger-than-sweden", T("Is the country bigger than Sweden?", "Är landet större än Sverige?", "¿Es el país más grande que Suecia?"), [
      [C.spain, true, "506 000 km²"], [T("Ukraine", "Ukraina", "Ucrania"), true, "604 000 km²"], ["Thailand", true, "513 000 km²"], ["Kenya", true, "580 000 km²"], ["Madagaskar", true, "587 000 km²"],
      [C.germany, false, "358 000 km²"], [C.japan, false, "378 000 km²"], [T("Italy", "Italien", "Italia"), false, "302 000 km²"], [T("United Kingdom", "Storbritannien", "Reino Unido"), false, "244 000 km²"], ["Vietnam", false, "331 000 km²"],
    ].map((r) => (r[0] === "Thailand" ? [T("Thailand", "Thailand", "Tailandia"), r[1], r[2]] : r[0] === "Madagaskar" ? [T("Madagascar", "Madagaskar", "Madagascar"), r[1], r[2]] : r)), T("Sweden is about 450 000 km² with its lakes.", "Sverige är ungefär 450 000 km² med sjöarna.", "Suecia mide unos 450 000 km² con sus lagos.")),
    yesno("geo", "coast", T("Does the country have a sea coast?", "Har landet kust mot havet?", "¿Tiene el país costa al mar?"), [
      [T("Slovenia", "Slovenien", "Eslovenia"), true, T("the Adriatic", "Adriatiska havet", "el Adriático")], [T("Bosnia and Herzegovina", "Bosnien och Hercegovina", "Bosnia y Herzegovina"), true, T("≈ 20 km", "≈ 20 km", "≈ 20 km")], [T("Iraq", "Irak", "Irak"), true, T("the Persian Gulf", "Persiska viken", "el golfo Pérsico")], [T("Jordan", "Jordanien", "Jordania"), true, T("the Red Sea", "Röda havet", "el mar Rojo")], ["Togo", true, T("the Atlantic", "Atlanten", "el Atlántico")],
      ["Bolivia", false, ""], ["Paraguay", false, ""], [T("Serbia", "Serbien", "Serbia"), false, ""], [T("Mongolia", "Mongoliet", "Mongolia"), false, ""], ["Laos", false, ""],
    ], T("Bolivia lost its coast in a war with Chile in the 1880s, but still has a navy.", "Bolivia förlorade sin kust i ett krig mot Chile på 1880-talet men har fortfarande en flotta.", "Bolivia perdió su costa en una guerra con Chile en la década de 1880, pero aún tiene armada.")),
    yesno("nature", "eggs", T("Does it lay eggs?", "Lägger den ägg?", "¿Pone huevos?"), [
      [T("Platypus", "Näbbdjur", "Ornitorrinco"), true, ""], [T("Echidna", "Myrpiggsvin", "Equidna"), true, ""], [T("Crocodile", "Krokodil", "Cocodrilo"), true, ""], [T("Octopus", "Bläckfisk", "Pulpo"), true, ""], [T("Ladybird", "Nyckelpiga", "Mariquita"), true, ""],
      [T("Dolphin", "Delfin", "Delfín"), false, ""], [T("Bat", "Fladdermus", "Murciélago"), false, ""], [T("Koala", "Koala", "Koala"), false, ""], [T("Seal", "Säl", "Foca"), false, ""], [T("Armadillo", "Bältdjur", "Armadillo"), false, ""],
    ], T("The platypus and the echidnas are the only mammals that lay eggs.", "Näbbdjuret och myrpiggsvinen är de enda däggdjuren som lägger ägg.", "El ornitorrinco y los equidnas son los únicos mamíferos que ponen huevos.")),
    yesno("food", "berries", T("To a botanist, is it a berry?", "Är det ett bär för en botaniker?", "Para un botánico, ¿es una baya?"), [
      [T("Banana", "Banan", "Plátano"), true, ""], [T("Tomato", "Tomat", "Tomate"), true, ""], [T("Grape", "Vindruva", "Uva"), true, ""], [T("Aubergine", "Aubergine", "Berenjena"), true, ""], [T("Blueberry", "Blåbär", "Arándano"), true, ""],
      [T("Strawberry", "Jordgubbe", "Fresa"), false, ""], [T("Raspberry", "Hallon", "Frambuesa"), false, ""], [T("Blackberry", "Björnbär", "Zarzamora"), false, ""], [T("Cherry", "Körsbär", "Cereza"), false, ""], [T("Apple", "Äpple", "Manzana"), false, ""],
    ], T("A true berry grows from one ovary and has its seeds inside the flesh. A raspberry is many tiny stone fruits.", "Ett äkta bär växer från ett enda fruktämne och har fröna inne i fruktköttet. Ett hallon är många små stenfrukter.", "Una baya verdadera nace de un solo ovario y lleva las semillas dentro de la pulpa. Una frambuesa son muchas drupas pequeñas.")),
    yesno("food", "americas", T("Did it come from the Americas, unknown in Europe before Columbus?", "Kom det från Amerika och var okänt i Europa före Columbus?", "¿Vino de América y era desconocido en Europa antes de Colón?"), [
      [T("Tomatoes", "Tomater", "Tomate"), true, ""], [T("Potatoes", "Potatis", "Papa"), true, ""], [T("Chocolate", "Choklad", "Chocolate"), true, ""], [T("Vanilla", "Vanilj", "Vainilla"), true, ""], [T("Chillies", "Chili", "Chile"), true, ""],
      [T("Coffee", "Kaffe", "Café"), false, T("Africa", "Afrika", "África")], [T("Bananas", "Bananer", "Plátano"), false, T("Asia", "Asien", "Asia")], [T("Rice", "Ris", "Arroz"), false, T("Asia", "Asien", "Asia")], [T("Sugar cane", "Sockerrör", "Caña de azúcar"), false, T("New Guinea", "Nya Guinea", "Nueva Guinea")], [T("Oranges", "Apelsiner", "Naranja"), false, T("Asia", "Asien", "Asia")],
    ]),
    yesno("science", "float", T("Does it float in a bucket of tap water?", "Flyter det i en hink kranvatten?", "¿Flota en un cubo de agua del grifo?"), [
      [T("An ice cube", "En isbit", "Un cubito de hielo"), true, ""], [T("An apple", "Ett äpple", "Una manzana"), true, ""], [T("A pumice stone", "En pimpsten", "Una piedra pómez"), true, ""], [T("An orange with its peel on", "En apelsin med skalet på", "Una naranja con cáscara"), true, ""], [T("A candle", "Ett stearinljus", "Una vela"), true, ""],
      [T("A fresh egg", "Ett färskt ägg", "Un huevo fresco"), false, ""], [T("A potato", "En potatis", "Una papa"), false, ""], [T("A grape", "En vindruva", "Una uva"), false, ""], [T("A golf ball", "En golfboll", "Una pelota de golf"), false, ""], [T("A glass marble", "En glaskula", "Una canica de vidrio"), false, ""],
    ], T("The peel of an orange is full of air: without it, the orange sinks. An egg that floats is old.", "Apelsinens skal är fullt av luft: utan det sjunker den. Ett ägg som flyter är gammalt.", "La cáscara de la naranja está llena de aire: sin ella, se hunde. Un huevo que flota es viejo.")),
    yesno("history", "sliced-bread", T("Was it around before sliced bread went on sale in 1928?", "Fanns det innan skivat bröd började säljas 1928?", "¿Existía antes de que se vendiera pan de molde rebanado, en 1928?"), [
      ["Coca-Cola", true, "1886"], ["Volvo", true, "1927"], [T("Crosswords", "Korsord", "Los crucigramas"), true, "1913"], [T("Winnie-the-Pooh", "Nalle Puh", "Winnie Pooh"), true, "1926"], ["Titanic", true, "1912"],
      [T("Donald Duck", "Kalle Anka", "El pato Donald"), false, "1934"], [T("Monopoly", "Monopol", "Monopoly"), false, "1935"], [T("The Golden Gate Bridge", "Golden Gate-bron", "El puente Golden Gate"), false, "1937"], [T("Superman", "Stålmannen", "Superman"), false, "1938"], ["IKEA", false, "1943"],
    ]),
    yesno("culture", "swedish", T("Is it from Sweden?", "Kommer det från Sverige?", "¿Es de Suecia?"), [
      ["Spotify", true, ""], ["Minecraft", true, ""], ["Candy Crush", true, ""], ["Electrolux", true, ""], ["Tetra Pak", true, ""],
      ["LEGO", false, T("Denmark", "Danmark", "Dinamarca")], ["Nokia", false, "Finland"], ["Angry Birds", false, "Finland"], ["Bang & Olufsen", false, T("Denmark", "Danmark", "Dinamarca")], [T("The Moomins", "Mumin", "Los Mumin"), false, "Finland"],
    ], T("Tove Jansson, who created the Moomins, wrote in Swedish but was from Finland.", "Tove Jansson, som skapade Mumin, skrev på svenska men var från Finland.", "Tove Jansson, creadora de los Mumin, escribía en sueco pero era de Finlandia.")),
    yesno("words", "alphabet", T("Is the language normally written with our letters, A to Z?", "Skrivs språket normalt med våra bokstäver, A till Z?", "¿Se escribe normalmente el idioma con nuestras letras, de la A a la Z?"), [
      [T("Vietnamese", "Vietnamesiska", "Vietnamita"), true, ""], [T("Turkish", "Turkiska", "Turco"), true, ""], [T("Swahili", "Swahili", "Suajili"), true, ""], [T("Indonesian", "Indonesiska", "Indonesio"), true, ""], [T("Somali", "Somaliska", "Somalí"), true, ""],
      [T("Greek", "Grekiska", "Griego"), false, "Ελληνικά"], [T("Thai", "Thailändska", "Tailandés"), false, "ไทย"], [T("Bulgarian", "Bulgariska", "Búlgaro"), false, "Български"], [T("Persian", "Persiska", "Persa"), false, "فارسی"], [T("Georgian", "Georgiska", "Georgiano"), false, "ქართული"],
    ], T("Extra marks such as ö or ş still count as our letters.", "Extra tecken som ö eller ş räknas ändå som våra bokstäver.", "Los signos añadidos, como ö o ş, también cuentan como nuestras letras.")),
    yesno("history", "nobel", T("Did they win a Nobel Prize?", "Fick de ett Nobelpris?", "¿Ganaron un Premio Nobel?"), [
      ["Bob Dylan", true, T("Literature 2016", "Litteratur 2016", "Literatura 2016")], ["Albert Einstein", true, T("Physics 1921", "Fysik 1921", "Física 1921")], ["Winston Churchill", true, T("Literature 1953", "Litteratur 1953", "Literatura 1953")], ["Martin Luther King", true, T("Peace 1964", "Fred 1964", "Paz 1964")], ["Marie Curie", true, T("Physics 1903, Chemistry 1911", "Fysik 1903, kemi 1911", "Física 1903, Química 1911")],
      ["Mahatma Gandhi", false, ""], ["Stephen Hawking", false, ""], ["Thomas Edison", false, ""], ["Astrid Lindgren", false, ""], ["J.R.R. Tolkien", false, ""],
    ]),
    yesno("history", "real", T("Was it a real person?", "Har personen funnits på riktigt?", "¿Existió de verdad?"), [
      ["Pocahontas", true, "≈ 1596–1617"], [T("Blackbeard the pirate", "Piraten Svartskägg", "El pirata Barbanegra"), true, "† 1718"], ["Buffalo Bill", true, "1846–1917"], ["Macbeth", true, T("king of Scotland, † 1057", "kung i Skottland, † 1057", "rey de Escocia, † 1057")], ["Cyrano de Bergerac", true, "1619–1655"],
      ["Sherlock Holmes", false, ""], ["Zorro", false, ""], [T("Don Quixote", "Don Quijote", "Don Quijote"), false, ""], ["Robinson Crusoe", false, ""], [T("Phileas Fogg", "Phileas Fogg", "Phileas Fogg"), false, ""],
    ]),
    yesno("sport", "world-cup", T("Has the country won the men's football World Cup?", "Har landet vunnit fotbolls-VM för herrar?", "¿Ha ganado el país el Mundial de fútbol masculino?"), [
      ["Uruguay", true, "1930, 1950"], [T("England", "England", "Inglaterra"), true, "1966"], [C.spain, true, "2010, 2026"], [C.france, true, "1998, 2018"], [T("Italy", "Italien", "Italia"), true, "1934, 1938, 1982, 2006"],
      [T("Netherlands", "Nederländerna", "Países Bajos"), false, T("lost 3 finals", "förlorade 3 finaler", "perdió 3 finales")], ["Portugal", false, ""], [C.sweden, false, T("lost the 1958 final", "förlorade finalen 1958", "perdió la final de 1958")], [C.mexico, false, ""], [T("Belgium", "Belgien", "Bélgica"), false, ""],
    ]),
  );
})();
