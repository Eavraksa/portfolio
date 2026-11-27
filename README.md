# Eav Raksa – Developer Portfolio

React + Vite + React Router + Framer Motion + Lucide icons, styled with plain CSS.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # preview the build
```

## Where to edit things

| What | File |
| --- | --- |
| Name, text, photo, email / Telegram / Facebook / GitHub links | `src/data/profile.js` |
| Skills (name, level %, icon) | `src/data/skills.js` |
| Projects (title, images, links, details) | `src/data/projects.js` |
| Colours, fonts, spacing | top of `src/index.css` (`:root` variables) |

### Profile photo
Put your photo in the `public/` folder (e.g. `public/profile.jpg`) and set `image: '/profile.jpg'` in `src/data/profile.js`.

### Projects
Each project has its own details page at `/#/projects/<id>`. Clicking a card or its **View Project** button opens it.

You can edit projects two ways:

1. **In code** – edit `src/data/projects.js`. Put screenshots in `public/` and use `image: '/my-shot.png'`, or use any image URL.
2. **In the browser** – open `/#/admin` to add, edit, delete projects and upload screenshots.
   These changes are saved only in *your* browser (localStorage). To make them permanent, click **Copy JSON** and paste the result into `src/data/projects.js` as `export const defaultProjects = [...]`.
   Note: uploaded images are stored as base64 inside the JSON; for the final site it is better to put image files in `public/` and reference them by path.

The `/admin` page is not linked in the navigation and has no password, so it is only a convenience for you while editing, not a secure admin panel.

### Contact form
By default, **Send Message** opens the visitor's email app with the message filled in. To receive messages directly, create a free form at https://formspree.io and paste its URL into `contact.formEndpoint` in `src/data/profile.js`.

## Deploy
`npm run build`, then upload the `dist/` folder to Netlify, Vercel, GitHub Pages, etc. The app uses hash-based routing, so no server configuration is needed.
