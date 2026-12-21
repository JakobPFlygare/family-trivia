/*
 * Blurred faces – second batch (same format as `blur` in questions-pictures.js):
 * the Wikipedia lead photo, blurred, sharpening over three clues.
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => T(s, s, s);
  const WHO = T("Who is this?", "Vem är det här?", "¿Quién es?");
  const blur = (id, cat, level, wiki, answer, more = {}) =>
    ({ id: `blur-${id}`, cat, type: "blur", points: 3, level, prompt: WHO, wiki, answer, ...more });
  const P = (id, cat, level, wiki) => blur(id, cat, level, wiki, same(wiki.replace(/_\(.*\)$/, "").replace(/_/g, " ")));

  window.QUESTIONS.push(
    // ── World famous ──
    P("michael-jackson", "music", 1, "Michael_Jackson"),
    P("beyonce", "music", 2, "Beyoncé"),
    P("rihanna", "music", 2, "Rihanna"),
    P("lady-gaga", "music", 2, "Lady_Gaga"),
    P("ed-sheeran", "music", 2, "Ed_Sheeran"),
    P("adele", "music", 2, "Adele"),
    P("paul-mccartney", "music", 2, "Paul_McCartney"),
    P("john-lennon", "music", 2, "John_Lennon"),
    P("elton-john", "music", 2, "Elton_John"),
    P("dolly-parton", "music", 2, "Dolly_Parton"),
    P("bob-marley", "music", 2, "Bob_Marley"),
    P("dicaprio", "screen", 1, "Leonardo_DiCaprio"),
    P("tom-hanks", "screen", 1, "Tom_Hanks"),
    P("meryl-streep", "screen", 2, "Meryl_Streep"),
    P("will-smith", "screen", 1, "Will_Smith"),
    P("the-rock", "screen", 1, "Dwayne_Johnson"),
    P("keanu", "screen", 2, "Keanu_Reeves"),
    P("morgan-freeman", "screen", 2, "Morgan_Freeman"),
    P("schwarzenegger", "screen", 1, "Arnold_Schwarzenegger"),
    P("audrey-hepburn", "screen", 3, "Audrey_Hepburn"),
    P("steve-jobs", "science", 2, "Steve_Jobs"),
    P("bill-gates", "science", 2, "Bill_Gates"),
    P("elon-musk", "science", 1, "Elon_Musk"),
    P("hawking", "science", 2, "Stephen_Hawking"),
    P("marie-curie", "science", 3, "Marie_Curie"),
    P("lincoln", "history", 2, "Abraham_Lincoln"),
    P("churchill", "history", 2, "Winston_Churchill"),
    P("che", "history", 2, "Che_Guevara"),
    blur("pope-francis", "mixed", 2, "Pope_Francis", T("Pope Francis", "Påve Franciskus", "El papa Francisco")),
    blur("dalai-lama", "mixed", 3, "14th_Dalai_Lama", T("The Dalai Lama", "Dalai lama", "El dalái lama")),
    P("serena", "sport", 2, "Serena_Williams"),
    P("federer", "sport", 2, "Roger_Federer"),
    P("nadal", "sport", 2, "Rafael_Nadal"),
    P("hamilton", "f1", 1, "Lewis_Hamilton"),
    P("verstappen", "f1", 2, "Max_Verstappen"),
    P("pele", "sport", 2, "Pelé"),

    // ── Swedish ──
    P("bjorn-borg", "culture", 2, "Björn_Borg"),
    blur("victoria", "culture", 1, "Victoria,_Crown_Princess_of_Sweden", T("Crown Princess Victoria", "Kronprinsessan Victoria", "La princesa heredera Victoria")),
    P("ingrid-bergman", "culture", 3, "Ingrid_Bergman"),
    P("alicia-vikander", "culture", 3, "Alicia_Vikander"),
    P("zara-larsson", "culture", 2, "Zara_Larsson"),
    P("mondo", "culture", 2, "Armand_Duplantis"),
    P("pewdiepie", "culture", 2, "PewDiePie"),
    P("ingvar-kamprad", "culture", 3, "Ingvar_Kamprad"),
    P("henrik-larsson", "culture", 3, "Henrik_Larsson"),
    P("loreen", "culture", 2, "Loreen"),

    // ── Mexican ──
    P("luis-miguel", "culture", 1, "Luis_Miguel"),
    P("juan-gabriel", "culture", 2, "Juan_Gabriel"),
    P("vicente-fernandez", "culture", 2, "Vicente_Fernández"),
    P("thalia", "culture", 2, "Thalía"),
    P("diego-luna", "culture", 2, "Diego_Luna"),
    P("gael", "culture", 2, "Gael_García_Bernal"),
    P("cuaron", "culture", 3, "Alfonso_Cuarón"),
    P("checo", "f1", 1, "Sergio_Pérez"),
    P("canelo", "culture", 2, "Canelo_Álvarez"),
    P("chicharito", "culture", 2, "Javier_Hernández"),
    blur("chespirito", "culture", 2, "Roberto_Gómez_Bolaños", T("Roberto Gómez Bolaños, \"Chespirito\" (El Chavo)", "Roberto Gómez Bolaños, \"Chespirito\" (El Chavo)", "Roberto Gómez Bolaños, \"Chespirito\"")),
    P("cantinflas", "culture", 3, "Cantinflas"),
    P("sheinbaum", "culture", 2, "Claudia_Sheinbaum"),
    P("eugenio-derbez", "culture", 2, "Eugenio_Derbez"),
    P("diego-rivera", "culture", 3, "Diego_Rivera")
  );
})();
