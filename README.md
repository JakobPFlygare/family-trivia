# Family Trivia

A pass-the-iPad trivia game for family evenings. The device shows the question, everyone
writes their answer on paper, the host taps **Show answer** and marks who got it right.

Questions are rarely plain Q&A: put things in order, sort them into groups, find the odd
one out, or guess a number where the closest wins.

- Static site (plain HTML/CSS/JS, no build step) – ready for GitHub Pages.
- English / Swedish / Spanish, switchable at any time.
- Players, scores and played questions are saved in the browser (`localStorage`), so a
  device remembers what you've already played across sessions.
- Photos come from Wikipedia thumbnails (needs internet; falls back to emoji or no picture).

## Run locally

```bash
cd ~/gitrepos-personal/family-trivia
python3 -m http.server 8935
```

Open http://localhost:8935.

## Demo mode

Open the site with `?demo` (or use the link at the bottom of the menu) to play one
harmless sample question per type. Demo mode has its own players, scores and played
list, so it never spoils or uses up real questions. The samples live in `demo.js`.

## Adding questions

Questions live in `questions.js` (which also lists the categories) plus
`questions-nature.js`, `questions-world.js`, `questions-culture.js` and
`questions-maps.js`, which add to the same list. The comment at the top of
`questions.js` describes the eight card-based types; `questions-maps.js` describes the
three map types. Every text is `{ en, sv, es }` or a plain string.

Maps use Natural Earth 1:110m country outlines from the `world-atlas` package on
jsDelivr, drawn by `map.js`. They need internet the first time and are then kept on
the device.

## Hosting on GitHub Pages

Push the repo to GitHub, then *Settings → Pages → Deploy from a branch → main / root*.
