# Jackson Dalla Porta Alves - website

Source code of my personal website at https://jacksondallaporta.com: a single page built with React, TypeScript, Tailwind CSS and Vite, with the text in `src/content/profile.ts`.

## Run locally

With Node.js 24 (see `.nvmrc`), run `npm install`, then `npm run dev`.

## Build and preview

`npm run build` type-checks the code and writes the static site to `dist/`. `npm run preview` serves that build locally.

## Publishing

Every push to `main` runs `.github/workflows/pages.yml`, which lints, builds and publishes `dist/` to GitHub Pages. Pull requests are checked by `.github/workflows/ci.yml`.
