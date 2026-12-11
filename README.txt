ISFAKY STORE — V2
==================
Tagline: Discover. Explore. Download.

A mobile-first app discovery catalogue inspired by the layout of your
reference screenshot, with an original ISFAKY identity (#18C879 green).
No APKPure branding, artwork or assets are used.

FILES
- index.html    Page structure (header, drawer menu, hero, rows, footer)
- style.css     All responsive styling (320px mobile -> 1920px desktop)
- script.js     Hero carousel, search, filters, drawer, detail dialog
- apps-data.js  THE CATALOGUE — add/edit apps here (see instructions)
- favicon.svg   Original ISFAKY favicon
- _headers      Cloudflare Pages security + cache headers
- robots.txt / sitemap.xml   SEO basics (update URL after deploying)
- backup-v1/    Your previous v1 files, kept untouched

PREVIEW LOCALLY
Just open index.html in Chrome/Edge — no server or build step needed.
Everything works offline except the external "Visit Official Website"
links, which open the real developer sites.

WHAT'S INSIDE
- Compact green header: hamburger (real drawer menu) · logo · search
- Featured hero carousel (autoplay, dots, swipe; respects reduced-motion)
- 4 quick categories: Android Apps · PC Software · Games · Online Tools
- Discover / Popular Games / Popular Apps / PC Software Picks rows
- Explore All grid with category tabs + live search (name, developer,
  category, description) and an empty-state message
- App detail dialog: description, developer, category, platform and a
  "Visit Official Website" button (https only, rel=noopener)
- No fake ratings, versions or file sizes anywhere

CATALOGUE (apps-data.js) — 18 starter apps, official links only:
Android: WhatsApp, Telegram, Signal, CapCut
PC: VLC, Firefox, 7-Zip, GIMP, LibreOffice, OBS Studio
Games: Minecraft, eFootball, Free Fire, EA SPORTS FC
Tools: Photopea, Google Fonts, TinyPNG, Canva

HOW TO ADD AN APP
1. Open apps-data.js, copy any {...} block.
2. Change: id (unique slug), name, developer, category
   ("android" | "pc" | "games" | "tools"), platform, icon, art,
   description, url (OFFICIAL developer link, https).
3. Optional flags: featured:true (hero carousel), popular:true,
   trending:true (Discover row).
4. Save. Refresh the page — that's it. No build step.

HOW TO PUBLISH FREE — GitHub -> Cloudflare Pages (10 minutes)
You do the login steps yourself; never share passwords/codes with anyone.
1. Go to https://github.com and sign in (free account).
2. Click "+" (top right) -> "New repository".
   Name it: isfaky-store   ·   Visibility: Public   ·   Create repository.
3. On the repo page click "uploading an existing file".
   Drag ALL files from this ISFAKY-STORE folder EXCEPT the backup-v1
   folder (it's already in .gitignore). Commit with "Add files".
4. Go to https://pages.cloudflare.com and sign in with a free account
   (choose "Sign up with GitHub" for the fastest setup).
5. Click "Create a project" -> "Connect to Git" -> pick isfaky-store.
6. Build settings: Framework preset = None · Build command = (empty)
   Build output directory = (empty / root)  ->  Save and Deploy.
7. Cloudflare gives you a free address like:
   https://isfaky-store.pages.dev
   (the subdomain is assigned at deploy time — check availability there;
   if taken, pick a close variant. No domain purchase needed.)
8. Open the URL, test on your phone: search, category tabs, drawer,
   hero slides, and a few "Visit Official Website" buttons.
9. Update robots.txt + sitemap.xml with your real URL (one line each),
   commit — Cloudflare auto-deploys every push. That's the workflow:
   edit file -> commit/push on GitHub -> site updates itself in ~1 min.

FREE PLAN NOTES (Cloudflare Pages)
- 500 builds/month, 20,000 files/project, 25 MiB max per file.
  More than enough for this site. "Free" is the provider's current
  free tier — not a lifetime guarantee; keep your GitHub copy as backup.
- No paid services are enabled by this setup.

KNOWN LIMITATIONS / NEXT STEPS
- Static catalogue: editing apps means editing apps-data.js (no login
  admin panel yet — a real one needs a backend + database; don't fake it).
- Icons are styled emoji/monogram tiles, not official app logos.
  To use real icons later, get permission / use press kits per app.
- No per-app URLs yet (single-page site) — can be added with a static
  generator later if SEO per app is needed.

SECURITY
- All user text is escaped before rendering; detail links must be https.
- External links use rel="noopener noreferrer". No tracking scripts,
  no API keys, no passwords in the code.

Your v1 is preserved in backup-v1/ if you ever want to compare.
