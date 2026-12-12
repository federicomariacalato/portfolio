# Portfolio

My personal portfolio site: a single page in Italian for recruiters, with who I am, the projects I built and how to reach me.

Built to practise a small, fast, accessible front end with a strong visual identity: a dark "poster" look, big Anton type and monospace details.

**Live demo:** coming soon.

> Work in progress: all the sections are in place; SEO, final polish and publishing are still to come.

## Features

- **One page, anchored sections:** the navigation scrolls smoothly to projects, timeline and contacts with plain CSS (`scroll-behavior` and `scroll-margin-top`), no JavaScript.
- **Projects with a live preview:** on a wide screen with a mouse, the screenshot of a project follows the cursor and tilts with its speed; on touch screens, narrow screens and with reduced motion the screenshots sit under each project. Keyboard focus shows the preview next to the row, and Escape closes it.
- **Timeline as a git log:** study and work history written as commits, newest first, as a real ordered list with machine-readable dates.
- **Contacts:** a big "Scrivimi" email link, the address in plain text for visitors without a mail app, LinkedIn, GitHub and the CV as a PDF download.
- **Reduced motion respected:** smooth scrolling and transitions turn off when the visitor asks the system for reduced motion.
- **Mobile first:** designed from 375px up; on small screens the navigation wraps onto two lines instead of overflowing.
- **Self-hosted fonts:** Anton, Inter and JetBrains Mono come from Fontsource and are served with the site, so there are no requests to third-party font servers.
- **Accessible navigation:** decorative markers are hidden from screen readers and keyboard focus is clearly visible.

## Tech stack

- React 19 and TypeScript for the interface
- Vite for the dev server and the build
- Tailwind CSS v4 for styling, with the theme colours and fonts as tokens in `src/index.css`
- Fontsource for the fonts
- Motion for the cursor preview, loaded only on devices that show it
- Vitest and Testing Library for the tests
- ESLint for linting
- Vercel for hosting

## Getting started

```bash
npm install
npm run dev
```

Requires Node 22.12 or later (Vitest 5 does not run on Node 20). No environment variables are needed.

```bash
npm run test
npm run lint
npm run build
```

## Decisions and trade-offs

- **Vite and React instead of a static site generator.** It is the stack I use every day. A single page does not need routing, and the meta tags live in `index.html`; the cost is that the content is rendered by JavaScript.
- **ESLint instead of oxlint.** The current Vite template ships oxlint, but I standardised on ESLint across my projects. `typescript-eslint` needs the JavaScript API of TypeScript, so TypeScript is pinned to 6.x.
- **Motion only where it pays off.** The preview needs springs and velocity, so it uses Motion, split into its own chunk that phones never download. Everything else is plain CSS.
- **CSS for scrolling, not a library.** Smooth scrolling to anchors needs two CSS properties and a media query, so there is no extra JavaScript to ship.

## Project structure

```text
src/
├─ components/   one component per file (Nav, Hero, Lavori, …)
├─ data/         static content (navigation, projects, stack, timeline, contacts)
├─ test/         test setup
├─ App.tsx       the page and its sections
├─ assets/       project screenshots in WebP
├─ hooks/        intro phase, media queries
├─ lib/          pure logic, with tests next to it
├─ fonts.ts      font imports
└─ index.css     Tailwind and theme tokens
public/          files served as they are (favicon, CV)
```

## Credits

Technology logos from [Simple Icons](https://simpleicons.org) (CC0 1.0). Git logo by Jason Long, licensed under CC BY 3.0. JavaScript logo licensed under MIT. All logos are trademarks of their respective owners, used only to name the technologies.
