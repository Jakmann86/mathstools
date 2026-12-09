# Yak Hat Education

Portfolio and launch page for Yak Hat Education: the Maths Arcade, Maths Starters and the classic Maths Starters.

Plain HTML, no build step.

## Adding things

Everything on the page comes from `projects.js`.

- **New project:** copy a block in `PROJECTS`, change the text and link, and add a screenshot to `img/` (1600 x 900 works well). `layout` picks where it goes: `feature` (big screenshot beside text), `arcade` (the night band) or `archive` (small quiet row at the bottom).
- **New arcade game:** add a line to `GAMES` and a screenshot called `img/game-<folder-name>.jpg`.

Links start with `/` so they work on both `jakmann86.github.io` and `yakhat.com`.

## Brand files

`img/brand/` holds the Yak Hat logos. The plum logo is split into `yakhat-skull.png` and `yakhat-hat.png` (same canvas, stacked) so the hat can drop onto the skull when the page loads. `yakhat-black.png` is in the footer and `yakhat-dark.jpg` (grey on black) signs off the arcade grid. The skyline above the arcade is drawn in code.

## Where things live

| Project | Repo | Path on the site |
|---|---|---|
| Maths Arcade | `mathsgames` | `/mathsgames/` |
| Maths Starters | `maths-starters` | `/maths-starters/` |
| Maths Starters (classic) | `maths_starters` | `/maths_starters/` |

The old Year 7-12 resource pages were removed in the rebuild; they remain in git history.
