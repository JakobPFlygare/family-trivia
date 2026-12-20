/*
 * Question bank. Every text field is either a plain string (same in all
 * languages, e.g. names) or { en, sv, es }.
 *
 * Types
 *   order    – items have `value` (number used for sorting) and `show` (text
 *              revealed with the answer). `desc: true` sorts high → low.
 *   group    – `groups: [{ key, label }]`; each item has `group: key`.
 *   odd      – exactly one item has `odd: true`; `note` explains.
 *   estimate – `answer` is the text shown; players write a number, closest wins.
 *
 * Optional on items: `wiki` (English Wikipedia page title → photo), `emoji`
 * (fallback picture), `sub` (small subtitle). Optional on questions: `points`
 * (default 1), `note` (fun fact shown with the answer).
 *
 * Facts that can change (who is alive, records) are as of December 2026.
 */
window.CATEGORIES = {
  history: { icon: "🏰", name: { en: "History", sv: "Historia", es: "Historia" } },
  geo: { icon: "🌍", name: { en: "Geography", sv: "Geografi", es: "Geografía" } },
  science: { icon: "🔬", name: { en: "Science & maths", sv: "Vetenskap & matte", es: "Ciencia y mates" } },
  screen: { icon: "🎬", name: { en: "Film & TV", sv: "Film & TV", es: "Cine y TV" } },
  music: { icon: "🎵", name: { en: "Music", sv: "Musik", es: "Música" } },
  f1: { icon: "🏎️", name: { en: "F1", sv: "F1", es: "F1" } },
  culture: { icon: "🌮", name: { en: "Sweden × Mexico", sv: "Sverige × Mexiko", es: "Suecia × México" } },
};

