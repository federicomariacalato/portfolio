# Portfolio

My personal portfolio site: a single page in Italian for recruiters, with who I am, the projects I built and how to reach me.

Built to practise a small, fast, accessible front end with a strong visual identity: a dark "poster" look, big Anton type and monospace details.

**Live demo:** coming soon.

> Work in progress: the layout, theme and navigation are in place; the hero, stack bar, projects, timeline and contacts are being added section by section.

## Features

- **One page, anchored sections:** the navigation scrolls smoothly to projects, timeline and contacts with plain CSS (`scroll-behavior` and `scroll-margin-top`), no JavaScript.
- **Reduced motion respected:** smooth scrolling and transitions turn off when the visitor asks the system for reduced motion.
- **Mobile first:** designed from 375px up; on small screens the navigation wraps onto two lines instead of overflowing.
- **Self-hosted fonts:** Anton, Inter and JetBrains Mono come from Fontsource and are served with the site, so there are no requests to third-party font servers.
- **Accessible navigation:** decorative markers are hidden from screen readers and keyboard focus is clearly visible.

## Tech stack

- React 19 and TypeScript for the interface
- Vite for the dev server and the build
- Tailwind CSS v4 for styling, with the theme colours and fonts as tokens in `src/index.css`
- Fontsource for the fonts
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
- **CSS for scrolling, not a library.** Smooth scrolling to anchors needs two CSS properties and a media query, so there is no extra JavaScript to ship.

## Project structure

```text
src/
├─ components/   one component per file (Nav, Footer, …)
├─ data/         static content (navigation, later projects, stack, timeline)
├─ test/         test setup
├─ App.tsx       the page and its sections
├─ fonts.ts      font imports
└─ index.css     Tailwind and theme tokens
```

## Credits

Technology logos from [Simple Icons](https://simpleicons.org) (CC0 1.0). Git logo by Jason Long, licensed under CC BY 3.0. JavaScript logo licensed under MIT. All logos are trademarks of their respective owners, used only to name the technologies.
