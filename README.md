# Yak Hat Education

Portfolio and launch page for Yak Hat Education: the Maths Arcade, Maths Starters and the classic Maths Starters.

Plain HTML, no build step.

## Adding things

Everything on the page comes from `projects.js`.

- **New project:** copy a block in `PROJECTS`, change the text and link, and add a screenshot to `img/` (1600 x 900 works well). Projects alternate left and right down the page. `theme: 'night'` puts one on the black band.
- **Books:** edit `BOOKS`. Add `title`, `note` (one line) and `cover` (for example `img/books/my-book.jpg`) to each entry.

Links start with `/` so they work on both `jakmann86.github.io` and `yakhat.com`.

## Brand files

`img/brand/` holds the Yak Hat logos. The plum logo is split into `yakhat-skull.png` and `yakhat-hat.png` (same canvas, stacked) so the hat can drop onto the skull when the page loads. `yakhat-black.png` is in the footer and `yakhat-dark.jpg` (grey on black) signs off the arcade grid.

## Where things live

| Project | Repo | Path on the site |
|---|---|---|
| Maths Arcade | `mathsgames` | `/mathsgames/` |
| Maths Starters | `maths-starters` | `/maths-starters/` |
| Maths Starters (classic) | `maths_starters` | `/maths_starters/` |

The old Year 7-12 resource pages were removed in the rebuild; they remain in git history.
