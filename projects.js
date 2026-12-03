// ─────────────────────────────────────────────────────────────
// Everything on the portfolio comes from this file.
//
// PROJECTS  – one entry per project. Every project appears in the list.
//             If it has a `scene` block it also gets a building in the
//             picture at the top (x/w/h are in scene pixels, the scene is
//             320 x 144, the street is at y = 124).
// GAMES     – the cartridge list for the arcade.
//
// Links starting with "/" are relative to the site root, so they work
// at jakmann86.github.io and at yakhat.com without changes.
// ─────────────────────────────────────────────────────────────

window.PROJECTS = [
  {
    id: 'arcade',
    title: 'Maths Arcade',
    desc: 'Games that hide real maths inside shooting galleries, bakeries, skate parks and flight sims.',
    url: '/mathsgames/',
    status: 'live',
    accent: '#ff2e88',
    motif: 'arcade',
    showGameCount: true,
    scene: { x: 108, w: 110, h: 98, signH: 30, sign: ['MATHS', 'ARCADE'], fs: 3.7 },
  },
  {
    id: 'starters',
    title: 'Maths Starters',
    desc: 'Four fresh questions for the start of a lesson, sized for the whiteboard. Space reveals the answers.',
    url: '/maths-starters/',
    status: 'live',
    accent: '#19f1ff',
    motif: 'starters',
    scene: { x: 14, w: 80, h: 76, signH: 25, sign: ['MATHS', 'STARTERS'], fs: 2.65 },
  },
  {
    id: 'starters-old',
    title: 'Old Maths Starters',
    desc: 'The first version of the starters site. Still online, replaced by the new board.',
    url: '/maths_starters/',
    status: 'legacy',
    accent: '#ffb000',
    motif: 'classic',
    scene: { x: 236, w: 72, h: 66, signH: 25, sign: ['OLD', 'STARTERS'], fs: 2.35 },
  },
  // ── Add new projects below this line ──
  // {
  //   id: 'my-project',
  //   title: 'Project name',
  //   desc: 'One sentence.',
  //   url: '/some-repo/',
  //   status: 'live',          // 'live' | 'legacy'
  //   accent: '#39ff88',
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

// Where the arcade lives (used to build each game's link).
window.ARCADE_BASE = '/mathsgames/';
