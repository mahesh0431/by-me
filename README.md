# by-me

Personal website and blog built with Astro, deployed on GitHub Pages with a custom domain.

## Tech Stack

- Astro 5
- CSS tokens and locally served Geist Variable
- Astro Content Collections (Markdown posts)
- Prettier
- GitHub Actions + GitHub Pages

## Prerequisites

- Node.js 24.x
- npm 11.x

## Local Development

```bash
npm install
npm run dev
```

Dev URL (default): `http://127.0.0.1:4321/`

## Scripts

- `npm run dev` - start development server
- `npm run build` - build static site
- `npm run preview` - preview built output
- `npm run check` - run Astro type/content checks
- `npm run format` - apply Prettier formatting
- `npm run format:check` - verify formatting

## Main Routes

- `/` - Home
- `/about/` - About
- `/blog/` - Blog index
- `/blog/archive/` - Redirect to the writing archive
- `/experiments/` - Experiments by year
- `/experiments/[slug]/` - Individual experiment
- `/blog/[slug]/` - Blog post page
- `/speaking/` - Talks, workshops, and sessions

## Deployment

Deployment is configured in `.github/workflows/deploy.yml`.

Astro deployment config (`astro.config.mjs`):

- `site: "https://maheshpalavalli.com"`
- `trailingSlash: "always"`

GitHub Pages should be configured to use **GitHub Actions** as source.
