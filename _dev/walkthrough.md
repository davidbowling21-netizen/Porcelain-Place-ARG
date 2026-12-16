# Porcelain Place ARG: full walkthrough and answers (SPOILERS, owner only)

Gift: a **Tushy Bidet**, hidden in the **half bath** (Gallery photo #4417).
Players: **Annie** (Love Seat email, item 48213, word TUSHY) and **Caitlyn** (Gossip email, item 51907, word BIDET).
Site: https://davidbowling21-netizen.github.io/Porcelain-Place-ARG/ (static, GitHub Pages).

Answer matching everywhere ignores case, spaces, punctuation and image extensions. Answers are stored only as hashes (or base64) in the pages. Use `_dev/hash.html` to make a new hash.

## Flow at a glance
```
Email (hidden acrostic) -> home-<item>.html (search box)
 -> stage2-a/b.html (product page, Contact seller form: item #, matching buyer's Potty Pass, Final Movement #)
      |- Potty Pass:   Register, it's free! -> register.html -> verify.html (enter own item #)  [swap with partner]
      |- Final Movement #: unsubscribe link in the email -> unsub.html?u=<item>
 -> captcha-a/b.html (wordle disguised as a captcha) -> 12 s redirect
 -> confirm-a/b.html (order confirmation + seller note clue, "Gallery unlocked" dialog)
 -> home -> "cool features: Gallery" -> gallery.html (type both words: "tushy bidet")
 -> 10 corrupted photos; the two seller notes together identify the half bath (#4417); solve it -> rainbow + "You've Got Mail" + all photos auto-solve
```
Teamwork steps: (1) swap Potty Passes, (2) combine the two wordle words to unlock the Gallery, (3) combine the two seller-note clues to pick the right photo.

## Annie
| Step | Page | What she does | Answer |
|---|---|---|---|
| Email | Love Seat email, subject `Seats two. No third wheels. (Item #48213)` | First letters of the 8 description lines | **LOVESEAT** (also item number 48213 in the subject) |
| 1 | `home-48213.html` ("What were you looking for?") | Types the photo name | `The_Love_Seat.jpg` / `love seat` / `loveseat` |
| 2 | `stage2-a.html` "Vintage Seating, Cozy for Two" | Contact seller form, 3 fields | Item number: **48213**<br>Matching buyer's Potty Pass #: **GOSSIPFLUSH43** (Caitlyn's own)<br>Final Movement #: **SWIRL73** |
| 2a | `verify.html` (via "Register, it's free!" -> Get my Potty Pass) | Enters her item number to get HER pass | **SITTINGPRETTY2** (she gives this to Caitlyn) |
| 2b | `unsub.html?u=48213` (email footer: "...had your **Final Movement**... unsubscribe") | Reads the code on the page | **SWIRL73** |
| 3 | `captcha-a.html` | Wordle, 6 tries, any 5 letters accepted | **TUSHY** |
| 4 | `confirm-a.html` | Reads the seller's note | "no windows at all, and no tub" -> candidates: half bath, laundry room, pantry, sofa room |
| 5 | `gallery.html` | Lock: "combined confirmation code" (needs Caitlyn's word) | `tushy bidet` or `bidet tushy` |

## Caitlyn
| Step | Page | What she does | Answer |
|---|---|---|---|
| Email | Gossip email, subject `Tell Him Everything: Girls Offer Secrets, Sometimes In Passing (Item #51907)` | First letter of each subject word (before the parenthetical); P.S. "Some secrets begin in the headline." | **THEGOSSIP** (item number 51907 in the subject) |
| 1 | `home-51907.html` | Types the photo name | `The_Gossip.jpg` / `gossip` / `the gossip` |
| 2 | `stage2-b.html` "Rare Find: Conversation Piece" | Contact seller form, 3 fields | Item number: **51907**<br>Matching buyer's Potty Pass #: **SITTINGPRETTY2** (Annie's own)<br>Final Movement #: **PASSTHEPAPER2** |
| 2a | `verify.html` | Enters her item number to get HER pass | **GOSSIPFLUSH43** (she gives this to Annie) |
| 2b | `unsub.html?u=51907` | Reads the code on the page | **PASSTHEPAPER2** |
| 3 | `captcha-b.html` | Wordle | **BIDET** |
| 4 | `confirm-b.html` | Reads the seller's note | "a spot with a sink" -> candidates: tub bath, half bath, shower bath, kitchen |
| 5 | `gallery.html` | Same lock phrase | `tushy bidet` or `bidet tushy` |

