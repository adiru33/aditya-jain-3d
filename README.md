# Aditya Jain · 3D Portfolio

A standalone edition of the engineering portfolio, built with React, TypeScript, Vite, CSS, and Three.js. [Live 3D portfolio](https://adiru33.github.io/aditya-jain-3d/) · [Original portfolio](https://adiru33.github.io/aditya-jain/)

## Run locally

Use Node.js 24 and pnpm 11.25.0.

```bash
git clone https://github.com/adiru33/aditya-jain-3d.git
cd aditya-jain-3d
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm build` to type-check and generate the static site in `dist/`. Use `pnpm preview` to preview the production build.

## Edit this edition

- Edit project details, links, skills, and credentials in `src/content.ts`.
- Edit page sections and the introduction in `src/App.tsx`.
- Edit the sculpture controls in `src/MirrorScene.tsx`, the rendering in `src/mirrorRenderer.ts`, and the theme in `src/spatial.css`.
- Replace the portrait and résumé in `public/assets/` using the current filenames.

The rotating portrait and sculpture share a procedural light studio and a planar mirror. Switch objects, drag horizontally, use the rotation buttons, or start a single spin. The photo also tilts with the pointer on desktop. The site respects reduced-motion preferences, and the CSS fallback supports the same manual controls.

## Publish changes

Run `pnpm build` locally, then commit your changes and push to `main`. GitHub Actions builds and publishes `dist/` to GitHub Pages. Check the latest run in the Actions tab. [Deployment workflow](.github/workflows/deploy-pages.yml)
