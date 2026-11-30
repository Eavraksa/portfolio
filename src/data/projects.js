// ✏️  Your projects live here. Edit, replace or add objects to this array.
// (You can also use the built-in editor at /#/admin — see README.)
//
// Fields:
//   id          unique slug, used in the URL (/#/projects/<id>)
//   title       project name
//   short       one-line description shown on the card
//   description long description shown on the details page
//   tech        array of technologies
//   image       screenshot URL or '/my-image.png' from /public ('' = gradient placeholder)
//   gradient    CSS gradient used when there is no image
//   liveUrl     link for the live site ('' or '#' hides the Live Demo button)
//   githubUrl   GitHub repository link ('' hides the GitHub button)
//   features    bullet list on the details page
//   role, year, status   small meta info on the details page
//   gallery     optional extra screenshots (array of URLs)

export const defaultProjects = [
  {
    id: 'block-paradise',
    title: 'Block Paradise – Building Blocks & Blind Boxes',
    short: 'An online shop for building block sets and blind boxes.',
    description:
      'Block Paradise is a website for browsing and buying building block sets and blind boxes. It is designed to be easy to use on phones and desktops and is deployed live on Vercel.',
    tech: ['Web Development', 'Responsive Design', 'Vercel'],
    image: '',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 60%, #38bdf8 100%)',
    liveUrl: 'https://blockparadise.vercel.app/',
    githubUrl: '',
    features: [
      'Building block sets and blind boxes catalog',
      'Responsive layout for mobile and desktop',
      'Deployed live on Vercel',
    ],
    role: 'Developer',
    year: '2026',
    status: 'Live',
    gallery: [],
  },
  {
    id: 'caffee-coffee-house',
    title: 'Caffee – Coffee House Website',
    short: 'A website for a neighborhood coffee house: small-batch beans, honest food, and a warm brand feel.',
    description:
      'Caffee is a website for a neighborhood coffee house with the tagline "Coffee, Slower". It presents the shop\'s small-batch coffee and food in a warm, simple design that works on phones and desktops.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    image: '',
    gradient: 'linear-gradient(135deg, #78350f 0%, #b45309 55%, #2563eb 140%)',
    liveUrl: 'https://eavraksa12.github.io/coffee/',
    githubUrl: 'https://github.com/eavraksa12/coffee',
    features: [
      'Clean brand-focused landing page',
      'Responsive layout for mobile and desktop',
      'Hosted live on GitHub Pages',
    ],
    role: 'Designer & developer',
    year: '2026',
    status: 'Live',
    gallery: [],
  },
    {
    id: 'bookcam',
    title: 'BookCam – Online Bookstore',
    short: 'An online bookstore for browsing and buying books.',
    description:
      'BookCam is an online bookstore website where visitors can browse books and shop online. It is built to be easy to use on both phones and desktops and is deployed live on Vercel.',
    tech: ['Web Development', 'Responsive Design', 'Vercel'],
    image: '',
    gradient: 'linear-gradient(135deg, #1d4ed8 0%, #0ea5e9 100%)',
    liveUrl: 'https://book-cam.vercel.app/',
    githubUrl: '',
    features: [
      'Browse books online',
      'Responsive layout for mobile and desktop',
      'Deployed live on Vercel',
    ],
    role: 'Developer',
    year: '2026',
    status: 'Live',
    gallery: [],
  },
]
