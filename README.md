# Data analysis portfolio

Source of my portfolio site: eight data analysis projects in SQL Server, Power BI and Python. Every project starts from a business question, reports the number it produced, and says what that number does not prove.

Live site: https://moamenesam.github.io/data-portfolio/

## Stack

Vite 5, React 18, TypeScript, Tailwind CSS 3, framer-motion. The charts are hand-built SVG components, no chart library.

## Run it locally

```
npm install
npm run dev
```

## Build

```
npm run build
```

The build writes to `dist/`. GitHub Pages publishes it through the workflow in `.github/workflows/deploy.yml`.

## Where things live

- `src/content.ts` holds all project copy and figures in one place.
- `src/charts.tsx` holds the SVG chart components (bars, meters, curve, stat blocks).
- `src/site/Site.tsx` holds the layout: fixed left rail, project rows, and the project pages.
- `src/App.tsx` holds the two routes: `#/` for the home page and `#/p/<slug>` for a project.

## Links

- Portfolio: https://moamenesam.github.io/
- GitHub: https://github.com/moamenesam
