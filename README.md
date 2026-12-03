# Yak Hat Education

Portfolio and launch page for Yak Hat Education: the Maths Arcade, Maths Starters and the classic Maths Starters.

Plain HTML, no build step.

## Adding things

Everything on the page comes from `projects.js`.

- **New project:** copy a block in `PROJECTS`, change the text and link, and add a screenshot to `img/` (800 x 450 works well). The first project is shown wide.
- **New arcade game:** add a line to `GAMES` and a screenshot called `img/game-<folder-name>.jpg`.

Links start with `/` so they work on both `jakmann86.github.io` and `yakhat.com`.

The skyline banner is drawn in code (`index.html`), so there is no image to replace.

## Where things live

| Project | Repo | Path on the site |
|---|---|---|
| Maths Arcade | `mathsgames` | `/mathsgames/` |
| Maths Starters | `maths-starters` | `/maths-starters/` |
| Maths Starters (classic) | `maths_starters` | `/maths_starters/` |

The old Year 7-12 resource pages were removed in the rebuild; they remain in git history.
