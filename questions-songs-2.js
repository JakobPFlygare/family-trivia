/*
 * Songs – second batch: "In seconds" clips and "Name that tune" (formats as in
 * questions-play.js and questions-tunes.js). Track ids from the Swedish store unless noted;
 * the app falls back to the US and Mexican stores.
 */
(() => {
  const T = (en, sv, es) => ({ en, sv, es });
  const same = (s) => T(s, s, s);
  const SEC = T("Which song is this?", "Vilken låt är det?", "¿Qué canción es?");
  const SONG = T("Name the song and the artist", "Vad heter låten och vem framför den?", "¿Cómo se llama la canción y quién la canta?");
  const FILM = T("Which film is this song from?", "Vilken film kommer låten från?", "¿De qué película es esta canción?");
  const secs = (id, cat, level, track, title, artist, more = {}) =>
    ({ id: `secs-${id}`, cat, type: "seconds", ask: "song", points: 3, level, prompt: SEC, track, title, artist, ...more });
  const song = (id, cat, level, track, title, artist) =>
    ({ id: `tune-${id}`, cat, type: "tune", ask: "song", points: 2, level, prompt: SONG, track, title, artist });
  const film = (id, level, track, title, artist, name) =>
    ({ id: `tune-${id}`, cat: "screen", type: "tune", ask: "film", points: 1, level, prompt: FILM, track, title, artist, film: name });

  window.QUESTIONS.push(
    // ── In seconds ──
    secs("mamma-mia", "music", 1, 1440861294, "Mamma Mia", "ABBA"),
    secs("waterloo", "culture", 1, 1422649021, "Waterloo", "ABBA"),
    secs("thriller", "music", 1, 269573303, "Thriller", "Michael Jackson"),
    secs("beat-it", "music", 2, 269573341, "Beat It", "Michael Jackson"),
    secs("dont-stop-me-now", "music", 1, 6781079518, "Don't Stop Me Now", "Queen"),
    secs("another-one-bites", "music", 2, 6781080305, "Another One Bites the Dust", "Queen"),
    secs("rolling-deep", "music", 2, 413623677, "Rolling in the Deep", "Adele"),
    secs("bad-guy", "music", 2, 1450695739, "bad guy", "Billie Eilish"),
    secs("blinding-lights", "music", 1, 1499378607, "Blinding Lights", "The Weeknd"),
    secs("toxic", "music", 2, 337999738, "Toxic", "Britney Spears"),
    secs("crazy-in-love", "music", 2, 201274644, "Crazy in Love", "Beyoncé & Jay-Z"),
    secs("umbrella", "music", 2, 1441154437, "Umbrella", "Rihanna & Jay-Z"),
    secs("poker-face", "music", 2, 1443286882, "Poker Face", "Lady Gaga"),
    secs("let-it-go", "screen", 1, 1440618281, "Let It Go", "Idina Menzel"),
    secs("want-it-that-way", "music", 2, 283567164, "I Want It That Way", "Backstreet Boys"),
    secs("barbie-girl", "music", 1, 1440768563, "Barbie Girl", "Aqua"),
    secs("mr-brightside", "music", 3, 1526194192, "Mr. Brightside", "The Killers"),
    secs("seven-nation", "music", 2, 1533513537, "Seven Nation Army", "The White Stripes"),
    secs("sweet-dreams", "music", 2, 308221829, "Sweet Dreams (Are Made of This)", "Eurythmics"),
    secs("girls-fun", "music", 2, 400603693, "Girls Just Want to Have Fun", "Cyndi Lauper"),
    secs("like-a-prayer", "music", 2, 83445997, "Like a Prayer", "Madonna"),
    secs("livin-prayer", "music", 2, 1422955211, "Livin' on a Prayer", "Bon Jovi"),
    secs("every-breath", "music", 2, 1440882897, "Every Breath You Take", "The Police"),
    secs("hey-jude", "music", 2, 1441133277, "Hey Jude", "The Beatles"),
    secs("imagine", "music", 2, 1567623701, "Imagine", "John Lennon"),
    secs("gasolina", "music", 2, 1786000124, "Gasolina", "Daddy Yankee"),
    secs("bailando", "music", 2, 1440852335, "Bailando", "Enrique Iglesias"),
    secs("suavemente", "culture", 2, 187429633, "Suavemente", "Elvis Crespo"),
    secs("waka-waka", "sport", 1, 370711731, "Waka Waka", "Shakira"),
    secs("euphoria", "culture", 1, 568114160, "Euphoria", "Loreen"),
    secs("heroes", "culture", 2, 1444434321, "Heroes", "Måns Zelmerlöw"),
    secs("dragostea", "music", 2, 1593082383, "Dragostea Din Tei", "O-Zone"),
    secs("cotton-eye-joe", "music", 2, 1297392650, "Cotton Eye Joe", "Rednex"),
    secs("mambo-5", "music", 2, 1322068804, "Mambo No. 5", "Lou Bega", { from: 16.5 }), // opens with silence, then he says the title
    secs("rasputin", "music", 3, 250734685, "Rasputin", "Boney M."),
    secs("cant-stop-feeling", "screen", 2, 1110121977, "Can't Stop the Feeling!", "Justin Timberlake"),
    secs("viva-la-vida", "music", 2, 1122778616, "Viva la Vida", "Coldplay"),
    secs("hakuna-matata", "screen", 1, 1445732931, "Hakuna Matata", "The Lion King cast"),
    secs("we-will-rock-you", "sport", 1, 6781080737, "We Will Rock You", "Queen"),
    secs("last-christmas", "music", 1, 282658482, "Last Christmas", "Wham!"),
    secs("all-i-want", "music", 1, 585972803, "All I Want for Christmas Is You", "Mariah Carey"),

    // ── Name the song and the artist ──
    song("sommartider", "culture", 1, 1638392743, "Sommartider", "Gyllene Tider"),
    song("sommaren-ar-kort", "culture", 2, 1442543550, "Sommaren är kort", "Tomas Ledin"),
    song("framling", "culture", 2, 355675759, "Främling", "Carola"),
    song("stormvind", "culture", 1, 1442930057, "Fångad av en stormvind", "Carola"),
    song("diggi-loo", "culture", 2, 440309422, "Diggi-Loo Diggi-Ley", "Herreys"),
    song("sol-vind-vatten", "culture", 3, 1503676201, "Sol, vind och vatten", "Ted Gärdestad"),
    song("angeln-i-rummet", "culture", 3, 342149249, "Ängeln i rummet", "Eva Dahlgren"),
    song("gabriellas-sang", "culture", 2, 996849567, "Gabriellas sång", "Helen Sjöholm"),
    song("hooked-feeling", "music", 3, 690456025, "Hooked on a Feeling", "Blue Swede & Björn Skifs"),
    song("popular", "culture", 2, 848239050, "Popular", "Eric Saade"),
    song("det-gor-ont", "culture", 2, 298209413, "Det gör ont", "Lena Philipsson"),
    song("vem-vet", "culture", 3, 692206535, "Vem vet", "Lisa Ekdahl"),
    song("leende-guldbruna", "culture", 3, 199298696, "Leende guldbruna ögon", "Vikingarna"),
    song("dancing-own", "music", 2, 734874254, "Dancing On My Own", "Robyn"),
    song("joyride", "music", 2, 1851251733, "Joyride", "Roxette"),
    song("el-rey", "culture", 1, 322076425, "El Rey", "Vicente Fernández"),
    song("la-llorona", "culture", 3, 1815426850, "La Llorona", "Chavela Vargas"),
    song("oye-como-va", "music", 2, 265816671, "Oye Como Va", "Santana"),
    song("corazon-espinado", "culture", 2, 422304407, "Corazón espinado", "Santana & Maná"),
    song("rayando-el-sol", "culture", 2, 42017785, "Rayando el Sol", "Maná"),
    song("ojala-llueva-cafe", "culture", 3, 19468935, "Ojalá que llueva café", "Juan Luis Guerra"),
    song("bidi-bidi", "culture", 2, 724566414, "Bidi Bidi Bom Bom", "Selena"),
    song("danza-kuduro", "music", 2, 1440781761, "Danza Kuduro", "Don Omar & Lucenzo"),
    song("vivir-mi-vida", "music", 2, 668743167, "Vivir Mi Vida", "Marc Anthony"),
    song("eres", "culture", 2, 1444184596, "Eres", "Café Tacvba"),
    song("el-triste", "culture", 3, 404383620, "El Triste", "José José"),
    song("mi-gente", "music", 2, 1445039463, "Mi Gente", "J Balvin & Willy William"),
    song("me-gustas-tu", "music", 3, 1699431226, "Me Gustas Tú", "Manu Chao"),
    song("persiana-americana", "culture", 3, 262637746, "Persiana Americana", "Soda Stereo"),
    song("lamento-boliviano", "culture", 3, 721632344, "Lamento Boliviano", "Enanitos Verdes"),
    song("amor-eterno", "culture", 3, 322289901, "Amor Eterno", "Rocío Dúrcal"),
    song("dont-stop-believin", "music", 2, 675798125, "Don't Stop Believin'", "Journey"),
    song("under-pressure", "music", 2, 6781081104, "Under Pressure", "Queen & David Bowie"),
    song("wake-me-up-go-go", "music", 2, 193084947, "Wake Me Up Before You Go-Go", "Wham!"),
    song("jump", "music", 2, 976832495, "Jump", "Van Halen"),
    song("here-comes-sun", "music", 2, 1441164589, "Here Comes the Sun", "The Beatles"),
    song("dancing-in-dark", "music", 3, 203709340, "Dancing in the Dark", "Bruce Springsteen"),
    song("zombie", "music", 2, 1440735264, "Zombie", "The Cranberries"),
    song("torn", "music", 3, 368393163, "Torn", "Natalie Imbruglia"),
    song("no-scrubs", "music", 3, 281752468, "No Scrubs", "TLC"),
    song("crazy", "music", 3, 135149703, "Crazy", "Gnarls Barkley"),
    song("hey-ya", "music", 2, 1774799818, "Hey Ya!", "Outkast"),
    song("rehab", "music", 2, 1440856220, "Rehab", "Amy Winehouse"),
    song("somebody-used", "music", 2, 1445886556, "Somebody That I Used to Know", "Gotye & Kimbra"),
    song("feel-good-inc", "music", 3, 850583586, "Feel Good Inc.", "Gorillaz"),
    song("pumped-up-kicks", "music", 3, 435761212, "Pumped Up Kicks", "Foster the People"),
    song("fairytale", "music", 2, 1438988564, "Fairytale", "Alexander Rybak"),
    song("arcade", "music", 3, 1455090089, "Arcade", "Duncan Laurence"),
    song("toy", "music", 3, 1518643036, "Toy", "Netta"),
    song("phoenix", "music", 3, 844169216, "Rise Like a Phoenix", "Conchita Wurst"),
    song("hard-rock-hallelujah", "music", 2, 274671630, "Hard Rock Hallelujah", "Lordi"),
    song("zitti-e-buoni", "music", 3, 1560996535, "Zitti e buoni", "Måneskin"),

    // ── Which film is the song from? ──
    film("friend-in-me", 1, 714534491, "You've Got a Friend in Me", "Randy Newman", same("Toy Story")),
    film("circle-of-life", 1, 1442812775, "Circle of Life", "The Lion King cast", T("The Lion King", "Lejonkungen", "El rey león")),
    film("how-far", 2, 1440638151, "How Far I'll Go", "Auliʻi Cravalho", T("Moana", "Vaiana", "Moana")),
    film("under-the-sea", 1, 714629661, "Under the Sea", "Samuel E. Wright", T("The Little Mermaid", "Den lilla sjöjungfrun", "La sirenita")),
    film("ghostbusters", 1, 355893429, "Ghostbusters", "Ray Parker Jr.", T("Ghostbusters", "Ghostbusters", "Los cazafantasmas")),
    film("skyfall", 2, 566322365, "Skyfall", "Adele", T("Skyfall (James Bond)", "Skyfall (James Bond)", "Skyfall (James Bond)")),
    film("lose-yourself", 3, 1440903439, "Lose Yourself", "Eminem", same("8 Mile")),
    film("gonna-fly-now", 2, 715748986, "Gonna Fly Now (Rocky)", "Bill Conti", same("Rocky")),
    film("bare-necessities", 2, 1442573270, "The Bare Necessities", "Phil Harris", T("The Jungle Book", "Djungelboken", "El libro de la selva")),
    film("kiss-from-a-rose", 3, 30475379, "Kiss from a Rose", "Seal", same("Batman Forever"))
  );
})();
