/*
 * Name that tune (`tune`): the app plays a song clip, Apple's free 30-second preview, looked up
 * by iTunes track id, so no audio is stored here. Asking plays the first `secs` seconds
 * (default 12); the answer shows the cover and plays the whole preview.
 *   { id, cat, type: "tune", ask: "song" | "film" | "year", track, title, artist, film?, year?, secs? }
 * ask "song": name the title and artist (2 points, ½ each); "film": name the film the song
 * is from; "year": the release year, within 2 years counts.
 * Track ids are from the Swedish store; the app falls back to the US and Mexican stores.
 * To find one: https://itunes.apple.com/search?term=artist+title&entity=song&country=se
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const SONG = T("Name the song and the artist", "Vad heter låten och vem framför den?", "¿Cómo se llama la canción y quién la canta?");
  const FILM = T("Which film is this song from?", "Vilken film kommer låten från?", "¿De qué película es esta canción?");
  const YEAR = T("Which year did this song come out?", "Vilket år kom låten ut?", "¿En qué año salió esta canción?");
  const song = (id, cat, level, track, title, artist, more = {}) =>
    ({ id: `tune-${id}`, cat, type: "tune", ask: "song", points: 2, level, prompt: SONG, track, title, artist, ...more });
  const film = (id, level, track, title, artist, name, more = {}) =>
    ({ id: `tune-${id}`, cat: "screen", type: "tune", ask: "film", points: 1, level, prompt: FILM, track, title, artist, film: name, ...more });
  const year = (id, level, track, title, artist, y, more = {}) =>
    ({ id: `tune-${id}`, cat: "music", type: "tune", ask: "year", points: 1, level, prompt: YEAR, track, title, artist, year: y, ...more });
  const same = (s) => T(s, s, s);

  window.QUESTIONS.push(
    // ── Name the song and the artist ──
    song("dancing-queen", "music", 1, 1440816837, "Dancing Queen", "ABBA", { secs: 8 }),
    song("final-countdown", "music", 1, 267240365, "The Final Countdown", "Europe", { secs: 8 }),
    song("wake-me-up", "music", 1, 1530325787, "Wake Me Up", "Avicii"),
    song("take-on-me", "music", 1, 368555810, "Take On Me", "a-ha", { secs: 8 }),
    song("bohemian", "music", 1, 6781027645, "Bohemian Rhapsody", "Queen"),
    song("billie-jean", "music", 1, 273048789, "Billie Jean", "Michael Jackson", { secs: 8 }),
    song("despacito", "music", 1, 1447401620, "Despacito", "Luis Fonsi & Daddy Yankee"),
    song("euphoria", "music", 1, 568114160, "Euphoria", "Loreen"),
    song("must-have-been-love", "music", 2, 976541447, "It Must Have Been Love", "Roxette"),
    song("dancing-own", "music", 2, 1510352801, "Dancing On My Own", "Robyn"),
    song("the-sign", "music", 2, 1684684193, "The Sign", "Ace of Base"),
    song("lovefool", "music", 2, 1440738020, "Lovefool", "The Cardigans"),
    song("dont-worry-child", "music", 2, 6798736832, "Don't You Worry Child", "Swedish House Mafia"),
    song("get-lucky", "music", 2, 636968288, "Get Lucky", "Daft Punk ft. Pharrell Williams"),
    song("jag-kommer", "culture", 3, 1444275539, "Jag kommer", "Veronica Maggio"),
    song("goteborg", "culture", 3, 695744310, "Känn ingen sorg för mig Göteborg", "Håkan Hellström"),
    song("oye-mi-amor", "culture", 2, 1772257793, "Oye Mi Amor", "Maná"),
    song("incondicional", "culture", 3, 101069172, "La Incondicional", "Luis Miguel"),
    song("bidi-bidi", "culture", 2, 724566414, "Bidi Bidi Bom Bom", "Selena"),
    song("querida", "culture", 3, 1592349440, "Querida", "Juan Gabriel"),
    song("volver", "culture", 2, 322077972, "Volver, Volver", "Vicente Fernández"),
    song("eres", "culture", 3, 1444184596, "Eres", "Café Tacvba"),
    song("nunca-es-suficiente", "culture", 2, 1370211920, "Nunca Es Suficiente", "Los Ángeles Azules ft. Natalia Lafourcade"),
    song("ella-baila-sola", "culture", 2, 1684857373, "Ella Baila Sola", "Eslabon Armado & Peso Pluma"),

    // ── Which film? ──
    film("titanic", 1, 1481507900, "My Heart Will Go On", "Céline Dion", same("Titanic")),
    film("bruno", 1, 1594677760, "We Don't Talk About Bruno", "Encanto cast", same("Encanto")),
    film("poco-loco", 1, 1440671253, "Un Poco Loco", "Anthony Gonzalez & Gael García Bernal", same("Coco")),
    film("eye-tiger", 1, 254685026, "Eye of the Tiger", "Survivor", T("Rocky III", "Rocky III", "Rocky III")),
    film("bodyguard", 2, 388151901, "I Will Always Love You", "Whitney Houston", T("The Bodyguard", "The Bodyguard", "El guardaespaldas")),
    film("top-gun", 2, 387193955, "Danger Zone", "Kenny Loggins", same("Top Gun")),
    film("dirty-dancing", 2, 254938549, "(I've Had) The Time of My Life", "Bill Medley & Jennifer Warnes", same("Dirty Dancing")),
    film("stayin-alive", 2, 1422968382, "Stayin' Alive", "Bee Gees", T("Saturday Night Fever", "Saturday Night Fever", "Fiebre del sábado noche")),
    film("shallow", 2, 1434371887, "Shallow", "Lady Gaga & Bradley Cooper", T("A Star Is Born (2018)", "A Star Is Born (2018)", "Ha nacido una estrella (2018)")),
    film("happy", 2, 1061353302, "Happy", "Pharrell Williams", T("Despicable Me 2", "Dumma mig 2", "Mi villano favorito 2")),
    film("breakfast-club", 3, 1443234020, "Don't You (Forget About Me)", "Simple Minds", same("The Breakfast Club")),
    film("robin-hood", 3, 1440784715, "(Everything I Do) I Do It for You", "Bryan Adams", T("Robin Hood: Prince of Thieves", "Robin Hood: Prince of Thieves", "Robin Hood: príncipe de los ladrones")),

    // ── Which year? ──
    year("gangnam", 1, 1445144527, "Gangnam Style", "PSY", 2012),
    year("teen-spirit", 2, 1586895442, "Smells Like Teen Spirit", "Nirvana", 1991),
    year("wannabe", 2, 1573849255, "Wannabe", "Spice Girls", 1996),
    year("wonderwall", 2, 1517447333, "Wonderwall", "Oasis", 1995),
    year("baby-one-more", 2, 268284600, "...Baby One More Time", "Britney Spears", 1998),
    year("uptown-funk", 2, 1061352782, "Uptown Funk", "Mark Ronson ft. Bruno Mars", 2014),
    year("i-will-survive", 3, 1475006475, "I Will Survive", "Gloria Gaynor", 1978),
    year("africa", 3, 1043126776, "Africa", "Toto", 1982),
    year("levels", 3, 1440787347, "Levels", "Avicii", 2011)
  );
})();
