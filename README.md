# Jakmann's Maths Projects

Portfolio and launch page for my maths projects: the Maths Arcade, Maths Starters and the classic Maths Starters.

Plain HTML, no build step.

## Adding things

Everything on the page comes from `projects.js`.

- **New project:** copy a block in `PROJECTS`, change the text and link, save. It appears in the project list.
- **Give it a building:** add a `scene` block (`x`, `w`, `h` in scene pixels; the scene is 320 x 144 and the street is at y = 124). Free gaps on the street are roughly x 94-108 and 218-236, so a fourth building needs the others nudged.
- **New arcade game:** add a line to `GAMES`.

Links start with `/` so they work on both `jakmann86.github.io` and `yakhat.com`.

The street scene is drawn in code (`index.html`), not an image, so there is nothing to export or replace.

## Where things live

| Project | Repo | Path on the site |
|---|---|---|
| Maths Arcade | `mathsgames` | `/mathsgames/` |
| Maths Starters | `maths-starters` | `/maths-starters/` |
| Maths Starters (classic) | `maths_starters` | `/maths_starters/` |

The old Year 7-12 resource pages were removed in the rebuild; they remain in git history.
