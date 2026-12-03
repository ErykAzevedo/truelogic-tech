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

- **Cloudflare Pages (Wrangler)** — see `wrangler.toml` (`pages_build_output_dir = "dist"`):

  ```bash
  npm run build
  npx wrangler pages project create truelogic-tech --production-branch=main
  npx wrangler pages deploy dist --project-name=truelogic-tech
  ```

  Requires `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID` (or `wrangler login`).

- **Cloudflare Pages (Git)** — connect `ErykAzevedo/truelogic-tech`, build `npm run build`, output `dist`
- **Netlify / Vercel** — build `npm run build`, publish/output `dist`
- **Any static host** — upload the contents of `dist/`

Set the canonical site URL in `astro.config.mjs` (`site: 'https://truelogic.tech'`) if the production domain differs.

### GitHub + Cursor

After the repo exists on GitHub, attach it to this Project via [Cursor Cloud Agent environments](https://cursor.com/dashboard/cloud-agents/environments) so future agents clone and work against `ErykAzevedo/truelogic-tech`.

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
