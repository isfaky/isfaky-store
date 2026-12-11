# ISFAKY STORE

**Discover. Explore. Download.**

A fast, mobile-first catalogue of Android apps, PC software, games and online tools. Every download button opens the **official developer website** — ISFAKY STORE does not host app files.

Live site: https://isfaky-store.pages.dev (free Cloudflare Pages hosting)

## Features
- Compact green header, drawer menu, live search
- Featured carousel, Discover / Popular Games / Popular Apps / PC Picks rows
- Category filters: Android Apps · PC Software · Games · Online Tools
- App detail dialog with official links (HTTPS only, `rel="noopener noreferrer"`)
- No fake ratings, versions or file sizes · No tracking scripts

## Tech
Plain HTML5 / CSS3 / JavaScript. No build step, no backend, no dependencies.

## Add or edit an app
Edit `apps-data.js` — copy any entry, change name/developer/category/platform/icon/description/url (official https link). Optional flags: `featured`, `popular`, `trending`. Save and push.

## Deploy (free)
GitHub -> Cloudflare Pages (Connect to Git, production branch `main`, framework preset **None**, empty build command, empty output directory). Every push to `main` auto-deploys. See README.txt in this folder for the full step-by-step guide.

## License / notes
Catalogue links point to official publisher sites only. App names/icons remain trademarks of their owners; tiles here are styled placeholders.
