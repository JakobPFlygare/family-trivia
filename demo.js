/*
 * Demo questions: one throwaway question per type, for trying the app
 * without spoiling the real bank. Open the site with ?demo to use them.
 */
window.DEMO_CATEGORIES = {
  demo: { icon: "🧪", name: { en: "Demo", sv: "Demo", es: "Demo" } },
};

window.DEMO_QUESTIONS = [
  {
    id: "demo-order",
    cat: "demo",
    type: "order",
    prompt: { en: "Smallest to largest", sv: "Minst till störst", es: "Del menor al mayor" },
    items: [
      { label: "7", value: 7, show: "7", emoji: "7️⃣" },
      { label: "3", value: 3, show: "3", emoji: "3️⃣" },
      { label: "10", value: 10, show: "10", emoji: "🔟" },
      { label: "1", value: 1, show: "1", emoji: "1️⃣" },
    ],
  },
  {
    id: "demo-group",
    cat: "demo",
    type: "group",
    prompt: { en: "Even or odd?", sv: "Jämnt eller udda?", es: "¿Par o impar?" },
    groups: [
      { key: "even", label: { en: "Even", sv: "Jämnt", es: "Par" } },
      { key: "odd", label: { en: "Odd", sv: "Udda", es: "Impar" } },
    ],
    items: [
      { label: "2", group: "even" },
      { label: "7", group: "odd" },
      { label: "10", group: "even" },
      { label: "15", group: "odd" },
      { label: "4", group: "even" },
      { label: "9", group: "odd" },
    ],
  },
  {
    id: "demo-odd",
    cat: "demo",
    type: "odd",
    prompt: { en: "Which one is NOT a fruit?", sv: "Vilken är INTE en frukt?", es: "¿Cuál NO es una fruta?" },
    items: [
      { label: { en: "Apple", sv: "Äpple", es: "Manzana" }, emoji: "🍎" },
      { label: { en: "Banana", sv: "Banan", es: "Plátano" }, emoji: "🍌" },
      { label: { en: "Carrot", sv: "Morot", es: "Zanahoria" }, emoji: "🥕", odd: true },
      { label: { en: "Grapes", sv: "Vindruvor", es: "Uvas" }, emoji: "🍇" },
    ],
    note: { en: "This is a demo question.", sv: "Det här är en demofråga.", es: "Esta es una pregunta de prueba." },
  },
  {
    id: "demo-estimate",
    cat: "demo",
    type: "estimate",
    prompt: { en: "How many days are there in a leap year?", sv: "Hur många dagar har ett skottår?", es: "¿Cuántos días tiene un año bisiesto?" },
    emoji: "📅",
    answer: "366",
  },
  {
    id: "demo-timeline",
    cat: "demo",
    type: "timeline",
    prompt: { en: "Where do the numbered months fit?", sv: "Var passar de numrerade månaderna in?", es: "¿Dónde encajan los meses numerados?" },
    anchors: [
      { label: { en: "January", sv: "Januari", es: "Enero" }, value: 1, show: "1" },
      { label: { en: "April", sv: "April", es: "Abril" }, value: 4, show: "4" },
      { label: { en: "September", sv: "September", es: "Septiembre" }, value: 9, show: "9" },
    ],
    items: [
      { label: { en: "February", sv: "Februari", es: "Febrero" }, value: 2, show: "2", emoji: "❄️" },
      { label: { en: "December", sv: "December", es: "Diciembre" }, value: 12, show: "12", emoji: "🎄" },
      { label: { en: "June", sv: "Juni", es: "Junio" }, value: 6, show: "6", emoji: "☀️" },
    ],
  },
  {
    id: "demo-duel",
    cat: "demo",
    type: "duel",
    prompt: { en: "Which is heavier?", sv: "Vilken är tyngst?", es: "¿Cuál pesa más?" },
    pairs: [
      [{ label: { en: "Elephant", sv: "Elefant", es: "Elefante" }, value: 5000, show: "≈ 5 t", emoji: "🐘" }, { label: { en: "Mouse", sv: "Mus", es: "Ratón" }, value: 0.02, show: "≈ 20 g", emoji: "🐭" }],
      [{ label: { en: "A bicycle", sv: "En cykel", es: "Una bicicleta" }, value: 15, show: "≈ 15 kg", emoji: "🚲" }, { label: { en: "A car", sv: "En bil", es: "Un coche" }, value: 1500, show: "≈ 1.5 t", emoji: "🚗" }],
    ],
  },
  {
    id: "demo-match",
    cat: "demo",
    type: "match",
    prompt: { en: "Match the animal to its sound", sv: "Para ihop djuret med lätet", es: "Relaciona el animal con su sonido" },
    pairs: [
      { left: { label: { en: "Dog", sv: "Hund", es: "Perro" }, emoji: "🐶" }, right: { label: { en: "Woof", sv: "Voff", es: "Guau" } } },
      { left: { label: { en: "Cat", sv: "Katt", es: "Gato" }, emoji: "🐱" }, right: { label: { en: "Meow", sv: "Mjau", es: "Miau" } } },
      { left: { label: { en: "Cow", sv: "Ko", es: "Vaca" }, emoji: "🐮" }, right: { label: { en: "Moo", sv: "Mu", es: "Mu" } } },
      { left: { label: { en: "Duck", sv: "Anka", es: "Pato" }, emoji: "🦆" }, right: { label: { en: "Quack", sv: "Kvack", es: "Cuac" } } },
    ],
  },
  {
    id: "demo-pair",
    cat: "demo",
    type: "pair",
    prompt: { en: "Which two are the same colour?", sv: "Vilka två har samma färg?", es: "¿Cuáles dos son del mismo color?" },
    items: [
      { label: { en: "Tomato", sv: "Tomat", es: "Jitomate" }, emoji: "🍅", pair: true, show: { en: "red", sv: "röd", es: "rojo" } },
      { label: { en: "Banana", sv: "Banan", es: "Plátano" }, emoji: "🍌", show: { en: "yellow", sv: "gul", es: "amarillo" } },
      { label: { en: "Strawberry", sv: "Jordgubbe", es: "Fresa" }, emoji: "🍓", pair: true, show: { en: "red", sv: "röd", es: "rojo" } },
      { label: { en: "Blueberry", sv: "Blåbär", es: "Arándano" }, emoji: "🫐", show: { en: "blue", sv: "blå", es: "azul" } },
    ],
  },
  {
    id: "demo-mapname",
    cat: "demo",
    type: "mapname",
    prompt: { en: "Name the pinned continents", sv: "Vilka kontinenter är markerade?", es: "¿Qué continentes están marcados?" },
    view: [-170, -57, 180, 80],
    pins: [
      { lat: 5, lon: 20, label: { en: "Africa", sv: "Afrika", es: "África" } },
      { lat: -12, lon: -58, label: { en: "South America", sv: "Sydamerika", es: "Sudamérica" } },
      { lat: -25, lon: 134, label: { en: "Australia", sv: "Australien", es: "Australia" } },
    ],
  },
  {
    id: "demo-mapplace",
    cat: "demo",
    type: "mapplace",
    prompt: { en: "Which pin is which ocean?", sv: "Vilken nål är vilket hav?", es: "¿Qué punto es cada océano?" },
    view: [-170, -57, 180, 80],
    pins: [
      { lat: 15, lon: -38, label: { en: "Atlantic", sv: "Atlanten", es: "Atlántico" } },
      { lat: -25, lon: 78, label: { en: "Indian Ocean", sv: "Indiska oceanen", es: "Índico" } },
      { lat: 5, lon: -140, label: { en: "Pacific", sv: "Stilla havet", es: "Pacífico" } },
    ],
  },
  {
    id: "demo-mapcolor",
    cat: "demo",
    type: "mapcolor",
    prompt: { en: "What is the coloured country?", sv: "Vilket är det färgade landet?", es: "¿Cuál es el país coloreado?" },
    view: [-85, -56, -33, 13],
    highlight: ["Brazil"],
    items: [
      { label: { en: "The biggest country in South America", sv: "Sydamerikas största land", es: "El país más grande de Sudamérica" }, odd: true },
      { label: { en: "A country in Africa", sv: "Ett land i Afrika", es: "Un país de África" } },
      { label: { en: "An island", sv: "En ö", es: "Una isla" } },
      { label: { en: "The smallest country in the world", sv: "Världens minsta land", es: "El país más pequeño del mundo" } },
    ],
  },
  {
    id: "demo-mapzones",
    cat: "demo",
    type: "mapzones",
    rank: true,
    prompt: { en: "Which half has more people?", sv: "Vilken halva har flest invånare?", es: "¿Qué mitad tiene más habitantes?" },
    view: [-170, -57, 180, 80],
    zones: [
      { label: { en: "West of 0°", sv: "Väster om 0°", es: "Al oeste de 0°" }, box: [-180, -60, 0, 85], at: [-60, 20], value: 1, show: { en: "≈ 1.4 bn", sv: "≈ 1,4 mdr", es: "≈ 1400 mill." } },
      { label: { en: "East of 0°", sv: "Öster om 0°", es: "Al este de 0°" }, box: [0, -60, 180, 85], at: [90, 20], value: 2, show: { en: "≈ 6.7 bn", sv: "≈ 6,7 mdr", es: "≈ 6700 mill." } },
    ],
  },
  {
    id: "demo-tune",
    cat: "demo",
    type: "tune",
    ask: "song",
    points: 2,
    prompt: { en: "Name the song and the artist", sv: "Vad heter låten och vem framför den?", es: "¿Cómo se llama la canción y quién la canta?" },
    track: 1422649021,
    title: "Waterloo",
    artist: "ABBA",
  },
];
