# Wanderstamp site

The app's landing page and legal pages: plain HTML and CSS with a few lines of script, no build
step. Colours and fonts follow `src/theme.ts`: Bricolage Grotesque for titles, Nunito for text and
Baloo 2 for anything stamped, all from Google Fonts.

| File | What it is |
|---|---|
| `index.html` | The landing page: hero, how it works, feature panels, Pro, contact |
| `privacy.html`, `terms.html`, `delete-account.html` | Legal pages; the privacy address goes in the Play Store listing |
| `style.css` | Shared styles |
| `assets/icon.png`, `favicon.png` | App icon and favicon |
| `assets/shot-map.jpg`, `shot-country.jpg`, `shot-passport.jpg`, `shot-share.jpg`, `shot-stamps.jpg` | Screenshots for the four panel phones (map, passport, share, stamp collection), 540×1040, without the status and navigation bars; on the passport one the two "of 235" lines are painted out |
| `assets/stamp-*.png` | Real stamps cut out of the Passport screenshots (classic, gold foil, holographic and airmail), the paper made transparent; the gold, holo and airmail ones scroll in the Pro strip |
| `assets/js/globe.js` | The spinning hero globe: draws the map on a canvas in the app's Sunset colours with a demo passport (43 countries, 4 wishlist, a few cities). Falls back to `obj-globe.png` |
| `assets/js/stamp-fill.js` | The stamp collection phone: the coloured stamps in `shot-stamps.jpg` start greyed out and turn back to colour one by one, then start over, while the panel is on screen |
| `assets/js/count-up.js` | The phone in the passport panel: live numbers (countries, cities, regions, continents) and progress bar laid over the screenshot count up from zero each time the panel comes into view |
| `assets/js/map-fill.js` | The phone in the map panel plays a loop like a screen recording: tap Vietnam, its page (`shot-country.jpg`) slides up, tap Visited (the button is redrawn on top so it can switch on), close, and Vietnam fills in on a globe drawn over the one in `shot-map.jpg`. Plays only while on screen |
| `assets/js/*.min.js`, `assets/world-110m.json` | d3-geo, d3-array and topojson-client (copied from `node_modules`), and the world-atlas 110m country shapes, hosted here so the site loads nothing from other servers; licences in `assets/js/LICENSES.txt` |
| `assets/obj-*.png` | Pieces of the app cut out the same way for the feature panels: the globe from the map screen |

The map-theme globes are drawn in `index.html` with the colours from `src/mapThemes.ts`, and the
Pro list and price follow `PRO_FEATURES` (`src/pro.ts`) and `src/billing.ts`; keep them in step.

Look at it locally with any static server, for example `python -m http.server 8765 --directory site`,
then open http://localhost:8765.

## Before it goes live

Search the HTML for these comments and fill them in:

- `PLAY STORE BUTTON`: once the app is live, swap the "Coming soon" label for Google's official
  badge linked to the store page.
- `SOCIAL`: links to the Instagram and TikTok profiles once they exist.

Keep `privacy.html` in step with the app: update it (and its date) before releasing anything that
sends more data off the phone, such as the partner links in `src/affiliates.ts`.

## Putting it on GitHub Pages

GitHub Pages is free for **public** repositories only (a private repo needs a paid plan). The app
repo is private, so the site is published from a separate public repo, `wanderstamp-site`
(option A below). Option B is kept for reference.

### A. Separate public repo for the site (chosen)

1. On GitHub, create a new **public** repository named `wanderstamp-site`.
2. Copy the contents of this `site/` folder (not the folder itself) to the root of that repo and
   push it to `main`.
3. In that repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`, **Save**.
4. After a minute the site is at `https://wanderstamp.app/` and the policy
   at `https://wanderstamp.app/privacy.html`.

When the site changes here, copy `index.html`, `privacy.html`, `style.css` and `assets/` over
again (the site repo also has its own `README.md` and an empty `.nojekyll`), then commit and push
there.

Each page links `style.css?v=<date>`, and `index.html` links its own scripts (`globe.js`,
`map-fill.js`, `count-up.js`, `stamp-fill.js`) the same way. When one of those files changes, set
its date to the day you publish (for `style.css`, in all four pages; add `.2`, `.3` and so on for
another change on the same day), so returning visitors get the
new version straight away instead of an old cached copy. The d3 and topojson files never change, so
they have no date.

The app names this address as its contact in the User-Agent it sends to Wikimedia
(`PHOTO_HEADERS` in `src/photos.ts`).

### B. Make the app repo public and publish `site/` from it

1. **Settings → General → Danger Zone → Change visibility → Public.** Everyone can then read the
   app's code.
2. Add `.github/workflows/pages.yml`:

   ```yaml
   name: Site
   on:
     push:
       branches: [main]
       paths: [site/**]
     workflow_dispatch:
   permissions:
     contents: read
     pages: write
     id-token: write
   concurrency: pages
   jobs:
     deploy:
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - uses: actions/checkout@v4
         - uses: actions/upload-pages-artifact@v3
           with:
             path: site
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

3. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
4. Push to `main` (or run the workflow by hand). The site is at
   `https://darekpham.github.io/wanderstamp/`.

### Later: the `wanderstamp.app` domain

Once the domain is bought: **Settings → Pages → Custom domain**, enter `wanderstamp.app`, and add
the DNS records GitHub shows (four `A` records for the apex domain, or a `CNAME` for `www`). Tick
**Enforce HTTPS** once the certificate is ready. All links in the site are relative, so nothing in
the HTML needs to change; update the privacy policy address in the Play Console and Travelpayouts, and the contact address
in `PHOTO_HEADERS` (`src/photos.ts`).
