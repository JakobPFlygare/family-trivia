/*
 * Picture questions in three clues (3, 2 or 1 point by the clue a team was sure at):
 *   zoom  – starts zoomed far into the picture and pulls back (`focus: [x, y]` as fractions
 *           of the picture picks where it starts; default the middle)
 *   blur  – a face (or famous painting) that sharpens; the last clue is the sharp picture
 *   flag  – a flag under 24 tiles; 2, 5, then all of them come off
 *   city  – a city photo, zoomed in like `zoom` but less far
 * Pictures are an article's lead picture on English Wikipedia (`wiki`) or a Commons file
 * (`file`), loaded large when shown. Check new ones for text that gives the answer away.
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => T(s, s, s);
  const WHAT = T("What is this?", "Vad är det här?", "¿Qué es esto?");
  const WHO = T("Who is this?", "Vem är det här?", "¿Quién es?");
  const FLAG = T("Which country's flag is this?", "Vilket lands flagga är det här?", "¿De qué país es esta bandera?");
  const CITY = T("Which city is this?", "Vilken stad är det här?", "¿Qué ciudad es esta?");
  const base = { points: 3 };
  const zoom = (id, cat, level, wiki, answer, focus, more = {}) =>
    ({ ...base, id: `zoom-${id}`, cat, type: "zoom", level, prompt: WHAT, wiki, answer, focus, ...more });
  const blur = (id, cat, level, wiki, answer, more = {}) =>
    ({ ...base, id: `blur-${id}`, cat, type: "blur", level, prompt: WHO, wiki, answer, ...more });
  const flag = (id, level, file, answer, more = {}) =>
    ({ ...base, id: `flag-${id}`, cat: "geo", type: "flag", level, prompt: FLAG, file, answer, ...more });
  const city = (id, level, wiki, answer, focus, more = {}) =>
    ({ ...base, id: `city-${id}`, cat: "geo", type: "city", level, prompt: CITY, wiki, answer, focus, ...more });

  window.QUESTIONS.push(
    // ───────────── Zoom out ─────────────
    zoom("strawberry", "food", 1, "Strawberry", T("Strawberry", "Jordgubbe", "Fresa"), [0.45, 0.6]),
    zoom("pineapple", "food", 1, "Pineapple", T("Pineapple", "Ananas", "Piña"), [0.5, 0.75]),
    zoom("zebra", "nature", 1, "Plains_zebra", T("Zebra", "Zebra", "Cebra"), [0.45, 0.45]),
    zoom("romanesco", "food", 2, "Romanesco_broccoli", T("Romanesco (a kind of cauliflower)", "Romanesco (en sorts blomkål)", "Romanesco (un tipo de coliflor)"), [0.5, 0.5]),
    zoom("pitaya", "food", 2, "Pitaya", T("Dragon fruit", "Drakfrukt", "Pitahaya"), [0.8, 0.6]),
    zoom("rubik", "mixed", 1, "Rubik's_Cube", T("Rubik's Cube", "Rubiks kub", "Cubo de Rubik"), [0.5, 0.5],
      { note: T("Invented in 1974 by the Hungarian architect Ernő Rubik.", "Uppfanns 1974 av den ungerska arkitekten Ernő Rubik.", "Lo inventó en 1974 el arquitecto húngaro Ernő Rubik.") }),
    zoom("golf-ball", "sport", 2, "Golf_ball", T("Golf ball", "Golfboll", "Pelota de golf"), [0.78, 0.4],
      { note: T("The dimples (usually 300–500) make it fly about twice as far.", "Gropen (oftast 300–500) gör att den flyger ungefär dubbelt så långt.", "Los hoyuelos (300–500) hacen que vuele casi el doble.") }),
    zoom("sunflower", "nature", 1, "Common_sunflower", T("Sunflower", "Solros", "Girasol"), [0.5, 0.42]),
    zoom("pomegranate", "food", 2, "Pomegranate", T("Pomegranate", "Granatäpple", "Granada"), [0.4, 0.62]),
    zoom("monarch", "nature", 2, "Monarch_butterfly", T("Monarch butterfly", "Monarkfjäril", "Mariposa monarca"), [0.38, 0.45],
      { note: T("Millions fly up to 4 000 km to spend the winter in the forests of Michoacán, Mexico.", "Miljontals flyger upp till 400 mil för att övervintra i skogarna i Michoacán i Mexiko.", "Millones vuelan hasta 4000 km para pasar el invierno en los bosques de Michoacán.") }),
    zoom("dala-horse", "culture", 1, "Dala_horse", T("Dala horse", "Dalahäst", "Caballo de Dalarna"), [0.42, 0.45]),
    zoom("kanelbulle", "food", 1, "Cinnamon_roll", T("Cinnamon bun (kanelbulle)", "Kanelbulle", "Rol de canela"), [0.5, 0.5],
      { note: T("Sweden has its own Cinnamon Bun Day: 4 October.", "Sverige har en egen kanelbullens dag: 4 oktober.", "Suecia tiene su propio día del rol de canela: el 4 de octubre.") }),
    zoom("pinata", "culture", 1, "Piñata", same("Piñata"), [0.3, 0.45]),
    zoom("bee", "nature", 2, "Honey_bee", T("Honey bee", "Honungsbi", "Abeja melífera"), [0.55, 0.55]),
    zoom("chameleon", "nature", 2, "Chameleon", T("Chameleon", "Kameleont", "Camaleón"), [0.45, 0.5]),
    zoom("pine-cone", "nature", 2, "Pine_cone", T("Pine cone", "Kotte", "Piña de pino"), [0.5, 0.6]),
    zoom("hedgehog", "nature", 1, "Hedgehog", T("Hedgehog", "Igelkott", "Erizo"), [0.5, 0.3]),
    zoom("jaguar", "nature", 2, "Jaguar", same("Jaguar"), [0.5, 0.45],
      { note: T("The largest cat in the Americas, and sacred to the Maya and the Aztecs.", "Amerikas största kattdjur, heligt för mayafolket och aztekerna.", "El felino más grande de América, sagrado para mayas y aztecas.") }),
    zoom("moon", "space", 1, "Moon", T("The Moon", "Månen", "La Luna"), [0.5, 0.5]),
    zoom("tennis-ball", "sport", 2, "Tennis_ball", T("Tennis ball", "Tennisboll", "Pelota de tenis"), [0.33, 0.6]),

    // ───────────── Blurred faces ─────────────
    blur("einstein", "science", 1, "Albert_Einstein", same("Albert Einstein")),
    blur("frida", "culture", 1, "Frida_Kahlo", same("Frida Kahlo")),
    blur("greta", "mixed", 2, "Greta_Thunberg", same("Greta Thunberg")),
    blur("zlatan", "sport", 1, "Zlatan_Ibrahimović", same("Zlatan Ibrahimović")),
    blur("salma", "screen", 2, "Salma_Hayek", same("Salma Hayek")),
    blur("del-toro", "screen", 3, "Guillermo_del_Toro", same("Guillermo del Toro"),
      { note: T("Mexican director of Pan's Labyrinth and The Shape of Water.", "Mexikansk regissör bakom Pans labyrint och The Shape of Water.", "Director mexicano de El laberinto del fauno y La forma del agua.") }),
    blur("messi", "sport", 1, "Lionel_Messi", same("Lionel Messi")),
    blur("obama", "history", 1, "Barack_Obama", same("Barack Obama")),
    blur("elizabeth", "history", 1, "Elizabeth_II", T("Queen Elizabeth II", "Drottning Elizabeth II", "La reina Isabel II")),
    blur("marilyn", "screen", 1, "Marilyn_Monroe", same("Marilyn Monroe")),
    blur("chaplin", "screen", 1, "Charlie_Chaplin", same("Charlie Chaplin")),
    blur("taylor", "music", 2, "Taylor_Swift", same("Taylor Swift")),
    blur("astrid", "culture", 2, "Astrid_Lindgren", same("Astrid Lindgren")),
    blur("avicii", "music", 2, "Avicii", T("Avicii (Tim Bergling)", "Avicii (Tim Bergling)", "Avicii (Tim Bergling)")),
    blur("ronaldo", "sport", 1, "Cristiano_Ronaldo", same("Cristiano Ronaldo")),
    blur("shakira", "music", 2, "Shakira", same("Shakira")),
    blur("freddie", "music", 2, "Freddie_Mercury", same("Freddie Mercury")),
    blur("carl-gustaf", "culture", 1, "Carl_XVI_Gustaf", T("King Carl XVI Gustaf", "Kung Carl XVI Gustaf", "El rey Carlos XVI Gustavo")),
    blur("agnetha", "music", 3, "Agnetha_Fältskog", T("Agnetha Fältskog (ABBA)", "Agnetha Fältskog (ABBA)", "Agnetha Fältskog (ABBA)")),
    blur("mona-lisa", "history", 1, "Mona_Lisa", T("The Mona Lisa", "Mona Lisa", "La Gioconda (Mona Lisa)"),
      { note: T("Painted by Leonardo da Vinci; it hangs in the Louvre in Paris.", "Målad av Leonardo da Vinci; den hänger på Louvren i Paris.", "La pintó Leonardo da Vinci y está en el Louvre de París.") }),

    // ───────────── Flags in pieces ─────────────
    flag("brazil", 1, "Flag_of_Brazil.svg", T("Brazil", "Brasilien", "Brasil"),
      { note: T("The stars show the sky over Rio on the morning of 15 November 1889.", "Stjärnorna visar himlen över Rio morgonen den 15 november 1889.", "Las estrellas muestran el cielo de Río la mañana del 15 de noviembre de 1889.") }),
    flag("canada", 1, "Flag_of_Canada_(Pantone).svg", T("Canada", "Kanada", "Canadá")),
    flag("south-korea", 2, "Flag_of_South_Korea.svg", T("South Korea", "Sydkorea", "Corea del Sur")),
    flag("kenya", 2, "Flag_of_Kenya.svg", T("Kenya", "Kenya", "Kenia")),
    flag("jamaica", 1, "Flag_of_Jamaica.svg", same("Jamaica"),
      { note: T("The only national flag with none of red, white or blue in it.", "Den enda nationsflaggan utan rött, vitt eller blått.", "La única bandera nacional sin rojo, blanco ni azul.") }),
    flag("portugal", 2, "Flag_of_Portugal.svg", same("Portugal")),
    flag("nepal", 2, "Flag_of_Nepal.svg", same("Nepal"),
      { note: T("The only national flag that isn't a rectangle.", "Den enda nationsflaggan som inte är rektangulär.", "La única bandera nacional que no es rectangular.") }),
    flag("turkey", 1, "Flag_of_Turkey.svg", T("Turkey", "Turkiet", "Turquía")),
    flag("greece", 1, "Flag_of_Greece.svg", T("Greece", "Grekland", "Grecia")),
    flag("argentina", 1, "Flag_of_Argentina.svg", same("Argentina")),
    flag("india", 1, "Flag_of_India.svg", T("India", "Indien", "India")),
    flag("south-africa", 2, "Flag_of_South_Africa.svg", T("South Africa", "Sydafrika", "Sudáfrica")),
    flag("iceland", 2, "Flag_of_Iceland.svg", T("Iceland", "Island", "Islandia")),
    flag("bhutan", 3, "Flag_of_Bhutan.svg", T("Bhutan", "Bhutan", "Bután")),
    flag("sri-lanka", 3, "Flag_of_Sri_Lanka.svg", same("Sri Lanka")),
    flag("lebanon", 2, "Flag_of_Lebanon.svg", T("Lebanon", "Libanon", "Líbano")),
    flag("cyprus", 2, "Flag_of_Cyprus.svg", T("Cyprus", "Cypern", "Chipre"),
      { note: T("One of only two national flags with a map of the country on it (the other is Kosovo).", "En av bara två nationsflaggor med en karta över landet (den andra är Kosovos).", "Una de las dos únicas banderas con el mapa del país (la otra es la de Kosovo).") }),
    flag("mozambique", 3, "Flag_of_Mozambique.svg", T("Mozambique", "Moçambique", "Mozambique"),
      { note: T("The only national flag with a modern rifle on it: an AK-47.", "Den enda nationsflaggan med ett modernt gevär: en AK-47.", "La única bandera nacional con un fusil moderno: un AK-47.") }),
    flag("mexico", 1, "Flag_of_Mexico.svg", T("Mexico", "Mexiko", "México")),
    flag("seychelles", 3, "Flag_of_Seychelles.svg", T("Seychelles", "Seychellerna", "Seychelles")),

    // ───────────── Which city? ─────────────
    city("new-york", 1, "Manhattan", T("New York", "New York", "Nueva York"), [0.3, 0.75]),
    city("venice", 1, "Venice", T("Venice", "Venedig", "Venecia"), [0.45, 0.5]),
    city("rio", 1, "Rio_de_Janeiro", same("Rio de Janeiro"), [0.75, 0.5]),
    city("dubai", 2, "Palm_Islands", same("Dubai"), [0.12, 0.55],
      { note: T("Palm Jumeirah, an island made of sand dredged from the sea floor.", "Palm Jumeirah, en ö byggd av sand från havsbotten.", "Palm Jumeirah, una isla hecha con arena del fondo del mar.") }),
    city("stockholm", 1, "Gamla_stan", T("Stockholm", "Stockholm", "Estocolmo"), [0.5, 0.6]),
    city("guanajuato", 2, "Guanajuato_City", same("Guanajuato"), [0.4, 0.6]),
    city("amsterdam", 2, "Amsterdam", same("Amsterdam"), [0.5, 0.55]),
    city("cape-town", 2, "Cape_Town", T("Cape Town", "Kapstaden", "Ciudad del Cabo"), [0.3, 0.75]),
    city("istanbul", 2, "Istanbul", T("Istanbul", "Istanbul", "Estambul"), [0.12, 0.2]),
    city("dubrovnik", 3, "Dubrovnik", same("Dubrovnik"), [0.6, 0.5]),
    city("visby", 2, "Visby", same("Visby"), [0.6, 0.5]),
    city("prague", 2, "Prague", T("Prague", "Prag", "Praga"), [0.75, 0.45]),
    city("barcelona", 2, "Barcelona", same("Barcelona"), [0.5, 0.5]),
    city("tokyo", 2, "Tokyo", T("Tokyo", "Tokyo", "Tokio"), [0.4, 0.75]),
    city("mexico-city", 2, "Mexico_City", T("Mexico City", "Mexico City", "Ciudad de México"), [0.5, 0.6]),
    city("las-vegas", 1, "Las_Vegas", same("Las Vegas"), [0.3, 0.6]),
    city("paris", 1, "Paris", T("Paris", "Paris", "París"), [0.8, 0.75]),
    city("london", 1, "London", T("London", "London", "Londres"), [0.85, 0.75])
  );
})();
