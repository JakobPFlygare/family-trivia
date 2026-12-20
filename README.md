# Christmas Trivia

A pass-the-iPad trivia game for the holidays. The device shows the question, everyone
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
cd ~/gitrepos-personal/christmas-trivia
python3 -m http.server 8935
```

Open http://localhost:8935.

## Demo mode

Open the site with `?demo` (or use the link at the bottom of the menu) to play one
harmless sample question per type. Demo mode has its own players, scores and played
list, so it never spoils or uses up real questions. The samples live in `demo.js`.

## Adding questions

Edit `questions.js`. The comment at the top describes the four question types
(`order`, `group`, `odd`, `estimate`) and their fields.

## Hosting on GitHub Pages

Push the repo to GitHub, then *Settings → Pages → Deploy from a branch → main / root*.
