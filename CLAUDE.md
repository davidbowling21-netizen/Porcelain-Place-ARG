# Porcelain Place ARG: project context

## What this is
A one-time surprise-gift ARG for a small group of friends. Each friend gets a themed "marketplace" email;
the link opens a fake 90s/early-2000s bathroom-products trading site ("Porcelain Place", tagline
"Thrones. People. Use.") styled after the 1990s eBay homepage. Solving puzzles reveals the gift (the "what"),
then more puzzles reveal where to find it (the "where"). Gift details and location are not decided yet - ask the owner (David).

## Hosting and constraints
- Static site on GitHub Pages: `https://davidbowling21-netizen.github.io/Porcelain-Place-ARG/`. No backend, no build step.
- Plain HTML, CSS and vanilla JS only (era-appropriate, and must work in Safari: friends are on Macs and iPhones; owner develops on Windows and cannot test Safari directly).
- Safari gotchas: crypto.subtle is unavailable on non-HTTPS (Pages is HTTPS but keep the custom hash anyway); inputs under 16px cause iOS zoom; avoid 100vh; guard localStorage in try/catch; audio needs a user gesture.
- Layout must survive a narrow phone screen (flex-wrap is used).
- Original parody branding only: no eBay logo or assets.

## Files
- `style.css`, `site.js`: shared styling and answer-check logic.
- `item-48213.html`, `item-51907.html`: entry pages, "delisted" dead ends with a "What were you looking for?" box.
- `stage2-a.html`, `stage2-b.html`: PLACEHOLDERS for the next puzzles.
- `unsub.html`: joke unsubscribe page (linked from email footers; a good spot for a hidden clue).
- `_dev/`: owner-only material (notes with answers, hash helper, email HTML). Underscore folders are not published by Jekyll on Pages, but the repo is public anyway.

## How answer-checking works
`site.js` normalizes input (lowercase, strips image extensions and non-alphanumerics), hashes it with a small custom hash (`ph`), and compares against the page's `<body data-hash="h1,h2" data-next="...">`. Match: message, then redirect to data-next after 1.2s. Answers are stored only as hashes so view-source does not spoil them. Use `_dev/hash.html` to generate hashes. Design rule: each solved puzzle reveals the NAME of the next page; no server state.

## Design principles
- Entry pages look like dead ends; the email holds the hidden clues. Each friend gets a different hiding mechanic.
- Solo puzzles yield fragments useless alone; the group must combine them (meta-puzzle), revealing the gift. Phase 2 (the where) should feel different and end at a physical location.
- Prefer personal puzzles (inside jokes, shared memories) over generic ciphers; ask David for them.
- Hint path: a "Customer Service" page, in-character. Planned extras: fake visitor counter, guestbook, under-construction GIFs, red-herring popups.
- Typographic style: Times New Roman body, Arial headings, colored header bars (yellow, green, purple, red, cyan, navy).

## Open tasks
1. Add a dead-end `index.html` homepage.
2. Design Stage 2 for friends A and B, plus any additional friends (David to confirm how many).
3. Build the group meta-puzzle ("Community" page), then Phase 2 ("where").
4. Hint/Customer Service page and Easter eggs.
5. Test in Safari (BrowserStack free tier or a Mac-owning friend) and on iPhone widths; have an outside person test-solve.
6. Keep `_dev/puzzle-notes.md` updated whenever puzzles change.
