// ─────────────────────────────────────────────────────────────
// Everything on the portfolio comes from this file.
//
// PROJECTS  – one entry per project. `layout` decides where it goes:
//     'feature'  big screenshot with text beside it (top of the page)
//     'arcade'   the night band with all the arcade games
//     'archive'  small quiet row at the bottom (older versions)
//   Anything else is shown as a small row, same as 'archive'.
// GAMES     – the arcade games shown in the night band.
//
// To add a project: copy a block, change the text, drop a screenshot
// into /img (1600 x 900 works well) and point `thumb` at it.
//
// Links starting with "/" are relative to the site root, so they work
// at jakmann86.github.io and at yakhat.com without changes.
// ─────────────────────────────────────────────────────────────

window.PROJECTS = [
  {
    id: 'starters',
    layout: 'feature',
    title: 'Maths Starters',
    desc: 'Four fresh questions for the start of a lesson, sized for the whiteboard. Pick the topics, set the difficulty, then press space to show the answers.',
    url: '/maths-starters/',
    thumb: 'img/starters.jpg',
    cta: 'Open Maths Starters',
  },
  {
    id: 'arcade',
    layout: 'arcade',
    title: 'Maths Arcade',
    desc: 'Games that hide real maths inside shooting galleries, bakeries, skate parks and flight sims. Each one covers a single topic.',
    url: '/mathsgames/',
    cta: 'Open the arcade',
  },
  {
    id: 'starters-old',
    layout: 'archive',
    title: 'Old Maths Starters',
    desc: 'The first version of the starters site, with a scheme-of-work view. It still works and has been replaced by the new board.',
    url: '/maths_starters/',
    thumb: 'img/starters-old.jpg',
    cta: 'Open the old version',
  },
  // ── Add new projects below this line ──
  // {
  //   id: 'my-project',
  //   layout: 'feature',
  //   title: 'Project name',
  //   desc: 'One or two sentences.',
  //   url: '/some-repo/',
  //   thumb: 'img/my-project.jpg',
  //   cta: 'Open Project name',
  // },
];

window.GAMES = [
  { name: 'Transform',            topic: 'Transformations',           dir: 'transform-game' },
  { name: 'Divisibility Connect', topic: 'Divisibility rules',        dir: 'divisibility-connect' },
  { name: 'Target Zero',          topic: 'Integer addition',          dir: 'target-zero' },
  { name: 'Meltdown',             topic: 'Powers and indices',        dir: 'meltdown' },
  { name: 'Number Blaster',       topic: 'Number properties',         dir: 'number-blaster' },
  { name: 'Fractis',              topic: 'Adding fractions',          dir: 'fractis' },
  { name: "John's Paint Shop",    topic: 'Ratio and proportion',      dir: 'johns-paint-shop' },
  { name: 'Quickdraw',            topic: 'Factors, multiples, ratio', dir: 'quickdraw' },
  { name: "Bessie's Bakery",      topic: 'Scaling recipes',           dir: 'bessies-bakery' },
  { name: 'Functifornia Games',   topic: 'Functions',                 dir: 'functifornia' },
  { name: 'Maths Hangman',        topic: 'Maths vocabulary',          dir: 'hangman' },
  { name: 'Flyer²',               topic: 'Area of shapes',            dir: 'flyer-squared' },
  { name: 'mx + Cannon',          topic: 'Straight-line graphs',      dir: 'mx-plus-cannon' },
];

// Where the arcade lives. A game's link is BASE + dir + '/',
// and its thumbnail is img/game-<dir>.jpg.
window.ARCADE_BASE = '/mathsgames/';