window.QUESTIONS = [
  // ───────────────────────── HISTORY ─────────────────────────
  {
    id: "hist-1520s",
    cat: "history",
    type: "order",
    prompt: { en: "Oldest to most recent", sv: "Äldst till senast", es: "De más antiguo a más reciente" },
    items: [
      { label: { en: "Stockholm Bloodbath", sv: "Stockholms blodbad", es: "Baño de sangre de Estocolmo" }, value: 1520.85, show: "Nov 1520", wiki: "Stockholm_Bloodbath" },
      { label: { en: "Fall of Tenochtitlan", sv: "Tenochtitlans fall", es: "Caída de Tenochtitlan" }, value: 1521.6, show: "Aug 1521", wiki: "Fall_of_Tenochtitlan" },
      { label: { en: "Luther's 95 Theses", sv: "Luthers 95 teser", es: "Las 95 tesis de Lutero" }, value: 1517.8, show: "Oct 1517", wiki: "Ninety-five_Theses" },
      { label: { en: "Gustav Vasa becomes king of Sweden", sv: "Gustav Vasa blir kung", es: "Gustavo Vasa se convierte en rey de Suecia" }, value: 1523.4, show: "Jun 1523", wiki: "Gustav_I_of_Sweden" },
    ],
    note: {
      en: "All four happened within six years. The Bloodbath triggered the revolt that made Gustav Vasa king, while Cortés was besieging Tenochtitlan on the other side of the world.",
      sv: "Alla fyra hände inom sex år. Blodbadet startade upproret som gjorde Gustav Vasa till kung, samtidigt som Cortés belägrade Tenochtitlan på andra sidan jorden.",
      es: "Los cuatro ocurrieron en seis años. El Baño de sangre desató la revuelta que hizo rey a Gustavo Vasa, mientras Cortés sitiaba Tenochtitlan al otro lado del mundo.",
    },
  },
  {
    id: "hist-independence",
    cat: "history",
    type: "order",
    prompt: { en: "Oldest to most recent", sv: "Äldst till senast", es: "De más antiguo a más reciente" },
    items: [
      { label: { en: "US Declaration of Independence", sv: "USA:s självständighetsförklaring", es: "Declaración de Independencia de EE. UU." }, value: 1776, show: "1776", wiki: "United_States_Declaration_of_Independence" },
      { label: { en: "Grito de Dolores – Mexico's war of independence begins", sv: "Grito de Dolores – Mexikos frihetskrig börjar", es: "Grito de Dolores – empieza la Independencia de México" }, value: 1810, show: "1810", wiki: "Cry_of_Dolores" },
      { label: { en: "Sweden's last war (against Norway)", sv: "Sveriges senaste krig (mot Norge)", es: "La última guerra de Suecia (contra Noruega)" }, value: 1814, show: "1814", wiki: "Swedish–Norwegian_War_(1814)" },
      { label: { en: "Battle of Waterloo", sv: "Slaget vid Waterloo", es: "Batalla de Waterloo" }, value: 1815, show: "1815", wiki: "Battle_of_Waterloo" },
    ],
    note: {
      en: "Sweden hasn't fought a war since 1814 – one of the longest peace streaks of any country.",
      sv: "Sverige har inte varit i krig sedan 1814 – en av de längsta fredsperioderna i världen.",
      es: "Suecia no ha estado en guerra desde 1814, uno de los periodos de paz más largos del mundo.",
    },
  },
  {
    id: "hist-cities",
    cat: "history",
    type: "order",
    prompt: { en: "Oldest to most recent", sv: "Äldst till senast", es: "De más antiguo a más reciente" },
    items: [
      { label: { en: "Stockholm is first mentioned in writing", sv: "Stockholm nämns första gången i skrift", es: "Primera mención escrita de Estocolmo" }, value: 1252, show: "1252", wiki: "Stockholm" },
      { label: { en: "The Mexica found Tenochtitlan", sv: "Mexica grundar Tenochtitlan", es: "Los mexicas fundan Tenochtitlan" }, value: 1325, show: "1325", wiki: "Tenochtitlan" },
      { label: { en: "Kalmar Union unites the Nordic kingdoms", sv: "Kalmarunionen bildas", es: "La Unión de Kalmar une los reinos nórdicos" }, value: 1397, show: "1397", wiki: "Kalmar_Union" },
      { label: { en: "Columbus reaches the Americas", sv: "Columbus når Amerika", es: "Colón llega a América" }, value: 1492, show: "1492", wiki: "Voyages_of_Christopher_Columbus" },
    ],
    note: {
      en: "Stockholm is older than Tenochtitlan – but only by about 70 years.",
      sv: "Stockholm är äldre än Tenochtitlan – men bara med ungefär 70 år.",
      es: "Estocolmo es más antigua que Tenochtitlan, pero solo por unos 70 años.",
    },
  },

  // ───────────────────────── PEOPLE ─────────────────────────
  {
    id: "ppl-born",
    cat: "screen",
    type: "order",
    prompt: { en: "Oldest to youngest (year of birth)", sv: "Äldst till yngst (födelseår)", es: "Del mayor al menor (año de nacimiento)" },
    items: [
      { label: "Frida Kahlo", sub: { en: "painter", sv: "konstnär", es: "pintora" }, value: 1907, show: "1907", wiki: "Frida_Kahlo" },
      { label: "Greta Garbo", sub: { en: "actress", sv: "skådespelare", es: "actriz" }, value: 1905, show: "1905", wiki: "Greta_Garbo" },
      { label: "Ingrid Bergman", sub: { en: "actress", sv: "skådespelare", es: "actriz" }, value: 1915, show: "1915", wiki: "Ingrid_Bergman" },
      { label: "Cantinflas", sub: { en: "comic actor", sv: "komiker", es: "comediante" }, value: 1911, show: "1911", wiki: "Cantinflas" },
    ],
  },
  {
    id: "ppl-alive",
    cat: "culture",
    type: "group",
    points: 2,
    prompt: { en: "Still alive, or passed away?", sv: "Lever de, eller har de gått bort?", es: "¿Siguen vivos o ya fallecieron?" },
    groups: [
      { key: "alive", label: { en: "Alive", sv: "Lever", es: "Vivos" } },
      { key: "dead", label: { en: "Passed away", sv: "Avlidna", es: "Fallecidos" } },
    ],
    items: [
      { label: "Max von Sydow", group: "dead", show: "† 2020", wiki: "Max_von_Sydow" },
      { label: "Vicente Fernández", group: "dead", show: "† 2021", wiki: "Vicente_Fernández" },
      { label: "Björn Borg", group: "alive", show: "b. 1956", wiki: "Björn_Borg" },
      { label: "Chavela Vargas", group: "dead", show: "† 2012", wiki: "Chavela_Vargas" },
      { label: "Gael García Bernal", group: "alive", show: "b. 1978", wiki: "Gael_García_Bernal" },
      { label: "Niki Lauda", group: "dead", show: "† 2019", wiki: "Niki_Lauda" },
    ],
    note: {
      en: "Scoring tip: full points for all six, half for five.",
      sv: "Poängtips: full pott för alla sex, halv för fem.",
      es: "Puntuación: puntos completos con las seis, medio con cinco.",
    },
  },

  // ───────────────────────── SWEDEN × MEXICO ─────────────────────────
  {
    id: "cult-inventions",
    cat: "culture",
    type: "group",
    points: 2,
    prompt: { en: "Invented in Sweden or in Mexico?", sv: "Uppfunnet i Sverige eller i Mexiko?", es: "¿Inventado en Suecia o en México?" },
    groups: [
      { key: "se", label: { en: "🇸🇪 Sweden", sv: "🇸🇪 Sverige", es: "🇸🇪 Suecia" } },
      { key: "mx", label: { en: "🇲🇽 Mexico", sv: "🇲🇽 Mexiko", es: "🇲🇽 México" } },
    ],
    items: [
      { label: { en: "Dynamite", sv: "Dynamit", es: "Dinamita" }, group: "se", show: "Alfred Nobel, 1867", wiki: "Dynamite" },
      { label: { en: "Caesar salad", sv: "Caesarsallad", es: "Ensalada César" }, group: "mx", show: "Tijuana, 1924", wiki: "Caesar_salad" },
      { label: { en: "Three-point seat belt", sv: "Trepunktsbältet", es: "Cinturón de seguridad de tres puntos" }, group: "se", show: "Volvo, 1959", wiki: "Seat_belt" },
      { label: { en: "Hormone for the first birth-control pill", sv: "Hormonet i det första p-pillret", es: "La hormona de la primera píldora anticonceptiva" }, group: "mx", show: "Luis Miramontes, 1951", wiki: "Norethisterone" },
      { label: { en: "Tetra Pak carton", sv: "Tetra Pak", es: "Envase Tetra Pak" }, group: "se", show: "1952", wiki: "Tetra_Pak" },
      { label: { en: "Chocolate as a drink", sv: "Choklad som dryck", es: "El chocolate como bebida" }, group: "mx", show: { en: "Mesoamerica, ~1900 BC", sv: "Mesoamerika, ~1900 f.Kr.", es: "Mesoamérica, ~1900 a. C." }, wiki: "Hot_chocolate" },
      { label: { en: "Implantable pacemaker", sv: "Inopererad pacemaker", es: "Marcapasos implantable" }, group: "se", show: "Karolinska, 1958", wiki: "Artificial_cardiac_pacemaker" },
    ],
    note: {
      en: "The Caesar salad was created by the Italian-born restaurateur Caesar Cardini at his restaurant in Tijuana.",
      sv: "Caesarsalladen skapades av den italienskfödde krögaren Caesar Cardini på hans restaurang i Tijuana.",
      es: "La ensalada César la creó el restaurantero de origen italiano Caesar Cardini en su restaurante de Tijuana.",
    },
  },
  {
    id: "cult-foods",
    cat: "culture",
    type: "group",
    points: 2,
    prompt: {
      en: "Before 1492: from the Americas, or from the rest of the world?",
      sv: "Före 1492: från Amerika eller från resten av världen?",
      es: "Antes de 1492: ¿de América o del resto del mundo?",
    },
    groups: [
      { key: "am", label: { en: "The Americas", sv: "Amerika", es: "América" } },
      { key: "ow", label: { en: "Rest of the world", sv: "Resten av världen", es: "Resto del mundo" } },
    ],
    items: [
      { label: { en: "Tomato", sv: "Tomat", es: "Jitomate" }, group: "am", emoji: "🍅" },
      { label: { en: "Banana", sv: "Banan", es: "Plátano" }, group: "ow", emoji: "🍌" },
      { label: { en: "Vanilla", sv: "Vanilj", es: "Vainilla" }, group: "am", emoji: "🌼" },
      { label: { en: "Coffee", sv: "Kaffe", es: "Café" }, group: "ow", emoji: "☕" },
      { label: { en: "Turkey", sv: "Kalkon", es: "Guajolote" }, group: "am", emoji: "🦃" },
      { label: { en: "Lime", sv: "Lime", es: "Limón" }, group: "ow", emoji: "🍋‍🟩" },
      { label: { en: "Potato", sv: "Potatis", es: "Papa" }, group: "am", emoji: "🥔" },
      { label: { en: "Cinnamon", sv: "Kanel", es: "Canela" }, group: "ow", emoji: "🪵" },
    ],
    note: {
      en: "The Christmas turkey was domesticated in Mexico. Coffee comes from Ethiopia, limes and cinnamon from Asia.",
      sv: "Julkalkonen domesticerades i Mexiko. Kaffe kommer från Etiopien, lime och kanel från Asien.",
      es: "El guajolote se domesticó en México. El café viene de Etiopía; el limón y la canela, de Asia.",
    },
  },
  {
    id: "cult-states",
    cat: "culture",
    type: "odd",
    prompt: { en: "Which one is NOT a Mexican state?", sv: "Vilken är INTE en mexikansk delstat?", es: "¿Cuál NO es un estado de México?" },
    items: [
      { label: "Sinaloa", show: "✓" },
      { label: "Tabasco", show: "✓" },
      { label: "Cancún", odd: true, show: "Quintana Roo" },
      { label: "Durango", show: "✓" },
      { label: "Colima", show: "✓" },
    ],
    note: {
      en: "Cancún is a city in the state of Quintana Roo.",
      sv: "Cancún är en stad i delstaten Quintana Roo.",
      es: "Cancún es una ciudad del estado de Quintana Roo.",
    },
  },
  {
    id: "cult-landskap",
    cat: "culture",
    type: "odd",
    prompt: { en: "Which one is NOT a Swedish province?", sv: "Vilket är INTE ett svenskt landskap?", es: "¿Cuál NO es una provincia histórica de Suecia?" },
    items: [
      { label: "Småland", show: "✓" },
      { label: "Värmland", show: "✓" },
      { label: "Jutland", odd: true, show: "🇩🇰" },
      { label: "Dalarna", show: "✓" },
      { label: "Gotland", show: "✓" },
    ],
    note: {
      en: "Jutland is the Danish peninsula.",
      sv: "Jylland är den danska halvön.",
      es: "Jutlandia es la península danesa.",
    },
  },
  {
    id: "cult-dagenh",
    cat: "culture",
    type: "estimate",
    prompt: {
      en: "Sweden drove on the LEFT side of the road until which year?",
      sv: "Fram till vilket år körde man på VÄNSTER sida av vägen i Sverige?",
      es: "¿Hasta qué año se manejó por la IZQUIERDA en Suecia?",
    },
    answer: "1967",
    note: {
      en: "On 3 September 1967 (\"Dagen H\") all traffic stopped at 04:50 and moved over to the right.",
      sv: "Den 3 september 1967 (Dagen H) stannade all trafik 04.50 och bytte till höger sida.",
      es: "El 3 de septiembre de 1967 (\"Dagen H\") todo el tráfico se detuvo a las 4:50 y se pasó a la derecha.",
    },
  },

  // ───────────────────────── GEOGRAPHY ─────────────────────────
  {
    id: "geo-area",
    cat: "geo",
    type: "order",
    prompt: { en: "Smallest to largest (land area)", sv: "Minst till störst (yta)", es: "Del más pequeño al más grande (superficie)" },
    items: [
      { label: { en: "Sweden", sv: "Sverige", es: "Suecia" }, value: 450, show: "450 000 km²", emoji: "🇸🇪" },
      { label: { en: "Mexico", sv: "Mexiko", es: "México" }, value: 1964, show: "1 964 000 km²", emoji: "🇲🇽" },
      { label: { en: "Spain", sv: "Spanien", es: "España" }, value: 506, show: "506 000 km²", emoji: "🇪🇸" },
      { label: { en: "Japan", sv: "Japan", es: "Japón" }, value: 378, show: "378 000 km²", emoji: "🇯🇵" },
      { label: { en: "Germany", sv: "Tyskland", es: "Alemania" }, value: 358, show: "358 000 km²", emoji: "🇩🇪" },
    ],
  },
  {
    id: "geo-pop",
    cat: "geo",
    type: "order",
    prompt: { en: "Fewest to most people", sv: "Minst till flest invånare", es: "De menos a más habitantes" },
    items: [
      { label: { en: "Sweden", sv: "Sverige", es: "Suecia" }, value: 10.6, show: "≈ 10.6 M", emoji: "🇸🇪" },
      { label: { en: "Greater Mexico City", sv: "Storstadsområdet Mexico City", es: "Zona metropolitana del Valle de México" }, value: 22, show: "≈ 22 M", wiki: "Greater_Mexico_City" },
      { label: { en: "The Netherlands", sv: "Nederländerna", es: "Países Bajos" }, value: 18, show: "≈ 18 M", emoji: "🇳🇱" },
      { label: { en: "Australia", sv: "Australien", es: "Australia" }, value: 27, show: "≈ 27 M", emoji: "🇦🇺" },
    ],
  },
  {
    id: "geo-mountains",
    cat: "geo",
    type: "order",
    prompt: { en: "Lowest to highest", sv: "Lägst till högst", es: "Del más bajo al más alto" },
    items: [
      { label: "Kebnekaise", sub: { en: "Sweden", sv: "Sverige", es: "Suecia" }, value: 2097, show: "≈ 2 097 m", wiki: "Kebnekaise" },
      { label: "Popocatépetl", sub: { en: "Mexico", sv: "Mexiko", es: "México" }, value: 5393, show: "≈ 5 393 m", wiki: "Popocatépetl" },
      { label: "Mont Blanc", sub: { en: "France/Italy", sv: "Frankrike/Italien", es: "Francia/Italia" }, value: 4806, show: "≈ 4 806 m", wiki: "Mont_Blanc" },
      { label: "Kilimanjaro", sub: { en: "Tanzania", sv: "Tanzania", es: "Tanzania" }, value: 5895, show: "≈ 5 895 m", wiki: "Mount_Kilimanjaro" },
      { label: { en: "Pico de Orizaba", sv: "Pico de Orizaba", es: "Pico de Orizaba (Citlaltépetl)" }, sub: { en: "Mexico", sv: "Mexiko", es: "México" }, value: 5636, show: "≈ 5 636 m", wiki: "Pico_de_Orizaba" },
    ],
  },
  {
    id: "geo-distance",
    cat: "geo",
    type: "estimate",
    prompt: {
      en: "How many km is it from Stockholm to Mexico City, as the crow flies?",
      sv: "Hur många km är det fågelvägen från Stockholm till Mexico City?",
      es: "¿Cuántos km hay en línea recta de Estocolmo a la Ciudad de México?",
    },
    answer: "≈ 9 600 km",
    note: {
      en: "About a quarter of the way around the Earth (40 000 km).",
      sv: "Ungefär en fjärdedel av jordens omkrets (40 000 km).",
      es: "Más o menos una cuarta parte de la circunferencia de la Tierra (40 000 km).",
    },
  },

  // ───────────────────────── SCIENCE & MATHS ─────────────────────────
  {
    id: "sci-speed",
    cat: "science",
    type: "order",
    prompt: { en: "Slowest to fastest (top speed)", sv: "Långsammast till snabbast (toppfart)", es: "Del más lento al más rápido (velocidad máxima)" },
    items: [
      { label: { en: "Sound in air", sv: "Ljudet i luft", es: "El sonido en el aire" }, value: 1235, show: "≈ 1 235 km/h", emoji: "🔊" },
      { label: { en: "Usain Bolt", sv: "Usain Bolt", es: "Usain Bolt" }, value: 44.7, show: "≈ 45 km/h", wiki: "Usain_Bolt" },
      { label: { en: "An F1 car", sv: "En F1-bil", es: "Un coche de F1" }, value: 370, show: "≈ 370 km/h", emoji: "🏎️" },
      { label: { en: "Cheetah", sv: "Gepard", es: "Guepardo" }, value: 110, show: "≈ 110 km/h", wiki: "Cheetah" },
      { label: { en: "A cruising airliner", sv: "Ett passagerarplan i marschfart", es: "Un avión comercial en crucero" }, value: 900, show: "≈ 900 km/h", emoji: "✈️" },
    ],
  },
  {
    id: "math-close",
    cat: "science",
    type: "order",
    prompt: { en: "Smallest to largest (no calculators!)", sv: "Minst till störst (ingen miniräknare!)", es: "Del menor al mayor (¡sin calculadora!)" },
    items: [
      { label: "2¹⁰", value: 1024, show: "1 024", emoji: "2¹⁰" },
      { label: "6!", sub: "6·5·4·3·2·1", value: 720, show: "720", emoji: "6!" },
      { label: "10³", value: 1000, show: "1 000", emoji: "10³" },
      { label: "3⁶", value: 729, show: "729", emoji: "3⁶" },
    ],
  },

  // ───────────────────────── FILM & TV ─────────────────────────
  {
    id: "screen-bestpicture",
    cat: "screen",
    type: "group",
    points: 2,
    prompt: { en: "Won the Oscar for Best Picture?", sv: "Vann Oscar för bästa film?", es: "¿Ganó el Óscar a Mejor Película?" },
    groups: [
      { key: "won", label: { en: "Won", sv: "Vann", es: "Ganó" } },
      { key: "no", label: { en: "Did not win", sv: "Vann inte", es: "No ganó" } },
    ],
    items: [
      { label: "Titanic", group: "won", show: "1998", wiki: "Titanic_(1997_film)" },
      { label: "Pulp Fiction", group: "no", show: "→ Forrest Gump", wiki: "Pulp_Fiction" },
      { label: "Gladiator", group: "won", show: "2001", wiki: "Gladiator_(2000_film)" },
      { label: { en: "The Shape of Water", sv: "The Shape of Water", es: "La forma del agua" }, group: "won", show: "2018", wiki: "The_Shape_of_Water" },
      { label: "Avatar", group: "no", show: "→ The Hurt Locker", wiki: "Avatar_(2009_film)" },
      { label: "Roma", group: "no", show: "→ Green Book", wiki: "Roma_(2018_film)" },
      { label: "Birdman", group: "won", show: "2015", wiki: "Birdman_(film)" },
    ],
    note: {
      en: "Two of the winners were directed by Mexicans: Guillermo del Toro and Alejandro G. Iñárritu.",
      sv: "Två av vinnarna regisserades av mexikaner: Guillermo del Toro och Alejandro G. Iñárritu.",
      es: "Dos de las ganadoras las dirigieron mexicanos: Guillermo del Toro y Alejandro G. Iñárritu.",
    },
  },
  {
    id: "screen-amigos",
    cat: "screen",
    type: "group",
    points: 2,
    prompt: { en: "Which of the \"Three Amigos\" directed it?", sv: "Vem av \"Three Amigos\" regisserade den?", es: "¿Cuál de los \"Tres Amigos\" la dirigió?" },
    groups: [
      { key: "dt", label: "Guillermo del Toro" },
      { key: "c", label: "Alfonso Cuarón" },
      { key: "i", label: "Alejandro G. Iñárritu" },
    ],
    items: [
      { label: "Gravity", group: "c", show: "2013", wiki: "Gravity_(2013_film)" },
      { label: { en: "Harry Potter and the Prisoner of Azkaban", sv: "Harry Potter och fången från Azkaban", es: "Harry Potter y el prisionero de Azkaban" }, group: "c", show: "2004", wiki: "Harry_Potter_and_the_Prisoner_of_Azkaban_(film)" },
      { label: { en: "Pan's Labyrinth", sv: "Pans labyrint", es: "El laberinto del fauno" }, group: "dt", show: "2006", wiki: "Pan's_Labyrinth" },
      { label: "Pacific Rim", group: "dt", show: "2013", wiki: "Pacific_Rim_(film)" },
      { label: "The Revenant", group: "i", show: "2015", wiki: "The_Revenant_(2015_film)" },
      { label: "Babel", group: "i", show: "2006", wiki: "Babel_(film)" },
      { label: "Children of Men", group: "c", show: "2006", wiki: "Children_of_Men" },
    ],
  },
  {
    id: "screen-tv",
    cat: "screen",
    type: "order",
    prompt: { en: "First episode: oldest to most recent", sv: "Första avsnittet: äldst till senast", es: "Primer episodio: del más antiguo al más reciente" },
    items: [
      { label: "Friends", value: 1994.7, show: "Sep 1994", wiki: "Friends" },
      { label: "The Simpsons", value: 1989.96, show: "Dec 1989", wiki: "The_Simpsons" },
      { label: "Breaking Bad", value: 2008.05, show: "Jan 2008", wiki: "Breaking_Bad" },
      { label: "Seinfeld", value: 1989.5, show: "Jul 1989", wiki: "Seinfeld" },
      { label: "The Sopranos", value: 1999.03, show: "Jan 1999", wiki: "The_Sopranos" },
    ],
    note: {
      en: "Seinfeld's pilot aired five months before the first full Simpsons episode.",
      sv: "Seinfelds pilotavsnitt sändes fem månader före det första riktiga Simpsons-avsnittet.",
      es: "El piloto de Seinfeld se emitió cinco meses antes del primer episodio completo de Los Simpson.",
    },
  },

  // ───────────────────────── MUSIC ─────────────────────────
  {
    id: "music-songs",
    cat: "music",
    type: "order",
    prompt: { en: "Release year: oldest to most recent", sv: "Utgivningsår: äldst till senast", es: "Año de lanzamiento: del más antiguo al más reciente" },
    items: [
      { label: "Dancing Queen", sub: "ABBA", value: 1976, show: "1976", wiki: "Dancing_Queen" },
      { label: "La Bamba", sub: "Ritchie Valens", value: 1958, show: "1958", wiki: "La_Bamba_(song)" },
      { label: "Smells Like Teen Spirit", sub: "Nirvana", value: 1991, show: "1991", wiki: "Smells_Like_Teen_Spirit" },
      { label: "Bohemian Rhapsody", sub: "Queen", value: 1975, show: "1975", wiki: "Bohemian_Rhapsody" },
      { label: "The Final Countdown", sub: "Europe", value: 1986, show: "1986", wiki: "The_Final_Countdown_(song)" },
    ],
    note: {
      en: "La Bamba is a traditional son jarocho from Veracruz – Ritchie Valens made it a rock hit.",
      sv: "La Bamba är en traditionell son jarocho från Veracruz – Ritchie Valens gjorde den till en rockhit.",
      es: "La Bamba es un son jarocho tradicional de Veracruz; Ritchie Valens la convirtió en éxito de rock.",
    },
  },

  // ───────────────────────── F1 ─────────────────────────
  {
    id: "f1-champions",
    cat: "f1",
    type: "group",
    points: 2,
    prompt: { en: "Formula 1 world champion – or never?", sv: "Världsmästare i F1 – eller aldrig?", es: "¿Campeón del mundo de F1, o nunca?" },
    groups: [
      { key: "yes", label: { en: "World champion", sv: "Världsmästare", es: "Campeón" } },
      { key: "no", label: { en: "Never champion", sv: "Aldrig mästare", es: "Nunca campeón" } },
    ],
    items: [
      { label: "Stirling Moss", group: "no", show: { en: "4× runner-up", sv: "4× tvåa", es: "4× subcampeón" }, wiki: "Stirling_Moss" },
      { label: "Kimi Räikkönen", group: "yes", show: "2007", wiki: "Kimi_Räikkönen" },
      { label: "Sergio \"Checo\" Pérez", group: "no", show: { en: "best: 2nd (2023)", sv: "bäst: 2:a (2023)", es: "mejor: 2.º (2023)" }, wiki: "Sergio_Pérez" },
      { label: "Jenson Button", group: "yes", show: "2009", wiki: "Jenson_Button" },
      { label: "Gilles Villeneuve", group: "no", show: { en: "best: 2nd (1979)", sv: "bäst: 2:a (1979)", es: "mejor: 2.º (1979)" }, wiki: "Gilles_Villeneuve" },
      { label: "Nico Rosberg", group: "yes", show: "2016", wiki: "Nico_Rosberg" },
      { label: "Felipe Massa", group: "no", show: { en: "lost 2008 by 1 point", sv: "förlorade 2008 med 1 poäng", es: "perdió 2008 por 1 punto" }, wiki: "Felipe_Massa" },
      { label: "Damon Hill", group: "yes", show: "1996", wiki: "Damon_Hill" },
    ],
  },
  {
    id: "f1-firsttitle",
    cat: "f1",
    type: "order",
    prompt: { en: "Order by their FIRST world title", sv: "Sortera efter FÖRSTA VM-titeln", es: "Ordena por su PRIMER título mundial" },
    items: [
      { label: "Lewis Hamilton", value: 2008, show: "2008", wiki: "Lewis_Hamilton" },
      { label: "Ayrton Senna", value: 1988, show: "1988", wiki: "Ayrton_Senna" },
      { label: "Mika Häkkinen", value: 1998, show: "1998", wiki: "Mika_Häkkinen" },
      { label: "Michael Schumacher", value: 1994, show: "1994", wiki: "Michael_Schumacher" },
      { label: "Max Verstappen", value: 2021, show: "2021", wiki: "Max_Verstappen" },
    ],
  },
  {
    id: "f1-senna",
    cat: "f1",
    type: "estimate",
    prompt: { en: "How many Grands Prix did Ayrton Senna win?", sv: "Hur många Grand Prix vann Ayrton Senna?", es: "¿Cuántos Grandes Premios ganó Ayrton Senna?" },
    answer: "41",
    note: {
      en: "41 wins from 161 starts, and 65 pole positions.",
      sv: "41 segrar på 161 starter, och 65 pole positions.",
      es: "41 victorias en 161 carreras, y 65 poles.",
    },
  },
];
