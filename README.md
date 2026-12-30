# Quick Classics

Great books, one swipeable idea at a time. A static site: `site/` is the finished output,
deployed by Cloudflare Workers Builds on every push to `main` (see `wrangler.jsonc`).

## Adding a book

Append an entry to `site/data/lessons.json` (the library lists books A–Z by title, ignoring a leading "The", "A" or "An"):

```json
{ "id": "day-2", "label": "Day 2", "title": "…", "author": "…", "year": 1900, "minutes": 7,
  "added": "YYYY-MM-DD", "cards": [ { "k": "story", "t": "Card title", "b": "Card body" } ] }
```

Every deck opens with a `preview` card ("What you'll learn"): `"b"` is a one-line lead-in and
`"pts"` is 3–5 `{"h": big idea, "d": where the book shows it}` items: the book's big ideas, not an outline. Other card kinds (`k`): `story`, `character`, `theme`, `lesson`, `reflect`, and `quote` (adds `"q"`, the quoted line).

## Adding a non-fiction book

Non-fiction has its own shelf (`#nonfiction`) and file, `site/data/nonfiction.json`, so the daily
classics routine never touches it. Entries add a `category` (shown on the tile and used for the
shelf's Type filter; any new category gets its own filter button automatically) and an optional `subtitle`:

```json
{ "id": "blink", "label": "Book 1", "category": "Psychology", "title": "Blink",
  "subtitle": "The Power of Thinking Without Thinking", "author": "…", "year": 2005, "minutes": 18,
  "added": "YYYY-MM-DD", "cards": [ { "k": "concept", "t": "Card title", "b": "Card body" } ] }
```

Card kinds, in this order: one `preview`, 2–3 `argument` (the book's thesis), then `concept` (key ideas) and
`case` (the studies and stories behind them) interleaved in the book's order, one `quote`
(paraphrased unless the book is public domain), 1–2 `critique` (where the evidence is disputed),
4–8 `lesson`, and a final `reflect`. Argument, concept and case cards run 90–130 words so the
reader understands each idea, not just its name; lessons and critiques 50–100.

## Buffett's Letters

A third shelf (`#buffett`), `site/data/buffett.json`: Warren Buffett's shareholder letters, 1977–2024, as
decks by era plus a stories deck and a themes deck. Not part of any daily routine. Entries use the
non-fiction fields plus `span` (shown instead of the year, e.g. "1977–1984"). A card's `b` may be a list of
strings (shown as bullets), and cards may add `src` (link to the original letter) and `sub` (a small line
under the title). Kinds: `preview`, `lesson` (one per letter year, with the year's line in `q`), `story`,
`theme`, `reflect`.

`python scripts/check_lessons.py` checks all three shelves; ids must be unique across them.

## Read aloud

The reader's **Listen** button reads the current card with the device's own speech voices (no outside
service), highlights the part being read and moves on to the next card until the deck ends; the speed
chip (0.8×–1.7×) is remembered on the device. All of it is in `site/app.js` under "Read aloud".

## Run locally

```
python -m http.server 8150 --directory site
```
