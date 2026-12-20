/* Christmas Trivia – vanilla JS, no build step. State lives in localStorage. */
(() => {
  const STORE = "xmasTrivia.v1";
  const QUESTIONS = window.QUESTIONS;
  const CATEGORIES = window.CATEGORIES;

  // ---------- UI strings ----------
  const UI = {
    subtitle: { en: "Questions where you can reason your way to points", sv: "Frågor där man kan resonera sig fram till poäng", es: "Preguntas donde puedes razonar para ganar puntos" },
    players: { en: "Players", sv: "Spelare", es: "Jugadores" },
    addPlayer: { en: "Add a player…", sv: "Lägg till spelare…", es: "Añadir jugador…" },
    add: { en: "Add", sv: "Lägg till", es: "Añadir" },
    categories: { en: "Categories", sv: "Kategorier", es: "Categorías" },
    left: { en: "questions left", sv: "frågor kvar", es: "preguntas restantes" },
    start: { en: "Start", sv: "Starta", es: "Empezar" },
    resume: { en: "Continue question", sv: "Fortsätt fråga", es: "Continuar pregunta" },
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
    writeAs: { en: "Write your answer as letters, e.g.", sv: "Skriv svaret som bokstäver, t.ex.", es: "Escribe la respuesta con letras, p. ej." },
    writeGroups: { en: "Write the letters under each group.", sv: "Skriv bokstäverna under varje grupp.", es: "Escribe las letras debajo de cada grupo." },
    writeOdd: { en: "Write the letter of the odd one out.", sv: "Skriv bokstaven för den som inte hör hemma.", es: "Escribe la letra del que no encaja." },
    writeEstimate: { en: "Write a number. Closest wins.", sv: "Skriv ett tal. Närmast vinner.", es: "Escribe un número. Gana el más cercano." },
    types: {
      order: { en: "Put in order", sv: "Sortera", es: "Ordena" },
      group: { en: "Sort into groups", sv: "Dela in i grupper", es: "Agrupa" },
      odd: { en: "Odd one out", sv: "Udda ut", es: "El intruso" },
      estimate: { en: "Closest wins", sv: "Närmast vinner", es: "Gana el más cercano" },
    },
  };

  // ---------- state ----------
  const defaults = {
    lang: "en",
    players: [],
    used: [],
    cats: Object.keys(CATEGORIES),
    current: null, // { id, revealed, marks: {playerId: 0|0.5|1} }
    count: 0,
  };
  let S = load();
  let showBoard = false;

  function load() {
    try {
      return { ...defaults, ...JSON.parse(localStorage.getItem(STORE) || "{}") };
    } catch {
      return { ...defaults };
    }
  }
  function save() { localStorage.setItem(STORE, JSON.stringify(S)); }

  // ---------- helpers ----------
  const t = (x) => (x == null ? "" : typeof x === "string" ? x : x[S.lang] ?? x.en);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = (i) => String.fromCharCode(65 + i);
  const byId = (id) => QUESTIONS.find((q) => q.id === id);
  const uid = () => Math.random().toString(36).slice(2, 9);

  // Deterministic shuffle so a question shows the same letters after a reload.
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
  function displayItems(q) {
    const rnd = seeded(q.id);
    const arr = q.items.map((it, i) => ({ ...it, _i: i }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // An order question must never be shown already sorted.
    if (q.type === "order") {
      const sorted = arr.every((it, i) => i === 0 || cmp(q, arr[i - 1], it) <= 0);
      if (sorted) arr.push(arr.shift());
    }
    return arr.map((it, i) => ({ ...it, letter: L(i) }));
  }
  const cmp = (q, a, b) => (q.desc ? b.value - a.value : a.value - b.value);

  // ---------- images (Wikipedia thumbnails, cached) ----------
  const IMG_KEY = "xmasTrivia.img";
  const imgCache = JSON.parse(localStorage.getItem(IMG_KEY) || "{}");
  function hydrateImages() {
    document.querySelectorAll("[data-wiki]").forEach(async (el) => {
      const title = el.dataset.wiki;
      if (imgCache[title] !== undefined) return setImg(el, imgCache[title]);
      try {
        const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
        const j = await r.json();
        imgCache[title] = j.thumbnail?.source || null;
      } catch {
        imgCache[title] = null;
      }
      localStorage.setItem(IMG_KEY, JSON.stringify(imgCache));
      setImg(el, imgCache[title]);
    });
  }
  function setImg(el, url) {
    if (url) {
      el.style.backgroundImage = `url("${url}")`;
      el.textContent = "";
    } else if (!el.textContent) {
      el.classList.add("noimg");
    }
  }

  // ---------- picking ----------
  function pool() {
    return QUESTIONS.filter((q) => S.cats.includes(q.cat) && !S.used.includes(q.id));
  }
  function nextQuestion() {
    const p = pool();
    if (!p.length) {
      S.current = null;
      save();
      alert(t(UI.noneLeft));
      return render();
    }
    // Avoid two in a row from the same category when possible.
    const last = S.lastCat;
    const fresh = p.filter((q) => q.cat !== last);
    const from = fresh.length ? fresh : p;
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
    const q = S.current && byId(S.current.id);
    app.innerHTML = (q ? questionView(q) : homeView()) + (showBoard ? boardView() : "");
    hydrateImages();
  }

  function homeView() {
    const left = pool().length;
    const counts = {};
    for (const q of QUESTIONS) if (!S.used.includes(q.id)) counts[q.cat] = (counts[q.cat] || 0) + 1;
    return `
      <div class="topbar"><div class="spacer"></div>${langSwitch()}</div>
      <div class="hero"><h1>🎄 Christmas Trivia 🌮</h1><p>${t(UI.subtitle)}</p></div>

      <div class="panel">
        <h2>${t(UI.players)}</h2>
        <div class="players">
          ${S.players.map((p) => `<span class="player-tag">${esc(p.name)} · ${fmt(p.score)}<button class="x" data-act="delPlayer" data-v="${p.id}">×</button></span>`).join("")}
        </div>
        <form class="add-row" data-act="addPlayer">
          <input name="name" placeholder="${t(UI.addPlayer)}" autocomplete="off">
          <button class="chip" type="submit">${t(UI.add)}</button>
        </form>
      </div>

      <div class="panel">
        <h2>${t(UI.categories)}</h2>
        <div class="cats">
          ${Object.entries(CATEGORIES).map(([k, c]) => `<button data-act="cat" data-v="${k}" class="${S.cats.includes(k) ? "on" : ""}">${c.icon} ${t(c.name)}<span class="count">${counts[k] || 0}</span></button>`).join("")}
        </div>
      </div>

      <button class="btn" data-act="start" ${left ? "" : "disabled"}>${t(UI.start)} · ${left} ${t(UI.left)}</button>
      <div class="row" style="margin-top:10px">
        <button class="btn secondary" data-act="board">🏆 ${t(UI.scores)}</button>
      </div>
      <div class="small-links">
        <button data-act="resetScores">${t(UI.resetScores)}</button>
        <button data-act="resetUsed">${t(UI.resetUsed)} (${S.used.length})</button>
      </div>`;
  }

  function itemCard(it, extra = "", showVal = false) {
    const img = it.wiki
      ? `<div class="img" data-wiki="${esc(it.wiki)}">${it.emoji || ""}</div>`
      : it.emoji
        ? `<div class="img">${it.emoji}</div>`
        : `<div class="img noimg"></div>`;
    return `<div class="item ${extra}">${img}
      <div class="body"><div class="letter">${it.letter}</div>
        <div><div class="label">${esc(t(it.label))}</div>${it.sub ? `<div class="sub">${esc(t(it.sub))}</div>` : ""}</div>
        ${showVal && it.show != null ? `<div class="val">${esc(t(it.show))}</div>` : ""}
      </div></div>`;
  }

  function instruction(q, items) {
    if (q.type === "order") {
      const ex = items.slice(0, 3).map((i) => i.letter).reverse().join(" ");
      return `${t(UI.writeAs)} <b>${ex} …</b>`;
    }
    if (q.type === "group") return t(UI.writeGroups) + " " + q.groups.map((g) => `<b>${esc(t(g.label))}</b>`).join(" / ");
    if (q.type === "odd") return t(UI.writeOdd);
    if (q.type === "estimate") return t(UI.writeEstimate);
    return "";
  }

  function questionView(q) {
    const items = q.items ? displayItems(q) : [];
    const cat = CATEGORIES[q.cat];
    const rev = S.current.revealed;
    const pts = q.points || 1;
    return `
      <div class="topbar">
        <button class="chip" data-act="home">☰ ${t(UI.home)}</button>
        <span class="chip">${t(UI.question)} ${S.count}</span>
        <div class="spacer"></div>
        <button class="chip" data-act="board">🏆</button>
        ${langSwitch()}
      </div>
      <div class="qhead">
        <div class="qmeta">
          <span class="badge">${t(UI.types[q.type])}</span>
          <span class="badge cat">${cat.icon} ${t(cat.name)}</span>
          <span class="badge pts">${pts} ${t(pts === 1 ? UI.pt : UI.pts)}</span>
        </div>
        <h1 class="prompt">${esc(t(q.prompt))}</h1>
        <div class="instr">${instruction(q, items)}</div>
      </div>
      ${rev ? "" : items.length ? `<div class="items">${items.map((it) => itemCard(it)).join("")}</div>` : ""}
      ${rev ? answerView(q, items) + scoringView(q) : `<button class="btn gold reveal-btn" data-act="reveal">👀 ${t(UI.reveal)}</button>`}
    `;
  }

  function answerView(q, items) {
    let body = "";
    if (q.type === "order") {
      const sorted = [...items].sort((a, b) => cmp(q, a, b));
      body = `<div class="key">${sorted.map((i) => i.letter).join(" → ")}</div>
        <div class="order-list">${sorted.map((it) => itemCard(it, "", true)).join("")}</div>`;
    } else if (q.type === "group") {
      body = `<div class="groups">${q.groups
        .map((g) => {
          const members = items.filter((i) => i.group === g.key);
          return `<div class="group"><h4>${esc(t(g.label))} <span style="opacity:.6">${members.map((m) => m.letter).join(" ")}</span></h4>
            <div class="order-list">${members.map((it) => itemCard(it, "", true)).join("")}</div></div>`;
        })
        .join("")}</div>`;
    } else if (q.type === "odd") {
      const odd = items.find((i) => i.odd);
      body = `<div class="key">${odd.letter} · ${esc(t(odd.label))}</div>
        <div class="items">${items.map((it) => itemCard(it, it.odd ? "odd" : "dim", true)).join("")}</div>`;
    } else if (q.type === "estimate") {
      body = `<div class="big">${esc(t(q.answer))}</div>`;
    }
    return `<div class="answer"><h3>${t(UI.answer)}</h3>${body}${q.note ? `<div class="note">${esc(t(q.note))}</div>` : ""}</div>`;
  }

  function scoringView(q) {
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

  const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace(".0", ""));

  // ---------- events ----------
  app.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    if (el.dataset.act === "closeBoard" && e.target.closest("[data-stop]") && !e.target.closest("button")) return;
    const v = el.dataset.v;
    switch (el.dataset.act) {
      case "lang": S.lang = v; break;
      case "delPlayer": S.players = S.players.filter((p) => p.id !== v); break;
      case "cat": S.cats = S.cats.includes(v) ? S.cats.filter((c) => c !== v) : [...S.cats, v]; break;
      case "start": return nextQuestion();
      case "home": S.current = null; break; // the question stays unplayed
      case "reveal": S.current.revealed = true; break;
      case "mark": S.current.marks[el.dataset.p] = Number(v); break;
      case "next": return finishQuestion(true);
      case "skip": return finishQuestion(false);
      case "board": showBoard = true; break;
      case "closeBoard": showBoard = false; break;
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
