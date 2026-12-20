/* Family Trivia – vanilla JS, no build step. State lives in localStorage. */
(() => {
  // ?demo swaps in throwaway sample questions with their own saved state,
  // so trying the app never spoils or uses up real questions.
  const DEMO = new URLSearchParams(location.search).has("demo");
  const STORE = DEMO ? "familyTrivia.demo" : "familyTrivia.v1";
  const QUESTIONS = DEMO ? window.DEMO_QUESTIONS : window.QUESTIONS;
  const CATEGORIES = DEMO ? window.DEMO_CATEGORIES : window.CATEGORIES;

  // ---------- UI strings ----------
  const UI = {
    subtitle: { en: "Questions where you can reason your way to points", sv: "Frågor där man kan resonera sig fram till poäng", es: "Preguntas donde puedes razonar para ganar puntos" },
    demoOn: { en: "Demo mode: sample questions, one per type. Nothing here touches the real game.", sv: "Demoläge: exempelfrågor, en per typ. Inget här påverkar det riktiga spelet.", es: "Modo demo: preguntas de ejemplo, una por tipo. Nada aquí afecta al juego real." },
    demoTry: { en: "Try every question type (demo)", sv: "Testa alla frågetyper (demo)", es: "Prueba todos los tipos de pregunta (demo)" },
    demoExit: { en: "Leave demo", sv: "Lämna demo", es: "Salir del demo" },
    players: { en: "Players", sv: "Spelare", es: "Jugadores" },
    addPlayer: { en: "Add a player…", sv: "Lägg till spelare…", es: "Añadir jugador…" },
    add: { en: "Add", sv: "Lägg till", es: "Añadir" },
    categories: { en: "Categories", sv: "Kategorier", es: "Categorías" },
    left: { en: "questions left", sv: "frågor kvar", es: "preguntas restantes" },
    start: { en: "Start", sv: "Starta", es: "Empezar" },
    resume: { en: "Back to the question", sv: "Tillbaka till frågan", es: "Volver a la pregunta" },
    scores: { en: "Scores", sv: "Poäng", es: "Puntos" },
    resetScores: { en: "Reset scores", sv: "Nollställ poäng", es: "Reiniciar puntos" },
    resetUsed: { en: "Forget played questions", sv: "Glöm spelade frågor", es: "Olvidar preguntas jugadas" },
    confirmScores: { en: "Set every score to 0?", sv: "Sätta alla poäng till 0?", es: "¿Poner todos los puntos a 0?" },
    confirmUsed: { en: "Make all played questions available again?", sv: "Göra alla spelade frågor tillgängliga igen?", es: "¿Volver a habilitar todas las preguntas jugadas?" },
    reveal: { en: "Show answer", sv: "Visa svar", es: "Mostrar respuesta" },
    answer: { en: "Answer", sv: "Svar", es: "Respuesta" },
    whoRight: { en: "Who got it?", sv: "Vem hade rätt?", es: "¿Quién acertó?" },
    next: { en: "Save & next question", sv: "Spara & nästa fråga", es: "Guardar y siguiente" },
    skip: { en: "Skip", sv: "Hoppa över", es: "Saltar" },
    home: { en: "Menu", sv: "Meny", es: "Menú" },
    close: { en: "Close", sv: "Stäng", es: "Cerrar" },
    noneLeft: { en: "No questions left in these categories. Pick more, or forget played questions.", sv: "Inga frågor kvar i de här kategorierna. Välj fler eller glöm spelade frågor.", es: "No quedan preguntas en estas categorías. Elige más u olvida las preguntas jugadas." },
    question: { en: "Question", sv: "Fråga", es: "Pregunta" },
    pt: { en: "pt", sv: "p", es: "pt" },
    pts: { en: "pts", sv: "p", es: "pts" },
    vs: { en: "vs", sv: "mot", es: "vs" },
    writeAs: { en: "Write your answer as letters, e.g.", sv: "Skriv svaret som bokstäver, t.ex.", es: "Escribe la respuesta con letras, p. ej." },
    writeGroups: { en: "Write the letters under each group.", sv: "Skriv bokstäverna under varje grupp.", es: "Escribe las letras debajo de cada grupo." },
    writeOdd: { en: "Write the letter of the odd one out.", sv: "Skriv bokstaven för den som inte hör hemma.", es: "Escribe la letra del que no encaja." },
    writeEstimate: { en: "Write a number. Closest wins.", sv: "Skriv ett tal. Närmast vinner.", es: "Escribe un número. Gana el más cercano." },
    writeTimeline: { en: "Write the gap letter for each numbered event, e.g.", sv: "Skriv luckans bokstav för varje numrerad händelse, t.ex.", es: "Escribe la letra del hueco para cada evento numerado, p. ej." },
    writePairs: { en: "Write the winning letter for each duel, e.g.", sv: "Skriv vinnarens bokstav i varje duell, t.ex.", es: "Escribe la letra ganadora de cada duelo, p. ej." },
    writeMatch: { en: "Write number + letter, e.g.", sv: "Skriv siffra + bokstav, t.ex.", es: "Escribe número + letra, p. ej." },
    writePair: { en: "Write the two letters.", sv: "Skriv de två bokstäverna.", es: "Escribe las dos letras." },
    writeMapName: { en: "Write a name for each number.", sv: "Skriv ett namn för varje siffra.", es: "Escribe un nombre para cada número." },
    writeMapColor: { en: "Write the letter of the right answer.", sv: "Skriv bokstaven för rätt svar.", es: "Escribe la letra de la respuesta correcta." },
    mapLoading: { en: "Loading map…", sv: "Laddar karta…", es: "Cargando mapa…" },
    mapFail: { en: "The map needs internet the first time. Tap to try again.", sv: "Kartan behöver internet första gången. Tryck för att försöka igen.", es: "El mapa necesita internet la primera vez. Toca para reintentar." },
    // board game
    teams: { en: "Teams", sv: "Lag", es: "Equipos" },
    addTeam: { en: "Add a team…", sv: "Lägg till lag…", es: "Añadir equipo…" },
    boardGame: { en: "Board game", sv: "Brädspel", es: "Juego de tablero" },
    boardPitch: { en: "Pick a tile, play three questions worth 1, 2 and 3 points. The team that wins the run picks the next tile.", sv: "Välj en ruta och spela tre frågor värda 1, 2 och 3 poäng. Laget som vinner rundan väljer nästa ruta.", es: "Elige una casilla y jugad tres preguntas de 1, 2 y 3 puntos. El equipo que gana la ronda elige la siguiente casilla." },
    runsLabel: { en: "Runs before the final", sv: "Rundor före finalen", es: "Rondas antes de la final" },
    startGame: { en: "Start board game", sv: "Starta brädspelet", es: "Empezar el juego" },
    continueGame: { en: "Continue the game", sv: "Fortsätt spelet", es: "Continuar el juego" },
    endGame: { en: "End the board game", sv: "Avsluta brädspelet", es: "Terminar el juego" },
    confirmEnd: { en: "End the board game? Scores are kept.", sv: "Avsluta brädspelet? Poängen sparas.", es: "¿Terminar el juego? Los puntos se guardan." },
    confirmNew: { en: "Start a new game? Scores go back to 0.", sv: "Starta nytt spel? Poängen nollställs.", es: "¿Empezar un juego nuevo? Los puntos vuelven a 0." },
    needTeams: { en: "Add at least one team first.", sv: "Lägg till minst ett lag först.", es: "Añade al menos un equipo primero." },
    freePlay: { en: "Free play", sv: "Fritt spel", es: "Juego libre" },
    rulesTitle: { en: "Rules", sv: "Regler", es: "Reglas" },
    rules: {
      en: ["Each run is three questions on one theme, worth 1, 2 and 3 points.", "Double or nothing: before the third question, write D on your paper to go all in. Right doubles that question, wrong loses everything your team won in the run.", "🃏 Joker: once per game, a team can play its joker when a run starts. Everything it scores in that run counts double.", "✨ Golden questions turn up at random and are worth double.", "🦹 One tile hides a steal: if the team that picked it gets the last question right, it takes 3 points from the leader.", "🏁 Grand final: one last question. Each team bets 0, ¼, ½ or all of its score."],
      sv: ["Varje runda är tre frågor på ett tema, värda 1, 2 och 3 poäng.", "Dubbelt eller inget: före tredje frågan skriver man D på lappen för att satsa allt. Rätt dubblar frågan, fel kostar allt laget vann i rundan.", "🃏 Joker: en gång per spel kan ett lag spela sin joker när en runda börjar. Allt laget får i den rundan räknas dubbelt.", "✨ Gyllene frågor dyker upp slumpvis och ger dubbla poäng.", "🦹 En ruta döljer en stöld: om laget som valde den svarar rätt på sista frågan tar det 3 poäng från ledaren.", "🏁 Final: en sista fråga. Varje lag satsar 0, ¼, ½ eller alla sina poäng."],
      es: ["Cada ronda son tres preguntas de un tema, de 1, 2 y 3 puntos.", "Doble o nada: antes de la tercera pregunta, escribe D en tu papel para ir con todo. Si aciertas, esa pregunta vale doble; si fallas, pierdes todo lo ganado en la ronda.", "🃏 Comodín: una vez por juego, un equipo puede jugar su comodín al empezar una ronda. Todo lo que gane en esa ronda vale doble.", "✨ Las preguntas doradas aparecen al azar y valen doble.", "🦹 Una casilla esconde un robo: si el equipo que la eligió acierta la última pregunta, le quita 3 puntos al líder.", "🏁 Gran final: una última pregunta. Cada equipo apuesta 0, ¼, ½ o todos sus puntos."],
    },
    run: { en: "Run", sv: "Runda", es: "Ronda" },
    of: { en: "of", sv: "av", es: "de" },
    pickTile: { en: "Pick a tile", sv: "Välj en ruta", es: "Elige una casilla" },
    picks: { en: "picks", sv: "väljer", es: "elige" },
    pickedBy: { en: "Picked by", sv: "Vald av", es: "Elegida por" },
    stealTile: { en: "Steal tile! If {t} gets the last question right, it takes 3 points from the leader.", sv: "Stöldruta! Om {t} svarar rätt på sista frågan tar laget 3 poäng från ledaren.", es: "¡Casilla de robo! Si {t} acierta la última pregunta, le quita 3 puntos al líder." },
    jokerQ: { en: "Play your joker on this run? Everything you score in it counts double. One per game.", sv: "Spela jokern i den här rundan? Allt ni får i den räknas dubbelt. En per spel.", es: "¿Jugáis el comodín en esta ronda? Todo lo que ganéis vale doble. Uno por juego." },
    jokerUsed: { en: "used", sv: "använd", es: "usado" },
    startRun: { en: "Start · 1, 2 and 3 points", sv: "Starta · 1, 2 och 3 poäng", es: "Empezar · 1, 2 y 3 puntos" },
    lastQ: { en: "Last question · 3 points", sv: "Sista frågan · 3 poäng", es: "Última pregunta · 3 puntos" },
    dblText: { en: "Double or nothing? Write D on your paper to go all in. Right doubles this question; wrong loses everything your team won in this run.", sv: "Dubbelt eller inget? Skriv D på lappen för att satsa allt. Rätt dubblar frågan, fel kostar allt laget vann i rundan.", es: "¿Doble o nada? Escribe D en tu papel para ir con todo. Si aciertas, esta pregunta vale doble; si fallas, pierdes todo lo ganado en la ronda." },
    atStake: { en: "At stake", sv: "Insats", es: "En juego" },
    showQ: { en: "Show the question", sv: "Visa frågan", es: "Mostrar la pregunta" },
    saveCont: { en: "Save & continue", sv: "Spara & fortsätt", es: "Guardar y seguir" },
    golden: { en: "Golden question: double points!", sv: "Gyllene fråga: dubbla poäng!", es: "¡Pregunta dorada: puntos dobles!" },
    winsRun: { en: "wins the run", sv: "vinner rundan", es: "gana la ronda" },
    lostAll: { en: "went double or nothing and lost the run's points", sv: "satsade allt och förlorade rundans poäng", es: "fue a doble o nada y perdió los puntos de la ronda" },
    stole: { en: "{t} steals {n} points from {v}!", sv: "{t} stjäl {n} poäng från {v}!", es: "¡{t} le roba {n} puntos a {v}!" },
    stealMissed: { en: "The steal failed.", sv: "Stölden misslyckades.", es: "El robo falló." },
    toBoard: { en: "Back to the board", sv: "Tillbaka till brädet", es: "Volver al tablero" },
    toFinal: { en: "On to the grand final", sv: "Vidare till finalen", es: "A la gran final" },
    final: { en: "Grand final", sv: "Final", es: "Gran final" },
    finalText: { en: "One last question for everyone. Each team writes its bet on paper: 0, ¼, ½ or all of its score. Right wins the bet, wrong loses it.", sv: "En sista fråga för alla. Varje lag skriver sin insats på lappen: 0, ¼, ½ eller alla sina poäng. Rätt vinner insatsen, fel förlorar den.", es: "Una última pregunta para todos. Cada equipo escribe su apuesta: 0, ¼, ½ o todos sus puntos. Si acierta la gana, si falla la pierde." },
    bet: { en: "Bet", sv: "Insats", es: "Apuesta" },
    all: { en: "All", sv: "Allt", es: "Todo" },
    wins: { en: "wins!", sv: "vinner!", es: "¡gana!" },
    newGame: { en: "New board game", sv: "Nytt brädspel", es: "Nuevo juego" },
    noBoard: { en: "Not enough unplayed questions for a board. Pick more categories, or forget played questions.", sv: "För få ospelade frågor för ett bräde. Välj fler kategorier eller glöm spelade frågor.", es: "No hay suficientes preguntas sin jugar para un tablero. Elige más categorías u olvida las preguntas jugadas." },
    types: {
      order: { en: "Put in order", sv: "Sortera", es: "Ordena" },
      group: { en: "Sort into groups", sv: "Dela in i grupper", es: "Agrupa" },
      odd: { en: "Odd one out", sv: "Udda ut", es: "El intruso" },
      estimate: { en: "Closest wins", sv: "Närmast vinner", es: "Gana el más cercano" },
      timeline: { en: "Timeline", sv: "Tidslinje", es: "Línea del tiempo" },
      duel: { en: "Head to head", sv: "Duell", es: "Cara a cara" },
      match: { en: "Match up", sv: "Para ihop", es: "Relaciona" },
      pair: { en: "Find the pair", sv: "Hitta paret", es: "Encuentra la pareja" },
      mapname: { en: "Name the pins", sv: "Namnge nålarna", es: "Nombra los puntos" },
      mapplace: { en: "Place on the map", sv: "Placera på kartan", es: "Ubica en el mapa" },
      mapcolor: { en: "Map colours", sv: "Kartfärger", es: "Colores del mapa" },
    },
  };

  // ---------- state ----------
  const defaults = {
    lang: "en",
    players: [],
    used: [],
    cats: Object.keys(CATEGORIES),
    current: null, // { id, revealed, marks: {playerId: 0|0.5|1} }
    paused: false, // true while the menu is open on top of a question
    count: 0,
    runs: 4, // board game: runs before the grand final
    game: null, // the board game in progress, see newGame()
  };
  let S = load();
  let showBoard = false;

  function load() {
    try {
      const s = { ...defaults, ...JSON.parse(localStorage.getItem(STORE) || "{}") };
      if (s.current && !QUESTIONS.some((q) => q.id === s.current.id)) s.current = null;
      if (s.game && !s.game.tiles.every((tl) => tl.qs.every((id) => QUESTIONS.some((q) => q.id === id)))) s.game = null;
      return s;
    } catch {
      return { ...defaults };
    }
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(S)); } catch { /* private mode: play without saving */ }
  }

  // ---------- helpers ----------
  const t = (x) => (x == null ? "" : typeof x === "string" ? x : x[S.lang] ?? x.en);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = (i) => String.fromCharCode(65 + i);
  const byId = (id) => QUESTIONS.find((q) => q.id === id);
  const uid = () => Math.random().toString(36).slice(2, 9);
  const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace(".0", ""));

  // Deterministic randomness per question, so letters stay the same after a reload.
  function seeded(seedStr) {
    let h = 2166136261;
    for (const c of seedStr) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => {
      h += 0x6d2b79f5;
      let x = Math.imul(h ^ (h >>> 15), 1 | h);
      x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rnd) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const cmp = (q, a, b) => (q.desc ? b.value - a.value : a.value - b.value);

  // Builds what a question shows: letters, numbers and slots, stable per question.
  function layout(q) {
    const rnd = seeded(q.id);
    if (q.type === "timeline") {
      const anchors = [...q.anchors].sort((a, b) => a.value - b.value);
      const slot = (v) => L(anchors.filter((a) => a.value < v).length);
      const items = shuffle(q.items, rnd).map((it, i) => ({ ...it, letter: String(i + 1), slot: slot(it.value) }));
      return { anchors, items };
    }
    if (q.type === "duel") {
      const duels = q.pairs.map((p, i) => {
        const [a, b] = rnd() < 0.5 ? [p[0], p[1]] : [p[1], p[0]];
        const better = q.lower ? (a.value < b.value ? "A" : "B") : a.value > b.value ? "A" : "B";
        return { n: i + 1, a: { ...a, letter: "A" }, b: { ...b, letter: "B" }, win: better };
      });
      return { duels };
    }
    if (q.type === "match") {
      const left = shuffle(q.pairs, rnd).map((p, i) => ({ ...p.left, letter: String(i + 1), right: p.right }));
      const right = shuffle(q.pairs.map((p) => p.right), rnd).map((r, i) => ({ ...r, letter: L(i) }));
      for (const l of left) l.answer = right.find((r) => r === l.right || r.label === l.right.label).letter;
      return { left, right };
    }
    if (q.type === "mapname") {
      return { pins: q.pins.map((p, i) => ({ ...p, letter: String(i + 1) })) };
    }
    if (q.type === "mapplace") {
      const pins = shuffle(q.pins, rnd).map((p, i) => ({ ...p, letter: L(i) }));
      const names = shuffle(pins, rnd).map((p, i) => ({ ...p, answer: p.letter, letter: String(i + 1) }));
      return { pins, names };
    }
    let items = shuffle(q.items || [], rnd);
    // An order question must never be shown already sorted.
    if (q.type === "order" && items.every((it, i) => i === 0 || cmp(q, items[i - 1], it) <= 0)) items.push(items.shift());
    return { items: items.map((it, i) => ({ ...it, letter: L(i) })) };
  }

  // ---------- images (Wikipedia thumbnails, cached) ----------
  const IMG_KEY = "familyTrivia.img";
  let imgCache = {};
  try { imgCache = JSON.parse(localStorage.getItem(IMG_KEY) || "{}"); } catch { /* ignore */ }
  const pending = {};
  function hydrateImages() {
    document.querySelectorAll("[data-wiki]").forEach(async (el) => {
      const title = el.dataset.wiki;
      if (imgCache[title] === undefined) {
        pending[title] ??= fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
          .then((r) => (r.ok ? r.json() : {}))
          .then((j) => j.thumbnail?.source || null)
          .catch(() => undefined); // offline: try again next time
        const url = await pending[title];
        if (url !== undefined) {
          imgCache[title] = url;
          try { localStorage.setItem(IMG_KEY, JSON.stringify(imgCache)); } catch { /* ignore */ }
        }
      }
      setImg(el, imgCache[title]);
    });
  }
  function setImg(el, url) {
    if (url) {
      el.style.backgroundImage = `url("${url}")`;
      el.textContent = "";
    } else if (!el.textContent.trim()) {
      el.classList.add("noimg");
    }
  }

  // ---------- maps ----------
  // A map is a placeholder in the HTML; the SVG goes in once the world data has loaded.
  function mapBlock(q, d, revealed) {
    return `<div class="map" data-map="${q.id}" data-rev="${revealed ? 1 : 0}"><div class="map-msg">${t(UI.mapLoading)}</div></div>`;
  }
  function hydrateMaps() {
    const els = document.querySelectorAll("[data-map]");
    if (!els.length) return;
    window.WorldMap.load().then(
      () => els.forEach((el) => {
        const q = byId(el.dataset.map);
        const d = layout(q);
        const rev = el.dataset.rev === "1";
        const pins = (d.pins || []).map((p) => ({ ...p, tag: p.letter, label: rev ? t(p.label) : null, cls: rev ? "rev" : "" }));
        const highlight = [...(q.highlight || []), ...(q.pins || []).filter((p) => p.country).map((p) => p.country)];
        el.innerHTML = window.WorldMap.svg({ view: q.view, highlight, pins, boxW: el.clientWidth || 800, boxH: window.innerHeight * 0.64 });
      }),
      () => els.forEach((el) => (el.innerHTML = `<button class="map-msg" data-act="retryMap">${t(UI.mapFail)}</button>`))
    );
  }

  // ---------- keep the screen awake while playing ----------
  let wakeLock = null;
  async function keepAwake() {
    try {
      if ("wakeLock" in navigator && !wakeLock && document.visibilityState === "visible") {
        wakeLock = await navigator.wakeLock.request("screen");
        wakeLock.addEventListener("release", () => (wakeLock = null));
      }
    } catch { /* not supported or refused */ }
  }
  document.addEventListener("visibilitychange", () => S.current && keepAwake());

  // ---------- picking ----------
  function pool() {
    return QUESTIONS.filter((q) => S.cats.includes(q.cat) && !S.used.includes(q.id));
  }
  function nextQuestion() {
    keepAwake();
    S.paused = false;
    const p = pool();
    if (!p.length) {
      S.current = null;
      save();
      alert(t(UI.noneLeft));
      return render();
    }
    // Avoid repeating the last category or question type when possible.
    // The demo goes through its questions in order, one per type.
    let from = DEMO ? [p[0]] : null;
    if (!from)
      from = p.filter((q) => q.cat !== S.lastCat && q.type !== S.lastType);
    if (!from.length) from = p.filter((q) => q.cat !== S.lastCat);
    if (!from.length) from = p;
    const q = from[Math.floor(Math.random() * from.length)];
    S.current = { id: q.id, revealed: false, marks: {} };
    S.count += 1;
    save();
    render();
    window.scrollTo(0, 0);
  }
  function finishQuestion(score) {
    if (S.game) {
      gameFinish(score);
      save();
      render();
      return window.scrollTo(0, 0);
    }
    const q = byId(S.current.id);
    if (score) {
      for (const p of S.players) p.score += (S.current.marks[p.id] || 0) * (q.points || 1);
    }
    if (!S.used.includes(q.id)) S.used.push(q.id);
    S.lastCat = q.cat;
    S.lastType = q.type;
    nextQuestion();
  }

  // ---------- board game ----------
  // S.game = { rounds, done, tiles: [{ icon, name, qs: [3 ids], done, winner }], steal: tile index,
  //   golden: [ids], picker: team id, jokers: { teamId: true once used },
  //   run: null | { tile, step 0–2, phase "intro"|"q"|"wager"|"summary", joker: [ids], pts, dbl, lost, last, stole },
  //   final: null | { id, phase "wager"|"q"|"done", tier: { teamId: 0|0.25|0.5|1 }, delta } }
  const level = (q) => q.level || (window.LEVELS || {})[q.id] || 2;
  const TYPE_THEMES = [
    { icon: "🔢", types: ["order"], name: { en: "Put in order", sv: "Sortera", es: "Ordena" } },
    { icon: "⏳", types: ["timeline"], name: { en: "Timelines", sv: "Tidslinjer", es: "Líneas del tiempo" } },
    { icon: "⚔️", types: ["duel"], name: UI.types.duel },
    { icon: "🔗", types: ["match", "pair"], name: { en: "Match & pair", sv: "Para ihop", es: "Relaciona" } },
    { icon: "🧩", types: ["odd", "group"], name: { en: "Odd ones & groups", sv: "Udda & grupper", es: "Intrusos y grupos" } },
    { icon: "🎯", types: ["estimate"], name: UI.types.estimate },
    { icon: "📍", types: ["mapname", "mapplace"], name: { en: "Map pins", sv: "Kartnålar", es: "Puntos en el mapa" } },
    { icon: "🎨", types: ["mapcolor"], name: UI.types.mapcolor },
  ];
  const team = (id) => S.players.find((p) => p.id === id);
  const teamName = (id) => esc(team(id)?.name || "?");
  const fill = (s, vars) => s.replace(/\{(\w)\}/g, (_, k) => vars[k]);

  // Nine themes (about half categories, half question types), three unplayed
  // questions each: one easy, one medium, one hard when there are.
  function buildBoard() {
    const avail = QUESTIONS.filter((q) => (DEMO || S.cats.includes(q.cat)) && !S.used.includes(q.id));
    const taken = new Set();
    const pick3 = (qs) => {
      const free = shuffle(DEMO ? qs : qs.filter((q) => !taken.has(q.id)), Math.random);
      if (free.length < 3) return null;
      const chosen = [];
      for (const lv of [1, 2, 3]) {
        const q = free.find((x) => level(x) === lv);
        if (q) chosen.push(q);
      }
      for (const q of free) if (chosen.length < 3 && !chosen.includes(q)) chosen.push(q);
      chosen.sort((a, b) => level(a) - level(b));
      chosen.forEach((q) => taken.add(q.id));
      return chosen.map((q) => q.id);
    };
    const cats = shuffle(Object.entries(CATEGORIES), Math.random)
      .map(([k, c]) => ({ icon: c.icon, name: c.name, test: (q) => q.cat === k }));
    // The demo has one question per type, so its tiles just take any three.
    const types = shuffle(TYPE_THEMES, Math.random).map((th) => ({ ...th, test: (q) => DEMO || th.types.includes(q.type) }));
    const order = [];
    while (cats.length || types.length) {
      if (cats.length) order.push(cats.shift());
      if (types.length) order.push(types.shift());
    }
    const tiles = [];
    for (const th of order) {
      if (tiles.length === 9) break;
      const qs = pick3(avail.filter(th.test));
      if (qs) tiles.push({ icon: th.icon, name: th.name, qs, done: false, winner: null });
    }
    return shuffle(tiles, Math.random);
  }

  function newGame() {
    if (!S.players.length) return alert(t(UI.needTeams));
    if (S.players.some((p) => p.score) && !confirm(t(UI.confirmNew))) return;
    const tiles = buildBoard();
    if (tiles.length < 4) return alert(t(UI.noBoard));
    const odds = DEMO ? 0.3 : 0.12;
    S.players.forEach((p) => (p.score = 0));
    S.game = {
      rounds: Math.min(S.runs, tiles.length),
      done: 0,
      tiles,
      steal: Math.floor(Math.random() * tiles.length),
      golden: tiles.flatMap((tl) => tl.qs).filter(() => Math.random() < odds),
      picker: S.players[Math.floor(Math.random() * S.players.length)].id,
      jokers: {},
      run: null,
      final: null,
    };
    S.current = null;
    S.paused = false;
    keepAwake();
  }

  function openStep() {
    const g = S.game;
    g.run.phase = "q";
    S.current = { id: g.tiles[g.run.tile].qs[g.run.step], revealed: false, marks: {} };
  }

  // Points for the question on screen, before marks, jokers and doubles.
  function stepValue() {
    const g = S.game;
    if (!g?.run || !S.current) return null;
    return (g.run.step + 1) * (g.golden.includes(S.current.id) ? 2 : 1);
  }

  function gameFinish(score) {
    const g = S.game;
    const id = S.current.id;
    if (!S.used.includes(id)) S.used.push(id);
    if (g.final) return finishFinal(score);
    const r = g.run;
    const value = stepValue();
    const last = r.step === 2;
    for (const p of S.players) {
      const m = score ? S.current.marks[p.id] || 0 : 0;
      if (last) r.last[p.id] = m;
      if (score && last && r.dbl[p.id] && m === 0) {
        p.score -= r.pts[p.id] || 0;
        r.pts[p.id] = 0;
        r.lost[p.id] = true;
        continue;
      }
      const gain = m * value * (r.joker.includes(p.id) ? 2 : 1) * (last && r.dbl[p.id] ? 2 : 1);
      p.score += gain;
      r.pts[p.id] = (r.pts[p.id] || 0) + gain;
    }
    S.current = null;
    if (r.step === 0) { r.step = 1; openStep(); }
    else if (r.step === 1) { r.step = 2; r.phase = "wager"; }
    else endRun();
  }

  function endRun() {
    const g = S.game;
    const r = g.run;
    const tile = g.tiles[r.tile];
    if (r.tile === g.steal && r.last[g.picker] === 1) {
      const victim = S.players.filter((p) => p.id !== g.picker && p.score > 0).sort((a, b) => b.score - a.score)[0];
      if (victim) {
        const n = Math.min(3, victim.score);
        victim.score -= n;
        team(g.picker).score += n;
        r.stole = { from: victim.id, n };
      }
    }
    // Most points in the run wins; a tie goes to the team that is further behind.
    const best = Math.max(...S.players.map((p) => r.pts[p.id] || 0));
    const tied = S.players.filter((p) => (r.pts[p.id] || 0) === best).sort((a, b) => a.score - b.score);
    tile.done = true;
    tile.winner = best > 0 ? tied[0].id : null;
    g.picker = tied[0].id;
    g.done += 1;
    r.phase = "summary";
  }

  function startFinal() {
    const g = S.game;
    const onBoard = new Set(g.tiles.flatMap((tl) => tl.qs));
    const avail = QUESTIONS.filter((q) => (DEMO || S.cats.includes(q.cat)) && !S.used.includes(q.id));
    const fresh = avail.filter((q) => !onBoard.has(q.id) || DEMO);
    const from = [fresh.filter((q) => level(q) === 3), fresh.filter((q) => level(q) === 2), fresh, avail, QUESTIONS].find((l) => l.length);
    g.run = null;
    g.final = { id: from[Math.floor(Math.random() * from.length)].id, phase: "wager", tier: {}, delta: {} };
  }
  const betOf = (p, tier) => Math.round(p.score * tier * 2) / 2;

  function finishFinal(score) {
    const f = S.game.final;
    for (const p of S.players) {
      const m = score ? S.current.marks[p.id] || 0 : 0.5;
      const bet = betOf(p, f.tier[p.id] || 0);
      f.delta[p.id] = m === 1 ? bet : m === 0 ? -bet : 0;
      p.score += f.delta[p.id];
    }
    f.phase = "done";
    S.current = null;
  }

  // ---------- rendering ----------
  const app = document.getElementById("app");

  function langSwitch() {
    return `<div class="langs">${["en", "sv", "es"]
      .map((l) => `<button data-act="lang" data-v="${l}" class="${S.lang === l ? "on" : ""}">${l.toUpperCase()}</button>`)
      .join("")}</div>`;
  }

  function render() {
    document.documentElement.lang = S.lang;
    const q = S.current && !S.paused && byId(S.current.id);
    const inGame = S.game && !S.paused;
    app.innerHTML = (q ? questionView(q) : inGame ? gameView() : homeView()) + (showBoard ? boardView() : "");
    hydrateImages();
    hydrateMaps();
  }

  function homeView() {
    const left = pool().length;
    const counts = {};
    for (const q of QUESTIONS) if (!S.used.includes(q.id)) counts[q.cat] = (counts[q.cat] || 0) + 1;
    const rules = `<details class="rules"><summary>${t(UI.rulesTitle)}</summary><ul>${t(UI.rules).map((r) => `<li>${esc(r)}</li>`).join("")}</ul></details>`;
    const main = S.game
      ? `<button class="btn gold" data-act="resume">▶ ${t(UI.continueGame)}</button>${rules}
         <div class="small-links"><button data-act="endGame">${t(UI.endGame)}</button></div>`
      : S.current
        ? `<button class="btn" data-act="resume">▶ ${t(UI.resume)}</button>`
        : `<div class="panel"><h2>🎲 ${t(UI.boardGame)}</h2><p class="hint">${t(UI.boardPitch)}</p>
            <div class="runs"><span>${t(UI.runsLabel)}</span><div class="seg">${[3, 4, 5, 6]
              .map((n) => `<button data-act="runs" data-v="${n}" class="${S.runs === n ? "on" : ""}">${n}</button>`).join("")}</div></div>
            ${rules}
            <button class="btn gold" data-act="newGame">${t(UI.startGame)}</button></div>
          <button class="btn secondary" data-act="start" ${left ? "" : "disabled"}>${t(UI.freePlay)} · ${left} ${t(UI.left)}</button>`;
    return `
      <div class="topbar"><div class="spacer"></div>${langSwitch()}</div>
      <div class="hero"><h1>🧠 Family Trivia</h1><p>${t(UI.subtitle)}</p></div>
      ${DEMO ? `<div class="demo-banner">🧪 ${t(UI.demoOn)} <a href="./">${t(UI.demoExit)}</a></div>` : ""}

      <div class="panel">
        <h2>${t(UI.teams)}</h2>
        <div class="players">
          ${S.players.map((p) => `<span class="player-tag">${esc(p.name)} · ${fmt(p.score)}<button class="x" data-act="delPlayer" data-v="${p.id}" aria-label="remove">×</button></span>`).join("")}
        </div>
        <form class="add-row">
          <input name="name" placeholder="${t(UI.addTeam)}" autocomplete="off" autocapitalize="words" enterkeyhint="done">
          <button class="chip" type="submit">${t(UI.add)}</button>
        </form>
      </div>

      <div class="panel">
        <h2>${t(UI.categories)}</h2>
        <div class="cats">
          ${Object.entries(CATEGORIES).map(([k, c]) => `<button data-act="cat" data-v="${k}" class="${S.cats.includes(k) ? "on" : ""}">${c.icon} ${t(c.name)}<span class="count">${counts[k] || 0}</span></button>`).join("")}
        </div>
      </div>

      ${main}
      <div class="row" style="margin-top:10px">
        <button class="btn secondary" data-act="board">🏆 ${t(UI.scores)}</button>
      </div>
      <div class="small-links">
        <button data-act="resetScores">${t(UI.resetScores)}</button>
        <button data-act="resetUsed">${t(UI.resetUsed)} (${S.used.length})</button>
      </div>
      ${DEMO ? "" : `<div class="small-links"><a href="?demo">🧪 ${t(UI.demoTry)}</a></div>`}`;
  }

  function gameTopbar(label) {
    return `<div class="topbar">
        <button class="chip" data-act="home">☰ <span class="hide-xs">${t(UI.home)}</span></button>
        <span class="chip">${DEMO ? "🧪 " : ""}${label}</span>
        <div class="spacer"></div>
        <button class="chip" data-act="board" aria-label="${t(UI.scores)}">🏆</button>
        ${langSwitch()}
      </div>`;
  }
  const runLabel = (g) => `${t(UI.run)} ${Math.min(g.done + 1, g.rounds)} ${t(UI.of)} ${g.rounds}`;

  function teamStrip(extra = () => "") {
    const ranked = [...S.players].sort((a, b) => b.score - a.score);
    return `<div class="team-strip">${ranked
      .map((p) => `<div class="team-pill"><span class="name">${esc(p.name)}</span><span class="tot">${fmt(p.score)}</span>${extra(p)}</div>`)
      .join("")}</div>`;
  }

  function gameView() {
    const g = S.game;
    const r = g.run;
    const f = g.final;
    if (f?.phase === "done") {
      const ranked = [...S.players].sort((a, b) => b.score - a.score);
      const medal = ["🥇", "🥈", "🥉"];
      return `${gameTopbar(t(UI.final))}
        <div class="stage"><div class="stage-icon">🏆</div><h1>${esc(ranked[0].name)} ${t(UI.wins)}</h1></div>
        <div class="panel podium">${ranked
          .map((p, i) => `<div class="board-row"><span class="rank">${medal[i] || i + 1}</span><span class="name">${esc(p.name)}</span>
            <span class="delta ${f.delta[p.id] < 0 ? "neg" : ""}">${f.delta[p.id] > 0 ? "+" : ""}${fmt(f.delta[p.id] || 0)}</span><span class="pts">${fmt(p.score)}</span></div>`)
          .join("")}</div>
        <button class="btn gold" data-act="newGame">${t(UI.newGame)}</button>
        <div class="row" style="margin-top:10px"><button class="btn secondary" data-act="closeGame">${t(UI.home)}</button></div>`;
    }
    if (f) {
      const tiers = [[0, "0"], [0.25, "¼"], [0.5, "½"], [1, t(UI.all)]];
      return `${gameTopbar(t(UI.final))}
        <div class="stage"><div class="stage-icon">🏁</div><h1>${t(UI.final)}</h1><p>${t(UI.finalText)}</p></div>
        <div class="panel"><div class="bet-table">
          <div class="bet-row head"><span></span><span>${t(UI.scores)}</span>${tiers.slice(1).map(([, l]) => `<span>${l}</span>`).join("")}</div>
          ${[...S.players].sort((a, b) => b.score - a.score)
            .map((p) => `<div class="bet-row"><span class="name">${esc(p.name)}</span><span>${fmt(p.score)}</span>${tiers.slice(1).map(([v]) => `<span>${fmt(betOf(p, v))}</span>`).join("")}</div>`)
            .join("")}</div></div>
        <button class="btn gold" data-act="finalQ">${t(UI.showQ)}</button>`;
    }
    if (!r) {
      const picker = g.picker ? `<p><b>${teamName(g.picker)}</b> ${t(UI.picks)}</p>` : "";
      return `${gameTopbar(runLabel(g))}
        <div class="stage small"><h1>${t(UI.pickTile)}</h1>${picker}</div>
        <div class="grid">${g.tiles
          .map((tl, i) => `<button class="tile ${tl.done ? "done" : ""}" data-act="tile" data-v="${i}" ${tl.done ? "disabled" : ""}>
            <span class="ticon">${tl.icon}</span><span class="tname">${esc(t(tl.name))}</span>
            ${tl.done ? `<span class="twin">${tl.winner ? "🏅 " + teamName(tl.winner) : "–"}</span>` : ""}</button>`)
          .join("")}</div>
        ${teamStrip((p) => (g.jokers[p.id] ? "" : `<span class="joker-dot" title="Joker">🃏</span>`))}`;
    }
    const tile = g.tiles[r.tile];
    const head = `<div class="stage"><div class="stage-icon">${tile.icon}</div><h1>${esc(t(tile.name))}</h1>`;
    if (r.phase === "intro") {
      const steal = r.tile === g.steal ? `<div class="surprise">🦹 ${fill(t(UI.stealTile), { t: teamName(g.picker) })}</div>` : "";
      const jokers = S.players
        .map((p) => {
          const on = r.joker.includes(p.id);
          const used = g.jokers[p.id] && !on;
          return `<button class="joker ${on ? "on" : ""}" data-act="joker" data-v="${p.id}" ${used ? "disabled" : ""}>🃏 ${esc(p.name)}${used ? ` · ${t(UI.jokerUsed)}` : ""}</button>`;
        })
        .join("");
      return `${gameTopbar(runLabel(g))}${head}<p>${t(UI.pickedBy)} <b>${teamName(g.picker)}</b></p></div>${steal}
        <div class="panel"><p class="hint">${t(UI.jokerQ)}</p><div class="jokers">${jokers}</div></div>
        <button class="btn gold" data-act="runGo">${t(UI.startRun)}</button>`;
    }
    if (r.phase === "wager") {
      return `${gameTopbar(runLabel(g))}${head}<h2 class="sub-h">${t(UI.lastQ)}</h2><p>${t(UI.dblText)}</p></div>
        <div class="panel"><h2>${t(UI.atStake)}</h2>${teamStrip((p) => `<span class="stake">${fmt(r.pts[p.id] || 0)}</span>`)}</div>
        <button class="btn gold" data-act="runQ">${t(UI.showQ)}</button>`;
    }
    // summary
    const winner = tile.winner;
    const steal = r.tile === g.steal
      ? `<div class="surprise">🦹 ${r.stole ? fill(t(UI.stole), { t: teamName(g.picker), n: fmt(r.stole.n), v: teamName(r.stole.from) }) : t(UI.stealMissed)}</div>`
      : "";
    const rows = [...S.players]
      .sort((a, b) => (r.pts[b.id] || 0) - (r.pts[a.id] || 0))
      .map((p) => `<div class="board-row"><span class="name">${esc(p.name)}${r.joker.includes(p.id) ? " 🃏" : ""}${r.dbl[p.id] ? " D" : ""}
          ${r.lost[p.id] ? `<span class="dimtxt"> · ${t(UI.lostAll)}</span>` : ""}</span>
          <span class="delta">+${fmt(r.pts[p.id] || 0)}</span><span class="pts">${fmt(p.score)}</span></div>`)
      .join("");
    const last = g.done >= g.rounds || g.tiles.every((tl) => tl.done);
    return `${gameTopbar(`${t(UI.run)} ${g.done} ${t(UI.of)} ${g.rounds}`)}${head}
        <h2 class="sub-h">${winner ? `🏅 ${teamName(winner)} ${t(UI.winsRun)}` : ""}</h2></div>${steal}
        <div class="panel">${rows}</div>
        <button class="btn gold" data-act="${last ? "toFinal" : "toBoard"}">${t(last ? UI.toFinal : UI.toBoard)}</button>
        ${last ? "" : `<p class="center-note"><b>${teamName(g.picker)}</b> ${t(UI.picks)}</p>`}`;
  }

  function itemCard(it, extra = "", showVal = false, letter = it.letter) {
    const img = it.wiki
      ? `<div class="img" data-wiki="${esc(it.wiki)}">${it.emoji || ""}</div>`
      : it.emoji
        ? `<div class="img">${it.emoji}</div>`
        : `<div class="img noimg"></div>`;
    return `<div class="item ${extra}">${img}
      <div class="body">${letter != null ? `<div class="letter">${letter}</div>` : ""}
        <div class="txt"><div class="label">${esc(t(it.label))}</div>${it.sub ? `<div class="sub">${esc(t(it.sub))}</div>` : ""}</div>
        ${showVal && it.show != null ? `<div class="val">${esc(t(it.show))}</div>` : ""}
      </div></div>`;
  }

  function instruction(q, d) {
    switch (q.type) {
      case "order": return `${t(UI.writeAs)} <b>${d.items.slice(0, 3).map((i) => i.letter).reverse().join(" ")} …</b>`;
      case "group": return t(UI.writeGroups) + " " + q.groups.map((g) => `<b>${esc(t(g.label))}</b>`).join(" / ");
      case "odd": return t(UI.writeOdd);
      case "estimate": return t(UI.writeEstimate);
      case "timeline": return `${t(UI.writeTimeline)} <b>1C 2A</b>`;
      case "duel": return `${t(UI.writePairs)} <b>1A 2B 3B</b>`;
      case "match": return `${t(UI.writeMatch)} <b>1C 2A …</b>`;
      case "pair": return t(UI.writePair);
      case "mapname": return t(UI.writeMapName);
      case "mapplace": return `${t(UI.writeMatch)} <b>1C 2A …</b>`;
      case "mapcolor": return t(UI.writeMapColor);
      default: return "";
    }
  }

  // The board shown before the answer.
  function questionBody(q, d) {
    switch (q.type) {
      case "timeline": return timelineBlock(d, false);
      case "duel": return duelBlock(d, false);
      case "match": return `<div class="match">
          <div class="order-list">${d.left.map((it) => itemCard(it, "compact")).join("")}</div>
          <div class="order-list">${d.right.map((it) => itemCard(it, "compact")).join("")}</div></div>`;
      case "mapname": return mapBlock(q, d, false);
      case "mapplace": return mapBlock(q, d, false) + `<div class="items names">${d.names.map((n) => itemCard({ label: n.label, letter: n.letter }, "compact")).join("")}</div>`;
      case "mapcolor": return mapBlock(q, d, false) + `<div class="items names">${d.items.map((it) => itemCard(it, "compact")).join("")}</div>`;
      case "estimate": return q.wiki || q.emoji ? `<div class="items one">${itemCard({ label: "", wiki: q.wiki, emoji: q.emoji }, "pic", false, null)}</div>` : "";
      default: return `<div class="items">${d.items.map((it) => itemCard(it)).join("")}</div>`;
    }
  }

  function timelineBlock(d, revealed) {
    const slot = (letter) => {
      const placed = revealed ? d.items.filter((i) => i.slot === letter).sort((a, b) => a.value - b.value) : [];
      return `<div class="slot ${placed.length ? "filled" : ""}"><span class="slot-letter">${letter}</span>
        ${placed.map((it) => itemCard(it, "odd compact", true)).join("")}</div>`;
    };
    let html = "";
    d.anchors.forEach((a, i) => (html += slot(L(i)) + itemCard(a, "anchor compact", true, null)));
    html += slot(L(d.anchors.length));
    return `${revealed ? "" : `<div class="items mystery">${d.items.map((it) => itemCard(it)).join("")}</div>`}
      <div class="timeline">${html}</div>`;
  }

  function duelBlock(d, revealed) {
    return `<div class="duels">${d.duels
      .map((p) => {
        const cls = (l) => (revealed ? (p.win === l ? "odd" : "dim") : "");
        return `<div class="duel"><div class="duel-n">${p.n}</div>
          ${itemCard(p.a, "compact " + cls("A"), revealed)}<div class="vs">${t(UI.vs)}</div>${itemCard(p.b, "compact " + cls("B"), revealed)}</div>`;
      })
      .join("")}</div>`;
  }

  function questionView(q) {
    const d = layout(q);
    const cat = CATEGORIES[q.cat];
    const rev = S.current.revealed;
    const g = S.game;
    const golden = g?.run && g.golden.includes(q.id);
    const pts = g ? (g.final ? null : stepValue()) : q.points || 1;
    const top = g
      ? gameTopbar(g.final ? t(UI.final) : `${runLabel(g)} · ${g.run.step + 1}/3`)
      : gameTopbar(`${t(UI.question)} ${S.count}`);
    return `${top}
      ${golden ? `<div class="golden-banner">✨ ${t(UI.golden)} ✨</div>` : ""}
      <div class="qhead">
        <div class="qmeta">
          <span class="badge">${t(UI.types[q.type])}</span>
          <span class="badge cat">${g?.run ? g.tiles[g.run.tile].icon + " " + esc(t(g.tiles[g.run.tile].name)) : cat.icon + " " + t(cat.name)}</span>
          ${pts != null ? `<span class="badge pts ${golden ? "gold" : ""}">${pts} ${t(pts === 1 ? UI.pt : UI.pts)}</span>` : ""}
        </div>
        <h1 class="prompt">${esc(t(q.prompt))}</h1>
        <div class="instr">${instruction(q, d)}</div>
      </div>
      ${rev ? answerView(q, d) + scoringView() : questionBody(q, d) + `<button class="btn gold reveal-btn" data-act="reveal">👀 ${t(UI.reveal)}</button>`}
    `;
  }

  function answerView(q, d) {
    let key = "", body = "";
    if (q.type === "order") {
      const sorted = [...d.items].sort((a, b) => cmp(q, a, b));
      key = sorted.map((i) => i.letter).join(" → ");
      body = `<div class="order-list">${sorted.map((it) => itemCard(it, "", true)).join("")}</div>`;
    } else if (q.type === "group") {
      body = `<div class="groups">${q.groups
        .map((g) => {
          const members = d.items.filter((i) => i.group === g.key);
          return `<div class="group"><h4>${esc(t(g.label))} <span class="dimtxt">${members.map((m) => m.letter).join(" ")}</span></h4>
            <div class="order-list">${members.map((it) => itemCard(it, "", true)).join("")}</div></div>`;
        })
        .join("")}</div>`;
    } else if (q.type === "mapname") {
      body = mapBlock(q, d, true) + `<div class="items names">${d.pins.map((p) => itemCard({ label: p.label, letter: p.letter }, "compact")).join("")}</div>`;
    } else if (q.type === "mapplace") {
      key = d.names.map((n) => `${n.letter}${n.answer}`).join(" · ");
      body = mapBlock(q, d, true) + `<div class="items names">${d.names
        .map((n) => itemCard({ label: n.label, letter: n.letter, show: `→ ${n.answer}` }, "compact", true))
        .join("")}</div>`;
    } else if (q.type === "mapcolor") {
      const right = d.items.find((i) => i.odd);
      key = `${right.letter} · ${esc(t(right.label))}`;
      body = mapBlock(q, d, true) + `<div class="items names">${d.items.map((it) => itemCard(it, "compact " + (it.odd ? "odd" : "dim"))).join("")}</div>`;
    } else if (q.type === "odd" || q.type === "pair") {
      const hits = d.items.filter((i) => (q.type === "odd" ? i.odd : i.pair));
      key = hits.map((h) => `${h.letter} · ${esc(t(h.label))}`).join(" + ");
      body = `<div class="items">${d.items.map((it) => itemCard(it, hits.includes(it) ? "odd" : "dim", true)).join("")}</div>`;
    } else if (q.type === "estimate") {
      key = `<span class="big">${esc(t(q.answer))}</span>`;
    } else if (q.type === "timeline") {
      key = [...d.items].sort((a, b) => a.letter - b.letter).map((i) => `${i.letter}${i.slot}`).join(" · ");
      body = timelineBlock(d, true);
    } else if (q.type === "duel") {
      key = d.duels.map((p) => `${p.n}${p.win}`).join(" · ");
      body = duelBlock(d, true);
    } else if (q.type === "match") {
      key = d.left.map((l) => `${l.letter}${l.answer}`).join(" · ");
      body = `<div class="order-list">${d.left
        .map((l) => `<div class="match-row">${itemCard(l, "compact")}<div class="vs">→</div>${itemCard(d.right.find((r) => r.letter === l.answer), "compact odd", true)}</div>`)
        .join("")}</div>`;
    }
    return `<div class="answer"><h3>${t(UI.answer)}</h3>${key ? `<div class="key">${key}</div>` : ""}${body}${q.note ? `<div class="note">${esc(t(q.note))}</div>` : ""}</div>`;
  }

  function scoringView() {
    if (!S.players.length) {
      return `<div class="row"><button class="btn" data-act="next">${t(UI.next)}</button></div>`;
    }
    const marks = S.current.marks;
    const g = S.game;
    const r = g?.run;
    const f = g?.final;
    const opt = (p, v, cls, label) =>
      `<button data-act="mark" data-p="${p.id}" data-v="${v}" class="${cls} ${(marks[p.id] || 0) === v ? "on" : ""}">${label}</button>`;
    // Extra controls: the D (double or nothing) toggle on a run's last question,
    // and the bet on the grand final.
    const extra = (p) => {
      if (r && r.step === 2)
        return `<button data-act="dbl" data-v="${p.id}" class="dbl ${r.dbl[p.id] ? "on" : ""}" aria-label="Double or nothing">D</button>`;
      if (f) {
        const tiers = [[0, "0"], [0.25, "¼"], [0.5, "½"], [1, t(UI.all)]];
        return `<div class="seg bet"><span class="bet-l">${t(UI.bet)}</span>${tiers
          .map(([v, l]) => `<button data-act="tier" data-p="${p.id}" data-v="${v}" class="${(f.tier[p.id] || 0) === v ? "on" : ""}">${l}</button>`)
          .join("")}</div>`;
      }
      return "";
    };
    const tags = (p) => (r?.joker.includes(p.id) ? " 🃏" : "");
    return `<div class="answer"><h3>${t(UI.whoRight)}</h3>
      <div class="score-list">${S.players
        .map((p) => `<div class="score-row ${f ? "final" : ""}"><span class="name">${esc(p.name)}${tags(p)}</span><span class="tot">${fmt(p.score)}</span>
          ${extra(p)}<div class="seg">${opt(p, 0, "no", "✗")}${opt(p, 0.5, "half", "½")}${opt(p, 1, "yes", "✓")}</div></div>`)
        .join("")}</div></div>
      <div class="row"><button class="btn secondary" data-act="skip" style="flex:0 0 30%">${t(UI.skip)}</button>
      <button class="btn" data-act="next">${t(g ? UI.saveCont : UI.next)}</button></div>`;
  }

  function boardView() {
    const ranked = [...S.players].sort((a, b) => b.score - a.score);
    return `<div class="modal-bg" data-act="closeBoard"><div class="modal" data-stop>
      <h2>🏆 ${t(UI.scores)}</h2>
      ${ranked
        .map((p, i) => `<div class="board-row"><span class="rank">${i + 1}</span><span class="name">${esc(p.name)}</span>
          <span class="adj"><button data-act="adj" data-p="${p.id}" data-v="-0.5">−</button><button data-act="adj" data-p="${p.id}" data-v="0.5">+</button></span>
          <span class="pts">${fmt(p.score)}</span></div>`)
        .join("") || `<p>${t(UI.players)}: 0</p>`}
      <button class="btn secondary" data-act="closeBoard" style="margin-top:16px">${t(UI.close)}</button>
    </div></div>`;
  }

  // ---------- events ----------
  app.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    if (el.dataset.act === "closeBoard" && e.target.closest("[data-stop]") && !e.target.closest("button")) return;
    const v = el.dataset.v;
    let top = false;
    switch (el.dataset.act) {
      case "lang": S.lang = v; break;
      case "delPlayer": S.players = S.players.filter((p) => p.id !== v); break;
      case "cat": S.cats = S.cats.includes(v) ? S.cats.filter((c) => c !== v) : [...S.cats, v]; break;
      case "start": return nextQuestion();
      case "resume": S.paused = false; keepAwake(); top = true; break;
      case "home": S.paused = true; top = true; break;
      case "reveal": S.current.revealed = true; break;
      case "mark": S.current.marks[el.dataset.p] = Number(v); break;
      case "next": return finishQuestion(true);
      case "skip": return finishQuestion(false);
      case "board": showBoard = true; break;
      case "closeBoard": showBoard = false; break;
      case "retryMap": break;
      // board game
      case "runs": S.runs = Number(v); break;
      case "newGame": newGame(); top = true; break;
      case "endGame": if (confirm(t(UI.confirmEnd))) { S.game = null; S.current = null; } break;
      case "closeGame": S.game = null; top = true; break;
      case "tile": S.game.run = { tile: Number(v), step: 0, phase: "intro", joker: [], pts: {}, dbl: {}, lost: {}, last: {}, stole: null }; top = true; break;
      case "joker": {
        const r = S.game.run;
        const on = r.joker.includes(v);
        r.joker = on ? r.joker.filter((x) => x !== v) : [...r.joker, v];
        S.game.jokers[v] = !on;
        break;
      }
      case "runGo": case "runQ": openStep(); keepAwake(); top = true; break;
      case "dbl": S.game.run.dbl[v] = !S.game.run.dbl[v]; break;
      case "tier": S.game.final.tier[el.dataset.p] = Number(v); break;
      case "toBoard": S.game.run = null; top = true; break;
      case "toFinal": startFinal(); top = true; break;
      case "finalQ": S.game.final.phase = "q"; S.current = { id: S.game.final.id, revealed: false, marks: {} }; top = true; break;
      case "adj": {
        const p = S.players.find((x) => x.id === el.dataset.p);
        p.score = Math.max(0, p.score + Number(v));
        break;
      }
      case "resetScores": if (confirm(t(UI.confirmScores))) { S.players.forEach((p) => (p.score = 0)); S.count = 0; } break;
      case "resetUsed": if (confirm(t(UI.confirmUsed))) S.used = []; break;
      default: return;
    }
    save();
    render();
    if (top) window.scrollTo(0, 0);
    if (el.dataset.act === "reveal") {
      const a = app.querySelector(".answer");
      const bar = app.querySelector(".topbar").offsetHeight;
      if (a) window.scrollTo({ top: a.getBoundingClientRect().top + window.scrollY - bar - 8, behavior: "smooth" });
    }
  });

  app.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    if (!name) return;
    S.players.push({ id: uid(), name, score: 0 });
    save();
    render();
    app.querySelector(".add-row input")?.focus();
  });

  render();
})();
