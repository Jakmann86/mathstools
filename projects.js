// ─────────────────────────────────────────────────────────────
// Everything on the portfolio comes from this file.
//
// PROJECTS  – each one is a big screenshot with text beside it. They
//             alternate left and right down the page.
//             `theme: 'night'` puts a project on the black band.
// BOOKS     – the Yak Hat Publishing books on Amazon.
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
    title: 'Maths Starters',
    desc: 'Four fresh questions for the start of a lesson, sized for the whiteboard. Pick the topics, set the difficulty, then press space to show the answers.',
    url: '/maths-starters/',
    thumb: 'img/starters.jpg',
    cta: 'Open Maths Starters',
  },
  {
    id: 'arcade',
    theme: 'night',
    title: 'Maths Arcade',
    desc: 'Games that hide real maths inside shooting galleries, bakeries, skate parks and flight sims. Thirteen games, one topic each.',
    url: '/mathsgames/',
    thumb: 'img/arcade.jpg',
    cta: 'Open the arcade',
  },
  {
    id: 'starters-old',
    title: 'Old Maths Starters',
    desc: 'The first version of the starters site, with a scheme-of-work view. It still works and has been replaced by the new board.',
    url: '/maths_starters/',
    thumb: 'img/starters-old.jpg',
    cta: 'Open Old Maths Starters',
  },
  // ── Add new projects below this line ──
  // {
  //   id: 'my-project',
  //   title: 'Project name',
  //   desc: 'One or two sentences.',
  //   url: '/some-repo/',
  //   thumb: 'img/my-project.jpg',
  //   cta: 'Open Project name',
  // },
];

// Books from Yak Hat Publishing. Add `title`, `note` (one line) and
// `cover` (e.g. 'img/books/my-book.jpg') when you have them.
window.BOOKS = [
  { title: 'Maths Crosswords', note: 'By Malcolm Finney.', url: 'https://www.amazon.com/dp/B0HTS86V6F' },
  { title: 'The Effective Happy Teacher', note: 'By Malcolm Finney.', url: 'https://www.amazon.com/dp/1739122844' },
];
