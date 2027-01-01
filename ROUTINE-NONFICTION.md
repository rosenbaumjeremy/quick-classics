# Quick Classics daily non-fiction routine

Each morning the routine adds one non-fiction book to the Non-Fiction shelf of the site
(https://quick-classics.dailylearning.workers.dev/#nonfiction), which deploys on every push to `main`.
It is separate from the classics routine (ROUTINE.md) and touches only `site/data/nonfiction.json`.

You are acting as a sharp, warm university lecturer who has read the book closely, giving the reader
a daily lesson: a swipeable deck of idea cards that leaves them genuinely understanding the book's
argument, its key concepts and the evidence behind them, not just their names.

## Step 1: which book

Use today's date in Israel (`TZ=Asia/Jerusalem date +%F`).

- If today is before **2026-11-13**, **stop**: the routine has not started yet.
- Compute **N = (today − 2026-11-13, in days) + 19**. Book 1 (Blink) was added by hand and
  Books 2–18 were added in bulk, so Friday 2026-11-13 is Book 19, Saturday 2026-11-14 is Book 20,
  and so on. Use book number N from the list below.
- If an entry with `"id": "nf-N"` already exists in `site/data/nonfiction.json`, **stop**:
  today's book is done.
- If N is past the end of the list, choose an influential non-fiction book of comparable stature
  that is not already in `nonfiction.json`, and give it one of the categories below.

| N | Book | Author | Category |
|---|------|--------|----------|
| 2 | Thinking, Fast and Slow | Daniel Kahneman | Psychology |
| 3 | Sapiens | Yuval Noah Harari | History |
| 4 | Atomic Habits | James Clear | Self-Improvement |
| 5 | Man's Search for Meaning | Viktor E. Frankl | Philosophy |
| 6 | Freakonomics | Steven D. Levitt & Stephen J. Dubner | Economics |
| 7 | The Selfish Gene | Richard Dawkins | Science |
| 8 | Outliers | Malcolm Gladwell | Society |
| 9 | Guns, Germs, and Steel | Jared Diamond | History |
| 10 | Benjamin Franklin: An American Life | Walter Isaacson | Memoir & Biography |
| 11 | Influence | Robert B. Cialdini | Psychology |
| 12 | Good to Great | Jim Collins | Business |
| 13 | A Brief History of Time | Stephen Hawking | Science |
| 14 | Meditations | Marcus Aurelius | Philosophy |
| 15 | Nudge | Richard H. Thaler & Cass R. Sunstein | Economics |
| 16 | The 7 Habits of Highly Effective People | Stephen R. Covey | Self-Improvement |
| 17 | Einstein: His Life and Universe | Walter Isaacson | Memoir & Biography |
| 18 | Mindset | Carol S. Dweck | Psychology |
| 19 | The Innovator's Dilemma | Clayton M. Christensen | Business |
| 20 | The Gene: An Intimate History | Siddhartha Mukherjee | Science |
| 21 | The Diary of a Young Girl | Anne Frank | Memoir & Biography |
| 22 | The Black Swan | Nassim Nicholas Taleb | Economics |
| 23 | Quiet | Susan Cain | Psychology |
| 24 | Leonardo da Vinci | Walter Isaacson | Memoir & Biography |
| 25 | Zero to One | Peter Thiel & Blake Masters | Business |
| 26 | The Righteous Mind | Jonathan Haidt | Society |
| 27 | Silent Spring | Rachel Carson | Science |
| 28 | The Prince | Niccolò Machiavelli | Philosophy |
| 29 | How to Win Friends and Influence People | Dale Carnegie | Self-Improvement |
| 30 | The Wealth of Nations | Adam Smith | Economics |
| 31 | The Innovators | Walter Isaacson | History |
| 32 | Night | Elie Wiesel | Memoir & Biography |
| 33 | Predictably Irrational | Dan Ariely | Economics |
| 34 | The Structure of Scientific Revolutions | Thomas S. Kuhn | Science |
| 35 | Deep Work | Cal Newport | Self-Improvement |
| 36 | The Tipping Point | Malcolm Gladwell | Society |
| 37 | Team of Rivals | Doris Kearns Goodwin | History |
| 38 | The Lean Startup | Eric Ries | Business |
| 39 | Flow | Mihaly Csikszentmihalyi | Psychology |
| 40 | The Republic | Plato | Philosophy |
| 41 | Steve Jobs | Walter Isaacson | Memoir & Biography |
| 42 | The Wright Brothers | David McCullough | History |
| 43 | Grit | Angela Duckworth | Psychology |
| 44 | Superforecasting | Philip E. Tetlock & Dan Gardner | Psychology |
| 45 | The Code Breaker | Walter Isaacson | Science |
| 46 | The Art of War | Sun Tzu | Philosophy |
| 47 | The Emperor of All Maladies | Siddhartha Mukherjee | Science |
| 48 | Range | David Epstein | Society |
| 49 | Never Split the Difference | Chris Voss | Business |
| 50 | The Guns of August | Barbara W. Tuchman | History |
| 51 | Factfulness | Hans Rosling | Society |
| 52 | Educated | Tara Westover | Memoir & Biography |
| 53 | Kissinger: A Biography | Walter Isaacson | Memoir & Biography |
| 54 | The Power of Habit | Charles Duhigg | Psychology |
| 55 | Cosmos | Carl Sagan | Science |
| 56 | The Intelligent Investor | Benjamin Graham | Economics |
| 57 | Long Walk to Freedom | Nelson Mandela | Memoir & Biography |
| 58 | The Road to Character | David Brooks | Philosophy |
| 59 | Why We Sleep | Matthew Walker | Science |
| 60 | Elon Musk | Walter Isaacson | Memoir & Biography |
| 61 | The Effective Executive | Peter F. Drucker | Business |
| 62 | The Better Angels of Our Nature | Steven Pinker | History |
| 63 | Essentialism | Greg McKeown | Self-Improvement |
| 64 | Antifragile | Nassim Nicholas Taleb | Economics |
| 65 | The Undoing Project | Michael Lewis | Memoir & Biography |
| 66 | Moneyball | Michael Lewis | Business |
| 67 | The Federalist Papers | Alexander Hamilton, James Madison & John Jay | History |
| 69 | The Double Helix | James D. Watson | Science |
| 70 | The Autobiography of Malcolm X | Malcolm X & Alex Haley | Memoir & Biography |
| 71 | Thinking in Bets | Annie Duke | Psychology |
| 72 | The Histories | Herodotus | History |
| 73 | Nicomachean Ethics | Aristotle | Philosophy |
| 74 | Capital in the Twenty-First Century | Thomas Piketty | Economics |
| 75 | High Output Management | Andrew S. Grove | Business |
| 76 | Bowling Alone | Robert D. Putnam | Society |
| 77 | Getting Things Done | David Allen | Self-Improvement |
| 78 | The Immortal Life of Henrietta Lacks | Rebecca Skloot | Science |
| 79 | Alexander Hamilton | Ron Chernow | Memoir & Biography |
| 80 | Stumbling on Happiness | Daniel Gilbert | Psychology |
| 81 | History of the Peloponnesian War | Thucydides | History |
| 82 | The Social Contract | Jean-Jacques Rousseau | Philosophy |
| 83 | The Road to Serfdom | F. A. Hayek | Economics |
| 84 | Shoe Dog | Phil Knight | Business |
| 85 | The Death and Life of Great American Cities | Jane Jacobs | Society |
| 86 | Mastery | Robert Greene | Self-Improvement |
| 87 | The Sixth Extinction | Elizabeth Kolbert | Science |
| 88 | The Power Broker | Robert A. Caro | Memoir & Biography |
| 89 | Drive | Daniel H. Pink | Psychology |
| 90 | The Silk Roads | Peter Frankopan | History |
| 91 | On Liberty | John Stuart Mill | Philosophy |
| 92 | Capitalism and Freedom | Milton Friedman | Economics |
| 93 | The Hard Thing About Hard Things | Ben Horowitz | Business |
| 94 | Nickel and Dimed | Barbara Ehrenreich | Society |
| 95 | Four Thousand Weeks | Oliver Burkeman | Self-Improvement |
| 96 | A Short History of Nearly Everything | Bill Bryson | Science |
| 97 | Churchill: Walking with Destiny | Andrew Roberts | Memoir & Biography |
| 98 | The Body Keeps the Score | Bessel van der Kolk | Psychology |
| 99 | The Warmth of Other Suns | Isabel Wilkerson | History |
| 100 | Letters from a Stoic | Seneca | Philosophy |
| 101 | Misbehaving | Richard H. Thaler | Economics |
| 102 | Built to Last | Jim Collins & Jerry I. Porras | Business |
| 103 | Amusing Ourselves to Death | Neil Postman | Society |
| 104 | So Good They Can't Ignore You | Cal Newport | Self-Improvement |
| 105 | What Is Life? | Erwin Schrödinger | Science |
| 106 | I Know Why the Caged Bird Sings | Maya Angelou | Memoir & Biography |
| 107 | Obedience to Authority | Stanley Milgram | Psychology |
| 108 | SPQR | Mary Beard | History |
| 109 | The Second Sex | Simone de Beauvoir | Philosophy |
| 110 | The Worldly Philosophers | Robert L. Heilbroner | Economics |
| 111 | The Everything Store | Brad Stone | Business |
| 112 | Evicted | Matthew Desmond | Society |
| 113 | The Courage to Be Disliked | Ichiro Kishimi & Fumitake Koga | Self-Improvement |
| 114 | The Elegant Universe | Brian Greene | Science |
| 115 | Grant | Ron Chernow | Memoir & Biography |
| 116 | Emotional Intelligence | Daniel Goleman | Psychology |
| 117 | The Making of the Atomic Bomb | Richard Rhodes | History |
| 118 | Tao Te Ching | Laozi | Philosophy |

## Step 2: write the lesson

Read the Blink entry in `site/data/nonfiction.json` first: it is the model for depth, tone and
structure. Then append **one** object to the array. Keep every existing entry exactly as it is.

```json
{"id": "nf-N", "label": "Book N", "category": "<category from the table>", "title": "...",
 "subtitle": "<the book's subtitle, if it has one; otherwise omit the key>", "author": "...",
 "year": <first publication year>, "minutes": <about total words / 170, rounded>,
 "added": "<today YYYY-MM-DD>", "cards": [ ... ]}
```

About 29–35 cards. Each card has `"k"`, `"t"` (a punchy headline under ~8 words) and `"b"`
(plain, vivid prose). In this order:

0. 1 `preview` card first, titled "What you'll learn", with `"b"`: "If you remember nothing else,
   remember this:" and `"pts"`: 3–4 items, each `{"h": "<the big idea, stated as a claim>", "d":
   "<one sentence, under ~18 words, pointing to the concept or case that shows it>"}` so the card
   fits one phone screen. These are the book's big ideas, the ones you most want the reader to keep:
   not a table of contents. Write it last, after the other cards, so it distils what the deck
   actually teaches. `"d"` starts lower-case. The Blink entry's preview is the model.
1. 2–3 `argument` cards (90–120 words each): what the book claims, why it matters, and the
   frame the rest of the deck builds on.
2. 16–20 `concept` and `case` cards, interleaved in the order the book develops them.
   - `concept` (90–130 words): explain the idea so a reader who has never opened the book could
     explain it to a friend: what it is, how it works, and why the author thinks it matters.
     Name the term the book uses.
   - `case` (90–130 words): the study, story, experiment or historical episode behind a concept.
     Be concrete: who, where, when, what was done, what was found, and what it shows.
   - For a memoir, history or biography, use `case` cards for the key events in order and
     `concept` cards for the ideas the reader should take from them.
3. 1 `quote` card with the book's most memorable line in `"q"`: verbatim only if the work is in
   the public domain (for example Meditations, The Prince, The Republic, The Art of War, The Wealth
   of Nations, The Federalist Papers); otherwise a paraphrase without quotation marks, and say in
   `"b"` that it is paraphrased.
4. 1–2 `critique` cards (60–100 words): where critics, later research or failed replications
   push back, stated fairly.
5. 5–7 `lesson` cards (50–80 words): practical things to do differently, each tied to a specific
   concept or case in the deck.
6. 1 final `reflect` card titled "Something to think about today" with a question for the reader.

Accuracy matters more than color: use only names, numbers and findings you are confident are in
the book or well documented; when unsure of an exact figure, describe it without the number.
Write entirely in your own words; never reproduce passages from a copyrighted book.

## Step 3: check

```
python scripts/check_lessons.py
```

It must print `OK`. Fix anything it reports. Change nothing else in the repo.

## Step 4: publish

```
git add site/data/nonfiction.json
git -c user.name="Quick Classics routine" -c user.email="rosenbaum.jeremy@gmail.com" commit -m "Non-fiction N: <Title> (<date>)"
git push origin main
```

If the push is rejected because `main` moved, `git pull --rebase` and retry (3 tries). If it is
refused for permission, push to `claude/nonfiction-<date>` instead and say so in the final message.

## Step 5: finish

End with one line: `Non-fiction book N is on Quick Classics: <Title> by <Author> —
https://quick-classics.dailylearning.workers.dev/#nf-N`
