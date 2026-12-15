# Puzzle notes (spoilers - dev only)

| Friend | Landing page | Accepted answers | Next page | Email clue |
|---|---|---|---|---|
| A | home-48213.html | The_Love_Seat.jpg / "love seat" / "loveseat" | stage2-a.html (placeholder) | Acrostic: first letters of 8 description lines spell LOVESEAT |
| B | home-51907.html | The_Gossip.jpg / "gossip" | stage2-b.html (placeholder) | Subject acrostic: Tell Him Everything: Girls Offer Secrets, Sometimes In Passing = THEGOSSIP |

Hash helper: open `_dev/hash.html` in a browser, type an answer, copy the output into `data-hash` (comma-separate multiple accepted answers).

Emails: `_dev/emails/*.html` are pasted into Gmail via browser select-all/copy. Images (`The_Love_Seat.jpg`, `The_Gossip.jpg`) must sit next to the HTML file when opened; they are not in this repo.


## Stage 2: product pages (stage2-a = Annie / Love Seat, stage2-b = Caitlyn / Gossip)
Contact seller form, 3 fields, Send unlocks when all verify, then goes to captcha-a/b (placeholders; wordle: Annie = TUSHY or BIDET TBD, other gets the other).
| Field | Annie (stage2-a) | Caitlyn (stage2-b) |
|---|---|---|
| Item number (from email subject) | 48213 | 51907 |
| Seller username (on own page) | cushy_cushions_77 | hush_hush_hal |
| Cert # of MATCHING listing (cross-reference) | GOSSIPFLUSH43 (shown on Caitlyn's page) | SITTINGPRETTY2 (shown on Annie's page) |
Codes and usernames are placeholders; swap for personal ones. Hashes via `_dev/hash.html`.

Field 4 on both product pages: "Final Movement #" = SWIRL73 (pun: bowel movement and leaving the list). Shown on unsub.html, which both emails link to (unsubscribe + "Learn more"). Placeholder; change in unsub.html and rehash the f4 data-h on both stage2 pages.

## Revision: verify flow (supersedes the table above)
Product page form now has 3 fields: item number, matching buyer's Potty Pass # (the verification code), Final Movement # (seller username field and the cert # row were removed).
Flow: product page note says buyers must verify each other -> they go `home` (index.html) -> "Verify my account" (verify.html, "Get my Potty Pass") -> enter their own item number -> get their own code (Annie 48213 -> SITTINGPRETTY2, Caitlyn 51907 -> GOSSIPFLUSH43, stored base64 in verify.html) -> share with each other -> each types the OTHER's code into the form.
Hovering/tapping "matched pair" on a product page pops up the other friend's image. "Messages from unverified accounts are discarded." blinks.

## Revision: unique Final Movement # per friend
Annie (48213) = SWIRL73; Caitlyn (51907) = PASSTHEPAPER2 (each form accepts only its own). unsub.html shows the code for the friend identified by `?u=<item number>` in the email's unsubscribe / "Learn more" links (fallback: the home page remembered in localStorage). With neither, no code is shown. Codes are base64 in unsub.html; hashes in stage2 f4.

## Captcha wordle (captcha-a = Annie: TUSHY, captcha-b = Caitlyn: BIDET)
Shared logic in wordle.js; the word is base64 in `<body data-w>`. 6 guesses, no dictionary (any 5 letters accepted), progress saved in localStorage. Win shows "Verification complete" and the code word. Combined, the friends' words spell the gift: TUSHY BIDET. Failing 6 times offers "Try again" (resets). Next: Phase 2 ("where") should start from the win screen.

## Help page (help.html) and scam popup
Nav "Help" -> help.html: 5 FAQ topics, 3 tiered hints each, each revealed instantly on click; unlocked hints persist in localStorage (`ppHelp`). Edit the `Q` array in help.html to change hints. Clicking any "Apply now! Porcelain Place Visa" ad (home pages, index) opens the scam popup (site.js); the claim button only shakes the box.

## Phase 2 (in progress): Gallery
"Now you can search in the Gallery!" (cool features, home pages + index) -> gallery.html. Lock screen asks for the item name: "tushy bidet" or "bidet tushy" (both friends' wordle words). Unlock remembered in localStorage (`ppGal`). Gallery grid: 12 pixelated 16-color crops of David's bathroom photo (img/g/01-12.gif: soap, faucet, TP holder, flush lever, door lever, cabinet knobs, toilet, floor tile, light switch, mirror, door hinge, sink). Final 90s-ified full photo draft: _dev/phase2/bathroom-90s.gif (not linked yet). Still to design: the in-between puzzle and the "combine halves" teamwork step before the final image.

## Phase 2 final design
Wordle win -> "This webpage will redirect in 12 seconds" -> confirm-a.html (Annie, TUSHY) / confirm-b.html (Caitlyn, BIDET): order confirmation with a seller's note clue, "You've unlocked the Gallery!" and a Return to home button. Gallery (gallery.html) still needs the typed phrase "tushy bidet" (either order) = teamwork step 1.
Gallery shows 3 corrupted 3x4 tile-swap photos (img/p1-p3.jpg, original unprocessed photos): #4402 = bathtub bathroom (decoy), #4417 = half bath (REAL location, hardcoded `real:true` in gallery.html), #4431 = walk-in shower bathroom with window (decoy). All solvable; progress saved in localStorage (ppP<id>).
Elimination clues (teamwork step 2): Annie's note rules out the tub bathroom ("no baths, no tubs"); Caitlyn's rules out the window bathroom ("never had a view... no windows"). Both together leave only #4417. Final message on solve: "Photo restored! LOCATION FOUND. Go here together." (placeholder, edit `ok` in gallery.html). Help topic 6 covers this.

Update: Gallery photos replaced with the newer set (original unprocessed JPGs, no 90s filter). #4402 = bathtub bathroom (floral curtain, decoy), #4417 = half bath with floral wallpaper (REAL, assumed), #4431 = shower bathroom with window (decoy). Clues unchanged (Annie: no tubs; Caitlyn: no windows) and still isolate #4417.

Confirmation pages now show the original email item photo (Annie: Love Seat, Caitlyn: Gossip), use the wordle word as the "Confirmation code" (TUSHY / BIDET), and the Gallery-unlocked message is a Windows 95 style dialog.

## Gallery expanded to 10 photos (current clue logic)
Boards: #4412 living room, #4428 laundry, #4431 shower bath (window), #4423 office/futon room, #4417 half bath (REAL, `real:true`), #4447 kitchen, #4402 tub bath, #4436 pantry, #4441 couch room, #4409 dining room. Images img/p1-p10.jpg (originals). Solving the real board auto-solves all others (staggered); on reload, if real is already solved, all show solved.
Clues (reworded to be clearer, with a "compare notes" nudge): Annie (confirm-a) = no windows + no tubs -> {half bath, laundry, pantry, couch room}. Caitlyn (confirm-b) = has its own sink -> {tub bath, half bath, shower bath, kitchen}. Intersection = half bath only. Neither alone leaves fewer than 4 candidates.
