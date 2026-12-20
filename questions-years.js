/*
 * When did it happen? (`year`): the prompt is the event, players write a year.
 *   { id, cat, type: "year", year, tol, circa?, wiki?, emoji?, points, level, note? }
 * year: negative for BC. tol: 0 = only the exact year counts, N = within ±N years counts,
 * leave it out = closest team wins (for things nobody can know exactly).
 * circa: true shows "≈" before the answer (dates that are estimates).
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const Y = (id, cat, level, year, tol, prompt, wiki, more = {}) =>
    ({ id: `year-${id}`, cat, type: "year", points: tol === 0 ? 2 : 1, level, year, tol, prompt, wiki, ...more });

  window.QUESTIONS.push(
    // ── Exact year (2 points) ──
    Y("moon", "space", 1, 1969, 0, T("Apollo 11 lands on the Moon", "Apollo 11 landar på månen", "El Apolo 11 aterriza en la Luna"), "Apollo_11"),
    Y("berlin-wall", "history", 1, 1989, 0, T("The Berlin Wall falls", "Berlinmuren faller", "Cae el Muro de Berlín"), "Berlin_Wall"),
    Y("columbus", "history", 1, 1492, 0, T("Columbus reaches the Americas", "Columbus når Amerika", "Colón llega a América"), "Voyages_of_Christopher_Columbus"),
    Y("grito", "culture", 1, 1810, 0, T("Miguel Hidalgo's Grito de Dolores starts Mexico's war of independence", "Miguel Hidalgos Grito de Dolores startar Mexikos frihetskrig", "El Grito de Dolores de Miguel Hidalgo inicia la Independencia de México"), "Cry_of_Dolores"),
    Y("bastille", "history", 2, 1789, 0, T("The storming of the Bastille starts the French Revolution", "Stormningen av Bastiljen inleder franska revolutionen", "La toma de la Bastilla inicia la Revolución francesa"), "Storming_of_the_Bastille"),
    Y("hastings", "history", 2, 1066, 0, T("William the Conqueror wins the Battle of Hastings", "Vilhelm Erövraren vinner slaget vid Hastings", "Guillermo el Conquistador gana la batalla de Hastings"), "Battle_of_Hastings"),
    Y("chernobyl", "science", 2, 1986, 0, T("The Chernobyl nuclear disaster", "Kärnkraftsolyckan i Tjernobyl", "El desastre nuclear de Chernóbil"), "Chernobyl_disaster",
      { note: T("Sweden raised the alarm: radiation was measured at Forsmark before the Soviet Union said anything.", "Sverige slog larm: strålningen mättes i Forsmark innan Sovjetunionen sagt något.", "Suecia dio la alarma: midió la radiación en Forsmark antes de que la URSS dijera nada.") }),

    // ── Within a year or two ──
    Y("spanish-flu", "history", 2, 1918, 1, T("The Spanish flu pandemic breaks out", "Spanska sjukan bryter ut", "Estalla la pandemia de gripe española"), "Spanish_flu"),
    Y("pluto-demoted", "space", 2, 2006, 1, T("Pluto is demoted to a dwarf planet", "Pluto degraderas till dvärgplanet", "Plutón pasa a ser planeta enano"), "Pluto"),
    Y("hindenburg", "history", 2, 1937, 2, T("The Hindenburg airship bursts into flames", "Luftskeppet Hindenburg fattar eld", "El dirigible Hindenburg se incendia"), "Hindenburg_disaster"),
    Y("laika", "space", 2, 1957, 2, T("Laika the dog becomes the first animal to orbit the Earth", "Hunden Lajka blir första djuret i omloppsbana runt jorden", "La perra Laika es el primer animal en orbitar la Tierra"), "Laika"),
    Y("apollo-13", "space", 2, 1970, 2, T("Apollo 13: \"Houston, we've had a problem\"", "Apollo 13: \"Houston, we've had a problem\"", "Apolo 13: \"Houston, tenemos un problema\""), "Apollo_13"),
    Y("halley", "space", 3, 1986, 2, T("Halley's Comet last passes close to the Sun", "Halleys komet passerar senast nära solen", "El cometa Halley pasa por última vez cerca del Sol"), "Halley's_Comet",
      { note: T("It comes back about every 76 years: next time in 2061.", "Den kommer tillbaka ungefär vart 76:e år: nästa gång 2061.", "Vuelve cada 76 años más o menos: la próxima vez en 2061.") }),
    Y("live-aid", "music", 2, 1985, 2, T("Live Aid: Queen steal the show at Wembley", "Live Aid: Queen stjäl showen på Wembley", "Live Aid: Queen se roba el show en Wembley"), "Wembley_Stadium_(1923)"),
    Y("abba-voyage", "music", 2, 2021, 2, T("ABBA release Voyage, their first album in 40 years", "ABBA släpper Voyage, sitt första album på 40 år", "ABBA publica Voyage, su primer disco en 40 años"), "ABBA"),
    Y("lauda", "f1", 2, 1976, 2, T("Niki Lauda survives his fiery crash at the Nürburgring", "Niki Lauda överlever sin brinnande krasch på Nürburgring", "Niki Lauda sobrevive a su accidente en llamas en Nürburgring"), "Niki_Lauda"),
    Y("mexico-70", "sport", 2, 1970, 2, T("Mexico hosts the World Cup for the first time (Pelé's Brazil win)", "Mexiko arrangerar fotbolls-VM för första gången (Pelés Brasilien vinner)", "México organiza su primer Mundial (gana el Brasil de Pelé)"), "1970_FIFA_World_Cup"),
    Y("sweden-58", "sport", 2, 1958, 2, T("Sweden reach the World Cup final on home soil", "Sverige når VM-finalen på hemmaplan", "Suecia llega a la final del Mundial en casa"), "Råsunda_Stadium"),
    Y("dolly", "science", 2, 1996, 2, T("Dolly the sheep, the first cloned mammal, is born", "Fåret Dolly, första klonade däggdjuret, föds", "Nace la oveja Dolly, el primer mamífero clonado"), undefined, { emoji: "🐑" }),
    Y("www", "science", 2, 1991, 2, T("The World Wide Web opens to the public", "World Wide Web öppnas för allmänheten", "La World Wide Web se abre al público"), "World_Wide_Web"),
    Y("napoleon", "history", 3, 1804, 2, T("Napoleon crowns himself Emperor of the French", "Napoleon kröner sig själv till fransmännens kejsare", "Napoleón se corona emperador de los franceses"), "Coronation_of_Napoleon"),
    Y("puebla", "culture", 2, 1862, 2, T("Mexico beats France at the Battle of Puebla (the first Cinco de Mayo)", "Mexiko besegrar Frankrike i slaget vid Puebla (första Cinco de Mayo)", "México vence a Francia en la batalla de Puebla (el primer Cinco de Mayo)"), "Battle_of_Puebla"),

    // ── Within a few years ──
    Y("jazz-singer", "screen", 3, 1927, 3, T("The Jazz Singer, the first feature film with talking", "The Jazz Singer, första långfilmen med tal", "El cantante de jazz, el primer largometraje hablado"), "The_Jazz_Singer"),
    Y("pluto-found", "space", 3, 1930, 3, T("Clyde Tombaugh discovers Pluto", "Clyde Tombaugh upptäcker Pluto", "Clyde Tombaugh descubre Plutón"), "Clyde_Tombaugh"),
    Y("tutankhamun", "history", 2, 1922, 3, T("Howard Carter finds Tutankhamun's tomb", "Howard Carter hittar Tutankhamons grav", "Howard Carter descubre la tumba de Tutankamón"), "Tutankhamun"),
    Y("cortes", "culture", 2, 1519, 3, T("Hernán Cortés lands in Mexico", "Hernán Cortés landstiger i Mexiko", "Hernán Cortés desembarca en México"), "Hernán_Cortés"),
    Y("karl-xii", "culture", 3, 1718, 3, T("King Charles XII of Sweden is shot dead in Norway", "Karl XII skjuts ihjäl i Norge", "El rey Carlos XII de Suecia muere de un disparo en Noruega"), "Charles_XII_of_Sweden"),
    Y("lutzen", "culture", 3, 1632, 3, T("Gustavus Adolphus falls at the Battle of Lützen", "Gustav II Adolf stupar vid Lützen", "Gustavo II Adolfo muere en la batalla de Lützen"), "Battle_of_Lützen_(1632)"),

    // ── Within five or ten years ──
    Y("constantinople", "history", 2, 1453, 5, T("Constantinople falls to the Ottomans", "Konstantinopel faller för osmanerna", "Constantinopla cae ante los otomanos"), "Fall_of_Constantinople"),
    Y("vasa", "culture", 2, 1628, 5, T("The warship Vasa sinks on its maiden voyage in Stockholm", "Regalskeppet Vasa sjunker på jungfruresan i Stockholm", "El buque de guerra Vasa se hunde en su viaje inaugural en Estocolmo"), "Vasa_(ship)"),
    Y("black-death", "history", 3, 1347, 5, T("The Black Death reaches Europe", "Digerdöden når Europa", "La peste negra llega a Europa"), "Black_Death"),
    Y("london-fire", "history", 2, 1666, 5, T("The Great Fire of London", "Den stora branden i London", "El gran incendio de Londres"), "Great_Fire_of_London"),
    Y("krakatoa", "nature", 3, 1883, 5, T("Krakatoa erupts, heard almost 5 000 km away", "Krakatau får ett utbrott som hörs nästan 500 mil bort", "Erupciona el Krakatoa y se oye a casi 5000 km"), "1883_eruption_of_Krakatoa"),
    Y("caesar", "history", 2, -44, 5, T("Julius Caesar is murdered in Rome", "Julius Caesar mördas i Rom", "Julio César es asesinado en Roma"), "Assassination_of_Julius_Caesar"),
    Y("magna-carta", "history", 3, 1215, 10, T("King John of England seals the Magna Carta", "Johan utan land beseglar Magna Carta", "Juan sin Tierra sella la Carta Magna"), "Magna_Carta"),
    Y("pompeii", "history", 2, 79, 10, T("Vesuvius buries Pompeii", "Vesuvius begraver Pompeji", "El Vesubio sepulta Pompeya"), "Pompeii"),

    // ── Closest team wins ──
    Y("hannibal", "history", 3, -218, undefined, T("Hannibal crosses the Alps with his elephants", "Hannibal tar sig över Alperna med sina elefanter", "Aníbal cruza los Alpes con sus elefantes"), "Hannibal's_crossing_of_the_Alps"),
    Y("pyramid", "history", 3, -2560, undefined, T("The Great Pyramid of Giza is finished", "Cheopspyramiden i Giza blir klar", "Se termina la Gran Pirámide de Guiza"), "Great_Pyramid_of_Giza", { circa: true }),
    Y("lindisfarne", "history", 3, 793, undefined, T("Vikings raid Lindisfarne monastery, the start of the Viking Age", "Vikingar plundrar klostret på Lindisfarne, vikingatidens början", "Los vikingos saquean el monasterio de Lindisfarne: empieza la era vikinga"), "Lindisfarne"),
    Y("sun-stone", "culture", 3, 1790, undefined, T("The Aztec Sun Stone is dug up in Mexico City's main square", "Aztekernas solsten grävs fram på stora torget i Mexico City", "Se desentierra la Piedra del Sol en el Zócalo de la Ciudad de México"), "Aztec_calendar_stone"),
    Y("mona-lisa", "mixed", 3, 1911, undefined, T("The Mona Lisa is stolen from the Louvre", "Mona Lisa stjäls från Louvren", "Roban la Mona Lisa del Louvre"), "Mona_Lisa",
      { note: T("An Italian handyman walked out with it under his smock. It was missing for two years.", "En italiensk hantverkare gick ut med den under rocken. Den var borta i två år.", "Un operario italiano salió con ella bajo la bata. Estuvo desaparecida dos años.") })
  );
})();
