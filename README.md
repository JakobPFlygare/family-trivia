# Family Trivia

A pass-the-iPad trivia game for family evenings. The device shows the question, everyone
writes their answer on paper, the host taps **Show answer** and marks who got it right.

Questions are rarely plain Q&A: put things in order, sort them into groups, find the odd
one out, or guess a number where the closest wins.

- Static site (plain HTML/CSS/JS, no build step) – ready for GitHub Pages.
- English / Swedish / Spanish, switchable at any time.
- Players, scores and a play history are saved in the browser (`localStorage`). Questions
  are never used up: unplayed ones come first, then the ones played longest ago, so repeats
  are rare and the game never runs dry. Reset ends the game and zeroes scores but keeps the
  history. Any question can be swapped before the answer is shown ("Other question") for
  another that fits the same spot: same topic in free play, same tile topic on the
  board, another of the final's question types in the final.
- Formula 1 questions (topic `f1`, or `f1: true` on a question in another topic) are off until someone
  turns them on under Question types, since they are only fun for those who follow it.
- Photos come from Wikipedia thumbnails (needs internet; falls back to emoji or no picture).

## Board game

The main mode, for teams. A 3×3 board of topics (Music, Film & TV, Sport…, each tile mixing question types)
is built from the least recently played questions. The picking team chooses a tile and everyone plays a
run of three questions, 3 points each. The team that wins the
run picks the next tile. After 3–6 runs (chosen on the menu) comes a grand final.

- **Double or nothing:** before a run's last question, teams write D on their paper.
  The host taps D next to those teams; right doubles the question, wrong loses the
  run's points.
- **Extras** (switched on or off on the menu before a game; both start off, so a first game is simple):
- **Territory:** winning a run claims its tile in the team's colour. A claimed tile pays +5
  for every tile of the same team it touches (left, right, above or below; not diagonally),
  and a "+5" link joins the two tiles on the board. Two wins side by side already count, so it matters
  even in a 4-run game: build next to your tiles, or take the one next to theirs.
- **Cards:** each team has three, each once per game, shown under the board:
  - *Double:* everything the team scores in one run counts double (played when the run starts).
  - *Steal:* before the boards go up the team says whom it copies; it scores whatever that
    team scores. The host taps Steal on the team's score row until it names the right team.
  - *Pick:* take over the next tile pick (tap the card under the board).
- **Golden questions:** about one in eight board questions is worth double, announced
  when the question opens.
- **Grand final:** each team bets 0, ¼, ½ or all of its score on one question. It is always a type a
  team talks through together: put in order, timeline, head to head, match & pair, closest wins,
  higher or lower, map pins, map zones, flight path or could they have met.

- **Tiebreakers:** when a run or the whole game ends level, the tied teams get one closest-wins
  question. The closest gets 1 point, which also decides the run. Equally close? Ask another.
- **Countdown:** the host can start a 30-second countdown on any question; it shows on every iPad. When it
  runs out the host's iPad plays Yakety Sax (a gong on music questions, or if the song can't load).

**Free play** is the original mode: one random question after another.

A wrong tap can be taken back: **Scores > Undo the last scoring** returns to the previous scoring screen.

