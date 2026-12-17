# Jackson Dalla Porta Alves - website

Source code of my personal website at https://jacksondallaporta.com: a single page in English (`/`) and Brazilian Portuguese (`/pt/`), built with React, TypeScript and Vite.

React only runs at build time. A small plugin in `vite.config.ts` renders `src/render.ts` into each HTML file (`index.html` for English, `pt/index.html` for Portuguese), so the published site is plain HTML and CSS. The only JavaScript is `src/analytics.ts`, which runs the cookie banner.

- Text: `src/content/en.ts` and `src/content/pt.ts`, with links and other details shared by both languages in `src/content/shared.ts`.
- Page title, description and other metadata: the `<head>` of each HTML file.
- Styles: `src/index.css`, on top of Tailwind CSS's preflight reset.
- Images: the portrait is in `public/images/` so its address stays fixed; the MediaCity photo is in `src/assets/`.

## Google Analytics

Set the measurement ID (`G-…`) in `analytics.measurementId` in `src/content/shared.ts`. While it is empty, the page shows no cookie banner and loads nothing from Google.

The visitor's choice is kept for about six months in an `analytics_consent` cookie (`granted` or `denied`) set on `jacksondallaporta.com`, which every subdomain can read. To track a subdomain, use the same measurement ID and read that cookie before loading Google's script, so visitors aren't asked twice.

## Run locally

With Node.js 24 (see `.nvmrc`), run `npm install`, then `npm run dev`. The page reloads when you change a file in `src/`.

## Build and preview

`npm run build` type-checks the code and writes the static site to `dist/`. `npm run preview` serves that build locally.

## Publishing

Every push to `main` runs `.github/workflows/pages.yml`, which lints, builds and publishes `dist/` to GitHub Pages. Pull requests are checked by `.github/workflows/ci.yml`.

## Credits

Fonts: Instrument Sans and Instrument Serif, under the SIL Open Font License. Photo of MediaCity, Salford: RussellHarryLee, CC BY-SA 2.0, via Wikimedia Commons.
