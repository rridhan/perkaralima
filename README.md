# Jane Developer — Portfolio

A fast, accessible, dark-theme single-page portfolio built with plain HTML,
modern CSS, and a sprinkle of vanilla JavaScript. No frameworks, no build
step required to edit.

## Screenshot

![Portfolio screenshot](docs/screenshot.png)

<!-- TODO: replace with a real full-page screenshot after content is final -->

## Project Structure

```
index.html          Main page (hero, work, about, contact)
404.html            Custom not-found page
netlify.toml        Headers, caching, and 404 redirect rules
assets/
  css/style.css     Readable source stylesheet (design tokens + components)
  css/style.min.css Minified stylesheet served by the pages
  js/main.js        Nav toggle, theme toggle, scroll reveals, form validation
  img/              Project thumbnails, profile and OG image placeholders
  favicon.svg       Favicon
  resume.pdf        Replace with your CV
```

## Local Development

Static files only — open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying to Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and pick
   this repository.
3. Leave the build command empty and the publish directory as `.` —
   `netlify.toml` supplies security headers, one-year immutable caching for
   `assets/*`, and the custom 404 page.
4. After the first deploy, update the canonical/OG URLs in `index.html`
   (currently `https://portfolio-site-3370d0.netlify.app/`) to your real domain.

## Customizing

- Replace `Jane Developer`, the bio, skills, and project details in
  `index.html`.
- Swap `assets/img/profile.svg` and the `assets/img/project-*.svg`
  placeholders for real photos and screenshots.
- Point the footer and JSON-LD `sameAs` links at your real profiles.
- Replace `assets/resume.pdf` with your CV.
- To restyle, edit `assets/css/style.css`, then regenerate the minified
  file: `npx esbuild assets/css/style.css --minify --outfile=assets/css/style.min.css`.
