// ─────────────────────────────────────────────────────────────
// Everything on the portfolio comes from this file.
// To add a project: copy one block in PROJECTS, change the text, save.
// To add a game to the arcade strip: add a line to GAMES.
//
// Links starting with "/" are relative to the site root, so they work
// at jakmann86.github.io and at yakhat.com without changes.
// ─────────────────────────────────────────────────────────────

window.PROJECTS = [
  {
    id: 'arcade',
    kind: 'Games',
    title: 'Maths Arcade',
    blurb:
      'Games that hide real maths inside things worth playing: shooting galleries, bakeries, skate parks and flight sims.',
    url: '/mathsgames/',
    cta: 'Enter the arcade',
    status: 'live',
    accent: '#ffd84d',
    motif: 'arcade',
  },
  {
    id: 'starters',
    kind: 'Lesson tool',
    title: 'Maths Starters',
    blurb:
      'Four fresh questions for the start of a lesson, sized for the whiteboard. Pick topics, set the difficulty, press space for answers.',
    url: '/maths-starters/',
    cta: 'Open the board',
    status: 'live',
    accent: '#00c4a0',
    motif: 'starters',
  },
  {
    id: 'starters-classic',
    kind: 'Lesson tool',
    title: 'Maths Starters (classic)',
    blurb:
      'The first version of the starters site. Still online, now replaced by the new board.',
    url: '/maths_starters/',
    cta: 'Open classic version',
    status: 'legacy',
    accent: '#c97aff',
    motif: 'classic',
  },
  // ── Add new projects below this line ──
  // {
  //   id: 'my-project',
  //   kind: 'Board game',
  //   title: 'Project name',
  //   blurb: 'One or two sentences.',
  //   url: '/some-repo/',
  //   cta: 'Open it',
  //   status: 'live',          // 'live' | 'legacy' | 'soon'
  //   accent: '#ff8c42',
  //   motif: 'soon',
  // },
];

window.GAMES = [
  { sym: '⚡', name: 'Transform',            topic: 'Transformations',       dir: 'transform-game' },
  { sym: '✦', name: 'Divisibility Connect', topic: 'Divisibility rules',    dir: 'divisibility-connect' },
  { sym: '♠', name: 'Target Zero',          topic: 'Integer addition',      dir: 'target-zero' },
  { sym: '☢', name: 'Meltdown',             topic: 'Powers and indices',    dir: 'meltdown' },
  { sym: '✧', name: 'Number Blaster',       topic: 'Number properties',     dir: 'number-blaster' },
  { sym: '▧', name: 'Fractis',              topic: 'Adding fractions',      dir: 'fractis' },
  { sym: '★', name: "John's Paint Shop",    topic: 'Ratio and proportion',  dir: 'johns-paint-shop' },
  { sym: '✶', name: 'Quickdraw',            topic: 'Factors, multiples, ratio', dir: 'quickdraw' },
  { sym: '♥', name: "Bessie's Bakery",      topic: 'Scaling recipes',       dir: 'bessies-bakery' },
  { sym: '☀', name: 'Functifornia Games',   topic: 'Functions',             dir: 'functifornia' },
  { sym: '✎', name: 'Maths Hangman',        topic: 'Maths vocabulary',      dir: 'hangman' },
  { sym: '✈', name: 'Flyer²',               topic: 'Area of shapes',        dir: 'flyer-squared' },
  { sym: '◎', name: 'mx + Cannon',          topic: 'Straight-line graphs',  dir: 'mx-plus-cannon' },
];

// Where the arcade lives (used to build each game's link).
window.ARCADE_BASE = '/mathsgames/';