## The Gallery (final puzzle)
Ten 3x4 tile-swap photos (tap a tile, tap another). All are solvable. Progress is saved per browser.
| Photo | Room | Window? | Tub? | Sink? |
|---|---|---|---|---|
| #4417 | **Half bath (REAL, the bidet is here)** | no | no | yes |
| #4402 | Tub bathroom (floral curtain) | no | yes | yes |
| #4431 | Shower bathroom | yes | no | yes |
| #4428 | Laundry room | no | no | no |
| #4436 | Pantry | no | no | no |
| #4441 | Sofa-and-cat room | no | no | no |
| #4447 | Kitchen | yes | no | yes |
| #4409 | Dining room | yes | no | no |
| #4412 | Living room | yes | no | no |
| #4423 | Futon/office room | yes | no | no |

Annie's note (no windows, no tub) leaves {4417, 4428, 4436, 4441}. Caitlyn's note (has a sink) leaves {4402, 4417, 4431, 4447}. Intersection: **#4417 only**.
Solving #4417 shows "Photo restored! LOCATION FOUND", a rainbow border, plays "You've Got Mail" (unless sound is off), and auto-solves the other nine. The decoys say "Photo restored! Lovely, but it's not the one you're looking for."

## Hints available to the players
`help.html` (nav "Help"): 6 topics x 3 hint tiers, revealed on click (first-page, contact seller, who is my matching buyer, security check, after the code word, which Gallery photo). Edit the `Q` array in `help.html`.

## Easter eggs and extras
- Sticky "Seller's note" tab on the right edge of every page once the confirmation page has been seen (saved per item number as `ppNote:<item>`; which friend is looking is set by `<body data-item>` on their pages and remembered per tab); click to open, X to close.
- Header speaker toggle (all pages): looping background music + click sounds; remembered per browser; red slash when off.
- Retro chunky cursor (arrow + hand).
- Clicking the "Apply now! Porcelain Place Visa" ad: scam "1,000,000th visitor" popup that does nothing.
- "Bidets" link in the left category list is styled as already-visited (purple).
- `unsub.html`: animated ASCII toilet flushing.
- Blinking "Messages from unverified accounts are discarded." and hover/tap popup on "matched pair" (shows the other buyer's photo).
- Soft page navigation (site.js) keeps the music playing between pages (falls back to normal loads on file://).

## Sending the emails
- Source: `_dev/emails/email-love-seat.html`, `email-gossip.html` (images load from the live site). Open in Chrome from a http/file page, Ctrl+A, Ctrl+C, paste into a Gmail compose.
- To: Annie `ableithead@gmail.com`, Caitlyn `caitlynmendik@gmail.com`. Subjects as in the tables above (type them exactly; Caitlyn's is the acrostic).
- Send yourself a test first and open it on iPhone and Mac Mail.

## Resetting for a clean test
Browser state lives in localStorage: `ppLastId`, `ppNote:<item>`, sessionStorage `ppId`, `ppIn:<page>:<field id>` (typed text in every text box), `ppW<WORD>` (wordle guesses), `ppHelp`, `ppGal` (Gallery unlocked), `ppP<id>` (tile boards), `ppSnd`, `ppMusicT`. Reset everything with `localStorage.clear()` in the dev console, or use a private window.

## Changing things
- New answer: make a hash with `_dev/hash.html`, replace `data-hash` / `data-h` in the page. Potty Passes and Final Movement codes in `verify.html` / `unsub.html` are base64 (use `btoa("CODE")`), and their hashes sit in the other friend's `stage2` form (`data-h`).
- Final reveal text: `ok` for the real photo in `gallery.html`.
- Original long music track is not in git (over GitHub's size limit); the site uses the 20-minute `sounds/bg-music.mp3`.
