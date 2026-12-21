/*
 * Emoji puzzles – second batch (same format as in questions-play.js).
 * Only puzzles anyone can get, whatever language they speak (no sayings or local shows).
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => T(s, s, s);
  const FILM = T("Which film?", "Vilken film?", "¿Qué película?");
  const SHOW = T("Which TV series?", "Vilken tv-serie?", "¿Qué serie de televisión?");
  const TALE = T("Which story or fairy tale?", "Vilken saga eller berättelse?", "¿Qué cuento o historia?");
  const emoji = (id, cat, level, prompt, e, answer, more = {}) =>
    ({ id: `emoji-${id}`, cat, type: "emoji", points: 1, level, prompt, emoji: e, answer, ...more });

  window.QUESTIONS.push(
    // ── Films ──
    emoji("harry-potter", "screen", 1, FILM, "🧙‍♂️⚡👓🦉", same("Harry Potter")),
    emoji("star-wars", "screen", 1, FILM, "⭐⚔️🌌🤖", same("Star Wars")),
    emoji("toy-story", "screen", 1, FILM, "🤠🚀🧸", same("Toy Story")),
    emoji("shrek", "screen", 1, FILM, "🟢👹🫏👸", same("Shrek")),
    emoji("home-alone", "screen", 1, FILM, "🏠👦🎄🪤", T("Home Alone", "Ensam hemma", "Mi pobre angelito")),

    // ── TV series ──
    emoji("simpsons", "screen", 1, SHOW, "💛👨‍👩‍👧‍👦🍩", T("The Simpsons", "Simpsons", "Los Simpson")),

    // ── Stories and fairy tales ──
    emoji("red-riding-hood", "mixed", 1, TALE, "👧🔴🐺👵", T("Little Red Riding Hood", "Rödluvan", "Caperucita Roja")),
    emoji("three-pigs", "mixed", 1, TALE, "3️⃣🐷🐺🏠", T("The Three Little Pigs", "De tre små grisarna", "Los tres cerditos")),
    emoji("snow-white", "mixed", 1, TALE, "👸🍎🪞7️⃣", T("Snow White", "Snövit", "Blancanieves")),
    emoji("cinderella", "mixed", 1, TALE, "👠🎃🕛", T("Cinderella", "Askungen", "La Cenicienta"))
  );
})();
