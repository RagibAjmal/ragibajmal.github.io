# Ragib Ajmal — Engineering Portfolio

Portfolio for my work across applied AI, .NET, Azure, and full-stack engineering.
It includes project case studies, architecture decision records (ADRs), and an
interactive Three.js particle background.

**Live site:** [ragibajmal.github.io](https://ragibajmal.github.io)

## Built with

- [Astro](https://astro.build/) for static pages and content collections
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Three.js](https://threejs.org/) for the animated background

## Run locally

Use Node.js 22.23.4 or later.

```sh
npm ci
npm run dev
```

The development server runs at `http://localhost:4321`.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
public/                 Static assets, including the resume PDF and favicons
src/
  components/           Portfolio sections and the Three.js canvas
  content/adrs/         Architecture decision records in Markdown
  data/caseStudies.ts   Case study content and links
  layouts/              Shared page layout and metadata
  pages/                Astro routes
  styles/               Global styles
.github/workflows/      GitHub Pages deployment workflow
```

## Updating portfolio content

- Edit case study text, highlights, media URLs, and repository links in
  `src/data/caseStudies.ts`.
- Add or edit ADR Markdown files in `src/content/adrs/`. The frontmatter schema
  is defined in `src/content.config.ts`.
- Replace the resume at `public/resume.pdf`.
- Update profile links and contact information in `src/components/Hero.astro`
  and `src/components/StackAndFooter.astro`.

## Deployment

The workflow in `.github/workflows/deploy.yml` builds and deploys the static
site to GitHub Pages when changes are pushed to `main`. It can also be started
manually with the workflow dispatch action.
