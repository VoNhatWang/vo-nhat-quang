# Portfolio

A static personal portfolio built with Astro, TypeScript, Tailwind CSS, and Markdown.

## Local development

Use the Node.js version in `.nvmrc` with npm.

```sh
npm ci
npm run dev
```

Open the URL shown by Astro, including the configured base path.

| Command | Purpose |
| --- | --- |
| `npm run check` | Check Astro and TypeScript files |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

| Path | Contents |
| --- | --- |
| `src/data/` | Profile information and structured content |
| `src/content/` | Markdown articles |
| `src/pages/` | Page routes and section markup |
| `src/components/` | Shared components |
| `src/styles/` | Global styles |
| `public/` | Static files copied to the build output |

## Deployment

Set `site` to the deployment origin and `base` to the path the site is published under in `astro.config.mjs`. For a GitHub Pages project site, set `base` to the repository name with a leading slash.

Select **GitHub Actions** as the publishing source under **Settings → Pages**. The deployment workflow builds and publishes `dist/` when changes are pushed to the configured branch.
