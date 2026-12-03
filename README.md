# TrueLogic.tech

Marketing website for **TrueLogic** — a custom software development firm.

Tagline: **Simplicity with results** / *Simplicidad con resultados* / *Simplicidade com resultados*

## Stack

- [Astro](https://astro.build) with `output: 'static'`
- Built-in Astro i18n routing (`en`, `es`, `pt`)
- `@astrojs/sitemap` for SEO
- Minimal client-side JavaScript (static HTML)

## Pages

| Route | EN | ES | PT |
| --- | --- | --- | --- |
| Home | `/en/` | `/es/` | `/pt/` |
| About | `/en/about/` | `/es/about/` | `/pt/about/` |
| Services | `/en/services/` | `/es/services/` | `/pt/services/` |
| Contact | `/en/contact/` | `/es/contact/` | `/pt/contact/` |

`/` redirects to `/en/`.

## Local development

```bash
npm install
npm run dev
```

Open the URL printed by Astro (default `http://localhost:4321`).

```bash
npm run build    # static site → dist/
npm run preview  # preview the production build
```

## Deploy

The build output in `dist/` is plain static HTML/CSS/assets. Deploy options:

- **Netlify** — connect the repo, build command `npm run build`, publish directory `dist`
- **Vercel** — framework preset Astro (or static), output `dist`
- **Cloudflare Pages** — build `npm run build`, output `dist`
- **Any static host** — upload the contents of `dist/` (S3 + CloudFront, nginx, GitHub Pages, etc.)

Set the canonical site URL in `astro.config.mjs` (`site: 'https://truelogic.tech'`) if the production domain differs.

## Project structure

```
src/
  components/     # Header, Footer, Hero, SEO, language switcher, page bodies
  i18n/           # Copy dictionaries + locale helpers
  layouts/        # BaseLayout
  pages/          # Locale folders: en/, es/, pt/
  styles/         # Global design tokens and base styles
public/           # Favicon, OG image, robots.txt
```
