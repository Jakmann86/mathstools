// ─────────────────────────────────────────────────────────────
// Everything on the portfolio comes from this file.
//
// PROJECTS  – the big cards at the top. The first one is shown wide.
// GAMES     – one small card per arcade game.
//
// To add a project: copy a block, change the text, drop a screenshot
// into /img (800 x 450 works well) and point `thumb` at it.
//
// Links starting with "/" are relative to the site root, so they work
// at jakmann86.github.io and at yakhat.com without changes.
// ─────────────────────────────────────────────────────────────

window.PROJECTS = [
  {
    id: 'arcade',
    title: 'Maths Arcade',
    desc: 'Games that hide real maths inside shooting galleries, bakeries, skate parks and flight sims. Built for secondary classes, playable in any browser.',
    url: '/mathsgames/',
    thumb: 'img/arcade.jpg',
    status: 'live',
    label: 'Games',
    cta: 'Open the arcade',
    showGameCount: true,
  },
  {
    id: 'starters',
    title: 'Maths Starters',
    desc: 'Four fresh questions for the start of a lesson, sized for the whiteboard. Pick topics, set the difficulty, press space for the answers.',
    url: '/maths-starters/',
    thumb: 'img/starters.jpg',
    status: 'live',
    label: 'Lesson tool',
    cta: 'Open the board',
  },
  {
    id: 'starters-old',
    title: 'Old Maths Starters',
    desc: 'The first version of the starters site, with a scheme-of-work view. Still online, replaced by the new board.',
    url: '/maths_starters/',
    thumb: 'img/starters-old.jpg',
    status: 'legacy',
    label: 'Lesson tool',
    cta: 'Open old version',
  },
  // ── Add new projects below this line ──
  // {
  //   id: 'my-project',
  //   title: 'Project name',
  //   desc: 'One or two sentences.',
  //   url: '/some-repo/',
  //   thumb: 'img/my-project.jpg',
  //   status: 'live',          // 'live' | 'legacy'
  //   label: 'Board game',
  //   cta: 'Open it',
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
