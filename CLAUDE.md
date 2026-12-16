# Porcelain Place ARG: project context

## What this is
A one-time surprise-gift ARG for two friends (Annie and Caitlyn). Each gets a themed "marketplace" email whose
link opens a fake 90s/early-2000s bathroom-products trading site ("Porcelain Place", tagline "Thrones. People. Use.").
Solving puzzles reveals the gift (a Tushy Bidet) and then the location (a half bath, shown as a scrambled photo).
The complete flow and every answer are in `_dev/walkthrough.md`. Read that first.

## Hosting and constraints
- Static site on GitHub Pages: https://davidbowling21-netizen.github.io/Porcelain-Place-ARG/. No backend, no build step.
- Plain HTML, CSS and vanilla JS only. Friends use Macs and iPhones (Safari); the owner develops on Windows and cannot test Safari directly.
- Safari gotchas: inputs under 16px cause iOS zoom; avoid 100vh; guard localStorage in try/catch; audio needs a user gesture.
- Layout must survive a narrow phone screen. Original parody branding only (no eBay assets).
- The repo is public; the owner is fine with answers being in `_dev/`.

## Files
- `site.js`: shared logic (answer hashing, contact form, soft page navigation, click sound, background music toggle, scam popup, saved search text). `wordle.js`: the captcha wordle. `style.css`: all styling.
- Pages: `home-48213.html` / `home-51907.html` (entry pages), `stage2-a/b.html` (product pages), `register.html`, `verify.html`, `unsub.html`, `captcha-a/b.html`, `confirm-a/b.html`, `gallery.html`, `help.html`, `index.html` (generic dead-end homepage).
- `img/` (email photos + Gallery photos p1-p10), `sounds/` (bg music, click, you've got mail).
- `_dev/`: owner-only. `walkthrough.md` (flow + answers), `emails/` (email HTML + drafts), `hash.html` (hash helper).

## How answer-checking works
`site.js` normalizes input (lowercase, strips image extensions and non-alphanumerics), hashes it with a small custom hash (`ph`), and compares with hashes stored in the page (`data-hash`, `data-h`). Codes that must be displayed (Potty Pass, Final Movement #) are base64. `norm("Item 48213")` != `norm("48213")`: answers must match after normalizing.

## Conventions
- Each page loads `site.js`; links between same-origin .html pages use soft navigation (fetch + swap) so music keeps playing. Page scripts must be safe to re-run and should register cleanup via `window.ppUnload` if they add document listeners. Page init that must re-run after a swap goes in `window.ppInits`.
- Pages that belong to one friend carry `<body data-item="48213">` (or 51907). `ppId()`/`ppHome()` in site.js tell any other page who is browsing (per tab via sessionStorage, last id as fallback). Do not store per-friend state in a single shared localStorage key; key it by item number.
- Keep `_dev/walkthrough.md` updated whenever a puzzle, answer or file changes.

## Status
Feature complete. Remaining: cold test-solve by an outside person, Safari/iPhone testing, send the emails (see "Sending the emails" in the walkthrough).
