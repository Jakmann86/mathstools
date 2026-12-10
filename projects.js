// ─────────────────────────────────────────────────────────────
// Everything on the portfolio comes from this file.
//
// PROJECTS  – each one is a big screenshot with text beside it. They
//             alternate left and right down the page.
// BOOKS     – the Yak Hat Publishing books.
// WRITING   – link to the Medium page.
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
    title: 'Hexagon Maths',
    desc: 'Fresh, generated questions for the whiteboard, from starters to exit tickets and independent practice. Pick the topics, set the difficulty, reveal the answers, or print a sheet.',
    url: 'https://jakmann86.github.io/maths-starters/',
    thumb: 'img/starters.jpg',
    cta: 'Open Hexagon Maths',
  },
  {
    id: 'arcade',
    theme: 'night',
    title: 'Maths Arcade',
    desc: 'Games that hide real maths inside shooting galleries, bakeries, skate parks and flight sims. Each game covers one topic.',
    url: 'https://jakmann86.github.io/mathsgames/',
    thumb: 'img/arcade.jpg',
    cta: 'Open the arcade',
  },
  {
    id: 'starters-old',
    title: 'Old Maths Starters',
    desc: 'The first version of the starters site, with a scheme-of-work view. It still works and has been replaced by the new board.',
    url: 'https://jakmann86.github.io/maths_starters/',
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

// Books from Yak Hat Publishing, shown as plain titles for now.
// `cover` is optional (e.g. 'img/books/name.jpg'). Add a `url` to make a title a link.
window.BOOKS = [
  { title: 'Maths Crosswords', note: '40 word and number puzzles for ages 11 to 14, with full answers. By Malcolm Finney.', cover: 'img/books/maths-crosswords.jpg', url: 'https://www.amazon.com/dp/B0HTS86V6F', id: 'crosswords' },
  { title: 'The Effective Happy Teacher', note: 'A step-by-step guide to a positive classroom, a manageable workload and lessons that stick. By Malcolm Finney.', cover: 'img/books/effective-happy-teacher.jpg', url: 'https://www.amazon.com/dp/1739122844', id: 'happy-teacher' },
];

window.WRITING = { label: 'Medium', url: 'https://medium.com/@yakhat86' };
