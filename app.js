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
  };
  let S = load();
  let showBoard = false;

  function load() {
    try {
      const s = { ...defaults, ...JSON.parse(localStorage.getItem(STORE) || "{}") };
      if (s.current && !QUESTIONS.some((q) => q.id === s.current.id)) s.current = null;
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
    const q = byId(S.current.id);
    if (score) {
      for (const p of S.players) p.score += (S.current.marks[p.id] || 0) * (q.points || 1);
    }
    if (!S.used.includes(q.id)) S.used.push(q.id);
    S.lastCat = q.cat;
    S.lastType = q.type;
    nextQuestion();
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
    app.innerHTML = (q ? questionView(q) : homeView()) + (showBoard ? boardView() : "");
    hydrateImages();
    hydrateMaps();
  }

  function homeView() {
    const left = pool().length;
    const counts = {};
    for (const q of QUESTIONS) if (!S.used.includes(q.id)) counts[q.cat] = (counts[q.cat] || 0) + 1;
    const main = S.current
      ? `<button class="btn" data-act="resume">▶ ${t(UI.resume)}</button>`
      : `<button class="btn" data-act="start" ${left ? "" : "disabled"}>${t(UI.start)} · ${left} ${t(UI.left)}</button>`;
    return `
      <div class="topbar"><div class="spacer"></div>${langSwitch()}</div>
      <div class="hero"><h1>🧠 Family Trivia</h1><p>${t(UI.subtitle)}</p></div>
      ${DEMO ? `<div class="demo-banner">🧪 ${t(UI.demoOn)} <a href="./">${t(UI.demoExit)}</a></div>` : ""}

      <div class="panel">
        <h2>${t(UI.players)}</h2>
        <div class="players">
          ${S.players.map((p) => `<span class="player-tag">${esc(p.name)} · ${fmt(p.score)}<button class="x" data-act="delPlayer" data-v="${p.id}" aria-label="remove">×</button></span>`).join("")}
        </div>
        <form class="add-row">
          <input name="name" placeholder="${t(UI.addPlayer)}" autocomplete="off" autocapitalize="words" enterkeyhint="done">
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
    const pts = q.points || 1;
    return `
      <div class="topbar">
        <button class="chip" data-act="home">☰ <span class="hide-xs">${t(UI.home)}</span></button>
        <span class="chip">${DEMO ? "🧪 " : ""}${t(UI.question)} ${S.count}</span>
        <div class="spacer"></div>
        <button class="chip" data-act="board" aria-label="${t(UI.scores)}">🏆</button>
        ${langSwitch()}
      </div>
      <div class="qhead">
        <div class="qmeta">
          <span class="badge">${t(UI.types[q.type])}</span>
          <span class="badge cat">${cat.icon} ${t(cat.name)}</span>
          <span class="badge pts">${pts} ${t(pts === 1 ? UI.pt : UI.pts)}</span>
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
    const opt = (p, v, cls, label) =>
      `<button data-act="mark" data-p="${p.id}" data-v="${v}" class="${cls} ${(marks[p.id] || 0) === v ? "on" : ""}">${label}</button>`;
    return `<div class="answer"><h3>${t(UI.whoRight)}</h3>
      <div class="score-list">${S.players
        .map((p) => `<div class="score-row"><span class="name">${esc(p.name)}</span><span class="tot">${fmt(p.score)}</span>
          <div class="seg">${opt(p, 0, "no", "✗")}${opt(p, 0.5, "half", "½")}${opt(p, 1, "yes", "✓")}</div></div>`)
        .join("")}</div></div>
      <div class="row"><button class="btn secondary" data-act="skip" style="flex:0 0 30%">${t(UI.skip)}</button>
      <button class="btn" data-act="next">${t(UI.next)}</button></div>`;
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
