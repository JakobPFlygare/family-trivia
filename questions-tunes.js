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
    // Rule of thumb: a famous artist never with their biggest hit; a big hit only from a
    // less famous artist.
    song("lay-all-your-love", "music", 1, 1440816843, "Lay All Your Love on Me", "ABBA"),
    song("dangerous", "music", 2, 1792434820, "Dangerous", "Roxette"),
    song("carrie", "music", 2, 267240929, "Carrie", "Europe"),
    song("addicted-to-you", "music", 3, 1440873120, "Addicted to You", "Avicii"),
    song("every-heartbeat", "music", 2, 340386404, "With Every Heartbeat", "Robyn & Kleerup"),
    song("favourite-game", "music", 2, 1440918285, "My Favourite Game", "The Cardigans"),
    song("follow-rivers", "music", 2, 693824918, "I Follow Rivers", "Lykke Li"),
    song("young-folks", "music", 3, 285691557, "Young Folks", "Peter Bjorn and John"),
    song("told-you-so", "music", 3, 1485028050, "Hate to Say I Told You So", "The Hives"),
    song("some-die-young", "culture", 2, 493877846, "Some Die Young", "Laleh"),
    song("dom-andra", "culture", 3, 253700096, "Dom andra", "Kent"),
    song("kom-igen-lena", "culture", 3, 696433444, "Kom igen Lena!", "Håkan Hellström"),
    song("satan-i-gatan", "culture", 3, 1442529231, "Satan i gatan", "Veronica Maggio"),
    song("clavado", "culture", 1, 306124358, "Clavado en un bar", "Maná"),
    song("sera-que-no", "culture", 3, 1422838920, "Será que no me amas", "Luis Miguel"),
    song("baila-cumbia", "culture", 3, 1633344247, "Baila esta cumbia", "Selena"),
    song("hasta-que-te-conoci", "culture", 3, 304799318, "Hasta que te conocí", "Juan Gabriel"),
    song("mujeres-divinas", "culture", 2, 435540580, "Mujeres divinas", "Vicente Fernández"),
    song("la-ingrata", "culture", 2, 36401148, "La ingrata", "Café Tacvba"),
    song("me-voy", "culture", 2, 352213709, "Me voy", "Julieta Venegas"),
    song("hasta-la-raiz", "culture", 3, 1055384375, "Hasta la raíz", "Natalia Lafourcade"),
    song("labios-rotos", "culture", 3, 713647605, "Labios rotos", "Zoé"),
    song("killer-queen", "music", 1, 6781078353, "Killer Queen", "Queen"),
    song("remember-the-time", "music", 1, 322847187, "Remember the Time", "Michael Jackson"),
    song("sun-always-shines", "music", 3, 1035047673, "The Sun Always Shines on T.V.", "a-ha"),
    song("digital-love", "music", 3, 696394688, "Digital Love", "Daft Punk"),
    song("malamente", "music", 3, 1386337708, "Malamente", "Rosalía"),
    song("head-over-heels", "music", 3, 1440759783, "Head Over Heels", "Tears for Fears"),
    song("everywhere", "music", 2, 986496589, "Everywhere", "Fleetwood Mac"),
    song("once-in-a-lifetime", "music", 3, 300948073, "Once in a Lifetime", "Talking Heads"),
    song("electric-feel", "music", 3, 264720106, "Electric Feel", "MGMT"),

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
