# letslearnhangul.com
Source code for letslearnhangul.com. Originally written circa 2016.

The site is fully static: it's built with [Vite](https://vite.dev) into `dist/`,
which can be uploaded to any static host.

### Developing locally
- Use Node 22.22+.
- `npm install`
- `npm run dev` to run the dev server with live reload.

### Building
- `npm run build` writes the site to `dist/`.
- `npm run preview` serves the built `dist/` locally.

What the build produces:
- `index.html` with the pre-rendered landing page, plus the hashed JS/CSS bundle in `assets/`.
- `data/*.json`, generated from `app/data/*.js` (the app fetches these at runtime).
- Everything in `assets/` (audio, images, fonts, …) copied as-is.
- A copy of the app shell at each fixed route (`/return/`, `/credits/`, …), and as
  `404.html` / `200.html` for the dynamic `/level/...` routes. Most static hosts
  (GitHub Pages, Netlify, Cloudflare Pages, Surge) pick one of these up as the
  single-page-app fallback automatically. On other hosts, rewrite unknown paths to
  `/200.html`.
