/* IMDb ratings: put in order and higher or lower. Same format as questions.js.
   Ratings are IMDb user scores, checked against IMDb's ratings dataset on 2026-12-21. They drift by about 0.1 over time, so
   any two films in one question are at least 0.3 apart and the order can't flip. */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => T(s, s, s);
  const ORDER = T("Highest to lowest IMDb rating", "Högst till lägst betyg på IMDb", "De mayor a menor calificación en IMDb");
  const HL = T("Higher or lower: IMDb rating?", "Högre eller lägre: betyg på IMDb?", "¿Más o menos?: ¿calificación en IMDb?");
  const NOTE = T("IMDb user rating out of 10.", "IMDb-användarnas betyg av 10.", "Calificación de los usuarios de IMDb, sobre 10.");
  // [title, rating, Wikipedia article for the poster]
  const film = ([label, value, wiki]) => ({ label: typeof label === "string" ? same(label) : label, value, show: value.toFixed(1), wiki });
  const order = (id, items) => ({ id: `imdb-${id}`, cat: "screen", type: "order", desc: true, prompt: ORDER, note: NOTE, items: items.map(film) });
  const hilo = (id, items) => ({ id: `hilo-imdb-${id}`, cat: "screen", type: "hilo", prompt: HL, note: NOTE, items: items.map(film) });

  const F = {
    shawshank: [T("The Shawshank Redemption", "Nyckeln till frihet", "Sueños de fuga"), 9.3, "The_Shawshank_Redemption"],
    godfather: [T("The Godfather", "Gudfadern", "El padrino"), 9.2, "The_Godfather"],
    darkKnight: [T("The Dark Knight", "The Dark Knight", "Batman: El caballero de la noche"), 9.1, "The_Dark_Knight"],
    pulp: [T("Pulp Fiction", "Pulp Fiction", "Tiempos violentos"), 8.8, "Pulp_Fiction"],
    gump: ["Forrest Gump", 8.8, "Forrest_Gump"],
    inception: [T("Inception", "Inception", "El origen"), 8.8, "Inception"],
    matrix: [T("The Matrix", "The Matrix", "Matrix"), 8.7, "The_Matrix"],
    interstellar: [T("Interstellar", "Interstellar", "Interestelar"), 8.7, "Interstellar_(film)"],
    starWars: [T("Star Wars (1977)", "Stjärnornas krig (1977)", "La guerra de las galaxias (1977)"), 8.6, "Star_Wars_(film)"],
    spirited: [T("Spirited Away", "Spirited Away", "El viaje de Chihiro"), 8.6, "Spirited_Away"],
    gladiator: [T("Gladiator", "Gladiator", "Gladiador"), 8.5, "Gladiator_(2000_film)"],
    bttf: [T("Back to the Future", "Tillbaka till framtiden", "Volver al futuro"), 8.5, "Back_to_the_Future"],
    lionKing: [T("The Lion King (1994)", "Lejonkungen (1994)", "El rey león (1994)"), 8.5, "The_Lion_King"],
    lionKing19: [T("The Lion King (2019)", "Lejonkungen (2019)", "El rey león (2019)"), 6.8, "The_Lion_King_(2019_film)"],
    alien: [T("Alien", "Alien", "Alien: El octavo pasajero"), 8.4, "Alien_(film)"],
    coco: ["Coco", 8.4, "Coco_(2017_film)"],
    endgame: ["Avengers: Endgame", 8.4, "Avengers:_Endgame"],
    oppenheimer: ["Oppenheimer", 8.2, "Oppenheimer_(film)"],
    up: [T("Up", "Upp", "Up: Una aventura de altura"), 8.3, "Up_(2009_film)"],
    toyStory: ["Toy Story", 8.3, "Toy_Story"],
    jurassic: [T("Jurassic Park", "Jurassic Park", "Parque Jurásico"), 8.2, "Jurassic_Park_(film)"],
    nemo: [T("Finding Nemo", "Hitta Nemo", "Buscando a Nemo"), 8.2, "Finding_Nemo"],
    jaws: [T("Jaws", "Hajen", "Tiburón"), 8.1, "Jaws_(film)"],
    pirates: [T("Pirates of the Caribbean: The Curse of the Black Pearl", "Pirates of the Caribbean – Svarta Pärlans förbannelse", "Piratas del Caribe: La maldición del Perla Negra"), 8.1, "Pirates_of_the_Caribbean:_The_Curse_of_the_Black_Pearl"],
    laLaLand: ["La La Land", 8.0, "La_La_Land"],
    titanic: ["Titanic", 8.0, "Titanic_(1997_film)"],
    avatar: ["Avatar", 7.9, "Avatar_(2009_film)"],
    shrek: ["Shrek", 7.9, "Shrek"],
    et: [T("E.T. the Extra-Terrestrial", "E.T.", "E.T., el extraterrestre"), 7.9, "E.T._the_Extra-Terrestrial"],
    notebook: [T("The Notebook", "Dagboken", "Diario de una pasión"), 7.8, "The_Notebook"],
    homeAlone: [T("Home Alone", "Ensam hemma", "Mi pobre angelito"), 7.8, "Home_Alone"],
    potter: [T("Harry Potter and the Philosopher's Stone", "Harry Potter och de vises sten", "Harry Potter y la piedra filosofal"), 7.7, "Harry_Potter_and_the_Philosopher%27s_Stone_(film)"],
    loveActually: [T("Love Actually", "Love Actually", "Realmente amor"), 7.5, "Love_Actually"],
    showman: [T("The Greatest Showman", "The Greatest Showman", "El gran showman"), 7.5, "The_Greatest_Showman"],
    frozen: [T("Frozen", "Frost", "Frozen: Una aventura congelada"), 7.4, "Frozen_(2013_film)"],
    panther: ["Black Panther", 7.3, "Black_Panther_(film)"],
    grease: [T("Grease", "Grease", "Vaselina"), 7.2, "Grease_(film)"],
    prettyWoman: [T("Pretty Woman", "Pretty Woman", "Mujer bonita"), 7.1, "Pretty_Woman"],
    doubtfire: [T("Mrs. Doubtfire", "Mrs. Doubtfire", "Papá por siempre"), 7.1, "Mrs._Doubtfire"],
    ghost: [T("Ghost", "Ghost", "Ghost: La sombra del amor"), 7.1, "Ghost_(1990_film)"],
    meanGirls: [T("Mean Girls", "Mean Girls", "Chicas pesadas"), 7.1, "Mean_Girls"],
    dirtyDancing: [T("Dirty Dancing", "Dirty Dancing", "Baile caliente"), 7.1, "Dirty_Dancing"],
    barbie: ["Barbie", 6.7, "Barbie_(film)"],
    mammaMia: ["Mamma Mia!", 6.5, "Mamma_Mia!_(film)"],
    minions: [T("Minions", "Minioner", "Minions"), 6.4, "Minions_(film)"],
    twilight: [T("Twilight", "Twilight", "Crepúsculo"), 5.4, "Twilight_(2008_film)"],
    morbius: ["Morbius", 5.1, "Morbius_(film)"],
    fiftyShades: [T("Fifty Shades of Grey", "Fifty Shades of Grey", "Cincuenta sombras de Grey"), 4.2, "Fifty_Shades_of_Grey_(film)"],
    batmanRobin: ["Batman & Robin", 3.8, "Batman_%26_Robin_(film)"],
    emoji: [T("The Emoji Movie", "Emojifilmen", "Emoji: La película"), 3.5, "The_Emoji_Movie"],
    cats: ["Cats (2019)", 2.8, "Cats_(2019_film)"],
  };

  window.QUESTIONS.push(
    // ───────────── Put in order ─────────────
    order("animated", [F.spirited, F.toyStory, F.shrek, F.frozen, F.minions]),
    order("classics", [F.shawshank, F.gump, F.gladiator, F.jaws, F.homeAlone]),
    order("romance", [F.titanic, F.loveActually, F.prettyWoman, F.mammaMia, F.fiftyShades]),
    order("scifi", [F.interstellar, F.jurassic, F.avatar, F.twilight, F.morbius]),
    order("superheroes", [F.darkKnight, F.endgame, F.panther, F.morbius, F.batmanRobin]),
    order("musicals", [F.laLaLand, F.showman, F.grease, F.mammaMia, F.cats]),

    // ───────────── Higher or lower ─────────────
    hilo("1", [F.godfather, F.bttf, F.nemo, F.shrek, F.barbie, F.emoji]),
    hilo("2", [F.pulp, F.coco, F.pirates, F.potter, F.meanGirls, F.twilight]),
    hilo("3", [F.interstellar, F.oppenheimer, F.shrek, F.frozen, F.dirtyDancing, F.minions]),
    hilo("4", [F.shawshank, F.starWars, F.up, F.et, F.doubtfire, F.fiftyShades]),
    hilo("5", [F.lionKing, F.jaws, F.notebook, F.ghost, F.lionKing19, F.cats]),
  );
})();
