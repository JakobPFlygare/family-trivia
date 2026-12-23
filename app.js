/* Family Trivia – vanilla JS, no build step. State lives in localStorage. */
(() => {
  // ?demo swaps in throwaway sample questions with their own saved state,
  // so trying the app never spoils or uses up real questions.
  const PARAMS = new URLSearchParams(location.search);
  const DEMO = PARAMS.has("demo");
  // ?q=id1,id2,… previews just those questions in that order (a trailing * matches every id
  // starting with it, e.g. ?q=map-*), with two test teams and its own throwaway state.
  // &lang=sv picks the language. Made for checking changed questions quickly.
  const PICK = DEMO ? [] : (PARAMS.get("q") || "").split(",").map((x) => x.trim()).filter(Boolean);
  const PREVIEW = PICK.length > 0;
  const STORE = DEMO ? "familyTrivia.demo" : PREVIEW ? "familyTrivia.preview" : "familyTrivia.v1";
  // A timeline must give every event to place its own gap (no answer like 1A and 2A), so one
  // that breaks this is left out of the game and named in the console.
  const gapClash = (q) => {
    if (q.type !== "timeline") return false;
    const g = q.items.map((it) => q.anchors.filter((a) => a.value < it.value).length);
    return new Set(g).size < g.length;
  };
  for (const q of window.QUESTIONS.filter(gapClash)) console.error(`Timeline ${q.id}: two events share a gap, left out`);
  window.QUESTIONS = window.QUESTIONS.filter((q) => !gapClash(q));
  const QUESTIONS = DEMO
    ? window.DEMO_QUESTIONS
    : PREVIEW
      ? [...new Set(PICK.flatMap((k) => window.QUESTIONS.filter((q) => (k.endsWith("*") ? q.id.startsWith(k.slice(0, -1)) : q.id === k))))]
      : window.QUESTIONS;
  const CATEGORIES = DEMO ? window.DEMO_CATEGORIES : window.CATEGORIES;
  if (PREVIEW) try { localStorage.removeItem(STORE); } catch { /* ignore */ }

  // ---------- UI strings ----------
  const UI = {
    demoOn: { en: "Demo mode: sample questions, one per type. Nothing here touches the real game.", sv: "Demoläge: exempelfrågor, en per typ. Inget här påverkar det riktiga spelet.", es: "Modo demo: preguntas de ejemplo, una por tipo. Nada aquí afecta al juego real." },
    demoTry: { en: "Try every question type (demo)", sv: "Testa alla frågetyper (demo)", es: "Prueba todos los tipos de pregunta (demo)" },
    offTitle: { en: "Play offline", sv: "Spela offline", es: "Jugar sin internet" },
    offPitch: { en: "For a plane, or anywhere without internet: one iPad, no songs and no sounds. Download it at home, in the same browser or home screen icon you will play from.", sv: "För flyget, eller var som helst utan internet: en iPad, inga låtar och inga ljud. Ladda ner hemma, i samma webbläsare eller hemskärmsikon som ni ska spela från.", es: "Para el avión o cualquier lugar sin internet: un iPad, sin canciones ni sonidos. Descárguenlo en casa, en el mismo navegador o icono de inicio desde el que van a jugar." },
    offGet: { en: "Download (about 45 MB)", sv: "Ladda ner (cirka 45 MB)", es: "Descargar (unos 45 MB)" },
    offBusy: { en: "Downloading… {n} of {m}", sv: "Laddar ner… {n} av {m}", es: "Descargando… {n} de {m}" },
    offPrep: { en: "Getting ready…", sv: "Förbereder…", es: "Preparando…" },
    offReady: { en: "Ready. This iPad can now play without internet.", sv: "Klart. Den här iPaden kan nu spela utan internet.", es: "Listo. Este iPad ya puede jugar sin internet." },
    offSaved: { en: "Downloaded. Turn it on before you play offline.", sv: "Nedladdat. Slå på det innan ni spelar offline.", es: "Descargado. Actívenlo antes de jugar sin internet." },
    offFail: { en: "Not everything arrived. Check the internet and try again; it carries on where it stopped.", sv: "Allt kom inte fram. Kolla internet och försök igen; det fortsätter där det slutade.", es: "No llegó todo. Revisen el internet e intenten de nuevo; sigue donde se quedó." },
    offGame: { en: "End the game first to change this.", sv: "Avsluta spelet först för att ändra det här.", es: "Terminen la partida para cambiar esto." },
    offOn: { en: "Turn on", sv: "Slå på", es: "Activar" },
    offOff: { en: "Turn off", sv: "Stäng av", es: "Desactivar" },
    offIsOn: { en: "On", sv: "På", es: "Activado" },
    roomTitle: { en: "One iPad per team", sv: "En iPad per lag", es: "Un iPad por equipo" },
    roomPitch: { en: "Start a room here and join it with the code on the other iPads. They show what this one shows, while this iPad runs the game.", sv: "Starta ett rum här och gå med med koden på de andra iPadsen. De visar samma sak som den här, och den här iPaden styr spelet.", es: "Abre una sala aquí y únete con el código en los otros iPads. Muestran lo mismo que este, y este iPad dirige el juego." },
    roomStart: { en: "Start a room", sv: "Starta ett rum", es: "Abrir una sala" },
    roomCode: { en: "Room code", sv: "Rumskod", es: "Código de sala" },
    roomJoin: { en: "Join", sv: "Gå med", es: "Unirse" },
    roomHost: { en: "Join this code on the other iPads:", sv: "Gå med med den här koden på de andra iPadsen:", es: "Únete con este código en los otros iPads:" },
    roomStop: { en: "Close the room", sv: "Stäng rummet", es: "Cerrar la sala" },
    roomWait: { en: "Waiting for the game master…", sv: "Väntar på spelledaren…", es: "Esperando al anfitrión…" },
    roomConnecting: { en: "Connecting…", sv: "Ansluter…", es: "Conectando…" },
    roomClosed: { en: "The game master closed the room.", sv: "Spelledaren har stängt rummet.", es: "El anfitrión cerró la sala." },
    roomLeaveShort: { en: "Leave", sv: "Lämna", es: "Salir" },
    roomLeaveQ: { en: "Leave room {c}? This iPad goes back to its own home screen.", sv: "Lämna rum {c}? Den här iPaden går tillbaka till sin egen startsida.", es: "¿Salir de la sala {c}? Este iPad vuelve a su propia pantalla de inicio." },
    roomLeave: { en: "Leave the room", sv: "Lämna rummet", es: "Salir de la sala" },
    roomTune: { en: "Listen: the song plays on the game master's iPad.", sv: "Lyssna: låten spelas på spelledarens iPad.", es: "Escucha: la canción suena en el iPad del anfitrión." },
    demoExit: { en: "Leave demo", sv: "Lämna demo", es: "Salir del demo" },
    players: { en: "Players", sv: "Spelare", es: "Jugadores" },
    addPlayer: { en: "Add a player…", sv: "Lägg till spelare…", es: "Añadir jugador…" },
    add: { en: "Add", sv: "Lägg till", es: "Añadir" },
    categories: { en: "Question types", sv: "Frågetyper", es: "Tipos de pregunta" },
    left: { en: "new", sv: "nya", es: "nuevas" },
    reroll: { en: "Other question", sv: "Annan fråga", es: "Otra pregunta" },
    noReroll: { en: "No other question fits here.", sv: "Ingen annan fråga passar här.", es: "No hay otra pregunta que encaje aquí." },
    start: { en: "Start", sv: "Starta", es: "Empezar" },
    resume: { en: "Back to the question", sv: "Tillbaka till frågan", es: "Volver a la pregunta" },
    scores: { en: "Scores", sv: "Poäng", es: "Puntos" },
    reset: { en: "Reset", sv: "Börja om", es: "Reiniciar" },
    confirmReset: { en: "Start over? This ends any game and sets every score to 0. Teams are kept, and questions you have played come up last.", sv: "Börja om? Det avslutar spelet och nollställer alla poäng. Lagen sparas, och frågor ni redan spelat kommer sist.", es: "¿Empezar de nuevo? Termina el juego y pone todos los puntos a 0. Los equipos se mantienen y las preguntas ya jugadas salen al final." },
    reveal: { en: "Show answer", sv: "Visa svar", es: "Mostrar respuesta" },
    answer: { en: "Answer", sv: "Svar", es: "Respuesta" },
    whoRight: { en: "Who got it?", sv: "Vem hade rätt?", es: "¿Quién acertó?" },
    next: { en: "Save & next question", sv: "Spara & nästa fråga", es: "Guardar y siguiente" },
    skip: { en: "Skip", sv: "Hoppa över", es: "Saltar" },
    home: { en: "Menu", sv: "Meny", es: "Menú" },
    close: { en: "Close", sv: "Stäng", es: "Cerrar" },
    noneLeft: { en: "Pick at least one question type first.", sv: "Välj minst en frågetyp först.", es: "Elige al menos un tipo de pregunta primero." },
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
    writeFlight: { en: "Exactly three countries lie between take-off and landing. Write three letters. The plane takes the shortest way, which can look bent on a map.", sv: "Exakt tre länder ligger mellan start och landning. Skriv tre bokstäver. Planet tar den kortaste vägen, som kan se böjd ut på en karta.", es: "Hay exactamente tres países entre el despegue y el aterrizaje. Escriban tres letras. El avión toma el camino más corto, que puede verse curvo en un mapa." },
    writeMet: { en: "Write yes or no for each pair, e.g.", sv: "Skriv ja eller nej för varje par, t.ex.", es: "Escriban sí o no para cada pareja, p. ej." },
    standRank: { en: "Take turns: pick one and say its place, 1 to {n}. Tap it to see. Wrong and your team is out.", sv: "Turas om: välj en och säg dess plats, 1 till {n}. Tryck på den för att se. Fel och laget är ute.", es: "Por turnos: elijan uno y digan su puesto, del 1 al {n}. Tóquenlo para verlo. Si fallan, quedan fuera." },
    standYesno: { en: "Take turns: pick one and say yes or no. Tap it to see. Wrong and your team is out.", sv: "Turas om: välj en och säg ja eller nej. Tryck på den för att se. Fel och laget är ute.", es: "Por turnos: elijan uno y digan sí o no. Tóquenlo para verlo. Si fallan, quedan fuera." },
    standOut: { en: "Tap a team when it's out", sv: "Tryck på ett lag när det är ute", es: "Toca un equipo cuando quede fuera" },
    standStarts: { en: "starts", sv: "börjar", es: "empieza" },
    standWins: { en: "last one standing!", sv: "sist kvar!", es: "¡el último en pie!" },
    standLeft: { en: "Places left", sv: "Platser kvar", es: "Puestos libres" },
    metYes: { en: "Yes", sv: "Ja", es: "Sí" },
    metNow: { en: "today", sv: "i dag", es: "hoy" },
    metNo: { en: "No", sv: "Nej", es: "No" },
    and: { en: "and", sv: "och", es: "y" },
    writeGraph: { en: "Write the letter of the right answer. The bottom line is zero.", sv: "Skriv bokstaven för rätt svar. Den nedersta linjen är noll.", es: "Escriban la letra de la respuesta correcta. La línea de abajo es cero." },
    writePair: { en: "Write the two letters.", sv: "Skriv de två bokstäverna.", es: "Escribe las dos letras." },
    writeMapName: { en: "Write a name for each number.", sv: "Skriv ett namn för varje siffra.", es: "Escribe un nombre para cada número." },
    writeTuneSong: { en: "2 points for the title, 1 for the artist.", sv: "2 poäng för titeln, 1 för artisten.", es: "2 puntos por el título, 1 por el artista." },
    writeTuneFilm: { en: "Write the film.", sv: "Skriv filmen.", es: "Escribe la película." },
    writeTuneYear: { en: "Write a year. Within 2 years counts.", sv: "Skriv ett år. Inom 2 år räknas.", es: "Escribe un año. Vale con acertar ±2 años." },
    tunePlay: { en: "Play", sv: "Spela", es: "Reproducir" },
    tuneLoading: { en: "Loading the song…", sv: "Laddar låten…", es: "Cargando la canción…" },
    tuneFail: { en: "Couldn't load the song. Check the internet, or pick Other question.", sv: "Kunde inte ladda låten. Kolla internet, eller välj Annan fråga.", es: "No se pudo cargar la canción. Revisa internet o elige Otra pregunta." },
    tuneClip1: { en: "1-second clip · tap to play", sv: "1 sekund · tryck för att spela", es: "1 segundo · toca para escuchar" },
    tuneClip: { en: "{s}-second clip · tap to play", sv: "{s} sekunder · tryck för att spela", es: "{s} segundos · toca para escuchar" },
    tuneFull: { en: "Tap to hear more", sv: "Tryck för att höra mer", es: "Toca para escuchar más" },
    writeYearClosest: { en: "Write the year. Closest team wins.", sv: "Skriv året. Närmast vinner.", es: "Escribe el año. Gana el equipo más cercano." },
    bc: { en: "{y} BC", sv: "{y} f.Kr.", es: "{y} a. C." },
    ad: { en: "AD {y}", sv: "{y} e.Kr.", es: "{y} d. C." },
    writeZonePick: { en: "Write one letter.", sv: "Skriv en bokstav.", es: "Escribe una letra." },
    writeMapColor: { en: "Write what they have in common for 5 points, or open four options for 3.", sv: "Skriv vad de har gemensamt för 5 poäng, eller visa fyra alternativ för 3.", es: "Escribe qué tienen en común por 5 puntos, o abre cuatro opciones por 3." },
    writeMapColorPick: { en: "Write the letter of the right answer.", sv: "Skriv bokstaven för rätt svar.", es: "Escribe la letra de la respuesta correcta." },
    mapLoading: { en: "Loading map…", sv: "Laddar karta…", es: "Cargando mapa…" },
    mapFail: { en: "The map needs internet the first time. Tap to try again.", sv: "Kartan behöver internet första gången. Tryck för att försöka igen.", es: "El mapa necesita internet la primera vez. Toca para reintentar." },
    // board game
    teams: { en: "Teams", sv: "Lag", es: "Equipos" },
    addTeam: { en: "Add a team…", sv: "Lägg till lag…", es: "Añadir equipo…" },
    boardGame: { en: "Board game", sv: "Brädspel", es: "Juego de tablero" },
    boardPitch: { en: "Pick a tile, play three questions worth 3 points each. The team that wins the run picks the next tile.", sv: "Välj en ruta och spela tre frågor värda 3 poäng var. Laget som vinner rundan väljer nästa ruta.", es: "Elijan una casilla y jueguen tres preguntas de 3 puntos cada una. El equipo que gana la ronda elige la siguiente casilla." },
    runsLabel: { en: "Runs before the final", sv: "Rundor före finalen", es: "Rondas antes de la final" },
    extrasLabel: { en: "Extras", sv: "Extra", es: "Extras" },
    extraNames: { territory: { en: "Territory", sv: "Revir", es: "Territorio" }, cards: { en: "Cards", sv: "Kort", es: "Cartas" } },
    startGame: { en: "Start board game", sv: "Starta brädspelet", es: "Empezar el juego" },
    continueGame: { en: "Continue the game", sv: "Fortsätt spelet", es: "Continuar el juego" },
    endGame: { en: "End the board game", sv: "Avsluta brädspelet", es: "Terminar el juego" },
    confirmEnd: { en: "End the board game? Scores are kept.", sv: "Avsluta brädspelet? Poängen sparas.", es: "¿Terminar el juego? Los puntos se guardan." },
    confirmNew: { en: "Start a new game? Scores go back to 0.", sv: "Starta nytt spel? Poängen nollställs.", es: "¿Empezar un juego nuevo? Los puntos vuelven a 0." },
    needTeams: { en: "Add at least one team first.", sv: "Lägg till minst ett lag först.", es: "Añade al menos un equipo primero." },
    freePlay: { en: "Free play", sv: "Fritt spel", es: "Juego libre" },
    rulesTitle: { en: "Rules", sv: "Regler", es: "Reglas" },
    rules: {
      en: ["Each run is three questions on one theme, 3 points each.", "Territory: winning a run claims its tile. Each tile you claim pays +5 for every tile of yours it touches (left, right, above or below).", "Double or nothing: before the third question, write D on your paper to go all in. Right doubles that question, wrong loses everything your team won in the run.", "Cards: each team has three, each once per game. Double: everything you score in one run counts double (play it when the run starts). Steal: before the answer is shown, say which team you copy; you score whatever they score. Pick: take over the next tile pick.", "Golden questions turn up at random and are worth double.", "A tie, in a run or at the end, is settled by a tiebreaker: the closest number wins 1 extra point.", "Grand final: one last question. Each team bets 0, ¼, ½ or all of its score."],
      sv: ["Varje runda är tre frågor på ett tema, 3 poäng var.", "Revir: laget som vinner en runda tar rutan. Varje ruta ni tar ger +5 för varje egen ruta den gränsar till (vänster, höger, ovanför eller under).", "Dubbelt eller inget: före tredje frågan skriver man D på lappen för att satsa allt. Rätt dubblar frågan, fel kostar allt laget vann i rundan.", "Kort: varje lag har tre, vart och ett en gång per spel. Dubbel: allt ni får i en runda räknas dubbelt (spelas när rundan börjar). Stjäl: innan svaret visas säger ni vilket lag ni kopierar; ni får samma poäng som de. Välj: ta över nästa val av ruta.", "Gyllene frågor dyker upp slumpvis och ger dubbla poäng.", "Slutar en runda eller hela spelet lika avgör en skiljefråga: närmast vinner 1 extra poäng.", "Final: en sista fråga. Varje lag satsar 0, ¼, ½ eller alla sina poäng."],
      es: ["Cada ronda son tres preguntas de un tema, de 3 puntos cada una.", "Territorio: el equipo que gana una ronda se queda con la casilla. Cada casilla que ganen da +5 por cada casilla suya que toque (izquierda, derecha, arriba o abajo).", "Doble o nada: antes de la tercera pregunta, escriban D en su papel para ir con todo. Si aciertan, esa pregunta vale doble; si fallan, pierden todo lo ganado en la ronda.", "Cartas: cada equipo tiene tres y usa cada una una sola vez por juego. Doble: todo lo que ganen en una ronda vale doble (se juega al empezar la ronda). Robar: antes de ver la respuesta, digan a qué equipo copian; ganan lo mismo que ellos. Elegir: se quedan con la próxima elección de casilla.", "Las preguntas doradas aparecen al azar y valen doble.", "Si hay empate en una ronda o al final, decide una pregunta de desempate: el número más cercano gana 1 punto extra.", "Gran final: una última pregunta. Cada equipo apuesta 0, ¼, ½ o todos sus puntos."],
    },
    run: { en: "Run", sv: "Runda", es: "Ronda" },
    of: { en: "of", sv: "av", es: "de" },
    pickTile: { en: "Pick a tile", sv: "Välj en ruta", es: "Elige una casilla" },
    picks: { en: "picks", sv: "väljer", es: "elige" },
    pickedBy: { en: "Picked by", sv: "Vald av", es: "Elegida por" },
    jokerQ: { en: "Play your Double card on this run? Everything you score in it counts double. Once per game.", sv: "Spela ert Dubbel-kort i den här rundan? Allt ni får i den räknas dubbelt. En gång per spel.", es: "¿Juegan su carta Doble en esta ronda? Todo lo que ganen vale doble. Una vez por juego." },
    cards: { double: { en: "Double", sv: "Dubbel", es: "Doble" }, steal: { en: "Steal", sv: "Stjäl", es: "Robar" }, pick: { en: "Pick", sv: "Välj", es: "Elegir" } },
    copies: { en: "copies", sv: "kopierar", es: "copia a" },
    pickConfirm: { en: "{t} plays its Pick card and picks the next tile?", sv: "{t} spelar sitt Välj-kort och väljer nästa ruta?", es: "¿{t} juega su carta Elegir y elige la próxima casilla?" },
    lineBonus: { en: "{t} claims a tile next to its own: +{n}", sv: "{t} tar en ruta bredvid sin egen: +{n}", es: "{t} gana una casilla junto a la suya: +{n}" },
    joker: { en: "Joker", sv: "Joker", es: "Comodín" },
    jokerUsed: { en: "used", sv: "använd", es: "usado" },
    startRun: { en: "Start the run", sv: "Starta rundan", es: "Empezar la ronda" },
    lastQ: { en: "Last question · 3 points", sv: "Sista frågan · 3 poäng", es: "Última pregunta · 3 puntos" },
    dblText: { en: "Double or nothing? Write D on your paper to go all in. Right doubles this question, wrong loses everything your team won in this run.", sv: "Dubbelt eller inget? Skriv D på lappen för att satsa allt. Rätt dubblar frågan, fel kostar allt laget vann i rundan.", es: "¿Doble o nada? Escriban D en su papel para ir con todo. Si aciertan, esta pregunta vale doble; si fallan, pierden todo lo ganado en la ronda." },
    atStake: { en: "At stake", sv: "Insats", es: "En juego" },
    showQ: { en: "Show the question", sv: "Visa frågan", es: "Mostrar la pregunta" },
    saveCont: { en: "Save & continue", sv: "Spara & fortsätt", es: "Guardar y seguir" },
    golden: { en: "Golden question: double points!", sv: "Gyllene fråga: dubbla poäng!", es: "¡Pregunta dorada: puntos dobles!" },
    winsRun: { en: "wins the run", sv: "vinner rundan", es: "gana la ronda" },
    lostAll: { en: "went double or nothing and lost the run's points", sv: "satsade allt och förlorade rundans poäng", es: "fue a doble o nada y perdió los puntos de la ronda" },
    toBoard: { en: "Back to the board", sv: "Tillbaka till brädet", es: "Volver al tablero" },
    toFinal: { en: "On to the grand final", sv: "Vidare till finalen", es: "A la gran final" },
    final: { en: "Grand final", sv: "Final", es: "Gran final" },
    finalText: { en: "One last question for everyone. Each team writes its bet on paper: 0, ¼, ½ or all of its score. Right wins the bet, wrong loses it.", sv: "En sista fråga för alla. Varje lag skriver sin insats på lappen: 0, ¼, ½ eller alla sina poäng. Rätt vinner insatsen, fel förlorar den.", es: "Una última pregunta para todos. Cada equipo escribe su apuesta: 0, ¼, ½ o todos sus puntos. Si acierta la gana, si falla la pierde." },
    bet: { en: "Bet", sv: "Insats", es: "Apuesta" },
    all: { en: "All", sv: "Allt", es: "Todo" },
    wins: { en: "wins!", sv: "vinner!", es: "¡gana!" },
    tie: { en: "It's a tie!", sv: "Oavgjort!", es: "¡Empate!" },
    tiebreak: { en: "Tiebreaker", sv: "Skiljefråga", es: "Desempate" },
    tieText: { en: "One question settles it, and the closest number wins. Only the tied teams answer, for 1 extra point.", sv: "En fråga avgör, och närmast vinner. Bara lagen med samma poäng svarar, om 1 extra poäng.", es: "Una pregunta lo decide y gana el número más cercano. Solo responden los equipos empatados, por 1 punto extra." },
    tiePlay: { en: "Play the tiebreaker", sv: "Spela skiljefrågan", es: "Jugar el desempate" },
    tieWho: { en: "Who was closest?", sv: "Vem var närmast?", es: "¿Quién se acercó más?" },
    tieClosest: { en: "Closest", sv: "Närmast", es: "Más cerca" },
    tieAgain: { en: "Still a tie: another question", sv: "Fortfarande lika: en fråga till", es: "Siguen empatados: otra pregunta" },
    countGo: { en: "30 seconds", sv: "30 sekunder", es: "30 segundos" },
    countStop: { en: "Stop the clock", sv: "Stoppa klockan", es: "Parar el reloj" },
    countUp: { en: "Time's up!", sv: "Tiden är ute!", es: "¡Se acabó el tiempo!" },
    selAll: { en: "Select all", sv: "Markera alla", es: "Elegir todos" },
    selNone: { en: "Clear all", sv: "Avmarkera alla", es: "Quitar todos" },
    selHint: { en: "Tap a group name to switch the whole group.", sv: "Tryck på ett gruppnamn för att slå av eller på hela gruppen.", es: "Toca el nombre de un grupo para activarlo o quitarlo entero." },
    betRule: { en: "Only a completely right answer wins the bet.", sv: "Bara ett helt rätt svar vinner insatsen.", es: "Solo una respuesta totalmente correcta gana la apuesta." },
    undo: { en: "Undo the last scoring", sv: "Ångra senaste poängen", es: "Deshacer la última puntuación" },
    cancel: { en: "Cancel", sv: "Avbryt", es: "Cancelar" },
    ok: { en: "OK", sv: "OK", es: "OK" },
    playCard: { en: "Play the card", sv: "Spela kortet", es: "Jugar la carta" },
    fanTopics: { en: "Extra topics", sv: "Extra ämnen", es: "Temas extra" },
    f1Topic: { en: "Formula 1", sv: "Formel 1", es: "Fórmula 1" },
    typesOn: { en: "{n} of {m} on", sv: "{n} av {m} på", es: "{n} de {m} activos" },
    typesNone: { en: "none on", sv: "inga på", es: "ninguno activo" },
    typesAll: { en: "all on", sv: "alla på", es: "todos activos" },
    newGame: { en: "New board game", sv: "Nytt brädspel", es: "Nuevo juego" },
    noBoard: { en: "Too few questions of these types for a board. Pick more question types.", sv: "För få frågor av de här typerna för ett bräde. Välj fler frågetyper.", es: "Muy pocas preguntas de estos tipos para un tablero. Elige más tipos de pregunta." },
    types: {
      order: { en: "Put in order", sv: "Sortera", es: "Ordena" },
      group: { en: "Sort into groups", sv: "Dela in i grupper", es: "Agrupa" },
      odd: { en: "Odd one out", sv: "Udda ut", es: "El intruso" },
      estimate: { en: "Closest wins", sv: "Närmast vinner", es: "Gana el más cercano" },
      year: { en: "When did it happen?", sv: "När hände det?", es: "¿Cuándo pasó?" },
      timeline: { en: "Timeline", sv: "Tidslinje", es: "Línea del tiempo" },
      duel: { en: "Head to head", sv: "Duell", es: "Cara a cara" },
      standing: { en: "Last team standing", sv: "Sista laget kvar", es: "El último en pie" },
      match: { en: "Match up", sv: "Para ihop", es: "Relaciona" },
      pair: { en: "Find the pair", sv: "Hitta paret", es: "Encuentra la pareja" },
      mapname: { en: "Name the pins", sv: "Namnge nålarna", es: "Nombra los puntos" },
      mapplace: { en: "Place on the map", sv: "Placera på kartan", es: "Ubica en el mapa" },
      mapcolor: { en: "Map colours", sv: "Kartfärger", es: "Colores del mapa" },
      mapzones: { en: "Map zones", sv: "Kartzoner", es: "Zonas del mapa" },
      tune: { en: "Name that tune", sv: "Gissa låten", es: "Adivina la canción" },
      zoom: { en: "Zoom out", sv: "Zooma ut", es: "Alejando la imagen" },
      blur: { en: "Blurred", sv: "Suddigt", es: "Borroso" },
      flag: { en: "Flag in pieces", sv: "Flaggbitar", es: "Bandera a trozos" },
      sat: { en: "Satellite", sv: "Satellit", es: "Satélite" },
      seconds: { en: "In seconds", sv: "På sekunder", es: "En segundos" },
      emoji: { en: "Emoji puzzle", sv: "Emojigåta", es: "Acertijo de emojis" },
      hilo: { en: "Higher or lower", sv: "Högre eller lägre", es: "¿Más o menos?" },
      flight: { en: "Flight path", sv: "Flygrutt", es: "Ruta de vuelo" },
      met: { en: "Could they have met?", sv: "Kan de ha träffats?", es: "¿Pudieron conocerse?" },
      graph: { en: "Mystery graph", sv: "Mystisk graf", es: "Gráfica misteriosa" },
    },
    more: { en: "Show more", sv: "Visa mer", es: "Mostrar más" },
    clue: { en: "clue", sv: "ledtråd", es: "pista" },
    showOptions: { en: "Show 4 options", sv: "Visa 4 alternativ", es: "Ver 4 opciones" },
    showOutline: { en: "Show the outline", sv: "Visa konturen", es: "Ver el contorno" },
    writeSatOutline: { en: "Name the marked country.", sv: "Vilket är det markerade landet?", es: "Escriban qué país está marcado." },
    writeSat: { en: "Name the country the pin is in. 3 points now, 2 with its outline, 1 with four options.", sv: "Vilket land sitter nålen i? 3 poäng nu, 2 med konturen, 1 med fyra alternativ.", es: "Escriban en qué país está el marcador. 3 puntos ahora, 2 con el contorno, 1 con cuatro opciones." },
    clueOf: { en: "Clue {n} of {m}", sv: "Ledtråd {n} av {m}", es: "Pista {n} de {m}" },
    writeSteps: { en: "Write your guess and the clue number as soon as you know. The earlier, the more points.", sv: "Skriv er gissning och ledtrådens nummer så fort ni vet. Ju tidigare, desto fler poäng.", es: "Escriban la respuesta y el número de pista en cuanto la sepan. Cuanto antes, más puntos." },
    whoRightStep: { en: "Who got it, at which clue?", sv: "Vem hade rätt, vid vilken ledtråd?", es: "¿Quién acertó y en qué pista?" },
    writeEmoji: { en: "Each emoji is a clue. Write the title.", sv: "Varje emoji är en ledtråd. Skriv titeln.", es: "Cada emoji es una pista. Escribe el título." },
    writeHilo: { en: "Is each one higher (↑) or lower (↓) than the one before? Write e.g.", sv: "Är varje högre (↑) eller lägre (↓) än den före? Skriv t.ex.", es: "¿Cada uno es mayor (↑) o menor (↓) que el anterior? Escribe p. ej." },
    picFail: { en: "The picture didn't load. Try Other question.", sv: "Bilden laddades inte. Välj Annan fråga.", es: "La imagen no cargó. Prueba Otra pregunta." },
  };

  // ---------- state ----------
  const defaults = {
    lang: "en",
    players: [],
    seen: {}, // question id -> play number; never-played questions come first
    tick: 0,
    types: null, // question-type chips that are on (TYPE_THEMES keys); null = all
    f1: false, // the F1 questions: only fun for those who follow it, so off until someone turns them on
    current: null, // { id, revealed, marks: {playerId: 0|0.5|1} }
    paused: false, // true while the menu is open on top of a question
    count: 0,
    runs: 4, // board game: runs before the grand final
    extras: { territory: false, cards: false }, // board game: optional rules, chosen on the menu
    ver: 0, // 2 = Cards start switched off (older saves had them on without anyone choosing it), 3 = has the types in NEW_TYPES, 4 = has "standing"
    game: null, // the board game in progress, see newGame()
    undo: null, // JSON of the state before the last scoring, see undoLast()
    seed: "", // salt for question layouts; new on every game and reset
  };
  const NEW_TYPES = ["flight", "met", "graph"]; // saves from before these existed get them switched on
  let S = load();
  let showBoard = false;
  if (PREVIEW) {
    if (["en", "sv", "es"].includes(PARAMS.get("lang"))) S.lang = PARAMS.get("lang");
    S.players = [{ id: "pa", name: "Team A", score: 0 }, { id: "pb", name: "Team B", score: 0 }];
    S.current = QUESTIONS[0] ? { id: QUESTIONS[0].id, revealed: false, marks: {} } : null;
  }

  function load() {
    try {
      const s = { ...defaults, ...JSON.parse(localStorage.getItem(STORE) || "{}") };
      // Older saves kept a list of played ids that emptied the pool; turn it into play history.
      s.seen = { ...s.seen };
      if (Array.isArray(s.used)) {
        s.used.forEach((id) => (s.seen[id] ??= ++s.tick));
        delete s.used;
      }
      if (s.ver < 2) { s.extras = { ...defaults.extras }; s.ver = 2; }
      if (s.ver < 3) { if (s.types?.length) s.types = [...new Set([...s.types, ...NEW_TYPES])]; s.ver = 3; }
      if (s.ver < 4) { if (s.types?.length) s.types = [...new Set([...s.types, "standing"])]; s.ver = 4; }
      delete s.cats; // older saves filtered by topic
      if (s.current && !QUESTIONS.some((q) => q.id === s.current.id)) s.current = null;
      if (s.game && !s.game.tiles.every((tl) => tl.qs.every((id) => QUESTIONS.some((q) => q.id === id)))) s.game = null;
      return s;
    } catch {
      return { ...defaults };
    }
  }
  function save() {
    if (room && !room.host) return;
    try { localStorage.setItem(STORE, JSON.stringify(S)); } catch { /* private mode: play without saving */ }
  }

  // ---------- helpers ----------
  const t = (x) => (x == null ? "" : typeof x === "string" ? x : x[S.lang] ?? x.en);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const L = (i) => String.fromCharCode(65 + i);
  const byId = (id) => QUESTIONS.find((q) => q.id === id);
  const uid = () => Math.random().toString(36).slice(2, 9);
  const fmt = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(1).replace(".0", ""));

  // Line icons (24×24, stroked), keyed by category, board theme or UI use.
  const ICON = {
    standing: "M5 21h14 M4 17h16l1.5-10-5 4L12 4l-4.5 7-5-4z",
    history: "M3 21h18 M5 21V10 M9 21V10 M15 21V10 M19 21V10 M2 10l10-7 10 7z",
    geo: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0 M2 12h20 M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10 15 15 0 0 1-4-10 15 15 0 0 1 4-10z",
    science: "M9 3h6 M10 3v6L4 20a1 1 0 0 0 1 1.5h14A1 1 0 0 0 20 20L14 9V3 M7 15h10",
    screen: "M3 3h18v18H3z M7 3v18 M17 3v18 M3 8h4 M3 16h4 M17 8h4 M17 16h4",
    music: "M9 18V5l12-2v13 M9 18a3 3 0 1 1-6 0a3 3 0 1 1 6 0 M21 16a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
    f1: "M4 22V3 M4 3h15l-3 5 3 5H4",
    culture: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z",
    nature: "M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16z M4 20c4-4 7-7 10-10",
    space: "M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z M12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0 M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5",
    sport: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0 M12 7l4 3-1.5 5h-5L8 10z M12 7V2 M16 10l5-2 M14.5 15l3 4.5 M9.5 15l-3 4.5 M8 10L3 8",
    food: "M7 2v20 M4 2v6a3 3 0 0 0 6 0V2 M17 2c-2 0-3 3-3 7s1 5 3 5v8",
    words: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z M8 9h8 M8 13h5",
    maps: "M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14",
    mixed: "M3 3h18v18H3z M8 8h.01 M16 8h.01 M12 12h.01 M8 16h.01 M16 16h.01",
    demo: "M9 3h6 M10 3v6L4 20a1 1 0 0 0 1 1.5h14A1 1 0 0 0 20 20L14 9V3 M7 15h10",
    order: "M4 20v-6 M10 20V9 M16 20V4 M2 20h20",
    timeline: "M6 2h12M6 22h12M7 2v3l5 7-5 7v3M17 2v3l-5 7 5 7v3",
    duel: "M4 4l16 16 M20 4L4 20",
    match: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7 M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
    odd: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0 M12 8v5 M12 16.5h.01",
    flight: "M22 2L11 13 M22 2l-7 20-4-9-9-4z",
    met: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2 M16 3.2a4 4 0 0 1 0 7.6 M22 21v-2a5 5 0 0 0-3.5-4.8",
    graph: "M3 3v18h18 M6 16l4-6 4 3 6-8",
    estimate: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M18 12a6 6 0 1 1-12 0a6 6 0 1 1 12 0M14 12a2 2 0 1 1-4 0a2 2 0 1 1 4 0",
    pins: "M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z M14.5 10a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0",
    zones: "M3 3h18v18H3z M12 3v18 M3 12h18",
    year: "M3 5h18v16H3z M3 10h18 M8 3v4 M16 3v4",
    pics: "M3 5h18v14H3z M3 16l5-5 4 4 3-3 6 6 M15.5 9.5h.01",
    flag: "M4 22V3 M4 3h16v10H4",
    emoji: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0 M8 14s1.5 2 4 2 4-2 4-2 M9 9h.01 M15 9h.01",
    hilo: "M7 20V4 M3 8l4-4 4 4 M17 4v16 M13 16l4 4 4-4",
    tune: "M3 18v-6a9 9 0 0 1 18 0v6 M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z",
    play: "M7 4.5v15l12.5-7.5z",
    pause: "M8 5v14 M16 5v14",
    colors: "M12 2a10 10 0 1 0 0 20c1.4 0 2-1 2-2 0-.6-.3-1-.6-1.4-.3-.4-.5-.8-.5-1.3 0-1 .9-1.8 2-1.8H17a5 5 0 0 0 5-5c0-4.7-4.5-8.5-10-8.5z M7.5 11h.01 M10 7h.01 M15 7h.01",
    menu: "M4 6h16 M4 12h16 M4 18h16",
    devices: "M3 5h12v14H3z M17 8h4v11h-4z M8 16h2",
    trophy: "M8 21h8 M12 17v4 M7 4h10v5a5 5 0 0 1-10 0z M17 5h3v2a3 3 0 0 1-3 3 M7 5H4v2a3 3 0 0 0 3 3",
    eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
    sparkle: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z M19 17l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z",
    joker: "M6 3h12v18H6z M12 8l2 4-2 4-2-4z",
    medal: "M7 2l5 8 5-8 M12 10a6 6 0 1 1 0 12a6 6 0 1 1 0-12 M12 13.5v5",
    dice: "M3 3h18v18H3z M8 8h.01 M16 8h.01 M12 12h.01 M8 16h.01 M16 16h.01",
    flask: "M9 3h6 M10 3v6L4 20a1 1 0 0 0 1 1.5h14A1 1 0 0 0 20 20L14 9V3 M7 15h10",
  };
  const ic = (k, size = 20) =>
    `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICON[k] || ICON.mixed}"/></svg>`;
  // Board tiles store an icon key; games saved before icons existed kept an emoji.
  const tileIcon = (tl, size) => (tl.ik ? ic(tl.ik, size) : tl.icon || "");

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
    const rnd = seeded(S.seed + q.id);
    if (q.type === "sat") {
      const opts = shuffle([q.answer, ...q.options], rnd);
      return { options: opts.map((name, i) => ({ name, letter: L(i) })) };
    }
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
    if (q.type === "standing") {
      let items = shuffle(q.items, rnd);
      if (items.every((it, i) => it.place === i + 1)) items.reverse();
      return { items: items.map((it, i) => ({ ...it, n: i })), teams: shuffle(S.players, rnd) };
    }
    if (q.type === "met") {
      return { pairs: q.pairs.map(([a, b], i) => ({ n: i + 1, a, b, yes: a.born <= (b.died ?? Infinity) && b.born <= (a.died ?? Infinity) })) };
    }
    if (q.type === "match") {
      const left = shuffle(q.pairs, rnd).map((p, i) => ({ ...p.left, letter: String(i + 1), right: p.right }));
      const right = shuffle(q.pairs.map((p) => p.right), rnd).map((r, i) => ({ ...r, letter: L(i) }));
      for (const l of left) l.answer = right.find((r) => r === l.right || r.label === l.right.label).letter;
      return { left, right };
    }
    if (q.type === "mapzones") {
      // Letters (and colours) are shuffled so the answer is not always the same.
      return { zones: shuffle(q.zones, rnd).map((z, i) => ({ ...z, letter: L(i), idx: i })) };
    }
    if (q.type === "mapname") {
      return { pins: q.pins.map((p, i) => ({ ...p, letter: String(i + 1) })) };
    }
    if (q.type === "flag") return { tiles: shuffle([...Array(FLAG_GRID[0] * FLAG_GRID[1]).keys()], rnd) };
    if (q.type === "hilo") {
      const items = shuffle(q.items, rnd).map((it, i) => ({ ...it, letter: String(i + 1) }));
      items.forEach((it, i) => { if (i) it.dir = it.value > items[i - 1].value ? "↑" : "↓"; });
      return { items };
    }
    if (q.type === "mapplace") {
      const pins = shuffle(q.pins, rnd).map((p, i) => ({ ...p, letter: L(i) }));
      const names = shuffle(pins, rnd).map((p, i) => ({ ...p, answer: p.letter, letter: String(i + 1) }));
      return { pins, names };
    }
    let items = shuffle(q.items || [], rnd);
    // A card without a picture among cards with one gives the answer away, so then none get one.
    if (new Set(items.map((it) => (it.wiki ? "w" : it.emoji ? "e" : "-"))).size > 1) items = items.map(({ wiki, emoji, ...it }) => it);
    // An order question must never be shown already sorted.
    if (q.type === "order" && items.every((it, i) => i === 0 || cmp(q, items[i - 1], it) <= 0)) items.push(items.shift());
    return { items: items.map((it, i) => ({ ...it, letter: L(i) })) };
  }

  // ---------- offline play ----------
  // One iPad without internet: no songs (their previews are most of the bytes), no sounds, no
  // rooms. The download puts the game, fonts, map borders and small versions of the pictures in
  // the browser's cache, and sw.js serves them from there. off.pics maps picture keys (as in
  // imgCache) to the saved addresses. It belongs to the iPad, so it is kept outside S.
  const OFF_KEY = "familyTrivia.offline", OFF_CACHE = "trivia-offline";
  const SONG_TYPES = ["tune", "seconds"];
  const canOffline = !DEMO && !PREVIEW && "serviceWorker" in navigator && "caches" in window;
  let off = { on: false, ready: false, pics: {} };
  try { off = { ...off, ...JSON.parse(localStorage.getItem(OFF_KEY) || "{}") }; } catch { /* ignore */ }
  const saveOff = () => { try { localStorage.setItem(OFF_KEY, JSON.stringify(off)); } catch { /* ignore */ } };
  const offline = () => off.on && off.ready && !DEMO;
  let offBusy = "", offFailed = false;
  const bigKey = (q) => "big:" + (q.img ? `img:${q.img}` : q.file ? `file:${q.file}` : `wiki:${q.wiki}`);
  // Zoom, blur and flag questions are nothing without their picture.
  const playsOffline = (q) => !SONG_TYPES.includes(q.type) && (!["zoom", "blur", "flag"].includes(q.type) || !!off.pics[bigKey(q)]);

  // Which pictures the questions use, and how wide each needs to be (Wikimedia's own steps).
  function offlinePics() {
    const want = new Map();
    const add = (k, w) => want.set(k, Math.max(w, want.get(k) || 0));
    const cards = (o) => {
      if (Array.isArray(o)) o.forEach(cards);
      else if (o && typeof o === "object") { if (typeof o.wiki === "string") add(o.wiki, 250); Object.values(o).forEach(cards); }
    };
    for (const q of QUESTIONS) {
      if (SONG_TYPES.includes(q.type) || q.img) continue;
      if (["zoom", "blur", "flag"].includes(q.type)) add(bigKey(q), q.type === "zoom" ? 960 : 500);
      else if (["year", "estimate"].includes(q.type)) { if (q.wiki) add(q.wiki, 330); }
      else cards(q);
    }
    return want;
  }
  // Looks up picture addresses, 50 to a request. Titles without a picture get null.
  async function lookUpPics(keys, width) {
    const files = keys[0].startsWith("big:file:");
    const title = (k) => { const x = k.replace(/^big:(file|wiki):/, ""); try { return (files ? "File:" : "") + decodeURIComponent(x); } catch { return (files ? "File:" : "") + x; } };
    const how = files ? { prop: "imageinfo", iiprop: "url", iiurlwidth: width } : { prop: "pageimages", piprop: "thumbnail", pithumbsize: width, pilimit: 50, pilicense: "any" };
    const r = await fetch("https://en.wikipedia.org/w/api.php?" + new URLSearchParams({ action: "query", format: "json", formatversion: 2, origin: "*", redirects: 1, titles: keys.map(title).join("|"), ...how }));
    if (!r.ok) throw new Error("pictures " + r.status);
    const j = (await r.json()).query;
    const to = new Map([...(j.normalized || []), ...(j.redirects || [])].map((x) => [x.from, x.to]));
    const url = new Map(j.pages.map((p) => [p.title, p.thumbnail?.source || p.imageinfo?.[0]?.thumburl]));
    for (const k of keys) {
      let x = title(k);
      for (let i = 0; i < 3 && to.has(x); i++) x = to.get(x);
      off.pics[k] = url.get(x)?.split("?")[0] || null;
    }
  }
  // Downloads whatever is missing, so it can be stopped and run again, and keeps an existing
  // download up to date. The page goes in last: a half-finished update leaves the old one working.
  async function syncOffline(progress = () => {}) {
    await navigator.serviceWorker.register("sw.js");
    navigator.storage?.persist?.().catch(() => {});
    const root = new URL("./", location.href).href, full = (u) => new URL(u, root).href;
    const cache = await caches.open(OFF_CACHE);
    const res = await fetch(root, { cache: "no-store" });
    if (!res.ok) throw new Error("page " + res.status);
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, "text/html");
    const want = new Set([...doc.querySelectorAll('script[src], link[rel="stylesheet"], link[rel="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]')]
      .map((el) => full(el.getAttribute("src") || el.getAttribute("href"))));
    for (const u of [...want].filter((x) => x.includes("fonts.googleapis.com"))) {
      const css = await fetch(u).then((r) => r.text());
      for (const x of css.matchAll(/\/\* latin(?:-ext)? \*\/[^}]*?url\(([^)]+)\)/g)) want.add(x[1]);
    }
    window.WorldMap.sources.forEach((u) => want.add(full(u)));
    QUESTIONS.forEach((q) => q.img && want.add(full(q.img)));

    const pics = offlinePics(), groups = new Map();
    for (const [k, w] of pics) {
      if (off.pics[k] !== undefined) continue;
      const g = `${k.startsWith("big:file:")}:${w}`;
      groups.set(g, [...(groups.get(g) || []), k]);
    }
    for (const [g, keys] of groups)
      for (let i = 0; i < keys.length; i += 50) await lookUpPics(keys.slice(i, i + 50), Number(g.split(":")[1]));
    for (const k of Object.keys(off.pics)) if (!pics.has(k)) delete off.pics[k];
    saveOff();
    Object.values(off.pics).forEach((u) => u && want.add(new URL(u).href));

    const have = new Set((await cache.keys()).map((r) => r.url));
    const todo = [...want].filter((u) => !have.has(u));
    let next = 0, done = 0, failed = 0;
    const get = async (u) => {
      for (let i = 0; i < 3; i++) {
        try {
          const r = await fetch(u, { credentials: "omit" });
          if (r.ok) return await cache.put(u, r);
          if (r.status !== 429 && r.status < 500) break;
        } catch { /* try again */ }
        await new Promise((ok) => setTimeout(ok, 1500 * (i + 1)));
      }
      failed++;
    };
    progress(have.size ? want.size - todo.length : 0, want.size);
    await Promise.all([...Array(5)].map(async () => {
      while (next < todo.length && failed < 10) { await get(todo[next++]); progress(want.size - todo.length + ++done, want.size); }
    }));
    if (failed) throw new Error(failed + " files missing");
    await cache.put(root, new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } }));
    for (const u of have) if (!want.has(u) && u !== root) await cache.delete(u);
    off.ready = true;
    saveOff();
  }
  async function getOffline() {
    const show = (text) => { offBusy = text; const el = app.querySelector(".off-status"); if (el) el.textContent = text; };
    show(t(UI.offPrep));
    offFailed = false;
    keepAwake();
    try {
      await syncOffline((n, m) => show(fill(t(UI.offBusy), { n, m })));
      setOffline(true);
    } catch (e) { console.error("offline:", e); offFailed = true; }
    offBusy = "";
    if (!S.current || S.paused) render();
  }
  function setOffline(on) {
    off.on = on && !S.game;
    if (off.on && S.current && !playsOffline(byId(S.current.id))) S.current = null;
    saveOff();
    save();
  }
  function offlinePanel() {
    if (!canOffline || room) return "";
    const text = offBusy || (offFailed ? t(UI.offFail) : !off.ready ? "" : S.game && !off.on ? t(UI.offGame) : t(off.on ? UI.offReady : UI.offSaved));
    const btn = !off.ready || offFailed ? ["getOffline", UI.offGet] : ["setOffline", off.on ? UI.offOff : UI.offOn];
    return `<details class="panel fold" ${foldAttr("offline")}><summary><h2>${t(UI.offTitle)}</h2>${offline() ? `<span class="fold-info">${t(UI.offIsOn)}</span>` : ""}</summary><p class="hint">${t(UI.offPitch)}</p>
      <p class="off-status" role="status">${esc(text)}</p>
      <button class="btn secondary" data-act="${btn[0]}" ${offBusy || (off.ready && S.game) ? "disabled" : ""}>${t(btn[1])}</button></details>`;
  }

  // ---------- images (Wikipedia thumbnails, cached) ----------
  const IMG_KEY = "familyTrivia.img";
  let imgCache = {};
  try { imgCache = JSON.parse(localStorage.getItem(IMG_KEY) || "{}"); } catch { /* ignore */ }
  const pending = {};
  function hydrateImages() {
    document.querySelectorAll("[data-wiki]").forEach(async (el) => {
      const title = el.dataset.wiki;
      if (offline()) return setImg(el, off.pics[title]);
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
    // A picture that fails to load would single its card out: drop the pictures of the whole set.
    if (!url) {
      const set = el.closest(".items, .order-list, .groups, .match, .duels");
      if (set && !set.classList.contains("textonly")) { set.classList.add("textonly"); fitGrids(); }
    }
    if (url) {
      el.style.backgroundImage = `url("${url}")`;
      el.textContent = "";
    } else if (!el.textContent.trim()) {
      el.classList.add("noimg");
    }
  }

  // ---------- stepped questions (zoom, blur, flag, sat, seconds) ----------
  // Three clues, each giving more away; a team scores 3, 2 or 1 by the clue it was sure at.
  // Every question is worth POINTS (doubled on a golden board question).
  const STEPPED = ["zoom", "blur", "flag", "sat", "seconds", "mapcolor"];
  const STEPS = 3;
  const POINTS = 3;
  // Map colours have two clues: the map, then four options. Satellite has a pin in the country,
  // then its outline, then four options.
  const stepsOf = (q) => (q?.type === "mapcolor" ? 2 : STEPS);
  const moreLabel = (q) => (["sat", "mapcolor"].includes(q.type) && stageOf() === stepsOf(q) - 2 ? UI.showOptions : q.type === "sat" ? UI.showOutline : UI.more);
  const stageOf = () => S.current?.stage || 0;
  const half = (x) => (x % 1 === 0.5 ? `${Math.floor(x) || ""}½` : fmt(x));

  // Partial credit for questions with several parts, out of 3: 2 for one slip, 1 for two.
  // Shown with the points while the question is up and again by the score buttons.
  const RULES = {
    swap: { en: "2 if two neighbours are swapped, 1 if two pairs are", sv: "2 om två grannar bytt plats, 1 om två par har det", es: "2 si dos vecinos están cambiados, 1 si dos pares lo están" },
    slot: { en: "2 if one card is in the wrong slot, 1 if two are", sv: "2 om ett kort ligger fel, 1 om två gör det", es: "2 si una carta está mal colocada, 1 si dos lo están" },
    mixed: { en: "2 if one pair is mixed up, 1 if two pairs are", sv: "2 om ett par är förväxlat, 1 om två par är det", es: "2 si se confunde un par, 1 si se confunden dos" },
    group: { en: "2 if one is in the wrong group, 1 if two are", sv: "2 om en är i fel grupp, 1 om två är det", es: "2 si uno está en el grupo equivocado, 1 si dos lo están" },
    oneOfTwo: { en: "1 for one of the two", sv: "1 för en av de två", es: "1 por uno de los dos" },
    allBut1: { en: "2 for all but one, 1 for all but two", sv: "2 för alla utom en, 1 för alla utom två", es: "2 con todos menos uno, 1 con todos menos dos" },
    each: { en: "1 for each right country", sv: "1 för varje rätt land", es: "1 por cada país correcto" },
    range: { en: "2 for {a} right, 1 for {b}", sv: "2 för {a} rätt, 1 för {b}", es: "2 con {a} aciertos, 1 con {b}" },
  };
  function ruleOf(q) {
    switch (q.type) {
      case "order": return t(RULES.swap);
      case "mapzones": return q.rank ? t(RULES.swap) : "";
      case "timeline": return t(RULES.slot);
      case "match": case "mapplace": return t(RULES.mixed);
      case "pair": return t(RULES.oneOfTwo);
      case "group": return t(RULES.group);
      case "duel": case "met": return t(RULES.allBut1);
      case "flight": return t(RULES.each);
      case "mapname": return fill(t(RULES.range), { a: q.pins.length - 1, b: q.pins.length - 2 });
      case "hilo": return fill(t(RULES.range), { a: q.items.length - 2, b: q.items.length - 3 });
      default: return "";
    }
  }
  // The rule as shown: a golden question doubles its points too.
  const ruleText = (q) => (S.game?.run && S.game.golden.includes(q.id) ? ruleOf(q).replace(/(^|, )([12])/g, (_, p, d) => p + d * 2) : ruleOf(q));
  // Closest wins, years, odd one out and the like: full points or none. A song has two parts.
  const allOrNothing = (q) => !ruleOf(q) && !(q.type === "tune" && !["film", "year"].includes(q.ask));
  // Older notes carry their own score tip; the rule above replaces it.
  const noteOf = (q) => (q.note ? t(q.note).replace(/\s*(Scoring tip|Score tip|Poängtips|Puntuación):[^]*$/, "") : "");

  // Stepped questions: the points at each clue, 3 · 2 · 1; map colours 5 · 3, a bonus for naming what the countries share before the
  // options. Doubled on a golden board question. The grand final is a share of the bet.
  const LADDERS = { mapcolor: [5, 3] };
  function ladder(q) {
    const g = S.game;
    if (g?.final) return null;
    const k = g?.run && g.golden.includes(S.current.id) ? 2 : 1;
    return (LADDERS[q.type] || [3, 2, 1]).map((x) => x * k);
  }
  // Full points for a question: the top of its ladder, else POINTS (doubled when golden).
  function fullPoints(q) {
    const lad = STEPPED.includes(q.type) && ladder(q);
    if (lad) return lad[0];
    return POINTS * (S.game?.run && S.game.golden.includes(S.current?.id) ? 2 : 1);
  }
  const ZOOMS = { zoom: [7, 3, 1] };
  const BLURS = [4.5, 2.6, 0]; // in % of the picture's width (cqw); the last clue is sharp
  const FLAG_GRID = [6, 4]; // columns × rows of tiles over a flag
  const FLAG_TILES = [2, 5, 24]; // tiles uncovered at each clue
  function picStyle(q, stage) {
    if (q.type === "zoom") {
      const [fx, fy] = q.focus || [0.5, 0.5];
      return `transform: scale(${(q.zooms || ZOOMS[q.type])[stage]}); transform-origin: ${fx * 100}% ${fy * 100}%`;
    }
    if (q.type === "blur") return BLURS[stage] ? `filter: blur(${BLURS[stage]}cqw); transform: scale(1.06)` : "";
    return "";
  }
  // Satellite pictures show the neighbours too, so the country is marked: a pin first, then its
  // outline with everything else dimmed (undimmed in the answer). The pictures are Web Mercator,
  // framed by tools/build-sat-pictures.py: the box plus a margin, widened to 1200 × 750.
  const SAT = { w: 1200, h: 750, margin: 1.12 };
  const merc = ([lon, lat]) => {
    const r = (lat * Math.PI) / 180;
    return [(lon + 180) / 360, (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2];
  };
  function satXY(q) {
    const [w, s, e, n] = q.box, [x0, y1] = merc([w, s]), [x1, y0] = merc([e, n]);
    const k = SAT.w / (Math.max(x1 - x0, ((y1 - y0) * SAT.w) / SAT.h) * SAT.margin);
    return (p) => { const [x, y] = merc(p); return [(x - (x0 + x1) / 2) * k + SAT.w / 2, (y - (y0 + y1) / 2) * k + SAT.h / 2]; };
  }
  const satPin = (q) => {
    const [x, y] = satXY(q)(q.pin);
    return `<g class="sat-pin" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M0,0C-10,-26 -36,-40 -36,-70A36,36 0 1 1 36,-70C36,-40 10,-26 0,0Z"/><text y="-54" text-anchor="middle">?</text></g>`;
  };
  // The outline goes in once the border data has loaded; until then (or without it) the pin stays.
  const satOverlay = (q, stage, done) => `<svg class="sat-over" viewBox="0 0 ${SAT.w} ${SAT.h}" ${done || stage > 0 ? `data-sat="${q.id}" data-dim="${done ? 0 : 1}"` : ""} aria-hidden="true">${satPin(q)}</svg>`;
  function hydrateSat() {
    const els = document.querySelectorAll("[data-sat]");
    // Load the borders while the pin is up, so the outline is there at once.
    if (!els.length && !document.querySelector(".sat-over")) return;
    window.WorldMap.load().then(() => els.forEach((el) => {
      const q = byId(el.dataset.sat), d = window.WorldMap.outline(q.land, satXY(q));
      if (!d) return;
      const all = `width="${SAT.w}" height="${SAT.h}"`;
      el.innerHTML = `<mask id="satMask" maskUnits="userSpaceOnUse" x="0" y="0" ${all}><rect ${all} fill="#fff"/><path d="${d}" fill="#000"/></mask>
        <g mask="url(#satMask)">${el.dataset.dim === "1" ? `<rect class="dim" ${all}/>` : ""}<path class="edge" d="${d}"/></g>`;
    }), () => {});
  }
  // Big pictures: a Commons file (file: Flag_of_Kenya.svg) or a Wikipedia article's lead picture.
  let animFrom = "";
  function stagePic(q, d, stage, done) {
    const src = q.img ? `img:${q.img}` : q.file ? `file:${q.file}` : `wiki:${q.wiki}`;
    const key = `${q.id}:${stage}`;
    // Coming from the previous clue, the picture eases from that clue's view to this one.
    const from = !done && stage > 0 && animFrom === `${q.id}:${stage - 1}` ? picStyle(q, stage - 1) : "";
    const style = done ? "" : picStyle(q, stage);
    const tiles = q.type === "flag" && !done
      ? `<div class="flag-tiles" style="--fc: ${FLAG_GRID[0]}; --fr: ${FLAG_GRID[1]}">${[...Array(FLAG_GRID[0] * FLAG_GRID[1]).keys()].map((i) => `<i class="${d.tiles.indexOf(i) < FLAG_TILES[stage] ? "open" : ""}"></i>`).join("")}</div>`
      : "";
    if (!done) animFrom = key;
    const credit = q.type === "sat" ? `<span class="sp-credit">${q.night ? "NASA Black Marble" : "Sentinel-2 cloudless 2023 by EOX"}</span>` : "";
    return `<div class="stage-pic ${q.type}" data-big="${esc(src)}"><div class="sp-frame"><img alt="" style="${from || style}" ${from ? `data-to="${style}"` : ""}>${tiles}${q.type === "sat" ? satOverlay(q, stage, done) : ""}${credit}</div>
      <div class="sp-fail">${t(UI.picFail)}</div></div>`;
  }
  // The frame takes the picture's own shape (as large as fits), so zoom points and flag tiles
  // line up with the picture itself.
  function fitPics() {
    for (const el of app.querySelectorAll(".stage-pic.loaded")) {
      const img = el.querySelector("img"), fr = el.querySelector(".sp-frame");
      const W = el.clientWidth, H = el.clientHeight, a = img.naturalWidth / img.naturalHeight || 1.5;
      let w = W, h = W / a;
      if (h > H) { h = H; w = H * a; }
      fr.style.width = `${Math.floor(w)}px`;
      fr.style.height = `${Math.floor(h)}px`;
    }
  }
  async function bigUrl(src) {
    if (src.startsWith("img:")) return src.slice(4); // a picture in this repo
    if (src.startsWith("file:")) return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(src.slice(5))}?width=1280`;
    const j = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(src.slice(5))}`).then((r) => (r.ok ? r.json() : {}));
    const o = j.originalimage;
    if (!o) return j.thumbnail?.source || null;
    if (o.width <= 1600 && !/\.tiff?$/i.test(o.source)) return o.source;
    return j.thumbnail.source.replace(/\/\d+px-/, "/1280px-");
  }
  function hydrateBig() {
    document.querySelectorAll("[data-big]").forEach(async (el) => {
      const k = "big:" + el.dataset.big;
      const saved = offline() && off.pics[k];
      if (!saved && imgCache[k] === undefined) {
        pending[k] ??= bigUrl(el.dataset.big).catch(() => undefined);
        const url = await pending[k];
        if (url !== undefined) {
          imgCache[k] = url;
          try { localStorage.setItem(IMG_KEY, JSON.stringify(imgCache)); } catch { /* ignore */ }
        }
      }
      const img = el.querySelector("img");
      if (!saved && !imgCache[k]) return el.classList.add("failed");
      const settle = () => {
        el.classList.add("loaded");
        fitPics();
        if (img.dataset.to != null) setTimeout(() => img.setAttribute("style", img.dataset.to), 60);
      };
      img.onload = settle;
      img.onerror = () => el.classList.add("failed");
      img.src = saved || imgCache[k];
      if (img.complete && img.naturalWidth) settle();
    });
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
        // Zones: coloured countries or boxes, each with a big lettered marker (its figure on reveal).
        const zones = (d.zones || []).map((z) => ({ ...z, cls: `z${z.idx}` }));
        for (const z of d.zones || []) {
          const [lon, lat] = z.at || (z.circle ? z.circle.slice(0, 2) : [(z.box[0] + z.box[2]) / 2, (z.box[1] + z.box[3]) / 2]);
          pins.push({ lon, lat, tag: z.letter, label: rev ? t(z.show) : null, cls: `zpin z${z.idx}` });
        }
        if (q.type === "flight") {
          // The two cities by name; the way between them and the countries under it on the reveal.
          const cities = [q.from, q.to].map((c) => ({ ...c, tag: "", label: t(c.label), cls: "city" }));
          el.innerHTML = window.WorldMap.svg({ view: window.WorldMap.frame(q.from, q.to), highlight: rev ? q.items.filter((i) => i.over).map((i) => i.country) : [], pins: cities, route: rev ? [q.from, q.to] : null, head: 0.12, boxW: el.clientWidth || 800, boxH: el.closest(".qbody") ? el.clientHeight : window.innerHeight * 0.64 });
          return;
        }
        const highlight = [...(q.highlight || []), ...(q.pins || []).filter((p) => p.country).map((p) => p.country)];
        el.innerHTML = window.WorldMap.svg({ view: q.view, highlight, pins, zones, boxW: el.clientWidth || 800, boxH: el.closest(".qbody") ? el.clientHeight : window.innerHeight * 0.64 });
      }) || fitAnswerSoon(),
      () => els.forEach((el) => (el.innerHTML = `<button class="map-msg" data-act="retryMap">${t(UI.mapFail)}</button>`))
    );
  }

  // ---------- song clips (Apple's free 30-second previews, looked up by track id) ----------
  // Questions name a track id; its preview URL and cover are looked up when shown and cached
  // for a week. Asking plays the first `secs` seconds (default 12); the answer plays all 30.
  const AUDIO_KEY = "familyTrivia.audio";
  let audioCache = {};
  try { audioCache = JSON.parse(localStorage.getItem(AUDIO_KEY) || "{}"); } catch { /* ignore */ }
  const pendingTrack = {};
  function lookupTrack(id) {
    const hit = audioCache[id];
    if (hit && Date.now() - hit.t < 7 * 864e5) return Promise.resolve(hit);
    return (pendingTrack[id] ??= (async () => {
      for (const country of ["se", "us", "mx"]) {
        const j = await fetch(`https://itunes.apple.com/lookup?id=${id}&country=${country}`).then((r) => r.json());
        const x = (j.results || []).find((r) => r.previewUrl);
        if (x) {
          audioCache[id] = { u: x.previewUrl, a: (x.artworkUrl100 || "").replace("100x100bb", "600x600bb"), t: Date.now() };
          try { localStorage.setItem(AUDIO_KEY, JSON.stringify(audioCache)); } catch { /* ignore */ }
          return audioCache[id];
        }
      }
      return null;
    })()
      .catch(() => null)
      .finally(() => delete pendingTrack[id]));
  }
  // "In seconds": clip length per clue, and where in the 30-second preview the clips start
  // (0 = its first note, usually a well-known part of the song). A question can set its own `from`
  // when its preview opens with silence or gives the title away. The ?q= preview can try other
  // settings: &secs=0.3,1,3&from=10, or from=rand for a random spot between 2 and 19 s.
  const SECS_STEPS = (PARAMS.get("secs") || "").split(",").map(Number).filter((x) => x > 0).slice(0, 3);
  while (SECS_STEPS.length < 3) SECS_STEPS.push([0.75, 2, 10][SECS_STEPS.length]);
  const SECS_FROM = PARAMS.get("from");
  function clipFrom(q) {
    if (q.type !== "seconds") return 0;
    if (SECS_FROM === null) return q.from || 0;
    if (SECS_FROM !== "rand") return Math.max(0, Math.min(20, Number(SECS_FROM) || 0));
    return Math.round((2 + seeded(S.seed + q.id + "from")() * 17) * 10) / 10;
  }
  const secsText = (s) => (s === 1 ? t(UI.tuneClip1) : fill(t(UI.tuneClip), { s: S.lang === "en" ? String(s) : String(s).replace(".", ",") }));
  function tuneBlock(q, full) {
    if (room && !room.host && !full) return `<div class="tune viewer-tune">${ic("tune", 40)}<p>${t(UI.roomTune)}</p></div>`;
    return `<div class="tune ${full ? "full" : ""}" data-tune="${q.id}" data-secs="${full ? 30 : q.type === "seconds" ? SECS_STEPS[stageOf()] : q.secs || 12}" data-worth="${!full && q.type === "seconds" && ladder(q) ? `${half(ladder(q)[stageOf()])} ${t(UI.pts)}` : ""}" data-from="${full ? 0 : clipFrom(q)}">
      <button class="tune-play" data-play disabled aria-label="${t(UI.tunePlay)}">
        <svg class="tune-ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle class="prog" cx="50" cy="50" r="46" pathLength="100"/></svg>
        <span class="tune-ico play">${ic("play", full ? 34 : 64)}</span><span class="tune-ico pause">${ic("pause", full ? 34 : 64)}</span>
      </button>
      <div class="tune-msg">${t(UI.tuneLoading)}</div></div>`;
  }
  const player = new Audio();
  player.preload = "auto";
  let tuneEl = null, tuneRaf = 0;
  function stopTune() {
    player.pause();
    cancelAnimationFrame(tuneRaf);
    if (tuneEl) { tuneEl.classList.remove("playing"); tuneEl.style.setProperty("--p", 0); }
    tuneEl = null;
  }
  function tuneTick() {
    if (!tuneEl) return;
    const secs = Number(tuneEl.dataset.secs), played = player.currentTime - Number(tuneEl.dataset.from);
    tuneEl.style.setProperty("--p", Math.min(100, Math.max(0, played / secs) * 100));
    if (played >= secs || player.ended) return stopTune();
    tuneRaf = requestAnimationFrame(tuneTick);
  }
  function toggleTune(el) {
    const again = tuneEl === el;
    stopTune();
    if (again) return;
    if (player.src !== el.dataset.url) player.src = el.dataset.url;
    player.currentTime = Number(el.dataset.from);
    tuneEl = el;
    el.classList.add("playing");
    player.play().then(tuneTick, () => { stopTune(); el.querySelector(".tune-msg").textContent = t(UI.tuneFail); });
  }
  player.addEventListener("error", () => {
    if (!tuneEl) return;
    const q = byId(tuneEl.dataset.tune);
    delete audioCache[q.track]; // the preview moved: look it up again next time
    tuneEl.querySelector(".tune-msg").textContent = t(UI.tuneFail);
    stopTune();
  });
  function hydrateTunes() {
    document.querySelectorAll("[data-tune], [data-art]").forEach((el) => {
      const q = byId(el.dataset.tune || el.dataset.art);
      lookupTrack(q.track).then((v) => {
        if (!el.isConnected) return;
        if (el.dataset.art) {
          if (v?.a) { el.style.backgroundImage = `url("${v.a}")`; el.textContent = ""; }
          return;
        }
        const msg = el.querySelector(".tune-msg");
        if (!v) { msg.textContent = t(UI.tuneFail); return; }
        el.dataset.url = v.u;
        el.querySelector("[data-play]").disabled = false;
        msg.textContent = el.classList.contains("full") ? t(UI.tuneFull) : secsText(Number(el.dataset.secs)).replace(" · ", el.dataset.worth ? ` · ${el.dataset.worth} · ` : " · ");
      });
    });
  }

  // ---------- countdown ----------
  // S.current.timer is when it ends on the game master's clock; a team iPad corrects for the
  // difference between the two clocks (remote.skew). Painted in place, so a song keeps playing.
  const COUNT_SECS = 30;
  function paintCount() {
    const el = app.querySelector(".count");
    if (!el) return;
    const end = S.current?.timer ? S.current.timer + (room && !room.host ? remote?.skew || 0 : 0) : 0;
    const left = Math.ceil((end - Date.now()) / 1000);
    const on = end > 0 && left > -20; // "Time's up" goes away by itself
    const text = !on ? "" : left > 0 ? String(Math.min(left, COUNT_SECS)) : t(UI.countUp);
    if (el.textContent !== text) el.textContent = text;
    el.hidden = !on;
    el.classList.toggle("low", on && left <= 5);
    const btn = app.querySelector(".count-btn");
    if (btn) { const lab = t(on && left > 0 ? UI.countStop : UI.countGo); if (btn.textContent !== lab) btn.textContent = lab; }
  }
  setInterval(() => { paintCount(); checkAlarm(); }, 200);

  // When time is up the game master's iPad plays Yakety Sax, faded out after ALARM_SECS. Music
  // questions get a gong instead, and so does everything else if the song could not be loaded.
  // Web Audio, because an iPad ignores the volume of an <audio> element; it has to be woken by
  // a tap, so the tap that starts the countdown does that and loads the song.
  const ALARM_TRACK = 520657833, ALARM_SECS = 10;
  let alarmCtx = null, alarmSong = null, armed = 0, ringing = null;
  function armAlarm(timer) {
    stopAlarm();
    armed = timer;
    if (offline()) armed = 0; // no sounds on a plane
    if (!armed) return;
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback"; // also in silent mode
      alarmCtx ??= new (window.AudioContext || window.webkitAudioContext)();
      alarmCtx.resume().catch(() => {});
    } catch { return; }
    if (!alarmSong) lookupTrack(ALARM_TRACK)
      .then((v) => fetch(v.u)).then((r) => { if (!r.ok) throw new Error("song " + r.status); return r.arrayBuffer(); })
      .then((b) => new Promise((ok, no) => alarmCtx.decodeAudioData(b, ok, no)))
      .then((b) => (alarmSong = b)).catch(() => {});
  }
  function stopAlarm() {
    if (!ringing) return;
    const { out, nodes } = ringing, now = alarmCtx.currentTime;
    ringing = null;
    out.gain.cancelScheduledValues(now);
    out.gain.setTargetAtTime(0, now, 0.05);
    nodes.forEach((n) => { try { n.stop(now + 0.4); } catch { /* already over */ } });
  }
  function ring(q) {
    const now = alarmCtx.currentTime, out = alarmCtx.createGain(), nodes = [];
    out.connect(alarmCtx.destination);
    if (alarmSong && !["tune", "seconds"].includes(q?.type)) {
      const n = alarmCtx.createBufferSource();
      n.buffer = alarmSong;
      n.connect(out);
      out.gain.setValueAtTime(1, now);
      out.gain.setValueAtTime(1, now + ALARM_SECS - 2);
      out.gain.linearRampToValueAtTime(0, now + ALARM_SECS);
      n.start(now);
      n.stop(now + ALARM_SECS);
      nodes.push(n);
    } else {
      // A gong: a few clashing tones, the high ones dying out first.
      out.gain.value = 0.5;
      [[110, 0.5, 4], [164, 0.35, 3], [221, 0.3, 2.4], [297, 0.22, 1.6], [446, 0.12, 0.9]].forEach(([hz, vol, secs]) => {
        const o = alarmCtx.createOscillator(), g = alarmCtx.createGain();
        o.frequency.value = hz;
        g.gain.setValueAtTime(vol, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + secs);
        o.connect(g).connect(out);
        o.start(now);
        o.stop(now + secs);
        nodes.push(o);
      });
    }
    ringing = { out, nodes, timer: armed };
  }
  // Only the iPad that started the countdown is armed. Showing the answer, moving on or
  // restarting the countdown stops the sound.
  function checkAlarm() {
    const timer = !S.current || S.current.revealed ? 0 : S.current.timer || 0;
    if (ringing && timer !== ringing.timer) stopAlarm();
    if (!armed || Date.now() < armed) return;
    if (timer === armed && Date.now() - armed < 3000 && alarmCtx) ring(byId(S.current.id));
    armed = 0;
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
  document.addEventListener("visibilitychange", () => (S.current || room) && keepAwake());

  // ---------- picking ----------
  // Play history: questions are never used up. Unplayed ones come first, then the ones
  // played longest ago, so the pool never runs dry and repeats are as rare as they can be.
  const seenAt = (id) => S.seen[id] || 0;
  function markSeen(id) {
    S.tick = (S.tick || 0) + 1;
    S.seen[id] = S.tick;
  }
  // The unplayed questions in a list, or else the least recently played third of it.
  function freshest(list) {
    const unseen = list.filter((q) => !seenAt(q.id));
    if (unseen.length) return unseen;
    const old = [...list].sort((a, b) => seenAt(a.id) - seenAt(b.id));
    return old.slice(0, Math.max(1, Math.ceil(old.length / 3)));
  }
  // Shuffled, then least recently played first.
  const byFreshness = (qs) => shuffle(qs, Math.random).sort((a, b) => seenAt(a.id) - seenAt(b.id));
  function pool() {
    return QUESTIONS.filter(allowed);
  }
  function nextQuestion() {
    keepAwake();
    S.paused = false;
    if (PREVIEW && QUESTIONS.length) {
      const i = QUESTIONS.findIndex((q) => q.id === S.current?.id);
      S.current = { id: QUESTIONS[(i + 1) % QUESTIONS.length].id, revealed: false, marks: {} };
      save();
      render();
      return window.scrollTo(0, 0);
    }
    const p = pool();
    if (!p.length) {
      S.current = null;
      save();
      render();
      return say(t(UI.noneLeft));
    }
    // The demo goes through its questions in order, one per type. Otherwise pick a question
    // type first (see mixPick), then a question of it, avoiding the last topic and type.
    const q = DEMO ? freshest(p)[0] : mixPick(p, { theme: S.lastTheme, cat: S.lastCat });
    S.current = { id: q.id, revealed: false, marks: {} };
    S.count += 1;
    save();
    render();
    window.scrollTo(0, 0);
  }
  // One step back after a wrong tap: the state as it was on the scoring screen.
  const UNDO_KEYS = ["players", "game", "current", "count", "lastCat", "lastTheme", "lastType"];
  function undoLast() {
    if (!S.undo) return;
    Object.assign(S, JSON.parse(S.undo), { undo: null, paused: false });
    showBoard = false;
  }
  function finishQuestion(score) {
    S.undo = PREVIEW ? null : JSON.stringify(Object.fromEntries(UNDO_KEYS.map((k) => [k, S[k]])));
    if (S.game) {
      gameFinish(score);
      save();
      render();
      return window.scrollTo(0, 0);
    }
    const q = byId(S.current.id);
    if (score) {
      for (const p of S.players) p.score += (S.current.marks[p.id] || 0) * fullPoints(q);
    }
    markSeen(q.id);
    S.lastCat = q.cat;
    S.lastTheme = themeOf(q);
    S.lastType = q.type;
    nextQuestion();
  }

  // ---------- board game ----------
  // S.game = { rounds, done, tiles: [{ icon, name, qs: [3 ids], done, winner }],
  //   golden: [ids], picker: team id, cards: { teamId: { double, steal, pick: true once used } },
  //   run: null | { tile, step 0–2, phase "intro"|"q"|"wager"|"summary", joker: [ids playing Double], pts, dbl, lost, last, bonus },
  // S.current.steal: { stealerId: targetId } while a question is scored on the board.
  //   final: null | { id, phase "wager"|"q"|"done", tier: { teamId: 0|0.25|0.5|1 }, delta } }
  // Question types, as the home screen filters them (one chip each, close kin together).
  // Kept above UI use; the key doubles as the icon key unless "icon" says otherwise.
  const TYPE_THEMES = [
    { ik: "order", types: ["order"], name: { en: "Put in order", sv: "Sortera", es: "Ordena" } },
    { ik: "timeline", types: ["timeline"], name: { en: "Timelines", sv: "Tidslinjer", es: "Líneas del tiempo" } },
    { ik: "year", types: ["year"], name: UI.types.year },
    { ik: "duel", types: ["duel"], name: UI.types.duel },
    { ik: "met", types: ["met"], name: UI.types.met },
    { ik: "standing", types: ["standing"], name: UI.types.standing },
    { ik: "match", types: ["match", "pair"], name: { en: "Match & pair", sv: "Para ihop", es: "Relaciona" } },
    { ik: "odd", types: ["odd", "group"], name: { en: "Odd ones & groups", sv: "Udda & grupper", es: "Intrusos y grupos" } },
    { ik: "estimate", types: ["estimate"], name: UI.types.estimate },
    { ik: "hilo", types: ["hilo"], name: UI.types.hilo },
    { ik: "graph", types: ["graph"], name: UI.types.graph },
    { ik: "pins", types: ["mapname", "mapplace"], name: { en: "Map pins", sv: "Kartnålar", es: "Puntos en el mapa" } },
    { ik: "colors", types: ["mapcolor"], name: UI.types.mapcolor },
    { ik: "zones", types: ["mapzones"], name: UI.types.mapzones },
    { ik: "flight", types: ["flight"], name: UI.types.flight },
    { ik: "tune", types: ["tune"], name: UI.types.tune },
    { ik: "seconds", icon: "tune", types: ["seconds"], name: UI.types.seconds },
    { ik: "zoom", icon: "pics", types: ["zoom"], name: UI.types.zoom },
    { ik: "blur", icon: "pics", types: ["blur"], name: UI.types.blur },
    { ik: "sat", icon: "geo", types: ["sat"], name: UI.types.sat },
    { ik: "flag", types: ["flag"], name: UI.types.flag },
    { ik: "emoji", types: ["emoji"], name: UI.types.emoji },
  ];
  // The groups the home screen lists them in.
  const TYPE_GROUPS = [
    { key: "talk", color: "#FFC93C", name: { en: "Order & match", sv: "Ordna & para ihop", es: "Ordenar y relacionar" }, of: ["order", "timeline", "match", "odd", "duel", "met", "standing"] },
    { key: "nums", color: "#FF9377", name: { en: "Numbers & years", sv: "Tal & årtal", es: "Números y años" }, of: ["year", "estimate", "hilo", "graph"] },
    { key: "maps", color: "#4DBAF5", name: { en: "Maps & flags", sv: "Kartor & flaggor", es: "Mapas y banderas" }, of: ["pins", "colors", "zones", "flight", "sat", "flag"] },
    { key: "music", color: "#FA7CBB", name: { en: "Music", sv: "Musik", es: "Música" }, of: ["tune", "seconds"] },
    { key: "pics", color: "#74D363", name: { en: "Picture puzzles", sv: "Bildgåtor", es: "Acertijos visuales" }, of: ["zoom", "blur", "emoji"] },
  ];
  {
    const keys = TYPE_THEMES.map((th) => th.ik);
    S.types = (S.types || keys).filter((k) => keys.includes(k));
    if (!S.types.length) S.types = keys;
  }
  const themeOf = (q) => TYPE_THEMES.find((th) => th.types.includes(q.type))?.ik;
  const isF1 = (q) => q.cat === "f1" || !!q.f1;
  const topicOn = (q) => DEMO || PREVIEW || S.f1 || !isF1(q);
  const allowed = (q) => DEMO || (S.types.includes(themeOf(q)) && topicOn(q) && (!offline() || playsOffline(q)));
  // The type chips on offer: no songs in offline play.
  const typeThemes = () => TYPE_THEMES.filter((th) => !offline() || !SONG_TYPES.includes(th.ik));
  const typesOn = () => typeThemes().filter((th) => S.types.includes(th.ik)).length;

  // Keeps the mix of question types even when some types have many more questions than
  // others: choose a type first, weighted by the square root of its unplayed questions
  // (so big types come up a little more often, not ten times more), then a topic within
  // it, then one of its freshest questions. `avoid` skips the last type and topic if it can.
  // Types that turn up less often than the rest (emoji puzzles: about a quarter as often).
  // Ordering and geography get the table talking; zoom, blur and emoji come up rarely.
  const THEME_WEIGHT = { order: 1.5, timeline: 1.5, pins: 1.5, colors: 1.5, zones: 1.5, flight: 1.5, met: 1.5, graph: 1.5, standing: 1.5, sat: 1.25, zoom: 0.35, blur: 0.35, emoji: 0.1 };
  function mixPick(list, avoid = {}) {
    // A type whose questions are all played waits until the others are too.
    const unplayed = list.filter((q) => !seenAt(q.id));
    if (unplayed.length) list = unplayed;
    const groups = new Map();
    for (const q of list) {
      const k = themeOf(q);
      if (!groups.has(k)) groups.set(k, []);
      groups.get(k).push(q);
    }
    let keys = [...groups.keys()];
    if (keys.length > 1) keys = keys.filter((k) => k !== avoid.theme);
    const weight = (k) => (THEME_WEIGHT[k] ?? 1) * Math.sqrt(Math.max(1, groups.get(k).filter((q) => !seenAt(q.id)).length));
    let r = Math.random() * keys.reduce((a, k) => a + weight(k), 0);
    const key = keys.find((k) => (r -= weight(k)) < 0) || keys[keys.length - 1];
    let qs = freshest(groups.get(key));
    if (qs.some((q) => q.cat !== avoid.cat)) qs = qs.filter((q) => q.cat !== avoid.cat);
    const cats = [...new Set(qs.map((q) => q.cat))];
    const cat = cats[Math.floor(Math.random() * cats.length)];
    qs = qs.filter((q) => q.cat === cat);
    return qs[Math.floor(Math.random() * qs.length)];
  }
  const team = (id) => S.players.find((p) => p.id === id);
  const teamName = (id) => esc(team(id)?.name || "?");
  const fill = (s, vars) => s.replace(/\{(\w)\}/g, (_, k) => vars[k]);

  // Nine topics, three unplayed questions each, of different question types when there are,
  // the types weighted as in free play.
  function buildBoard() {
    const avail = QUESTIONS.filter(allowed);
    const taken = new Set();
    const pick3 = (qs) => {
      const free = byFreshness(DEMO ? qs : qs.filter((q) => !taken.has(q.id)));
      if (free.length < 3) return null;
      const chosen = [];
      const newType = (q) => !chosen.some((c) => themeOf(c) === themeOf(q));
      while (chosen.length < 3) {
        const rest = free.filter((x) => !chosen.includes(x));
        const fresh = rest.filter(newType);
        // Unplayed comes before a new type: three of a kind beat a repeat.
        const from = [fresh.filter((q) => !seenAt(q.id)), rest.filter((q) => !seenAt(q.id)), fresh, rest].find((l) => l.length);
        chosen.push(DEMO ? (fresh[0] || rest[0]) : mixPick(from));
      }
      chosen.forEach((q) => taken.add(q.id));
      return chosen.map((q) => q.id);
    };
    const order = shuffle(Object.entries(CATEGORIES), Math.random)
      .map(([k, c]) => ({ ik: k, name: c.name, test: (q) => DEMO || q.cat === k }));
    const tiles = [];
    for (const th of order) {
      if (tiles.length === 9) break;
      const qs = pick3(avail.filter(th.test));
      if (qs) tiles.push({ ik: th.ik, name: th.name, qs, done: false, winner: null });
    }
    return shuffle(tiles, Math.random);
  }

  // Optional rules. A game keeps the ones chosen when it started; games from before the
  // switch had both.
  const EXTRAS = ["territory", "cards"];
  const prefs = () => ({ territory: false, cards: false, ...S.extras });
  const extraOn = (g, k) => (g ? !g.extras || !!g.extras[k] : prefs()[k]);
  // The rules list, without the lines for extras that are off (index 1 territory, 3 cards).
  const rulesFor = (g) => t(UI.rules).filter((_, i) => (i !== 1 || extraOn(g, "territory")) && (i !== 3 || extraOn(g, "cards")));
  // Teams get a colour each, used for the tiles they claim.
  const TEAM_COLORS = ["#FF6B61", "#4DBAF5", "#FFC93C", "#4FD69C", "#B49AFA", "#FF8FC8"];
  const teamColor = (id) => TEAM_COLORS[Math.max(0, S.players.findIndex((p) => p.id === id)) % TEAM_COLORS.length];
  // Every category has its own colour: its tile, its run screens and its questions' banner.
  const CAT_COLORS = {
    history: "#F99A45", geo: "#4DBAF5", science: "#35D1BC", screen: "#B08FFA", music: "#FA7CBB", f1: "#FF6259", culture: "#FFC93C",
    nature: "#74D363", space: "#7C9DFF", sport: "#BEDF4B", food: "#FF9377", words: "#DDAEF5", maps: "#5AD9EA", mixed: "#F3E4C3",
  };
  const catColor = (ik) => CAT_COLORS[ik] || "#FFC93C";
  // Cards: each team plays each once per game (Double replaced the joker of older games).
  const CARDS = ["double", "steal", "pick"];
  const cardUsed = (g, id, c) => !!(g.cards?.[id]?.[c] || (c === "double" && g.jokers?.[id]));
  function useCard(g, id, c, on = true) {
    g.cards ||= {};
    g.cards[id] = { ...g.cards[id], [c]: on };
  }
  // Territory on the 3×3 board: a claimed tile pays NEIGHBOUR_BONUS for each tile of the same
  // team it touches (left, right, above, below), so two wins side by side already count.
  const NEIGHBOUR_BONUS = 5;
  const neighbours = (i) => [i - 3, i + 3, i % 3 ? i - 1 : -1, i % 3 < 2 ? i + 1 : -1].filter((j) => j >= 0 && j < 9);
  const linked = (g, i) => extraOn(g, "territory") && g.tiles.length === 9 && !!g.tiles[i].winner && neighbours(i).some((j) => g.tiles[j].winner === g.tiles[i].winner);
  // The +5 a pair of touching tiles paid, drawn as a link across the edge they share. Each tile
  // draws the links to its right and below, so every pair gets exactly one.
  const tileLinks = (g, i) => {
    if (!linked(g, i)) return "";
    const same = (j) => g.tiles[j]?.winner === g.tiles[i].winner;
    return [i % 3 < 2 && same(i + 1) ? "right" : "", i < 6 && same(i + 3) ? "below" : ""]
      .filter(Boolean).map((side) => `<span class="tlink ${side}">+${NEIGHBOUR_BONUS}</span>`).join("");
  };
  // What a team scores on a question: its own mark, or the mark of the team it steals from.
  function markOf(id, depth = 0) {
    const to = S.current?.steal?.[id];
    return to && depth < 4 ? markOf(to, depth + 1) : S.current?.marks[id] || 0;
  }

  function newGame() {
    if (!S.players.length) return say(t(UI.needTeams));
    const tiles = buildBoard();
    if (tiles.length < 4) return say(t(UI.noBoard));
    const odds = DEMO ? 0.3 : 0.12;
    S.players.forEach((p) => (p.score = 0));
    S.seed = uid();
    S.undo = null;
    S.game = {
      rounds: Math.min(S.runs, tiles.length),
      done: 0,
      tiles,
      golden: tiles.flatMap((tl) => tl.qs).filter(() => Math.random() < odds),
      picker: S.players[Math.floor(Math.random() * S.players.length)].id,
      cards: {},
      extras: prefs(),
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

  // Which questions belong on a board tile: its topic (older saved games also had type tiles).
  function tileFits(tl, old) {
    if (DEMO) return () => true;
    // An F1 tile from before F1 was switched off can still swap its questions.
    if (tl.ik === "f1" && !S.f1) return (q) => q.cat === "f1";
    if (CATEGORIES[tl.ik]) return (q) => q.cat === tl.ik && allowed(q);
    const th = TYPE_THEMES.find((x) => x.ik === tl.ik);
    if (th) return (q) => th.types.includes(q.type) && topicOn(q);
    return (q) => (q.cat === old.cat || q.type === old.type) && topicOn(q); // games saved before tiles had a key
  }

  // Swap the question on screen (before the reveal) for another that fits the same spot:
  // same topic in free play (among the chosen question types), same tile theme on the board, another final type in the final.
  // The question that was swapped out counts as played.
  function reroll() {
    if (PREVIEW && !S.game) return nextQuestion(); // "Another question" just steps on
    const g = S.game;
    const old = byId(S.current.id);
    if (S.current.tie) { markSeen(old.id); return startTie(S.current.tie, old.id); }
    const onBoard = new Set(g ? [...g.tiles.flatMap((tl) => tl.qs), g.final?.id] : []);
    const fits = g?.final ? (q) => FINAL_TYPES.includes(q.type) && allowed(q) : g?.run ? tileFits(g.tiles[g.run.tile], old) : (q) => (q.cat === old.cat || !topicOn(old)) && allowed(q);
    const cands = QUESTIONS.filter((q) => q.id !== old.id && (DEMO || !onBoard.has(q.id)) && fits(q));
    if (!cands.length) return say(t(UI.noReroll));
    const from = freshest(cands);
    const q = from[Math.floor(Math.random() * from.length)];
    markSeen(old.id);
    if (g?.final) g.final.id = q.id;
    else if (g?.run) {
      g.tiles[g.run.tile].qs[g.run.step] = q.id;
      g.golden = g.golden.map((id) => (id === old.id ? q.id : id));
    }
    S.current = { id: q.id, revealed: false, marks: {} };
  }

  // Points for the question on screen, before marks, jokers and doubles.
  function stepValue() {
    const g = S.game;
    if (!g?.run || !S.current) return null;
    return fullPoints(byId(S.current.id));
  }

  function gameFinish(score) {
    const g = S.game;
    const id = S.current.id;
    markSeen(id);
    if (S.current.tie) return finishTie();
    if (g.final) return finishFinal(score);
    const r = g.run;
    const value = stepValue();
    const last = r.step === 2;
    if (score) for (const sid of Object.keys(S.current.steal || {})) useCard(g, sid, "steal");
    for (const p of S.players) {
      const m = score ? markOf(p.id) : 0;
      if (last) r.last[p.id] = m;
      if (score && last && r.dbl[p.id] && m === 0) {
        p.score -= r.pts[p.id] || 0;
        r.pts[p.id] = 0;
        r.lost[p.id] = true;
        continue;
      }
      const gain = Math.round(m * value * (r.joker.includes(p.id) ? 2 : 1) * (last && r.dbl[p.id] ? 2 : 1) * 2) / 2;
      p.score += gain;
      r.pts[p.id] = (r.pts[p.id] || 0) + gain;
    }
    S.current = null;
    if (r.step === 0) { r.step = 1; openStep(); }
    else if (r.step === 1) { r.step = 2; r.phase = "wager"; }
    else endRun();
  }

  // Tiebreakers, after a run or the final: a "closest wins" question for the tied teams only.
  // The closest gets 1 point, which also decides the run. S.current.tie holds the tied team ids.
  function tieQuestions(not) {
    const g = S.game;
    const used = new Set([...g.tiles.flatMap((tl) => tl.qs), g.final?.id, not]);
    return QUESTIONS.filter((q) => ["estimate", "year"].includes(q.type) && topicOn(q) && !used.has(q.id));
  }
  const topTeams = () => {
    const best = Math.max(...S.players.map((p) => p.score));
    return S.players.filter((p) => p.score === best);
  };
  function startTie(ids, not) {
    const g = S.game;
    const from = freshest(tieQuestions(not));
    if (!from.length) return say(t(UI.noReroll));
    (g.final || g.run).phase = "tieq";
    S.current = { id: from[Math.floor(Math.random() * from.length)].id, revealed: false, marks: {}, tie: ids };
  }
  function finishTie() {
    const g = S.game;
    const w = S.current.tie.find((id) => S.current.marks[id]);
    S.current = null;
    team(w).score += 1;
    if (g.final) {
      g.final.delta[w] = (g.final.delta[w] || 0) + 1;
      g.final.phase = "done";
      return;
    }
    g.run.pts[w] = (g.run.pts[w] || 0) + 1;
    endRun();
  }

  function endRun() {
    const g = S.game;
    const r = g.run;
    const tile = g.tiles[r.tile];
    // Most points in the run wins. A tie is settled by a tiebreaker question, or, should there be
    // none to ask, goes to the team that is further behind.
    const best = Math.max(...S.players.map((p) => r.pts[p.id] || 0));
    const tied = S.players.filter((p) => (r.pts[p.id] || 0) === best).sort((a, b) => a.score - b.score);
    if (tied.length > 1 && tieQuestions().length) {
      r.tied = tied.map((p) => p.id);
      r.phase = "tie";
      return;
    }
    tile.done = true;
    tile.winner = best > 0 ? tied[0].id : null;
    g.picker = tied[0].id;
    g.done += 1;
    r.bonus = {};
    if (extraOn(g, "territory") && tile.winner && g.tiles.length === 9) {
      const touching = neighbours(r.tile).filter((j) => g.tiles[j].winner === tile.winner).length;
      if (touching) {
        team(tile.winner).score += touching * NEIGHBOUR_BONUS;
        r.bonus[tile.winner] = touching * NEIGHBOUR_BONUS;
      }
    }
    r.phase = "summary";
  }

  const FINAL_TYPES = ["order", "timeline", "duel", "match", "pair", "estimate", "hilo", "mapname", "mapplace", "mapzones", "flight", "met"];
  function startFinal() {
    const g = S.game;
    const onBoard = new Set(g.tiles.flatMap((tl) => tl.qs));
    // The final is one of the types a team talks through together; never a quick guess like an
    // emoji puzzle or a blurred picture. Other types only if the filters leave none of these.
    const good = (q) => FINAL_TYPES.includes(q.type);
    const avail = QUESTIONS.filter(allowed);
    const off = avail.filter((q) => !onBoard.has(q.id) || DEMO);
    const list = [off.filter(good), avail.filter(good), QUESTIONS.filter((q) => good(q) && topicOn(q)), off, avail, QUESTIONS.filter(topicOn)].find((l) => l.length);
    const from = freshest(list);
    g.run = null;
    g.final = { id: from[Math.floor(Math.random() * from.length)].id, phase: "wager", tier: {}, delta: {} };
  }
  const betOf = (p, tier) => Math.round(p.score * tier);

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

  // The app's own question box; onYes missing = just a message with OK.
  const dlg = document.createElement("div");
  dlg.id = "dlg";
  dlg.hidden = true;
  document.body.appendChild(dlg);
  let dlgYes = null;
  function ask(text, yes, onYes) {
    dlgYes = onYes || null;
    dlg.innerHTML = `<div class="modal" role="alertdialog" aria-modal="true"><p>${esc(text)}</p><div class="row">${onYes ? `<button class="btn secondary" data-no>${t(UI.cancel)}</button>` : ""}<button class="btn" data-yes>${yes || t(UI.ok)}</button></div></div>`;
    dlg.hidden = false;
    dlg.querySelector("[data-yes]").focus({ preventScroll: true });
  }
  const say = (text) => ask(text);
  dlg.addEventListener("click", (e) => {
    const yes = e.target.closest("[data-yes]");
    if (!yes && e.target !== dlg && !e.target.closest("[data-no]")) return;
    const go = yes && dlgYes;
    dlg.hidden = true;
    dlgYes = null;
    if (go) go();
  });
  function redraw(top = true) {
    save();
    render();
    if (top) window.scrollTo(0, 0);
  }

  // ---------- rooms: one iPad runs the game, the others mirror it ----------
  // The game master's iPad posts its whole state (a few kB, never the play history) as a
  // retained message on a free public MQTT relay; team iPads draw it with the controls hidden.
  // It posts to two relays and team iPads keep the newest message, so one relay being down is fine.
  // Anyone who guesses the topic could read along; it only ever holds questions and team names.
  const ROOM_KEY = "familyTrivia.room";
  const RELAYS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
  const ROOM_CHARS = "ACDEFHJKMNPRTVWXY34679"; // no 0/O, 1/I/L, 2/Z, 5/S, 8/B lookalikes
  let room = null; // { code, host, lang }
  if (!PREVIEW) try { room = JSON.parse(localStorage.getItem(ROOM_KEY)); } catch { /* none */ }
  let links = [];
  let remote = null; // newest message from the game master: { at, S, board } or { at, closed }
  let viewKey = "";
  let heardAt = 0; // when a team iPad last heard from the game master (repeats included)
  const topicOf = (code) => `family-trivia-r8k2/${DEMO ? "demo-" : ""}${code}`;
  const roomUp = () => links.some((l) => l.up);

  // A minimal MQTT 3.1.1 client over WebSocket: connect, subscribe, publish retained, ping.
  function mqttLink(url, topic, { listen, onMsg, onState }) {
    const enc = new TextEncoder(), dec = new TextDecoder();
    const str = (x) => { const b = enc.encode(x); return [b.length >> 8, b.length & 255, ...b]; };
    const packet = (head, body) => {
      const len = [];
      let n = body.length;
      do { const d = n % 128; n = Math.floor(n / 128); len.push(n ? d | 128 : d); } while (n);
      return new Uint8Array([head, ...len, ...body]);
    };
    // A sleeping iPad can wake up with a socket that still looks open but is dead, so the link
    // pings every 10 s and starts over when nothing has come back for 25 s, and starts over
    // whenever the page becomes visible again. The newest state is resent on every connect.
    let ws = null, ping = 0, timer = 0, retry = 1000, closed = false, last = null, lastRx = 0, buf = new Uint8Array(0);
    const link = { up: false };
    const send = (bytes) => { try { ws.send(bytes); } catch { /* the liveness check starts over */ } };
    const sendLast = () => { if (link.up && last != null) send(packet(0x31, [...str(topic), ...enc.encode(last)])); };
    function drop() {
      clearInterval(ping);
      if (ws) {
        ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null;
        try { ws.close(); } catch { /* gone */ }
        ws = null;
      }
      buf = new Uint8Array(0);
      if (link.up) { link.up = false; onState(); }
    }
    function open() {
      clearTimeout(timer);
      drop();
      try { ws = new WebSocket(url, "mqtt"); } catch { return later(); }
      lastRx = Date.now();
      ws.binaryType = "arraybuffer";
      ws.onopen = () => send(packet(0x10, [...str("MQTT"), 4, 2, 0, 60, ...str("ft" + uid() + uid())]));
      ws.onmessage = (e) => {
        lastRx = Date.now();
        const add = new Uint8Array(e.data);
        const all = new Uint8Array(buf.length + add.length);
        all.set(buf);
        all.set(add, buf.length);
        buf = all;
        for (;;) {
          if (buf.length < 2) break;
          let len = 0, mul = 1, i = 1;
          for (; i < buf.length && i < 5; i++) { len += (buf[i] & 127) * mul; mul *= 128; if (!(buf[i] & 128)) break; }
          if (i >= buf.length || buf.length < i + 1 + len) break;
          const head = buf[0], body = buf.slice(i + 1, i + 1 + len);
          buf = buf.slice(i + 1 + len);
          if (head >> 4 === 2 && body[1] === 0) {
            link.up = true;
            retry = 1000;
            if (listen) send(packet(0x82, [0, 1, ...str(topic), 0]));
            sendLast();
            onState();
          } else if (head >> 4 === 3) {
            let at = 2 + ((body[0] << 8) | body[1]);
            if ((head >> 1) & 3) at += 2;
            onMsg(dec.decode(body.slice(at)));
          }
        }
      };
      ws.onclose = () => { drop(); if (!closed) later(); };
      ping = setInterval(() => {
        if (Date.now() - lastRx > 25000) return open(); // dead: no answer to the last pings
        send(new Uint8Array([0xc0, 0]));
      }, 10000);
    }
    function later() {
      clearTimeout(timer);
      timer = setTimeout(open, retry);
      retry = Math.min(retry * 2, 15000);
    }
    link.publish = (text) => { last = text; sendLast(); };
    link.restart = () => { if (!closed) { retry = 1000; open(); } };
    link.close = () => { closed = true; clearTimeout(timer); drop(); };
    open();
    return link;
  }

  function roomConnect() {
    links.forEach((l) => l.close());
    links = [];
    if (!room) return roomTag();
    heardAt = Date.now();
    const onMsg = (text) => {
      if (room.host || !text) return;
      heardAt = Date.now();
      let m;
      try { m = JSON.parse(text); } catch { return; }
      if (remote && m.at <= remote.at) return; // the other relay already brought this one
      m.skew = Date.now() - m.at;
      remote = m;
      render();
    };
    links = RELAYS.map((url) => mqttLink(url, topicOf(room.code), { listen: !room.host, onMsg, onState: roomTag }));
    if (room.host) publishNow();
    else heardAt = Date.now();
  }
  function roomSave() {
    try { room ? localStorage.setItem(ROOM_KEY, JSON.stringify(room)) : localStorage.removeItem(ROOM_KEY); } catch { /* ignore */ }
  }
  let lastText = "";
  function publishNow() {
    const { seen, tick, undo, ...rest } = S;
    lastText = JSON.stringify({ at: Date.now(), S: rest, board: showBoard });
    links.forEach((l) => l.publish(lastText));
  }
  // A link can go quiet without closing (a relay or the wifi drops it), so the game master
  // repeats its current screen every 5 s, and a team iPad that has heard nothing for 20 s
  // connects again and gets the newest screen. Repeats are ignored unless something changed.
  setInterval(() => {
    if (!room) return;
    if (room.host) { if (lastText) links.forEach((l) => l.publish(lastText)); return; }
    if (Date.now() - heardAt > 20000) { heardAt = Date.now(); links.forEach((l) => l.restart()); }
  }, 5000);
  let pubTimer = 0;
  const publishSoon = () => { clearTimeout(pubTimer); pubTimer = setTimeout(publishNow, 120); };

  function startRoom() {
    const pick = () => ROOM_CHARS[Math.floor(Math.random() * ROOM_CHARS.length)];
    room = { code: pick() + pick(), host: true };
    roomSave();
    roomConnect();
  }
  function stopRoom() {
    const text = JSON.stringify({ at: Date.now(), closed: true });
    const old = links;
    old.forEach((l) => l.publish(text));
    links = [];
    setTimeout(() => old.forEach((l) => l.close()), 1500);
    room = null;
    roomSave();
    roomTag();
  }
  function joinRoom(code) {
    code = code.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (code.length < 2) return;
    room = { code, host: false, lang: S.lang };
    remote = null;
    viewKey = "";
    roomSave();
    roomConnect();
    keepAwake();
  }
  function leaveRoom() {
    links.forEach((l) => l.close());
    links = [];
    room = null;
    remote = null;
    roomSave();
    S = load();
    roomTag();
  }

  // The little code badge in the corner, green while connected.
  const tagEl = document.createElement("div");
  tagEl.id = "roomTag";
  tagEl.addEventListener("click", () => {
    if (!room || room.host) return;
    ask(fill(t(UI.roomLeaveQ), { c: room.code }), t(UI.roomLeaveShort), () => { leaveRoom(); render(); window.scrollTo(0, 0); });
  });
  document.body.appendChild(tagEl);
  function roomTag() {
    tagEl.hidden = !room;
    if (!room) return;
    tagEl.className = (roomUp() ? "up" : "down") + (room.host ? "" : " leave");
    tagEl.innerHTML = `${ic("devices", 16)} ${esc(room.code)}${room.host ? "" : ` <span class="tag-x">${t(UI.roomLeaveShort)} ×</span>`}`;
  }
  window.addEventListener("pageshow", (e) => { if (e.persisted) links.forEach((l) => l.restart()); });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") links.forEach((l) => l.restart());
  });

  function roomPanel() {
    if (room?.host) {
      return `<div class="panel room-panel"><h2>${t(UI.roomTitle)}</h2><p class="hint">${t(UI.roomHost)}</p>
        <div class="room-code">${esc(room.code)}</div>
        <div class="small-links"><button data-act="stopRoom">${t(UI.roomStop)}</button></div></div>`;
    }
    return `<details class="panel fold room-panel" ${foldAttr("room")}><summary><h2>${t(UI.roomTitle)}</h2></summary><p class="hint">${t(UI.roomPitch)}</p>
      <button class="btn secondary" data-act="startRoom">${t(UI.roomStart)}</button>
      <form class="add-row join-row">
        <input name="code" maxlength="3" placeholder="${t(UI.roomCode)}" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go">
        <button class="chip" type="submit">${t(UI.roomJoin)}</button>
      </form></details>`;
  }
  function waitView() {
    const msg = !remote ? (roomUp() ? UI.roomWait : UI.roomConnecting) : remote.closed ? UI.roomClosed : UI.roomWait;
    return `<div class="topbar"><div class="spacer"></div>${langSwitch()}</div>
      <div class="hero"><h1>Family Trivia</h1></div>
      <div class="stage small"><div class="room-code">${esc(room.code)}</div><p>${t(msg)}</p></div>
      ${S.players.length ? teamStrip() : ""}
      <div class="small-links"><button data-act="leaveRoom">${t(UI.roomLeave)}</button></div>`;
  }

  function render() {
    const viewer = !!room && !room.host;
    if (viewer) S = remote?.S ? { ...defaults, ...remote.S, seen: {}, lang: room.lang || "en" } : { ...defaults, lang: room.lang || "en" };
    document.documentElement.lang = S.lang;
    document.body.classList.toggle("viewer", viewer);
    const q = S.current && !S.paused && byId(S.current.id);
    const inGame = S.game && !S.paused;
    // The stage's colour: the category being played, or the winning team's at the very end.
    const g = inGame ? S.game : null;
    const won = g?.final?.phase === "done" && topTeams().length === 1 ? topTeams()[0].id : null;
    const run = g?.run && !g.final ? g.tiles[g.run.tile] : null;
    document.body.dataset.screen = q ? "q" : won || run ? "cat" : "home";
    document.body.style.setProperty("--cat", won && !q ? teamColor(won) : S.current?.tie && q ? "#FFC93C" : run ? catColor(run.ik) : catColor(q?.cat));
    stopTune();
    app.innerHTML = (q ? questionView(q) : inGame ? gameView() : viewer ? waitView() : homeView()) + ((viewer ? remote?.board : showBoard) ? boardView() : "");
    fitGrids();
    hydrateImages();
    hydrateBig();
    hydrateMaps();
    hydrateSat();
    hydrateTunes();
    fitAnswer();
    paintCount();
    roomTag();
    if (room?.host) publishSoon();
    if (viewer) {
      // Follow the game master: to the top on a new screen, down to the answer on reveal.
      const key = q ? `${q.id}:${S.current.revealed}` : inGame ? `g${S.game.done}:${S.game.run?.tile}:${S.game.run?.phase}:${S.game.final?.phase}` : "home";
      if (key !== viewKey) {
        const revealedNow = q && S.current.revealed && viewKey === `${q.id}:false`;
        viewKey = key;
        const a = revealedNow && app.querySelector(".answer");
        if (a) window.scrollTo({ top: a.getBoundingClientRect().top + window.scrollY - app.querySelector(".topbar").offsetHeight - 8, behavior: "smooth" });
        else window.scrollTo(0, 0);
      }
    }
    // Every iPad in a room keeps its screen on, so nobody's falls asleep between questions.
    if (room) keepAwake();
  }

  // On iPad and wider the question fills exactly one screen (see .qscreen.ask in the CSS).
  // Card grids then pick the column count that gives the biggest pictures in the space
  // left, never leaving a single card alone on the last row.
  const FIT = window.matchMedia("(min-width: 768px)");
  function fitGrids() {
    for (const el of app.querySelectorAll(".qscreen.ask .fit")) {
      el.classList.remove("fitted");
      el.style.removeProperty("--bh");
      if (!FIT.matches) continue;
      const n = el.children.length;
      const W = el.clientWidth, H = el.clientHeight, gap = 12;
      const pics = !el.classList.contains("textonly") && el.querySelector(".img:not(.noimg)");
      const body = 76; // letter + one or two lines of label
      let best = null;
      for (let cols = 1; cols <= n; cols++) {
        const rows = Math.ceil(n / cols);
        const last = n - (rows - 1) * cols;
        const cw = (W - gap * (cols - 1)) / cols;
        const ch = (H - gap * (rows - 1)) / rows;
        if (cw < 140 || ch < body) continue;
        // Picture size the cell allows (cover-cropped to at most 4:3), and a penalty for a lone last card.
        const score = Math.min(cw * 0.75, ch - body) - (last === 1 && cols > 1 ? 1000 : 0) - (rows > 1 && last < cols / 2 ? 20 : 0);
        if (!best || score > best.score) best = { cols, rows, cw, ch, score };
      }
      if (!best) continue;
      // Cells never taller than a 4:3 picture plus the label. Flex-wrap centres a short last row.
      const rowH = pics ? Math.min(best.ch, best.cw * 0.75 + body + 20) : body + 30;
      el.style.setProperty("--cw", `${Math.floor(best.cw * 10) / 10 - 0.1}px`);
      el.style.setProperty("--rh", `${Math.floor(rowH)}px`);
      el.classList.add("fitted");
      // Same label height on every card, so the pictures line up.
      el.style.setProperty("--bh", `${Math.max(...[...el.querySelectorAll(".body")].map((b) => b.offsetHeight))}px`);
    }
  }
  // After the reveal on iPad, the answer, the scoring and the buttons share one screen: the answer
  // gets the height the rest leaves and is scaled down (to 60 % at most) until it fits, so the
  // game master never has to scroll to score. Anything still too tall scrolls inside the answer box.
  function fitAnswer() {
    const box = app.querySelector(".qscreen.rev .answer.main");
    const inner = box?.querySelector(".ans-in");
    if (!inner) return;
    inner.style.zoom = "";
    const map = inner.querySelector(".map svg");
    if (map) map.style.maxHeight = "";
    if (!FIT.matches) return;
    const over = () => box.scrollHeight - box.clientHeight;
    // A map gives up height first, down to 220 px, rather than shrinking everything.
    if (map && over() > 0) map.style.maxHeight = `${Math.max(220, map.getBoundingClientRect().height - over() - 2)}px`;
    if (over() <= 1) return;
    // Largest scale that fits, by bisection: card grids gain columns as they shrink, so the
    // height drops in steps and a proportional guess overshoots.
    let lo = 0.6, hi = 1;
    inner.style.zoom = lo;
    if (over() > 1) return; // still too tall at the smallest scale: the answer box scrolls
    for (let i = 0; i < 6; i++) {
      const mid = (lo + hi) / 2;
      inner.style.zoom = mid;
      if (over() <= 1) lo = mid;
      else hi = mid;
    }
    inner.style.zoom = Math.floor(lo * 100) / 100;
  }
  let fitAnsRaf = 0;
  const fitAnswerSoon = () => { clearTimeout(fitAnsRaf); fitAnsRaf = setTimeout(fitAnswer, 30); };
  app.addEventListener("load", (e) => { if (e.target.tagName === "IMG") fitAnswerSoon(); }, true);
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!app.querySelector(".qscreen")) return; // never re-render forms while typing
      fitGrids();
      fitPics();
      hydrateMaps();
      fitAnswer();
    }, 150);
  });

  // Folded sections remember whether they are open across re-renders.
  const folds = {};
  const foldAttr = (k) => `data-fold="${k}" ${folds[k] ? "open" : ""}`;
  app.addEventListener("toggle", (e) => { if (e.target.dataset?.fold) folds[e.target.dataset.fold] = e.target.open; }, true);

  function homeView() {
    const rules = `<details class="rules" ${foldAttr("rules")}><summary>${t(UI.rulesTitle)}</summary><ul>${rulesFor(S.game).map((r) => `<li>${esc(r)}</li>`).join("")}</ul></details>`;
    const main = S.game
      ? `<button class="btn gold" data-act="resume">▶ ${t(UI.continueGame)}</button>${rules}
         <div class="small-links"><button data-act="endGame">${t(UI.endGame)}</button></div>`
      : S.current
        ? `<button class="btn" data-act="resume">▶ ${t(UI.resume)}</button>`
        : `<div class="panel"><h2>${t(UI.boardGame)}</h2><p class="hint">${t(UI.boardPitch)}</p>
            <div class="runs"><span>${t(UI.runsLabel)}</span><div class="seg">${[3, 4, 5, 6]
              .map((n) => `<button data-act="runs" data-v="${n}" class="${S.runs === n ? "on" : ""}">${n}</button>`).join("")}</div></div>
            <div class="runs"><span>${t(UI.extrasLabel)}</span><div class="toggles">${EXTRAS
              .map((k) => `<button data-act="extra" data-v="${k}" class="${prefs()[k] ? "on" : ""}" aria-pressed="${prefs()[k]}">${t(UI.extraNames[k])}</button>`).join("")}</div></div>
            ${rules}
            <button class="btn gold" data-act="newGame" ${pool().length ? "" : "disabled"}>${t(UI.startGame)}</button></div>
          <button class="btn secondary" data-act="start" ${pool().length ? "" : "disabled"}>${t(UI.freePlay)}</button>`;
    return `
      <div class="topbar"><div class="spacer"></div>${langSwitch()}</div>
      <div class="hero"><h1>Family Trivia</h1></div>
      ${DEMO ? `<div class="demo-banner">${ic("flask", 18)} ${t(UI.demoOn)} <a href="./">${t(UI.demoExit)}</a></div>` : ""}

${S.game || S.current ? main : ""}
      <div class="panel">
        <h2>${t(UI.teams)}</h2>
        ${S.players.length ? `<div class="players">
          ${S.players.map((p) => `<span class="player-tag"><i class="tdot" style="background:${teamColor(p.id)}"></i>${esc(p.name)}${p.score ? `<span class="tag-pts">${fmt(p.score)}</span>` : ""}<button class="x" data-act="delPlayer" data-v="${p.id}" aria-label="remove">×</button></span>`).join("")}
        </div>` : ""}
        <form class="add-row">
          <input name="name" placeholder="${t(UI.addTeam)}" autocomplete="off" autocapitalize="words" enterkeyhint="done">
          <button class="chip" type="submit">${t(UI.add)}</button>
        </form>
      </div>
      ${S.game || S.current ? "" : main}

      <details class="panel fold" ${foldAttr("types")}>
        <summary><h2>${t(UI.categories)}</h2><span class="fold-info">${typesOn() === typeThemes().length ? t(UI.typesAll) : !typesOn() ? t(UI.typesNone) : fill(t(UI.typesOn), { n: typesOn(), m: typeThemes().length })}</span></summary>
        <div class="type-tools"><button data-act="typesAll">${t(UI.selAll)}</button><button data-act="typesNone">${t(UI.selNone)}</button><span>${t(UI.selHint)}</span></div>
        ${TYPE_GROUPS.filter((gr) => !offline() || gr.key !== "music").map((gr) => {
          const n = gr.of.filter((k) => S.types.includes(k)).length;
          return `<div class="type-group" style="--gc: ${gr.color}"><button class="type-head ${n === gr.of.length ? "on" : n ? "some" : ""}" data-act="typeGroup" data-v="${gr.key}" aria-pressed="${n === gr.of.length ? "true" : n ? "mixed" : "false"}"><i class="tick"></i>${t(gr.name)}</button>
          <div class="cats">${gr.of.map((k) => TYPE_THEMES.find((th) => th.ik === k)).map((th) => `<button data-act="cat" data-v="${th.ik}" class="${S.types.includes(th.ik) ? "on" : ""}" aria-pressed="${S.types.includes(th.ik)}">${t(th.name)}</button>`).join("")}</div></div>`;
        }).join("")}
        <div class="type-group" style="--gc: #FF6259"><div class="type-head">${t(UI.fanTopics)}</div>
          <div class="cats"><button data-act="f1" class="${S.f1 ? "on" : ""}" aria-pressed="${!!S.f1}">${t(UI.f1Topic)}</button></div></div>
      </details>
      ${PREVIEW || offline() ? "" : roomPanel()}
      ${offlinePanel()}
      <div class="small-links">
        <button data-act="board">${t(UI.scores)}</button>
        <button data-act="reset">${t(UI.reset)}</button>
        ${DEMO ? "" : `<a href="?demo">${t(UI.demoTry)}</a>`}
      </div>`;
  }

  function gameTopbar(label) {
    return `<div class="topbar">
        <button class="chip" data-act="home">${ic("menu", 18)} <span class="hide-xs">${t(UI.home)}</span></button>
        <span class="chip run-chip">${DEMO ? ic("flask", 16) + " " : ""}${label}</span>
        <div class="spacer"></div>
        <button class="chip" data-act="board" aria-label="${t(UI.scores)}">${ic("trophy")}</button>
        ${langSwitch()}
      </div>`;
  }
  const runLabel = (g) => `${t(UI.run)} ${Math.min(g.done + 1, g.rounds)} ${t(UI.of)} ${g.rounds}`;

  function teamStrip(extra = () => "") {
    const ranked = [...S.players].sort((a, b) => b.score - a.score);
    return `<div class="team-strip">${ranked
      .map((p) => `<div class="team-pill"><i class="tdot" style="background:${teamColor(p.id)}"></i><span class="name">${esc(p.name)}</span><span class="tot">${fmt(p.score)}</span>${extra(p)}</div>`)
      .join("")}</div>`;
  }

  function gameView() {
    const g = S.game;
    const r = g.run;
    const f = g.final;
    if (f?.phase === "done" || f?.phase === "tieq") {
      const ranked = [...S.players].sort((a, b) => b.score - a.score);
      const top = topTeams();
      const canBreak = top.length > 1 && tieQuestions().length > 0;
      return `${gameTopbar(t(UI.final))}
        <div class="stage"><div class="stage-icon">${ic("trophy", 64)}</div><h1>${top.length > 1 ? t(UI.tie) : `${esc(top[0].name)} ${t(UI.wins)}`}</h1>${top.length > 1 ? `<p><b>${top.map((p) => esc(p.name)).join(" · ")}</b></p>${canBreak ? `<p>${t(UI.tieText)}</p>` : ""}` : ""}</div>
        <div class="panel podium">${ranked
          .map((p) => `<div class="board-row ${top.includes(p) ? "win" : ""}"><span class="rank">${1 + ranked.findIndex((x) => x.score === p.score)}</span><span class="name">${esc(p.name)}</span>
            <span class="delta ${f.delta[p.id] < 0 ? "neg" : ""}">${f.delta[p.id] > 0 ? "+" : ""}${fmt(f.delta[p.id] || 0)}</span><span class="pts">${fmt(p.score)}</span></div>`)
          .join("")}</div>
        ${canBreak ? `<button class="btn gold" data-act="tieQ">${t(UI.tiePlay)}</button>` : ""}
        <div class="row" style="margin-top:10px"><button class="btn ${canBreak ? "secondary" : "gold"}" data-act="newGame">${t(UI.newGame)}</button><button class="btn secondary" data-act="closeGame">${t(UI.home)}</button></div>`;
    }
    if (f) {
      const tiers = [[0, "0"], [0.25, "¼"], [0.5, "½"], [1, t(UI.all)]];
      return `${gameTopbar(t(UI.final))}
        <div class="stage"><div class="stage-icon">${ic("f1", 64)}</div><h1>${t(UI.final)}</h1><p>${t(UI.finalText)}</p></div>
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
          .map((tl, i) => `<button class="tile ${tl.done ? "done" : ""} ${tl.winner ? "owned" : ""} ${linked(g, i) ? "line" : ""}" style="--cat: ${catColor(tl.ik)}${tl.winner ? `; --tc: ${teamColor(tl.winner)}` : ""}" data-act="tile" data-v="${i}" ${tl.done ? "disabled" : ""}>
            <span class="ticon">${tileIcon(tl, 40)}</span><span class="tname">${esc(t(tl.name))}</span>
            ${tl.done ? `<span class="twin">${tl.winner ? ic("medal", 16) + " " + teamName(tl.winner) : "–"}</span>` : ""}${tileLinks(g, i)}</button>`)
          .join("")}</div>
        ${teamStrip((p) => !extraOn(g, "cards") ? "" : `<span class="cards">${CARDS.filter((c) => !cardUsed(g, p.id, c))
          .map((c) => (c === "pick" && g.picker !== p.id
            ? `<button class="card-chip pick" data-act="grabPick" data-v="${p.id}">${t(UI.cards[c])}</button>`
            : `<span class="card-chip ${c}">${t(UI.cards[c])}</span>`))
          .join("")}</span>`)}`;
    }
    const tile = g.tiles[r.tile];
    const head = `<div class="stage"><div class="stage-icon">${tileIcon(tile, 64)}</div><h1>${esc(t(tile.name))}</h1>`;
    if (r.phase === "tie" || r.phase === "tieq") {
      return `${gameTopbar(runLabel(g))}<div class="stage"><h1>${t(UI.tie)}</h1><p><b>${r.tied.map(teamName).join(" · ")}</b></p><p>${t(UI.tieText)}</p></div>
        <button class="btn gold" data-act="tieQ">${t(UI.tiePlay)}</button>`;
    }
    if (r.phase === "intro") {
      const jokers = S.players
        .map((p) => {
          const on = r.joker.includes(p.id);
          const used = cardUsed(g, p.id, "double") && !on;
          return `<button class="joker ${on ? "on" : ""}" data-act="joker" data-v="${p.id}" ${used ? "disabled" : ""}>${ic("joker", 18)} ${esc(p.name)} · ${t(UI.cards.double)}${used ? ` · ${t(UI.jokerUsed)}` : ""}</button>`;
        })
        .join("");
      return `${gameTopbar(runLabel(g))}${head}<p>${t(UI.pickedBy)} <b>${teamName(g.picker)}</b></p></div>
        ${extraOn(g, "cards") ? `<div class="panel"><p class="hint">${t(UI.jokerQ)}</p><div class="jokers">${jokers}</div></div>` : ""}
        <button class="btn gold" data-act="runGo">${t(UI.startRun)}</button>`;
    }
    if (r.phase === "wager") {
      return `${gameTopbar(runLabel(g))}${head}<h2 class="sub-h">${t(UI.lastQ)}</h2><p>${t(UI.dblText)}</p></div>
        <div class="panel"><h2>${t(UI.atStake)}</h2>${teamStrip((p) => `<span class="stake">${fmt(r.pts[p.id] || 0)}</span>`)}</div>
        <button class="btn gold" data-act="runQ">${t(UI.showQ)}</button>`;
    }
    // summary
    const winner = tile.winner;
    const rows = [...S.players]
      .sort((a, b) => (r.pts[b.id] || 0) - (r.pts[a.id] || 0))
      .map((p) => `<div class="board-row"><span class="name">${esc(p.name)}${r.joker.includes(p.id) ? " " + ic("joker", 16) : ""}${r.dbl[p.id] ? ` <span class="dtag">D</span>` : ""}
          ${r.lost[p.id] ? `<span class="dimtxt"> · ${t(UI.lostAll)}</span>` : ""}</span>
          <span class="delta">+${fmt(r.pts[p.id] || 0)}</span><span class="pts">${fmt(p.score)}</span></div>`)
      .join("");
    const last = g.done >= g.rounds || g.tiles.every((tl) => tl.done);
    return `${gameTopbar(`${t(UI.run)} ${g.done} ${t(UI.of)} ${g.rounds}`)}${head}
        <h2 class="sub-h">${winner ? `${ic("medal", 28)} ${teamName(winner)} ${t(UI.winsRun)}` : ""}</h2>
        ${Object.entries(r.bonus || {}).map(([id, n]) => `<p class="line-bonus">${fill(t(UI.lineBonus), { t: teamName(id), n })}</p>`).join("")}</div>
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

  // Every figure in these hints is points, so a golden question doubles them all.
  const pointHint = (q, text) => (S.game?.run && S.game.golden.includes(q.id) && !S.current?.tie ? t(text).replace(/\d+/g, (n) => n * 2) : t(text));
  function instruction(q, d) {
    switch (q.type) {
      case "order": return `${t(UI.writeAs)} <b>${d.items.slice(0, 3).map((i) => i.letter).reverse().join(" ")} …</b>`;
      case "group": return t(UI.writeGroups) + " " + q.groups.map((g) => `<b>${esc(t(g.label))}</b>`).join(" / ");
      case "odd": return t(UI.writeOdd);
      case "estimate": return t(UI.writeEstimate);
      case "year": return t(UI.writeYearClosest);
      case "timeline": return `${t(UI.writeTimeline)} <b>1C 2A</b>`;
      case "duel": return `${t(UI.writePairs)} <b>1A 2B 3B</b>`;
      case "flight": return t(UI.writeFlight);
      case "standing": return fill(t(q.kind === "rank" ? UI.standRank : UI.standYesno), { n: q.items.length });
      case "met": return `${t(UI.writeMet)} <b>1 ${t(UI.metYes).toLowerCase()}, 2 ${t(UI.metNo).toLowerCase()} …</b>`;
      case "graph": return t(UI.writeGraph);
      case "match": return `${t(UI.writeMatch)} <b>1C 2A …</b>`;
      case "pair": return t(UI.writePair);
      case "mapname": return t(UI.writeMapName);
      case "mapplace": return `${t(UI.writeMatch)} <b>1C 2A …</b>`;
      case "mapcolor": return stageOf() > 0 ? t(UI.writeMapColorPick) : pointHint(q, UI.writeMapColor);
      case "tune": return pointHint(q, q.ask === "film" ? UI.writeTuneFilm : q.ask === "year" ? UI.writeTuneYear : UI.writeTuneSong);
      case "sat": return stageOf() > 0 ? t(UI.writeSatOutline) : pointHint(q, UI.writeSat);
      case "zoom": case "blur": case "flag": case "seconds": return t(UI.writeSteps);
      case "emoji": return t(UI.writeEmoji);
      case "hilo": return `${t(UI.writeHilo)} <b>${d.items.slice(1, 4).map((it, i) => it.letter + (i % 2 ? "↓" : "↑")).join(" ")} …</b>`;
      case "mapzones": return q.rank ? `${t(UI.writeAs)} <b>${d.zones.slice(0, 3).map((z) => z.letter).reverse().join(" ")} …</b>` : t(UI.writeZonePick);
      default: return "";
    }
  }

  // Last team standing: S.current.open lists the uncovered items, S.current.out the teams knocked out.
  const outOf = () => S.current.out || [];
  const stillIn = () => S.players.filter((p) => !outOf().includes(p.id));
  function standBlock(q, d) {
    const open = S.current.open || [];
    const left = stillIn();
    const won = left.length === 1 && S.players.length > 1;
    const face = (it) => (q.kind === "rank" ? it.place : t(it.yes ? UI.metYes : UI.metNo));
    const places = d.items.filter((it) => !open.includes(it.n)).map((it) => it.place).sort((a, b) => a - b);
    return `<div class="stand">${d.items.map((it) => {
      const on = open.includes(it.n);
      return `<button class="st-item ${on ? "open" : ""} ${on && q.kind !== "rank" ? (it.yes ? "yes" : "no") : ""}" data-act="uncover" data-v="${it.n}" aria-pressed="${on}"><span class="st-face">${on ? esc(face(it)) : "?"}</span><span class="st-label">${esc(t(it.label))}</span></button>`;
    }).join("")}</div>
      ${q.kind === "rank" ? `<div class="st-left"><span>${t(UI.standLeft)}</span> <b>${places.join(" · ") || "–"}</b></div>` : ""}
      ${S.players.length ? `<div class="st-teams"><span class="st-hint">${t(UI.standOut)}</span>${d.teams.map((p, i) => {
        const out = outOf().includes(p.id);
        return `<button class="st-team ${out ? "out" : won ? "won" : ""}" data-act="knock" data-v="${p.id}" aria-pressed="${out}"><i class="tdot" style="background:${teamColor(p.id)}"></i>${esc(p.name)}${won && !out ? ` <small>${t(UI.standWins)}</small>` : !i && !open.length && !outOf().length ? ` <small>${t(UI.standStarts)}</small>` : ""}</button>`;
      }).join("")}</div>` : ""}`;
  }

  // The board shown before the answer.
  function questionBody(q, d) {
    switch (q.type) {
      case "timeline": return timelineBlock(d, false);
      case "duel": return duelBlock(d, false);
      case "match": return `<div class="match rows" style="--n: ${d.left.length}">${d.left.map((it, i) => itemCard(it, "compact") + itemCard(d.right[i], "compact")).join("")}</div>`;
      case "flight": return mapBlock(q, d, false) + `<div class="items names">${d.items.map((it) => itemCard(it, "compact")).join("")}</div>`;
      case "standing": return standBlock(q, d);
      case "met": return metBlock(d, false);
      case "graph": return graphBlock(q, false) + `<div class="items names two">${d.items.map((it) => itemCard(it, "compact")).join("")}</div>`;
      case "mapname": return mapBlock(q, d, false);
      case "mapplace": return mapBlock(q, d, false) + `<div class="items names">${d.names.map((n) => itemCard({ label: n.label, letter: n.letter }, "compact")).join("")}</div>`;
      case "mapcolor": return mapBlock(q, d, false) + (stageOf() > 0 ? `<div class="items names">${d.items.map((it) => itemCard(it, "compact")).join("")}</div>` : "");
      case "tune": case "seconds": return tuneBlock(q, false);
      case "zoom": case "blur": case "flag": return stagePic(q, d, stageOf(), false);
      case "sat": return stagePic(q, d, stageOf(), false) + (stageOf() > 1 ? satOptions(d) : "");
      case "emoji": return `<div class="emoji-puzzle">${q.emoji}</div>`;
      case "hilo": return hiloBlock(d, false);
      case "mapzones": return mapBlock(q, d, false); // no names: working out what is in each zone is the game
      case "year":
      case "estimate": return q.wiki || q.emoji ? `<div class="items one">${itemCard({ label: "", wiki: q.wiki, emoji: q.emoji }, "pic", false, null)}</div>` : "";
      default: return `<div class="items fit">${d.items.map((it) => itemCard(it)).join("")}</div>`;
    }
  }

  // A time axis: fixed events as markers, and lettered gaps between them where the numbered
  // events go. Years stay hidden until the reveal, so the markers are clues, not answers;
  // then the markers get their year and the gaps their range ("before 1492", "1492 – 1776").
  function timelineBlock(d, revealed) {
    const n = d.anchors.length;
    const yr = (a) => esc(t(a.show ?? String(a.value)));
    const zone = (i) => {
      const placed = revealed ? d.items.filter((it) => it.slot === L(i)).sort((a, b) => a.value - b.value) : [];
      return `<div class="tl-zone ${placed.length ? "filled" : ""}">
        <div class="tl-zhead"><span class="tl-letter">${L(i)}</span></div>
        ${placed.map((it) => `<div class="tl-chip"><span class="tl-n">${it.letter}</span><span class="tl-cl">${esc(t(it.label))}</span><b>${esc(t(it.show))}</b></div>`).join("")}
      </div>`;
    };
    const anchor = (a) => `<div class="tl-anchor ${revealed ? "" : "ask"}"><div class="tl-year">${revealed ? yr(a) : ""}</div><div class="tl-dot"></div><div class="tl-name">${esc(t(a.label))}</div></div>`;
    let html = zone(0);
    d.anchors.forEach((a, i) => (html += anchor(a) + zone(i + 1)));
    // Asking, the time axis runs left to right across the screen with equal gaps. The answer
    // sits in a narrower column beside the scores, so there it runs top to bottom (class rev).
    const cols = [`minmax(0, 1fr)`, ...d.anchors.map(() => `minmax(76px, 180px) minmax(0, 1fr)`)].join(" ");
    return `${revealed ? "" : `<div class="items mystery fit">${d.items.map((it) => itemCard(it)).join("")}</div>`}
      <div class="tl ${revealed ? "rev" : ""}" style="--tl-cols: ${cols}">${html}</div>`;
  }

  // Higher or lower: the first value is given; the rest are guessed against the one before.
  function hiloBlock(d, revealed) {
    return `<div class="hilo rows" style="--n: ${d.items.length}">${d.items
      .map((it, i) => `<div class="hl-row ${i === 0 ? "first" : ""}"><span class="hl-n">${it.letter}</span><span class="hl-l">${esc(t(it.label))}</span>
        ${i > 0 && revealed ? `<span class="hl-dir ${it.dir === "↑" ? "up" : "down"}">${it.dir}</span>` : ""}
        <span class="hl-v">${i === 0 || revealed ? esc(t(it.show)) : "?"}</span></div>`)
      .join("")}</div>`;
  }

  function duelBlock(d, revealed) {
    return `<div class="duels rows" style="--n: ${d.duels.length}">${d.duels
      .map((p) => {
        const cls = (l) => (revealed ? (p.win === l ? "odd" : "dim") : "");
        return `<div class="duel"><div class="duel-n">${p.n}</div>
          ${itemCard(p.a, "compact " + cls("A"), revealed)}<div class="vs">${t(UI.vs)}</div>${itemCard(p.b, "compact " + cls("B"), revealed)}</div>`;
      })
      .join("")}</div>`;
  }

  // Could they have met: two people or things a row. The answer draws both lives as bars on the same scale.
  function metBlock(d, revealed) {
    const yr = (y) => (y < 0 ? fill(t(UI.bc), { y: -y }) : String(y));
    const end = (p) => p.died ?? new Date().getFullYear();
    const life = (p) => p.life ? t(p.life) : `${p.circa ? "≈ " : ""}${p.born < 0 && end(p) < 0 ? `${-p.born}–${yr(p.died)}` : `${yr(p.born)}–${p.died == null ? t(UI.metNow) : yr(p.died)}`}`;
    return `<div class="mets rows" style="--n: ${d.pairs.length}">${d.pairs.map((p) => {
      if (!revealed) return `<div class="duel"><div class="duel-n">${p.n}</div>${itemCard({ ...p.a, letter: null }, "compact")}<div class="vs">${t(UI.and)}</div>${itemCard({ ...p.b, letter: null }, "compact")}</div>`;
      const from = Math.min(p.a.born, p.b.born), span = Math.max(end(p.a), end(p.b)) - from;
      const bar = (x) => `<div class="met-life"><span>${esc(t(x.label))} <b>${esc(life(x))}</b></span><i style="margin-left: ${((x.born - from) / span) * 100}%; width: ${((end(x) - x.born) / span) * 100}%"></i></div>`;
      return `<div class="met-row ${p.yes ? "yes" : "no"}"><div class="duel-n">${p.n}</div><div class="met-lives">${bar(p.a)}${bar(p.b)}</div><b class="met-v">${t(p.yes ? UI.metYes : UI.metNo)}</b></div>`;
    }).join("")}</div>`;
  }

  // Mystery graph: the curve with only its years; the answer adds a few labelled points.
  function graphBlock(q, revealed) {
    const W = 900, H = 380, pad = { l: 24, r: 24, t: 44, b: 40 };
    const xs = q.points.map((p) => p[0]), x0 = xs[0], x1 = xs[xs.length - 1], top = Math.max(...q.points.map((p) => p[1]));
    const X = (x) => pad.l + ((x - x0) / (x1 - x0)) * (W - pad.l - pad.r), Y = (y) => H - pad.b - (y / top) * (H - pad.t - pad.b);
    const line = q.points.map(([x, y]) => `${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join("L");
    const step = [5, 10, 20, 25, 50, 100].find((s) => (x1 - x0) / s <= 8);
    let ticks = "";
    for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step)
      ticks += `<line class="g-tick" x1="${X(x)}" x2="${X(x)}" y1="${pad.t}" y2="${H - pad.b}"/><text class="g-year" x="${Math.min(W - 26, Math.max(26, X(x)))}" y="${H - 10}" text-anchor="middle">${x}</text>`;
    const marks = revealed ? (q.marks || []).map(([x, text]) => {
      const cx = X(x), cy = Y(q.points.reduce((a, p) => (Math.abs(p[0] - x) < Math.abs(a[0] - x) ? p : a))[1]);
      const side = cx < W * 0.2 ? "start" : cx > W * 0.8 ? "end" : "middle";
      return `<circle class="g-dot" cx="${cx}" cy="${cy}" r="7"/><text class="g-mark" x="${cx + (side === "start" ? 12 : side === "end" ? -12 : 0)}" y="${cy - 16}" text-anchor="${side}">${esc(t(text))}</text>`;
    }).join("") : "";
    return `<div class="graph"><svg viewBox="0 0 ${W} ${H}" role="img" preserveAspectRatio="xMidYMid meet">${ticks}
      <path class="g-area" d="M${X(x0)},${Y(0)}L${line}L${X(x1)},${Y(0)}Z"/><path class="g-line" d="M${line}"/><line class="g-zero" x1="${pad.l}" x2="${W - pad.r}" y1="${Y(0)}" y2="${Y(0)}"/>${marks}</svg></div>`;
  }

  function ptsBadge(q, pts, golden, rev) {
    const lad = STEPPED.includes(q.type) && ladder(q);
    if (lad) {
      const steps = lad.map((x, i) => `<b class="${!rev && i === stageOf() ? "on" : ""}">${half(x)}</b>`).join(`<i>·</i>`);
      return `<span class="badge pts ladder ${golden ? "gold" : ""}">${steps} ${t(UI.pts)}</span>`;
    }
    const rule = ruleText(q);
    return `<span class="badge pts ${golden ? "gold" : ""}">${half(pts)} ${t(pts === 1 ? UI.pt : UI.pts)}</span>${rule && !rev ? `<span class="rule">${esc(rule)}</span>` : ""}`;
  }

  function satOptions(d) {
    return `<div class="sat-opts">${d.options.map((o) => `<div class="sat-opt"><b>${o.letter}</b> ${esc(t(o.name))}</div>`).join("")}</div>`;
  }

  function questionView(q) {
    const d = layout(q);
    const cat = CATEGORIES[q.cat];
    const rev = S.current.revealed;
    const g = S.game;
    const golden = g?.run && g.golden.includes(q.id);
    const tie = S.current.tie;
    const pts = tie ? 1 : g ? (g.final ? null : stepValue()) : fullPoints(q);
    const top = g
      ? gameTopbar(tie ? t(UI.tiebreak) : g.final ? t(UI.final) : `${runLabel(g)} · ${g.run.step + 1}/3`)
      : gameTopbar(PREVIEW ? `Preview ${QUESTIONS.findIndex((x) => x.id === S.current.id) + 1}/${QUESTIONS.length} · ${S.current.id}` : `${t(UI.question)} ${S.count}`);
    return `<div class="qscreen ${rev ? "rev" : "ask"}">${top}
      ${golden ? `<div class="golden-banner">${t(UI.golden)}</div>` : ""}
      <div class="qhead">
        <div class="qmeta">
          <span class="badge">${t(UI.types[q.type])}</span>
          <span class="badge cat">${tie ? tie.map(teamName).join(" · ") : g?.run ? esc(t(g.tiles[g.run.tile].name)) : t(cat.name)}</span>
          ${pts != null ? ptsBadge(q, pts, golden, rev) : ""}
          ${rev ? "" : `<span class="count" hidden></span>`}
        </div>
        <h1 class="prompt">${esc(t(q.prompt))}</h1>
        <div class="instr">${instruction(q, d)}</div>
      </div>
      ${STEPPED.includes(q.type) && !rev ? `<div class="clue-row">${[...Array(stepsOf(q)).keys()].map((i) => `<span class="clue-dot ${i <= stageOf() ? "on" : ""}">${i + 1}</span>`).join("")}
        <span class="clue-txt">${fill(t(UI.clueOf), { n: stageOf() + 1, m: stepsOf(q) })}</span>
        ${stageOf() < stepsOf(q) - 1 ? `<button class="btn secondary more-btn" data-act="more">${t(moreLabel(q))}</button>` : ""}</div>` : ""}
      ${rev ? `<div class="rev-wrap">${answerView(q, d)}<div class="rev-side">${scoringView()}</div></div>` : `<div class="qbody">${questionBody(q, d)}</div>
        <div class="qactions"><button class="btn gold reveal-btn" data-act="reveal">${t(UI.reveal)}</button>
          <button class="btn secondary count-btn" data-act="count">${t(UI.countGo)}</button>
          <button class="btn secondary reroll" data-act="reroll">${t(UI.reroll)}</button></div>`}
    </div>`;
  }

  // The question's photo stays up beside a year or a number (an emoji isn't worth repeating).
  const answerPic = (q) => (q.wiki ? `<div class="items one">${itemCard({ label: "", wiki: q.wiki }, "pic", false, null)}</div>` : "");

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
    } else if (q.type === "flight") {
      const right = d.items.filter((i) => i.over);
      key = right.map((i) => i.letter).join(" · ");
      body = mapBlock(q, d, true) + `<div class="items names">${d.items.map((it) => itemCard(it, "compact " + (it.over ? "odd" : "dim"))).join("")}</div>`;
    } else if (q.type === "standing") {
      const col = (list, cls) => `<div class="order-list">${list.map((it) => itemCard({ ...it, letter: it.place ?? (it.yes ? "✓" : "✗") }, "compact " + cls, !!t(it.show))).join("")}</div>`;
      const sorted = [...d.items].sort((a, b) => a.place - b.place);
      const half10 = Math.ceil(sorted.length / 2);
      body = `<div class="st-ans">${q.kind === "rank" ? col(sorted.slice(0, half10), "") + col(sorted.slice(half10), "")
        : col(d.items.filter((i) => i.yes), "st-yes") + col(d.items.filter((i) => !i.yes), "st-no")}</div>`;
    } else if (q.type === "met") {
      key = d.pairs.map((p) => `${p.n} ${t(p.yes ? UI.metYes : UI.metNo).toLowerCase()}`).join(" · ");
      body = metBlock(d, true);
    } else if (q.type === "graph") {
      const right = d.items.find((i) => i.odd);
      key = `${right.letter} · ${esc(t(right.label))}`;
      body = graphBlock(q, true);
    } else if (q.type === "mapcolor") {
      const right = d.items.find((i) => i.odd);
      key = `${right.letter} · ${esc(t(right.label))}`;
      body = mapBlock(q, d, true) + `<div class="items names">${d.items.map((it) => itemCard(it, "compact " + (it.odd ? "odd" : "dim"))).join("")}</div>`;
    } else if (q.type === "zoom" || q.type === "blur" || q.type === "flag" || q.type === "sat") {
      key = esc(t(q.answer));
      body = stagePic(q, d, 0, true);
    } else if (q.type === "emoji") {
      key = esc(t(q.answer));
      body = `<div class="emoji-puzzle small">${q.emoji}</div>`;
    } else if (q.type === "hilo") {
      key = d.items.slice(1).map((it) => it.letter + it.dir).join(" ");
      body = hiloBlock(d, true);
    } else if (q.type === "tune" || q.type === "seconds") {
      key = q.ask === "film" ? esc(t(q.film)) : q.ask === "year" ? String(q.year) : `${esc(q.title)} · ${esc(q.artist)}`;
      body = `<div class="tune-answer"><div class="tune-art" data-art="${q.id}">${ic("tune", 48)}</div>
        <div class="tune-info"><div class="tune-title">${esc(q.title)}</div><div class="tune-artist">${esc(q.artist)}</div>
          ${q.film ? `<div class="tune-sub">${ic("screen", 16)} ${esc(t(q.film))}</div>` : ""}${q.year ? `<div class="tune-sub">${q.year}</div>` : ""}</div>
        ${tuneBlock(q, true)}</div>`;
    } else if (q.type === "mapzones") {
      const sorted = [...d.zones].sort((a, b) => b.value - a.value);
      key = q.rank ? sorted.map((z) => z.letter).join(" → ") : `${sorted[0].letter} · ${esc(t(sorted[0].label))}`;
      body = mapBlock(q, d, true) + `<div class="items names">${sorted
        .map((z, i) => itemCard({ label: z.label, letter: z.letter, show: z.show }, `compact zchip z${z.idx} ${q.rank || i === 0 ? "" : "dim"}`, true))
        .join("")}</div>`;
    } else if (q.type === "odd" || q.type === "pair") {
      const hits = d.items.filter((i) => (q.type === "odd" ? i.odd : i.pair));
      key = hits.map((h) => `${h.letter} · ${esc(t(h.label))}`).join(" + ");
      body = `<div class="items">${d.items.map((it) => itemCard(it, hits.includes(it) ? "odd" : "dim", true)).join("")}</div>`;
    } else if (q.type === "estimate") {
      key = `<span class="big">${esc(t(q.answer))}</span>`;
      body = answerPic(q);
    } else if (q.type === "year") {
      // Years before 1 are BC; early AD years get the AD mark so they don't read as a number.
      const y = q.year < 0 ? fill(t(UI.bc), { y: -q.year }) : q.year < 1000 ? fill(t(UI.ad), { y: q.year }) : String(q.year);
      key = `<span class="big">${esc((q.circa ? "≈ " : "") + y)}</span>`;
      body = answerPic(q);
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
    return `<div class="answer main"><h3>${t(UI.answer)}</h3><div class="ans-in">${key ? `<div class="key">${key}</div>` : ""}${body}${noteOf(q) ? `<div class="note">${esc(noteOf(q))}</div>` : ""}</div></div>`;
  }

  function scoringView() {
    if (!S.players.length) {
      return `<div class="row"><button class="btn" data-act="next">${t(UI.next)}</button></div>`;
    }
    const marks = S.current.marks;
    if (S.current.tie) {
      const picked = S.current.tie.some((id) => marks[id]);
      return `<div class="answer"><h3>${t(UI.tieWho)}</h3><div class="score-list">${S.current.tie
        .map((id) => `<div class="score-row"><span class="name"><i class="tdot" style="background:${teamColor(id)}"></i>${teamName(id)}</span>
          <div class="seg"><button data-act="tiePick" data-v="${id}" class="yes wide ${marks[id] ? "on" : ""}">${t(UI.tieClosest)}</button></div></div>`)
        .join("")}</div></div>
        <div class="row"><button class="btn secondary" data-act="tieAgain">${t(UI.tieAgain)}</button>
        <button class="btn" data-act="next" ${picked ? "" : "disabled"}>${t(UI.saveCont)}</button></div>`;
    }
    const g = S.game;
    const r = g?.run;
    const f = g?.final;
    const opt = (p, v, cls, label) =>
      `<button data-act="mark" data-p="${p.id}" data-v="${v}" class="${cls} ${(marks[p.id] || 0) === v ? "on" : ""}">${label}</button>`;
    // Extra controls: the D (double or nothing) toggle on a run's last question,
    // and the bet on the grand final.
    const steal = S.current.steal || {};
    const extra = (p) => {
      const stealBtn = r && extraOn(g, "cards") && (steal[p.id] || !cardUsed(g, p.id, "steal"))
        ? `<button data-act="steal" data-v="${p.id}" class="steal ${steal[p.id] ? "on" : ""}">${t(UI.cards.steal)}</button>` : "";
      if (r && r.step === 2)
        return `${stealBtn}<button data-act="dbl" data-v="${p.id}" class="dbl ${r.dbl[p.id] ? "on" : ""}" aria-label="Double or nothing">D</button>`;
      if (r) return stealBtn;
      if (f) {
        const tiers = [[0, "0"], [0.25, "¼"], [0.5, "½"], [1, t(UI.all)]];
        return `<div class="seg bet"><span class="bet-l">${t(UI.bet)}</span>${tiers
          .map(([v, l]) => `<button data-act="tier" data-p="${p.id}" data-v="${v}" class="${(f.tier[p.id] || 0) === v ? "on" : ""}">${l}</button>`)
          .join("")}</div>`;
      }
      return "";
    };
    const tags = (p) => (r?.joker.includes(p.id) ? " " + ic("joker", 16) : "");
    const q = byId(S.current.id);
    const stepped = STEPPED.includes(q?.type);
    // Stepped questions: ✗, or the clue the team was sure at (1 = full points, 3 = a third).
    const lad = stepped && q && ladder(q);
    const full = g?.run && S.current && g.golden.includes(S.current.id) ? 2 * POINTS : POINTS;
    const stepOpts = (p) => {
      const n = stepsOf(q);
      if (!lad) return [...Array(n).keys()].map((i) => opt(p, (n - i) / n, "yes step", String(i + 1))).join("");
      // Clues worth the same points share one button ("2–3").
      const out = [];
      lad.forEach((x, i) => {
        const last = out[out.length - 1];
        if (last && last.x === x) last.to = i + 1;
        else out.push({ x, from: i + 1, to: i + 1 });
      });
      return out.map((o) => opt(p, o.x / lad[0], "yes step", `${half(o.x)}<small>${t(UI.clue)} ${o.from}${o.to > o.from ? "–" + o.to : ""}</small>`)).join("");
    };
    const segs = (p) => stepped
      ? opt(p, 0, "no", "✗") + stepOpts(p)
      : f ? opt(p, 0, "no", "✗") + opt(p, 1, "yes", "✓")
      : allOrNothing(q) ? opt(p, 0, "no", "✗") + opt(p, 1, "yes", half(full))
      : opt(p, 0, "no", "✗") + [1, 2, 3].map((x) => opt(p, x / 3, x === 3 ? "yes" : "half", half(x * full / 3))).join("");
    const rule = stepped || !q || !ruleOf(q) ? "" : f ? t(UI.betRule) : ruleText(q);
    return `<div class="answer"><h3>${t(stepped ? UI.whoRightStep : UI.whoRight)}</h3>${rule ? `<p class="rule-line">${esc(rule)}</p>` : ""}
      <div class="score-list">${S.players
        .map((p) => `<div class="score-row ${f ? "final" : ""} ${r || (stepped && !f) ? "run" : ""}"><span class="name">${g ? `<i class="tdot" style="background:${teamColor(p.id)}"></i>` : ""}${esc(p.name)}${tags(p)}</span><span class="tot">${fmt(p.score)}</span>
          ${extra(p)}<div class="seg">${steal[p.id] ? `<span class="copies">${t(UI.copies)} ${teamName(steal[p.id])}</span>` : segs(p)}</div></div>`)
        .join("")}</div></div>
      <div class="row"><button class="btn secondary" data-act="skip" style="flex:0 0 30%">${t(UI.skip)}</button>
      <button class="btn" data-act="next">${t(g ? UI.saveCont : UI.next)}</button></div>`;
  }

  function boardView() {
    const ranked = [...S.players].sort((a, b) => b.score - a.score);
    return `<div class="modal-bg" data-act="closeBoard"><div class="modal" data-stop>
      <h2>${ic("trophy", 24)} ${t(UI.scores)}</h2>
      ${ranked
        .map((p, i) => `<div class="board-row"><span class="rank">${i + 1}</span><span class="name">${esc(p.name)}</span>
          <span class="adj"><button data-act="adj" data-p="${p.id}" data-v="-1" aria-label="-1">−</button><button data-act="adj" data-p="${p.id}" data-v="1" aria-label="+1">+</button></span>
          <span class="pts">${fmt(p.score)}</span></div>`)
        .join("") || `<p>${t(UI.players)}: 0</p>`}
      ${S.undo ? `<button class="btn secondary" data-act="undo" style="margin-top:16px">${t(UI.undo)}</button>` : ""}
      <button class="btn" data-act="closeBoard" style="margin-top:12px">${t(UI.close)}</button>
    </div></div>`;
  }

  // ---------- events ----------
  // The play button works without a re-render, so the clip keeps playing.
  app.addEventListener("click", (e) => {
    const b = e.target.closest("[data-play]");
    if (b && !b.disabled) toggleTune(b.closest("[data-tune]"));
  });
  app.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    if (el.dataset.act === "closeBoard" && e.target.closest("[data-stop]") && !e.target.closest("button")) return;
    const v = el.dataset.v;
    if (room && !room.host) {
      if (el.dataset.act === "lang") { room.lang = v; roomSave(); render(); }
      if (el.dataset.act === "leaveRoom") { leaveRoom(); render(); window.scrollTo(0, 0); }
      return;
    }
    let top = false;
    switch (el.dataset.act) {
      case "lang": S.lang = v; break;
      case "delPlayer": S.players = S.players.filter((p) => p.id !== v); S.undo = null; break;
      case "cat": S.types = S.types.includes(v) ? S.types.filter((c) => c !== v) : [...S.types, v]; break;
      case "f1": S.f1 = !S.f1; break;
      case "typesAll": S.types = TYPE_THEMES.map((th) => th.ik); break;
      case "typesNone": S.types = []; break;
      case "typeGroup": {
        const of = TYPE_GROUPS.find((x) => x.key === v).of;
        const all = of.every((k) => S.types.includes(k));
        S.types = [...S.types.filter((k) => !of.includes(k)), ...(all ? [] : of)];
        break;
      }
      case "start": return nextQuestion();
      case "count":
        S.current.timer = S.current.timer > Date.now() ? 0 : Date.now() + COUNT_SECS * 1000;
        armAlarm(S.current.timer);
        save();
        paintCount();
        if (room?.host) publishSoon();
        return;
      case "resume": S.paused = false; keepAwake(); top = true; break;
      case "home": S.paused = true; top = true; break;
      case "reveal": {
        S.current.revealed = true;
        // Last team standing scores itself once it is over: the teams still in get the points.
        const q = byId(S.current.id);
        if (q.type === "standing" && !Object.keys(S.current.marks).length && (stillIn().length === 1 || (S.current.open || []).length === q.items.length))
          stillIn().forEach((p) => (S.current.marks[p.id] = 1));
        break;
      }
      case "uncover": case "knock": {
        // A second tap takes it back.
        const k = el.dataset.act === "knock" ? "out" : "open";
        const val = k === "open" ? Number(v) : v;
        const list = S.current[k] || [];
        S.current[k] = list.includes(val) ? list.filter((x) => x !== val) : [...list, val];
        break;
      }
      case "more": S.current.stage = Math.min(stepsOf(byId(S.current.id)) - 1, stageOf() + 1); break;
      case "reroll": reroll(); top = true; break;
      case "mark": S.current.marks[el.dataset.p] = Number(v); break;
      case "next": return finishQuestion(true);
      case "skip": return finishQuestion(false);
      case "board": showBoard = true; break;
      case "closeBoard": showBoard = false; break;
      case "retryMap": break;
      case "startRoom": startRoom(); break;
      case "getOffline": getOffline(); break;
      case "setOffline": setOffline(!off.on); break;
      case "stopRoom": stopRoom(); break;
      // board game
      case "runs": S.runs = Number(v); break;
      case "extra": S.extras = { ...prefs(), [v]: !prefs()[v] }; break;
      case "newGame":
        // Scores from a game that has ended can go without asking.
        if (S.players.some((p) => p.score) && S.game?.final?.phase !== "done")
          return ask(t(UI.confirmNew), t(UI.start), () => { newGame(); redraw(); });
        newGame();
        top = true;
        break;
      case "endGame": return ask(t(UI.confirmEnd), t(UI.endGame), () => { S.game = null; S.current = null; S.undo = null; redraw(); });
      case "closeGame": S.game = null; S.undo = null; top = true; break;
      case "tieQ": startTie(S.game.final ? topTeams().map((p) => p.id) : S.game.run.tied); top = true; break;
      case "tieAgain": markSeen(S.current.id); startTie(S.current.tie, S.current.id); top = true; break;
      case "tiePick": S.current.marks = { [v]: 1 }; break;
      case "undo": undoLast(); top = true; break;
      case "tile": S.game.run = { tile: Number(v), step: 0, phase: "intro", joker: [], pts: {}, dbl: {}, lost: {}, last: {}, bonus: {} }; top = true; break;
      case "joker": {
        const r = S.game.run;
        const on = r.joker.includes(v);
        r.joker = on ? r.joker.filter((x) => x !== v) : [...r.joker, v];
        useCard(S.game, v, "double", !on);
        if (S.game.jokers) S.game.jokers[v] = false;
        break;
      }
      case "steal": {
        // Each tap moves to the next team to copy, then back to none. A team can't copy one
        // that is copying it.
        const st = (S.current.steal ||= {});
        const order = [undefined, ...S.players.filter((p) => p.id !== v && st[p.id] !== v).map((p) => p.id)];
        const nxt = order[(order.indexOf(st[v]) + 1) % order.length];
        if (nxt) st[v] = nxt;
        else delete st[v];
        break;
      }
      case "grabPick":
        return ask(fill(t(UI.pickConfirm), { t: team(v)?.name || "?" }), t(UI.playCard), () => {
          S.game.picker = v;
          useCard(S.game, v, "pick");
          redraw(false);
        });
      case "runGo": case "runQ": openStep(); keepAwake(); top = true; break;
      case "dbl": S.game.run.dbl[v] = !S.game.run.dbl[v]; break;
      case "tier": S.game.final.tier[el.dataset.p] = Number(v); break;
      case "toBoard": S.game.run = null; top = true; break;
      case "toFinal": startFinal(); top = true; break;
      case "finalQ": S.game.final.phase = "q"; S.current = { id: S.game.final.id, revealed: false, marks: {} }; top = true; break;
      case "adj": {
        const p = S.players.find((x) => x.id === el.dataset.p);
        p.score = Math.max(0, p.score + Number(v));
        S.undo = null; // going back would drop this change
        break;
      }
      case "reset":
        return ask(t(UI.confirmReset), t(UI.reset), () => {
          Object.assign(S, { game: null, current: null, undo: null, paused: false, count: 0, seed: uid(), types: TYPE_THEMES.map((th) => th.ik), f1: false });
          S.players.forEach((p) => (p.score = 0));
          redraw();
        });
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
    if (e.target.classList.contains("join-row")) {
      joinRoom(e.target.code.value);
      render();
      window.scrollTo(0, 0);
      return;
    }
    const name = e.target.name.value.trim();
    if (!name) return;
    S.players.push({ id: uid(), name, score: 0 });
    S.undo = null;
    save();
    render();
    app.querySelector(".add-row input")?.focus();
  });

  roomConnect();
  render();
  // An iPad with a download fetches new versions of the game while it has internet.
  if (canOffline && off.ready && navigator.onLine) setTimeout(() => syncOffline().catch(() => {}), 4000);
})();