**Points:** every question is worth 3, except map colours ("What do the coloured countries have
in common?"): 5 for naming it from the map alone, 3 once the four options are shown.
Questions with several parts give 2 for one slip and 1
for two, by a rule shown with the points ("2 if two neighbours are swapped, 1 if two pairs are"). A song gives 2 for the title and 1 for the artist.
Questions with one right answer, and closest wins, give 3 or nothing.
In the grand final only a completely right answer wins the bet.

Ordering, timelines and map questions come up more often, zoom, blur and emoji puzzles rarely
(`THEME_WEIGHT` in `app.js`). Emoji puzzles must work in every language: no sayings or shows
only one country knows.

**Timelines:** every numbered event must land in its own gap between the fixed events, so an
answer like 1A · 2A can't happen, and at least one gap should stay empty so it's about where
things fit, not only their order. The app leaves out a timeline that breaks this and names it
in the browser console.

## Run locally

```bash
cd ~/gitrepos-personal/family-trivia
python3 -m http.server 8935
```

Open http://localhost:8935.

## Playing offline

"Play offline" on the home screen downloads the game to one iPad (about 45 MB: code, fonts, map
borders, satellite pictures and small versions of the question pictures) and then runs it without
songs, sounds or rooms. `app.js` fills the browser's cache and `sw.js`, a service worker registered
only by that download, serves it. While online, an iPad with a download keeps it up to date.
Safari and a home screen icon keep separate downloads, and Safari may delete one that has not been
used for a week.

## Demo mode

Open the site with `?demo` (or use the link at the bottom of the menu) to play one
harmless sample question per type. Demo mode has its own players, scores and played
list, so it never spoils or uses up real questions. The samples live in `demo.js`.

## Adding questions

Questions live in `questions.js` (which also lists the categories) plus
`questions-nature.js`, `questions-world.js`, `questions-culture.js`,
`questions-maps.js`, `questions-hard.js`, `questions-zones.js`, `questions-tunes.js`,
`questions-years.js`, `questions-more.js`, `questions-pictures.js`, `questions-play.js`
and the second batches `questions-songs-2.js`, `questions-years-2.js`, `questions-emoji-2.js`,
`questions-faces-2.js`, `questions-numbers-2.js` (higher or lower, timelines, head to head),
`questions-maps-2.js`, `questions-pictures-2.js` and `questions-countries.js`, which add to the same list.

`questions-years.js` holds the When did it happen? questions. The closest team wins,
so leave out dates most people know exactly. Negative years are BC.
The comment at the top of `questions.js` describes the eight card-based types;
`questions-maps.js` describes three map types and `questions-zones.js` the fourth, map
zones (lettered regions: groups of countries, boxes or circles, named only on reveal).
`questions-tunes.js` holds the Name that tune questions: the app plays Apple's free
30-second song previews, looked up by iTunes track id, so no audio is stored in the repo
and the songs need an internet connection. Every text is `{ en, sv, es }` or a plain string. The `level`
on questions is a note only; the game no longer uses difficulty.

Maps use Natural Earth country outlines from the `world-atlas` package on jsDelivr,
drawn by `map.js`: 1:110m for world views, 1:50m when zoomed in. They need internet
the first time and are then kept on the device. Zoomed-in maps also draw
lakes and rivers, plus state/province borders when every pin is a city in the same
country, from `map-detail.json`, a trimmed copy of
Natural Earth 1:10m built by `tools/build-map-detail.py` (see the script for the
source files).

`questions-pictures.js` has questions revealed in three clues (zoom out, blurred
faces, flags under 24 tiles): teams note the clue they were sure at and score 3, 2 or 1 (doubled on a golden question).
Pictures are Wikipedia lead pictures or Commons files, loaded large when shown.
`questions-countries.js` has Satellite: name the country from a picture taken from space, by day
or by night: 3 points with a pin in the country (`PINS`), 2 with its outline (drawn from the map
borders, `land`), 1 with four options. The pictures
are in `img/sat/`, made once by `tools/build-sat-pictures.py` from each question's
`box: [west, south, east, north]` (needs Pillow; run it after adding or reframing a country). Day
pictures: Sentinel-2 cloudless 2023 by EOX IT Services (s2maps.eu), CC BY-NC-SA 4.0, contains
modified Copernicus Sentinel data 2023. Night pictures: NASA Black Marble 2016 (NASA Earth
Observatory / GIBS), public domain.
`questions-play.js` has emoji puzzles, higher or lower, "the price is right" and songs in
clips of 0.75, 2 and 10 seconds from the start of Apple's 30-second preview, or from the question's own
`from` in seconds when the preview opens with silence or says the title (scored the same way;
the preview link takes `&secs=0.3,1,3` and `&from=10` or `&from=rand` to try other settings).

`questions-reason.js` has Flight path (which three of six countries lie under the shortest way between
two cities: a point for each right one; only routes that cross exactly three; `map.js` works out the route) and
Could they have met? (five pairs of people or things, such as an empire and a
company: were they around at the same time?).
`questions-standing.js` has Last team standing: ten items with their answers covered, either a ranking (say the
item's place, 1 to 10) or a yes/no statement. Teams take turns, the host taps the item to uncover it, and taps a
team that was wrong to knock it out. The last team in gets the points; if all ten are uncovered first, every team
still in does. It is not used in the grand final.
`questions-topics.js`, `questions-types.js` and `questions-graphs-2.js` hold more questions of the existing types.
`questions-graphs.js` has Mystery graph: a real curve from Our World in Data with only its years, and
four options. The comment at the top of each file describes the fields.

To check particular questions, open the site with `?q=` and their ids, comma-separated
(`*` at the end matches a prefix), optionally with `&lang=sv`:
`?q=year-black-death,hard-map-africa-countries,map-*&lang=sv`. It plays just those, in
that order, with two test teams, and never touches the real game.

## Hosting on GitHub Pages

Push the repo to GitHub, then *Settings → Pages → Deploy from a branch → main / root*.

## One iPad per team (rooms)

On the home screen, **Start a room** gives a two-letter code. On every other iPad, open the
same page, type the code under **Join** and that iPad shows whatever the game master's iPad
shows (questions, pictures, maps, answers, the board and scores) with no buttons. Each one
keeps its own language. Music plays on the game master's iPad only. **Close the room** ends it,
and on a team iPad the code badge in the corner (**Leave ×**) takes it out of the room.

The iPads talk through free public MQTT relays (EMQX and HiveMQ, both at once), so they need
internet but not the same Wi-Fi. Only the game state passes through: questions, team names and
scores. Someone who guessed the room's topic could read along, nothing more.
