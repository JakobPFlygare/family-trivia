/*
 * Emoji puzzles – second batch (same format as in questions-play.js).
 * Sayings are written in the language they come from; the answer explains them.
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => T(s, s, s);
  const FILM = T("Which film?", "Vilken film?", "¿Qué película?");
  const SONG = T("Which song? (and who sings it)", "Vilken låt? (och vem sjunger)", "¿Qué canción? (y quién la canta)");
  const SHOW = T("Which TV series?", "Vilken tv-serie?", "¿Qué serie de televisión?");
  const TALE = T("Which story or fairy tale?", "Vilken saga eller berättelse?", "¿Qué cuento o historia?");
  const SV_SAYING = T("Which Swedish saying?", "Vilket svenskt talesätt?", "¿Qué dicho sueco?");
  const MX_SAYING = T("Which Mexican saying?", "Vilket mexikanskt talesätt?", "¿Qué dicho mexicano?");
  const emoji = (id, cat, level, prompt, e, answer, more = {}) =>
    ({ id: `emoji-${id}`, cat, type: "emoji", points: 1, level, prompt, emoji: e, answer, ...more });

  window.QUESTIONS.push(
    // ── Films ──
    emoji("harry-potter", "screen", 1, FILM, "🧙‍♂️⚡👓🦉", same("Harry Potter")),
    emoji("star-wars", "screen", 1, FILM, "⭐⚔️🌌🤖", same("Star Wars")),
    emoji("toy-story", "screen", 1, FILM, "🤠🚀🧸", same("Toy Story")),
    emoji("shrek", "screen", 1, FILM, "🟢👹🫏👸", same("Shrek")),
    emoji("matrix", "screen", 3, FILM, "💊🔴🔵🕶️", T("The Matrix", "The Matrix", "Matrix")),
    emoji("pirates", "screen", 2, FILM, "🏴‍☠️🦜⚓🌊", T("Pirates of the Caribbean", "Pirates of the Caribbean", "Piratas del Caribe")),
    emoji("home-alone", "screen", 1, FILM, "🏠👦🎄🪤", T("Home Alone", "Ensam hemma", "Mi pobre angelito")),
    emoji("king-kong", "screen", 2, FILM, "🦍🏙️✈️", same("King Kong")),
    emoji("inside-out", "screen", 2, FILM, "😀😢😡🤢😱🧠", T("Inside Out", "Insidan ut", "Intensa-Mente")),
    emoji("cars", "screen", 1, FILM, "🏎️⚡9️⃣5️⃣", T("Cars", "Bilar", "Cars")),
    emoji("monsters-inc", "screen", 2, FILM, "👹🚪👧", T("Monsters, Inc.", "Monsters, Inc.", "Monsters, Inc.")),
    emoji("incredibles", "screen", 2, FILM, "🦸‍♂️🦸‍♀️👨‍👩‍👧‍👦", T("The Incredibles", "Superhjältarna", "Los increíbles")),
    emoji("beauty-beast", "screen", 1, FILM, "🌹👸🏻🐃🏰", T("Beauty and the Beast", "Skönheten och odjuret", "La bella y la bestia")),
    emoji("dalmatians", "screen", 2, FILM, "1️⃣0️⃣1️⃣🐶⚫⚪", T("101 Dalmatians", "Pongo och de 101 dalmatinerna", "101 dálmatas")),
    emoji("mary-poppins", "screen", 2, FILM, "☂️👩🌬️🍬", same("Mary Poppins")),
    emoji("wizard-of-oz", "screen", 2, FILM, "👠🌪️🦁🤖", T("The Wizard of Oz", "Trollkarlen från Oz", "El mago de Oz")),
    emoji("avatar", "screen", 2, FILM, "🔵👽🌳", same("Avatar")),
    emoji("barbie", "screen", 1, FILM, "👱‍♀️💗🏖️", same("Barbie")),
    emoji("encanto", "screen", 2, FILM, "🏠✨🦋🇨🇴", same("Encanto")),
    emoji("jumanji", "screen", 2, FILM, "🎲🦏🌴", same("Jumanji")),
    emoji("night-museum", "screen", 3, FILM, "🦖🏛️🌙", T("Night at the Museum", "En natt på museet", "Una noche en el museo")),
    emoji("moana", "screen", 2, FILM, "🌊⛵🐓🌺", T("Moana", "Vaiana", "Moana")),
    emoji("madagascar", "screen", 2, FILM, "🦁🦓🦒🦛🐧", same("Madagascar")),
    emoji("ice-age", "screen", 2, FILM, "🦣🐿️🌰🧊", T("Ice Age", "Ice Age", "La era de hielo")),
    emoji("kung-fu-panda", "screen", 1, FILM, "🐼🥋", same("Kung Fu Panda")),
    emoji("minions", "screen", 1, FILM, "💛👓🍌", T("Minions (or Despicable Me)", "Minioner (eller Dumma mej)", "Minions (o Mi villano favorito)")),
    emoji("mamma-mia", "screen", 2, FILM, "🇬🇷💒🎤👰", same("Mamma Mia!")),

    // ── Songs ──
    emoji("baby-shark", "music", 1, SONG, "👶🦈", same("Baby Shark · Pinkfong")),
    emoji("firework", "music", 2, SONG, "🎆", same("Firework · Katy Perry")),
    emoji("diamonds", "music", 2, SONG, "💎💎✨", same("Diamonds · Rihanna")),
    emoji("rocket-man", "music", 2, SONG, "🚀👨", same("Rocket Man · Elton John")),
    emoji("black-or-white", "music", 2, SONG, "⚫⚪", same("Black or White · Michael Jackson")),
    emoji("hound-dog", "music", 3, SONG, "🐶🎸", same("Hound Dog · Elvis Presley")),
    emoji("walking-sunshine", "music", 3, SONG, "🚶☀️", same("Walking on Sunshine · Katrina and the Waves")),
    emoji("watermelon-sugar", "music", 2, SONG, "🍉🍬", same("Watermelon Sugar · Harry Styles")),
    emoji("flickorna-tv2", "culture", 2, SONG, "👧👧📺2️⃣", same("Flickorna på TV2 · Gyllene Tider")),
    emoji("cucaracha", "culture", 1, SONG, "🪳🚶", T("La cucaracha (a Mexican folk song)", "La cucaracha (mexikansk folkvisa)", "La cucaracha (canción popular mexicana)")),
    emoji("besame-mucho", "culture", 2, SONG, "💋💋💋", T("Bésame mucho · Consuelo Velázquez (sung by everyone from Luis Miguel to the Beatles)", "Bésame mucho · Consuelo Velázquez (sjungen av alla från Luis Miguel till Beatles)", "Bésame mucho · Consuelo Velázquez (la han cantado desde Luis Miguel hasta los Beatles)")),
    emoji("despacito", "music", 1, SONG, "🐢🐢💃", same("Despacito · Luis Fonsi & Daddy Yankee")),

    // ── TV series ──
    emoji("simpsons", "screen", 1, SHOW, "💛👨‍👩‍👧‍👦🍩", T("The Simpsons", "Simpsons", "Los Simpson")),
    emoji("friends", "screen", 2, SHOW, "☕🛋️👫👫👬", same("Friends")),
    emoji("stranger-things", "screen", 2, SHOW, "🚲🔦👾🧇", same("Stranger Things")),
    emoji("game-of-thrones", "screen", 2, SHOW, "👑🐉❄️🗡️", T("Game of Thrones", "Game of Thrones", "Juego de tronos")),
    emoji("spongebob", "screen", 1, SHOW, "🧽🍍🌊", T("SpongeBob SquarePants", "SvampBob Fyrkant", "Bob Esponja")),
    emoji("peppa", "screen", 1, SHOW, "🐷☔🥾", T("Peppa Pig", "Greta Gris", "Peppa Pig")),
    emoji("bamse", "culture", 1, SHOW, "🐻💪🍯", T("Bamse (the world's strongest bear)", "Bamse", "Bamse (el oso más fuerte del mundo)")),
    emoji("paw-patrol", "screen", 1, SHOW, "🐶🚒🚓", same("Paw Patrol")),
    emoji("squid-game", "screen", 2, SHOW, "🦑🎮🟢🔺", T("Squid Game", "Squid Game", "El juego del calamar")),
    emoji("bluey", "screen", 2, SHOW, "🐶💙👧", same("Bluey")),
    emoji("chapulin", "culture", 2, SHOW, "🦗❤️🔨", same("El Chapulín Colorado")),

    // ── Stories and fairy tales ──
    emoji("red-riding-hood", "mixed", 1, TALE, "👧🔴🐺👵", T("Little Red Riding Hood", "Rödluvan", "Caperucita Roja")),
    emoji("three-pigs", "mixed", 1, TALE, "3️⃣🐷🐺🏠", T("The Three Little Pigs", "De tre små grisarna", "Los tres cerditos")),
    emoji("pinocchio", "mixed", 1, TALE, "🤥🪵👃", same("Pinocchio")),
    emoji("beanstalk", "mixed", 2, TALE, "👦🫘🌱☁️👹", T("Jack and the Beanstalk", "Jack och bönstjälken", "Juan y los frijoles mágicos")),
    emoji("snow-white", "mixed", 1, TALE, "👸🍎🪞7️⃣", T("Snow White", "Snövit", "Blancanieves")),
    emoji("hansel-gretel", "mixed", 2, TALE, "👦👧🍬🏠🧙‍♀️", T("Hansel and Gretel", "Hans och Greta", "Hansel y Gretel")),
    emoji("cinderella", "mixed", 1, TALE, "👠🎃🕛", T("Cinderella", "Askungen", "La Cenicienta")),
    emoji("emil", "culture", 2, TALE, "👦🏼🧢🪵🍲", T("Emil of Lönneberga (Astrid Lindgren)", "Emil i Lönneberga", "Emil de Lönneberga (Astrid Lindgren)")),
    emoji("nils-holgersson", "culture", 2, TALE, "👦🪿🇸🇪", T("The Wonderful Adventures of Nils", "Nils Holgerssons underbara resa", "El maravilloso viaje de Nils Holgersson")),
    emoji("goldilocks", "mixed", 2, TALE, "👱‍♀️🐻🐻🐻🥣", T("Goldilocks and the Three Bears", "Guldlock och de tre björnarna", "Ricitos de Oro y los tres osos")),
    emoji("alice", "mixed", 2, TALE, "👧🐇🕳️🫖", T("Alice in Wonderland", "Alice i Underlandet", "Alicia en el país de las maravillas")),
    emoji("peter-pan", "mixed", 2, TALE, "👦🧚‍♀️🏴‍☠️🐊", same("Peter Pan")),

    // ── Sayings ──
    emoji("ko-pa-isen", "culture", 2, SV_SAYING, "🚫🐄🧊", T("\"Ingen ko på isen\" – no cow on the ice: no need to worry", "Ingen ko på isen", "\"Ingen ko på isen\" – no hay vaca en el hielo: no hay de qué preocuparse")),
    emoji("rakmacka", "culture", 3, SV_SAYING, "🛷🍤🥪", T("\"Glida in på en räkmacka\" – slide in on a shrimp sandwich: have it easy", "Glida in på en räkmacka", "\"Glida in på en räkmacka\" – llegar deslizándose en un sándwich de gambas: tenerlo fácil")),
    emoji("ana-ugglor", "culture", 3, SV_SAYING, "🦉🦉🌿", T("\"Ana ugglor i mossen\" – sense owls in the bog: smell a rat", "Ana ugglor i mossen", "\"Ana ugglor i mossen\" – presentir búhos en el pantano: oler algo raro")),
    emoji("camaron", "culture", 2, MX_SAYING, "🦐😴🌊", T("\"Camarón que se duerme se lo lleva la corriente\" – the shrimp that sleeps is swept away: snooze, you lose", "\"Camarón que se duerme se lo lleva la corriente\" – räkan som somnar tas av strömmen: den som sover missar chansen", "Camarón que se duerme se lo lleva la corriente")),
    emoji("madruga", "culture", 2, MX_SAYING, "🌅⏰🙏", T("\"Al que madruga, Dios lo ayuda\" – God helps the early riser", "\"Al que madruga, Dios lo ayuda\" – Gud hjälper den som går upp tidigt (morgonstund har guld i mund)", "Al que madruga, Dios lo ayuda")),
    emoji("pajaro-en-mano", "culture", 2, MX_SAYING, "🐦✋💯🐦", T("\"Más vale pájaro en mano que ciento volando\" – a bird in the hand is worth a hundred flying", "\"Más vale pájaro en mano que ciento volando\" – bättre en fågel i handen än hundra som flyger (tio i skogen på svenska)", "Más vale pájaro en mano que ciento volando")),
    emoji("perro-ladra", "culture", 1, MX_SAYING, "🐕🗣️🚫🦷", T("\"Perro que ladra no muerde\" – a barking dog doesn't bite", "\"Perro que ladra no muerde\" – hundar som skäller biter inte", "Perro que ladra no muerde"))
  );
})();
