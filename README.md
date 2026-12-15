# Twinlight Atelier — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jacky01234567890/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jacky01234567890/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A complete, original spot-the-difference game that runs offline in desktop
Chrome: open `game/index.html` and play — no build step, no network requests,
no libraries, no image or audio files. Every picture is painted procedurally
on a canvas and every sound is synthesised with WebAudio.

Six pairs of storybook pictures hang in the atelier — a lantern harbour at
dusk, a corner bakery, an alpine picnic, a night market, a glass greenhouse
and a snowy village square. One picture of each pair is lying: 7 to 10
details have quietly changed. Find them all before the light runs out.

## How to play

- **Spot it** — click a difference on *either* picture. Found differences are
  ringed in green on both panels, with a sparkle burst, a chime that climbs
  the pentatonic scale, and a line telling you what changed ("The bakery cat
  lost its bow"). The counter always shows how many remain.
- **Combos** — find differences in quick succession to build a combo worth
  +25 points per step on top of the base 100.
- **Mistakes cost** — a wrong click marks a red ✗, shakes the frame, and
  costs 25 points and 3 seconds.
- **Hints** — three per picture (**H** or the Hint button): a golden glimmer
  pulses on one unfound difference in both panels, for −50 points.
- **The clock** — each picture has its own timer and time bar; finishing
  early converts spare seconds into bonus points. Run out and the missing
  differences are revealed in pink so you can learn the picture.
- **Stars & progress** — up to 3 stars per picture (flawless, hint-free,
  speedy play earns all three), levels unlock in order, and stars and best
  score persist in `localStorage`.
- **Keyboard** — arrow keys move a golden reticle, **Tab** switches panel,
  **Enter** picks, **P** pauses, **R** restarts, **F** toggles fullscreen
  (handy for the smallest details), **M** mutes.

## The six pictures

| # | Picture | Differences | Clock |
| --- | --- | --- | --- |
| 1 | Lantern Harbor | 7 | 2:30 |
| 2 | The Corner Bakery | 8 | 2:30 |
| 3 | Alpine Meadow Picnic | 8 | 2:45 |
| 4 | Lantern Night Market | 9 | 3:00 |
| 5 | The Glass Greenhouse | 9 | 3:00 |
| 6 | Snowy Village Square | 10 | 3:15 |

The changes are the classic kinds, mixed so no single trick works: things
vanishing (a dock lantern, a black sheep, a steamer basket), colours
swapping (sails, scarves, jam), things appearing (a butterfly, a paper
umbrella, a little dog), and small betrayals of detail (a clock's hands, a
cat's bow, a snowman's scarf, a sun wearing sunglasses).

## Source layout (`game/js/`)

| File | Role |
| --- | --- |
| `art.js` | Procedural drawing helpers: gradients, lanterns, trees, people, cats, seeded scatter |
| `scenes-a.js` | Pictures 1–3 (harbour, bakery, meadow) with their difference definitions |
| `scenes-b.js` | Pictures 4–6 (night market, greenhouse, snow village) |
| `audio.js` | Synthesised chimes, thuds, fanfares and ambient plucks |
| `game.js` | Engine: menu, twin panels, markers, timer, hints, combos, particles, keyboard cursor |

Each scene's `draw(c, d)` paints the original when `d` is empty and the twin
when `d` holds every difference index, so the two panels can never drift
apart except exactly where a difference is defined.

Screenshot staging for the entry images:
`game/index.html?shot=cover|bakery|market|snow|menu|win` composes
deterministic mid-game scenes; normal play is unaffected.

## Licence

MIT — see `LICENSE`.
