# Barrkeh Ramadan Planner Web App (Static PWA)

This is a **static** web app (no build step) designed to be hosted directly on your domain (Netlify, GitHub Pages, etc.).
It is **interactive**, **autosaves**, works **offline** (PWA), and includes: Daily Engine, Vault, Timeline, Qadr mode, After-Eid 6 days.

## Deploy (Netlify)
1. Upload the entire folder contents (or connect repo).
2. Build command: **none**
3. Publish directory: **(root)**

## Custom domain / subdomain
Example: `ramadan.barrkehdp.com` -> point to your Netlify site.

## Notes about the logo
`public/assets/logo.svg` is included so the app runs immediately. Replace it with your exact BD logo file if you want perfect brand match.
Keep the same path and name to avoid changing code.

## Data
Data is stored locally in IndexedDB. Users can export/import a JSON backup in Settings.

## Routes
- #/home
- #/day/1 .. #/day/30
- #/week/1 .. #/week/4
- #/charity
- #/qadr
- #/care
- #/eid
- #/after-eid/1 .. #/after-eid/6
- #/vault
- #/timeline
- #/settings
