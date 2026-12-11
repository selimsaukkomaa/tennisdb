# Strung — Changelog

Strung was the Tennis Equipment Database (EquipDB) until v0.993. Releases up to
v0.990 shipped as a single HTML file. Their changelogs are in `legacy/`
(`tennis_equipmentdb_changelog_v0_989.md`, `…_v0_990.md`).

---

# v1.31 — Gosen, the eighth string brand, and a v1.30 flag withdrawn

**Date:** 2026-12-11
**Base:** v1.30 (the Prince Tour 98 2026, the newer frames' notes retuned, named gut bars on
phones)
**Status:** data release with a brand colour.
- **Gosen joins as a string brand,** the first since v0.990: five polyesters and one solid-core
  nylon, each with a pairing in all twenty rackets. The app now has 78 strings in eight brands,
  1,760 pairings and 140 gut setups.
- **A v1.30 flag is withdrawn:** Solinco Confidential's stiffness wording stands (below).

The owner's calls:
- the Confidential note stands and the flag is withdrawn (2026-12-10);
- Gosen next, after the batch of rackets (2026-12-08), with the five polys and the Umishima AK
  Pro CX (2026-12-11, option 1 of three plus the nylon);
- the six records as drafted, with Polylon as an estimated Firm band (2026-12-11);
- the six sample notes, then all 120 (2026-12-11);
- the screens, with the red, then the baselines (2026-12-11).

`TENNIS_DB.version` stays `0.990`.

---

## The brand

- **In `brandsStrings.json`:** `gosen`, "Gosen", accent `#f87171`, a red no other brand uses. It
  comes last, so its tab sits after Tourna and before Natural gut.
- **The tab** comes from the data, as every string brand's does. Its red goes where each string
  brand has its colour in v0.990's stylesheet, in five rules at the end of `additions.css`: the
  active tab, the compare chip and column head, the gut view's pill and the highlighted search
  result.
- **No footer and no hybrid card:** Gosen has no hybrids, and a brand footer is optional (Luxilon
  and Tourna have none).

## The strings

| String | Build | Stiffness | Power / Spin / Control / Comfort | Tags | Regna |
|---|---|---|---|---|---|
| G-Tour 1 | round co-poly, silicone-coated | 0.93, Medium | 45 / 68 / 90 / 58 | Controlled, Smooth | 23–25 |
| G-Tour 3 | round co-poly, silicone-coated | 0.85, Med-Soft | 50 / 68 / 88 / 65 | Softer, Controlled | 23–25 |
| G-Spin 3 | hexagonal co-poly | Medium, estimated | 40 / 85 / 88 / 62 | Bite, Controlled | 23–25 |
| Sidewinder | twisted co-poly | 0.55, Very Soft | 68 / 85 / 68 / 80 | Very Soft, Bite | 24–26 |
| Polylon | round polyester | Firm, estimated | 40 / 70 / 92 / 48 | Crisp, Firm | 22–24 |
| AK Pro CX | nylon, solid core | Soft, estimated | 72 / 45 / 70 / 82 | Soft, Controlled | 24–26 |

- **Which strings:** Gosen's current range at Tennis Warehouse, the five polyesters, and the
  Umishima AK Pro CX, its solid-core nylon.
- **Stiffness:**
  - **Figures** from Racketpedia, retrieved 2026-12: G-Tour 1 at 1.25, G-Tour 3 at 1.23.
  - **Sidewinder:** Gosen Australia's page says Sidewinder 17 was sold in Japan as Egg Power 17,
    so it takes Racketpedia's Egg Power figure (1.24). Its feel line says so. Tennis Warehouse's
    playtest and lab (159–163 lb/in) also put it among the softest polyesters.
  - **G-Spin 3:** no lab has measured it. Medium, estimated: Tennis Warehouse calls it
    comfortably firm, and its buyers compare it to Hyper-G Soft (Medium here).
  - **Polylon:** the labs disagree. Firm, estimated (the owner's call), with Racketpedia's 0.83
    (Soft) kept as a disputed reading, as Truffle X is handled. Tennis Warehouse's lab measures
    208 lb/in, about Hyper-G's 219, and its review calls it a firm string. Tennis Warehouse
    breaks the tie, as in v1.5.
  - **AK Pro CX:** Racketpedia has measured only the older AK Pro, at 0.72 (Soft). Tennis
    Warehouse's lab finds the CX softer than the AK Pro, 158 against 174 lb/in. Soft, estimated.
- **The ratings and tags** as drafted and approved. Every Gosen string but Polylon carries the
  Soft chip, G-Tour 1 and G-Spin 3 at Medium included: Medium and softer bands do, by
  construction since v1.1.
- **The feel texts** follow the feel-text rules: what the string is made of and how it plays,
  with comparisons only where the stiffness backs them (G-Tour 1 "a little firmer than G-Tour
  3").
- **The Regna's tensions** follow what the app already gives strings of the same band and shape.

## Tensions

- **The other nineteen rackets:** each Gosen string takes, in each racket, the tension the
  racket already gives its items at the same Regna tension. That is the racket's tension-rule
  offset with its maximum's cap, so nothing new is computed. A script checked that each racket
  gives one form per Regna tension.
- **The Pro Tour 630** takes the rule's offset, −3, as approved with the sample. Its own tensions
  are the owner's, and follow no single offset.
- **The cap:** seven items.
  - **Pure Drive 2025:** G-Tour 1, G-Tour 3 and G-Spin 3 at 24–25 (24–26 capped); Sidewinder and
    AK Pro CX at "max 25". Their notes read "Up to 25 kg, the frame's rated maximum".
  - **Pure Aero 2026:** Sidewinder and AK Pro CX at 24–25.
- **The minimum** floors nothing (the owner's call, 2026-12-01). The notes give the bands and
  don't mention it. 16 Gosen items start below the frame's minimum:
  - **Clash 100 v3 and Ti.Radical MP** (23 kg): all six, Polylon (20–22) wholly below;
  - **Speed MP 2026, Gravity Tour 2025 and Boom MP 2026** (22 kg): Polylon, 21–23;
  - **Ultra 100 v5** (23 kg): Polylon, 22–24.

  The other eleven newer frames have none.

## Notes

- **120 notes,** one for each string in each racket, in the note order with the frame's profile
  as step 2. A sample of six, one for each string in a different racket, was approved first, then
  all 120.
- **Each string keeps its first sentence, its gauge lever and how it is strung** in every racket,
  as the other strings do. The middle is written around each racket's own profile, as v1.30's
  retune did.
- **No two Gosen notes read alike within a racket.** The low-powered polyesters first came out
  close to one another in the same frame, so each now leads with its own trait: G-Tour 1 its
  control and coated snapback, G-Tour 3 its softer dwell, G-Spin 3 its edges and bite, Polylon its
  firm, muted feel. Measured as five-word runs shared in the frame part, between two notes in the
  same racket: median 2 and 95th percentile 6, as between the existing notes.
- **One word the rules hold out:** six Polylon drafts said "dead" contact, which the neutral-text
  rule bans in notes. They read "muted", "quieter" or "low-feedback" before they reached the data.
- **Length:** 52–63 words, median 60; 7,092 words in all.

## Tests

- **The round trip** sets Gosen aside first (`ADDED_STRING_BRANDS`: the brand, 6 strings, 120
  pairings, no hybrids), then the added rackets, so each still holds v0.990's 82 items.
- **Counts:** 78 strings and 8 string brands (smoke); 88 items per racket (a fourth racket's
  missing notes); 123 rows at load (smoke) and 130 with the gut rows (`pwa.spec`); 78 strings in
  search and in the ten-rackets test.

## Baselines updated

Approved on 2026-12-11, then `--update-snapshots=all`:

- **The strings row** gains the Gosen button in every view that shows the card: 25 desktop and 24
  phone images, and 56 DOM scenarios.
  - On desktop the button fits the row: 851 pixels, under the 0.1% tolerance but kept as a real
    change. Natural gut moves along the row, so its view fails outright.
  - On phones the row wraps to a third line.
- **Filters:** the Firm chip counts 34 of 88 strings (33 of 82): Polylon is Firm. Hex + Soft
  shows G-Spin 3.
- **The pointer** rests where it did after a menu pick: no hover moved (on the Pure Aero 2026 and
  Tour 98 2026 phone views it stays on Natural gut).
- **Restored:** four other images that differed only below the per-pixel threshold.

---

## Data corrections

None.

## Flags left open

Since v1.30, except:

- **Withdrawn: Solinco Confidential's stiffness wording** (v1.30). Its notes' first sentence,
  "Four-sided co-poly at 1.00 kg/mm, between Tour Bite and Hyper-G in stiffness", stands (the
  owner's call, 2026-12-10). v1.30 flagged it on Racketpedia's 1.25 figures alone (Confidential
  1.00 kg/mm, Hyper-G 1.10, Tour Bite 1.12). The other sources place it between the two:
  - Tennis Warehouse's review: a tester finds it slightly firmer than Hyper-G, and another not
    as firm as Tour Bite;
  - Tennis Warehouse's guide to Solinco strings: between the softer Hyper-G and the firmer Tour
    Bite;
  - Tennisnerd: softer than Tour Bite, a little stiffer than Hyper-G;
  - Tennis Warehouse University's lab: Confidential 222 lb/in, Hyper-G 219, both at 1.30;
  - Racketpedia's other gauges: Confidential 1.00 and Hyper-G 1.00 at 1.20, 1.15 and 1.02 at
    1.30.

  Solinco's own page ranks none of them by stiffness.
- **New: Confidential's figure against its note.** The app shows Racketpedia's 1.25 figures,
  Confidential 1.00 kg/mm and Hyper-G 1.10, which read against "between". Both figures stay, as
  measured at the gauge the app lists; the note follows the reviews and the second lab.
- **New: Confidential's shape.** The data gives it Square and its notes "Four-sided". Racketpedia
  lists it as pentagonal, and Tennisnerd counted five sides under 30× magnification; Tennis
  Warehouse describes four edges. Unchanged; it waits for the owner's call.

**Gosen:**

- **Polylon's stiffness** (`stiffness.disputed`): Firm, estimated, against Racketpedia's 0.83
  kg/mm (Soft). Tennis Warehouse's lab (208 lb/in) and review side with Firm.
- **AK Pro CX's band:** Soft, estimated from the older AK Pro's 0.72. Tennis Warehouse's lab finds
  the CX softer, so it may sit on the Soft / Very Soft line (below 0.70 kg/mm).
- **G-Spin 3's band:** Medium, estimated with no lab figure. Its feel texts rest on Tennis
  Warehouse's description and its buyers' reports, the thinnest sources of the six.
- **Sidewinder's figure** is Egg Power 17's, by Gosen Australia's statement that they are the same
  string. Racketpedia has no page under the Sidewinder name.
- **No hands-on review** was found for G-Tour 1 or G-Tour 3. Their feel texts rest on the lab
  figures and Gosen's and Tennis Warehouse's descriptions.

## Verification

`npm run check` passes: 402 Vitest tests (the tests above changed; none added), and the browser
suite, 133 passed and 61 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, Gosen
  and the seventeen added rackets set aside.
- **The notes:** all 120 are 52–63 words and give the band of their pairing's tension. The
  validators pass, the praise and price words and the neutral-text rule included.
- **iOS:** not rebuilt; nothing native changed. The app takes Gosen at its next
  `npm run build:ios`.

## File size

| | v1.30 | v1.31 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 1,184,061 | 1,243,309 | +59,248 |
| gzip | 160,608 | 167,770 | +7,162 bytes |

Almost all of it is data, measured as JSON:

| | Total | Pairings | Of which notes | Strings | Brand |
|---|---:|---:|---:|---:|---:|
| Gosen | 58,631 | 54,975 | 38,982 | 3,611 | 45 |

The CSS adds 636 bytes. The page passes 1.24 MB, 168 KB compressed.

## Still open

Unchanged from v1.30, except:

- **Closed:** Gosen as a string brand.
- **Closed:** Solinco Confidential's stiffness wording (above).
- **Confidential's shape** (above): the owner's call.

---

# v1.30 — The Prince Tour 98 2026, the newer frames' notes retuned, named gut bars on phones

**Date:** 2026-12-09
**Base:** v1.29 (the Ti.Radical MP, and the vintage Heads at 95 sq in)
**Status:** data release with one style fix.
- **The last of the nine rackets joins:** the Prince Tour 98 2026, the first Prince, a 98 with a
  16×19. It has its frame profile, a pairing for each of the 82 strings and hybrids, and seven
  gut setups. The app now has twenty rackets: 1,640 pairings and 140 gut setups.
- **The notes of the sixteen rackets added since v1.13 are retuned:** all 1,424, rewritten around
  each frame's own profile.
- **The phone gut cards** name each rating bar.

The owner's calls:
- the gut-card fix and the Prince's profile, as drafted, with the 22–26 kg range (2026-12-09);
- the Prince's notes after a sample of five, with the gut ratings, then all 89 (2026-12-09);
- the notes "read essentially the same between the rackets" (2026-12-09). The owner chose to
  retune all the newer frames now (option B of two; A was the Prince's 89 now and the rest over
  later releases). A sample of five in the Prince, then five across five other frames, came
  first; then all sixteen, approved with a review of the result (2026-12-09).

`TENNIS_DB.version` stays `0.990`.

---

## Phone gut cards

- **The bug** (the owner's report, with a screenshot, 2026-12-09): on a phone, the Natural gut
  table's four bars showed only their word, such as "Very High", with no rating name.
- **The cause:** below 900px the tables become cards and hide their header row
  (`mobile-cards.css`). The string and grip cards put each bar's name in a `::before`; the gut
  cards never did.
- **The fix**, a block at the end of `additions.css`:
  - each of the four bars gets its name, "Power", "Spin", "Comfort" and "Gut protection", on
    one row with its word and its bar, as on the string cards;
  - the name column is wider for "Gut protection";
  - a gut-crosses setup has no gut-protection rating, so its dash lines up under the other rows'
    words.
- **Desktop is unchanged**, and so are the DOM baselines (the names are CSS). One pixel view
  changes (below).

## The racket

- **In `racquets.json`:** `tour982026`, Prince Tour 98 2026, 98 sq in, 16×19, 64 RA, released
  2026. These are Tennis Warehouse's figures. It comes last in the file, so a first visit still
  opens on the Regna 100. In the menu, Prince is a new brand group between Head and Wilson, with
  this one racket.
- **Which frame:** the 2026 model, the first Tour with the ISO-Fiber layup, as sold in the US and
  Europe. Prince Japan sells its own edition (below).
- **No brand colour:** racket brands carry none in the app. Only string and grip brands do.
- **The profile:** five hands-on reviews and two articles, used for construction and specs only.
  - **Reviews:**
    - Tennis Warehouse: three testers, with scores.
    - Tennisnerd: the 2026 Tour range at hitting sessions with Prince's engineer, with a section
      on the 98.
    - TennisTraveller: one tester, with scores out of five.
    - Two videos, read from their transcripts:
      - TennCom: the 98 against the two Tour 100s, with an interview with the frames' engineer;
      - Dandan Tennis: a one-reviewer channel with a regular review format.
  - **Articles:**
    - Tennis Warehouse's product page;
    - Prince Japan's page for its edition, used for the Anti-Torque System only.
  - **Specs:** 323 g strung, 6 pts HL, swingweight 323, beam 23/23/20 mm.
  - **Construction:**
    - ISO-Fiber: the lengthwise fibres wrapped round a foam core at the top and bottom of the
      section;
    - the Anti-Torque System: Zylon woven into Textreme at 10 and 2 o'clock and in the shaft.

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Tour 98 2026 | crisp | medium | high | high | medium | high | high | 7 |

- **The closest calls**, each flagged below: stability above all, then the feel, power, launch and
  comfort.

## Tensions

- **The rule** gives 0, so the Prince takes the Regna's tensions as they are. A 98 with a 16×19
  gives a density term of −0.24, and 64 RA adds −0.14: −0.38, so 0. At 63 RA it would be −1
  (−0.52).
- **The cap** caps nothing. Tennis Warehouse rates it 48–58 lb; Tennis Warehouse Europe and
  TennisTraveller give 22–26 kg, the range kept. The highest tension is 26 kg, the maximum.
- **Prince Japan's edition** is rated 40–56 lb. Its 25 kg maximum would cap 11 items, but the
  profile describes the US and European frame.
- **The minimum** floors nothing (the owner's call, 2026-12-01). One item of 89 starts below
  22 kg: Grapplesnake Soldier, 21–23. Its note gives the band and doesn't mention the minimum.

## Notes: the Prince

- **82 pairing notes and 7 gut notes**, written to the note order with the profile as step 2. A
  sample of five was approved first, then all 89. Before the release they were retuned with the
  newer frames (below), so the notes shipped are the retuned ones: 53–63 words, median 61.
- **The texts:** the band is stated in kilograms, and no reviewer or player is named. The notes
  don't mention the other frames. The Tour 98 is "the crisp 64 RA 98", and the notes draw on:
  - the foam-cored hoop's pocket, with crisp feedback that isn't muted;
  - an arc high for a 98, which shaped, grippy strings lift further;
  - moderate free power, so slower swings take more effort;
  - spin that is easy to vary, from heavy loops to flatter drives;
  - an impact that feels solid rather than soft.

## Natural gut: the Prince

- **The Regna's seven setups**, at the Regna's tensions, with new notes.
- **Ratings set for the frame** from its profile against the Regna's, one step per rating for all
  seven setups:
  - power minus 2: medium against medium-high, as the EZONE 98 and the Gravity Tour;
  - spin plus 2: high from an easy 16×19, as the Gravity Tour and the Pure Aero 98;
  - comfort 0: high, as the Regna's, but crisp where the Regna is neutral;
  - gut protection minus 1: with high spin the strings move more and notch the gut sooner, as on
    the Gravity Tour.

  One rating word differs: setup 7's power, Med-High to Medium.
- **The feel labels** are the Regna's: they describe the setup.

## Notes: the newer frames retuned

- **Why:** the sixteen rackets added since v1.13 took the Regna's notes as their pattern and
  swapped in a description of the frame. The same string read almost the same in every one of
  them. A Boom MP 2026 note and a Blade 100 v10 note shared 86% of their three-word runs on
  average (62% now).
- **What changed:** all 89 notes of each frame, 1,424 in all: the Pure Drive 2025, EZONE 100 2025,
  Pure Aero 2026, Pro Staff 97 Classic, Blade 98 v10, Speed MP 2026, Clash 100 v3, VCORE 100 2026,
  Pure Aero 98 2026, Radical MP 2025, Gravity Tour 2025, Boom MP 2026, Ultra 100 v5, Blade 100
  v10, EZONE 98 2025 and Ti.Radical MP.
  - **The middle is new.** It is written from the frame's profile, its construction and its
    seven trait lines, and says how this string changes that frame's play. Two examples: the Boom
    MP's power grommets and the flat, hard swings that can carry long; the Speed MP's planted
    swingweight and its steadiness on returns.
  - **The opening:** each note's middle opens on the frame's RA and head, sometimes with a trait
    word ("On the light 61 RA 100").
  - **The pattern** is named only where it matters: the Ti.Radical's dense 18×20, the Pure Aero
    98's 16×20, the EZONE 98's tighter 16×19.
- **What stayed word for word:** each note's first sentence (the string's own description), its
  tension band, its gauges and how it is strung (full bed, mains or crosses, and phrases such as
  "a frequent-restring setup"). A script checked every note against v1.29's. Tensions, ratings
  and every other field are untouched.
- **The Regna 100, the Percept 100D and the Pro Tour 630 are unchanged.** Their notes were written
  around their own frames.
- **A second pass** after the first rewrite, about a hundred notes, rewritten again from each
  frame's traits:
  - about seventy notes whose frame wording was still near-identical to another frame's, most in
    the soft, high-launching group (Boom MP, Gravity Tour, Speed MP, Blade 98, Clash 100,
    Blade 100);
  - the Tourna Pro Tour note, which read the same in twelve frames;
  - a stock phrase for soft strings ("the softnesses stack: a very plush bed, long dwell, extra
    pace and a launch above…"), in 29 notes.
- **No unsourced claims:** six Blade 100 drafts credited a firmer string with steadying the frame
  against heavy pace. No source says a string changes a frame's stability, so they were reworded
  before they reached the data.
- **Length:** 45–63 words, median 58 (60 before); 81,859 words in all, 84,723 before.
- **How alike the notes are now.** The measure is the share of a note's three-word runs found in
  the same string's note for another frame. The string's first sentence, the band and how it is
  strung are the same in every frame by design, so the figures never reach zero.
  - **The sixteen:**
    - averaged over the other frames: 41–48%, down from 44–57%;
    - with the closest frame: 51–66%, down from 56–86%.
  - **The Regna:** its notes are unchanged, but the others no longer reuse its wording. 41% and
    55%, down from 54% and 72%.
  - **Close pairs**, the frame part alone (after the first sentence, before the band):

| Pair | v1.29 | v1.30 |
|---|---:|---:|
| Pure Aero 2026 / Pure Aero 98 2026 | 56% | 38% |
| Gravity Tour 2025 / Boom MP 2026 | 57% | 32% |
| Blade 98 v10 / Blade 100 v10 | 50% | 32% |
| Speed MP 2026 / Gravity Tour 2025 | 51% | 29% |
| Clash 100 v3 / Blade 100 v10 | 59% | 43% |
| EZONE 100 2025 / EZONE 98 2025 | 26% | 23% |
| Pure Drive 2025 / Pure Aero 2026 | 39% | 23% |
| Regna 100 / Blade 100 v10 | 34% | 16% |

## Tests

- **The round trip** sets the Prince aside as well (`ADDED_RACQUETS`: 82 pairings and 7 gut
  setups). The retuned rackets were set aside already, so the retune doesn't touch it.
- **Smoke:** 140 gut setups.
- **Labels:** the data's twenty in `racquetGroups`: Babolat, Head, Prince, Wilson, then Yonex.
- **Search:** twenty rackets in the Rackets group.
- **Ten rackets** (the file keeps its name): the test runs on the data's twenty. The menu lists the
  Tour 98 2026 under Prince, with its specs. The card menu, the compare menu and search have
  twenty.

## Baselines updated

Approved on 2026-12-09, then `--update-snapshots=all`:

- **New:** one pixel view, "Tour 98 2026" (at both sizes), and two DOM scenarios, the racket with
  Toroline and with Natural gut. That makes 35 views and 60 scenarios.
- **Changed:**
  - **The phone gut cards:** "Natural gut table (Pro Tour 630)" on the phone.
  - **The racket menu** gains the Prince group: the "racket menu open" view at both sizes and its
    DOM scenario.
  - **The retuned notes:** the sixteen frames' desktop views and their 32 DOM scenarios (with
    Toroline and with Natural gut). Their phone views show no notes on the first screen.
  - **Where the pointer rests after a menu pick**, since the Prince moves the options:
    - the Radical MP 2025 and Speed MP 2026 phone views lose a hover on the Solinco chip (282
      pixels each, under the 0.1% tolerance but kept as a real change);
    - the Ti.Radical MP phone view's hover moves from Natural gut to Solinco.
- **Restored:** fifteen other images that differed, only below the per-pixel threshold.

---

## Data corrections

None. The retune rewrites how each note relates the string to the frame; it corrects no fact, so
no note carries a parenthetical.

## Flags left open

Since v1.29, plus these. Where a review disagrees, the word rests on the others.

**Tour 98 2026:**

- **The reviews:**
  - Tennis Warehouse: Chris, Brittany and Michelle, July 2026, with scores.
  - Tennisnerd: Jonas Eriksson, the 2026 range at hitting sessions with Prince's engineer, with a
    section on the 98.
  - TennisTraveller: one tester, with rackets sent by Tennis Warehouse Europe; scores out of five.
  - TennCom: Beckett, the 98 against the 100s, with an interview with Prince's engineer; read
    from the transcript.
  - Dandan Tennis: a one-reviewer channel with a regular review format; read from the transcript.
  - **Not counted:**
    - Lucas Pouille's playtest video, a single pro's test;
    - Tennis Tension Lab (specs, no playtest);
    - The Tennis Tribe's roundup;
    - Tennis Warehouse's Tour 98 against Blade 98 video (the same publisher as its review);
    - Tennis Warehouse's customer reviews;
    - two YouTube videos not read: "Racquet Review: 2026 Prince Tours" and "Tour 98 vs Phantom
      100P".
- **Stability, the closest call.** "Medium" follows TennCom's ranking against a racket in the app;
  "high" would follow TennisTraveller and Tennis Warehouse.
  - TennisTraveller gives it 5 of 5.
  - Tennis Warehouse scores it 8.5 and counts it among the positives.
  - Dandan Tennis finds it steadier than the Gravity Tour (medium here).
  - TennCom finds it much improved but behind the Pure Aero 98 (medium here), with off-centre
    hits dropping off.
- **Feel.** "Crisp"; "neutral" would follow Tennis Warehouse.
  - TennCom finds it crisp and pure, with a lot of pocketing.
  - Tennisnerd finds it crisper and more responsive than the last Tour 98.
  - Dandan Tennis finds it slightly crisp and solid, neither muted nor stiff.
  - TennisTraveller finds it very direct.
  - Tennis Warehouse finds it plush and silky without being muted.
- **Power.** "Medium"; "low-medium" would follow Tennis Warehouse and TennisTraveller.
  - **Above it:**
    - Tennisnerd finds more than the Blade 98 (low-medium here);
    - Dandan Tennis finds more than the Gravity Tour (medium) and the Radical MP (low-medium).
  - **Below it:**
    - Tennis Warehouse's testers found modest free power (8.1), and two wanted more;
    - TennisTraveller gives power 3 of 5, its lowest score;
    - Tennis Warehouse's product page says low-medium;
    - Tennisnerd finds the EZONE 98 (medium) more powerful.
- **Launch.** "High"; "medium" if two comparisons and a warning aren't enough.
  - Dandan Tennis finds it a little higher than the Gravity Tour (high here), enough to trouble
    many players.
  - TennCom warns that shaped strings and the flexing hoop can send the ball high.
  - Tennisnerd finds the EZONE 98's launch lower.
  - Tennis Warehouse and TennisTraveller say nothing.
- **Comfort.** "High"; "medium" would weigh the firmer reports.
  - Tennis Warehouse scores it 8.6, and Chris finds it plush and comfortable. TennisTraveller
    gives it 4 of 5.
  - Firmer reports: Dandan Tennis finds the impact harder and a little stiff; Tennisnerd and
    Tennis Warehouse's Michelle find it firmer than the last generation.
- **Spin and control:** "high" for both; all five agree.
- **Specs:**
  - Kept: Tennis Warehouse's strung figures, 323 g, 6 pts head-light, swingweight 323, beam
    23/23/20 mm.
  - Tennisnerd lists a 21/21/19 mm beam and a 320 mm unstrung balance.
  - Prince Japan lists 23.5/23.5/21 mm, with 305 g, 315 mm and a 290 swingweight unstrung.
- **Stiffness:** 64 RA from Tennis Warehouse. TennisTraveller and Tennis Tension Lab give the
  same figure, probably taken from it, so there is no independent second figure. At 63 RA the
  offset would be −1.
- **Construction:**
  - ISO-Fiber is described by Prince's engineer in TennCom's video. Tennis Warehouse's page lists
    it, with foam placed for comfort.
  - Zylon: TennisTraveller's spec line says Twaron, but its text and both makers' pages say
    Zylon, so Zylon is kept.
  - Prince Japan's page lists more: P.V.S II elastomer in the handle and shaft, a two-piece
    throat, Expand Holes, an X-Morph section and "Made in China". That page is for its own
    edition, grey-blue and turquoise, rated 40–56 lb. Tennis Warehouse's page for the US and
    European frame lists none of these, so they are left out.
- **Release:** Prince Japan sold its edition from late November 2025. The profile takes the model
  year, 2026.

**All rackets:**

- **Solinco Confidential's stiffness wording:** its first sentence reads "Four-sided co-poly at
  1.00 kg/mm, between Tour Bite and Hyper-G in stiffness" in all twenty rackets. Its 1.00 kg/mm
  is below both, Tour Bite at 1.12 and Hyper-G at 1.10 (Racketpedia's figures for all three).
  Found in the retune and left as it is, since the retune keeps first sentences word for word. It
  waits for the owner's call as a data correction.
- **The closest pair after the retune** is the Clash 100 v3 and the Blade 100 v10, at 43% of
  their frame wording. Both are flexible, muted 100s with a high launch, so their notes describe
  much the same play.

## Verification

`npm run check` passes: 402 Vitest tests (the tests above changed; none added), and the browser
suite, 133 passed and 61 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  Percept's 89 notes last, and the seventeen added rackets set aside.
- **The notes:** all 1,513 notes of the seventeen rackets added since v1.13 are 45–63 words and
  name their frame's RA. The 1,424 retuned notes keep v1.29's first sentences word for word,
  checked by script against v1.29's data. The validators pass, the praise and price words
  included.
- **iOS:** not rebuilt; nothing native changed. The app takes the new racket, the notes and the
  gut-card fix at its next `npm run build:ios`.

## File size

| | v1.29 | v1.30 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 1,156,204 | 1,184,061 | +27,857 |
| gzip | 137,575 | 160,608 | +23,033 bytes |

Almost all of it is data, measured as JSON:

| | Total | Pairings | Gut setups | Racket and profile |
|---|---:|---:|---:|---:|
| Tour 98 2026 | 48,685 | 39,004 | 5,056 | 4,625 |
| The sixteen frames' retuned notes | −22,714 | −20,642 | −2,072 | |

The gut-card CSS adds 1,887 bytes. The retuned notes are shorter but repeat less from frame to
frame, so they compress less: the page grows more compressed than its raw size suggests. It now
passes 1.18 MB, 161 KB compressed.

## Still open

Unchanged from v1.29, except:

- **Closed:** the nine more rackets. All nine are in, the Prince Tour 98 2026 the last.
- **Next: Gosen as a string brand** (the owner's wish, 2026-12-08, after the batch of rackets).
- **Solinco Confidential's stiffness wording** (above): the owner's call as a data correction.

---

# v1.29 — The Ti.Radical MP, and the vintage Heads at 95 sq in

**Date:** 2026-12-09
**Base:** v1.28 (the Blade 100 v10 and the EZONE 98 2025)
**Status:** data release. The vintage frame joins: the Head Ti.Radical MP, a 95 with an 18×20,
released in 1999. It has its frame profile, a pairing for each of the 82 strings and hybrids,
and seven gut setups. The app now has nineteen rackets. Both vintage Heads, the Ti.Radical and
the Pro Tour 630, now give their strung area, 95 sq in, instead of the 98 Head listed. The
owner's calls:
- the profile approved as drafted, with Tennis Warehouse's 65 RA kept over the reviews' reading
  (2026-12-09; option A of two);
- the notes approved after a sample of five, with the gut ratings, then all 89 with the screens
  (2026-12-09);
- both vintage Heads at 95 sq in over Head's listed 98 (2026-12-09; option A of two), the
  Ti.Radical's notes after a sample of five, then all with the screens.

`TENNIS_DB.version` stays `0.990`.

---

## The racket

- **In `racquets.json`:** `tiradicalmp`, Head Ti.Radical MP, 95 sq in, 18×20, 65 RA, released
  1999. The pattern and RA are Tennis Warehouse's spec-listing figures; the head size is the
  strung area (below). It comes last in the file, so a first visit still opens on the Regna 100.
  In the menu it comes last of six Heads, after the Speed MP 2026.
- **Which frame:** the 1999 frame, the first Radical with titanium, made in Austria.
- **A vintage frame:** released more than ten years ago, so the vintage rule applies (since
  v1.26): vintage-racket channels and single players' reviews may count, and one review is
  enough. It has four reviewers.
- **The profile:** four hands-on reviews, players' reports from two Talk Tennis threads, and three
  articles, used for construction and specs only.
  - Reviews: Tennisnerd (a reader's review of a frame bought again), Tennis Coffee (a video in
    Italian, read from its transcript), Straight To The Point Tennis (a video, read from its
    chapter titles) and Tennis Warehouse's 2001 i.Radical review, whose testers played the
    Ti.Radical MP side by side.
  - Articles: Tennis Warehouse's spec listing, its 2003 Liquidmetal Radical review (for the line's
    history) and Tennishead's history of the Radical.
  - Specs: 305 g strung, 3 pts HL, swingweight 312, beam 21 mm.
  - Construction: graphite with titanium (a titanium mesh shows in the throat), TwinTube, a
    constant 21 mm beam, and made in Austria.

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Ti.Radical MP | neutral | low | low | medium | medium | high | high | 9 |

- **The closest calls**, each flagged below: the feel, the launch (one review), the spin and the
  stability. The stiffness figure is flagged too.

## Tensions

- **The rule** gives −2: the Regna's tensions less 2 kg, as the Clash 100 v3. A dense 18×20 on a
  95 gives a density term of −2.40, and 65 RA adds nothing: −2.40, so −2. It would stay −2 for
  any RA from 65 to 71; at 64 it would be −3 (−2.55). At the listed 98 it was −2.07, the same
  offset.
- **The cap** caps nothing. Tennis Warehouse rates it 50–62 lb, read as 23–28 kg; the highest
  tension after the shift is 24 kg. So all 89 items (82 pairings, 7 gut setups) take the Regna's
  tensions less 2 kg. Ranges keep their width; splits and prestretch move down whole.
- **The minimum** floors nothing (the owner's call, 2026-12-01). The notes give the bands and
  don't mention it. 88 of 89 start below 23 kg (71 ranges, 17 splits), 48 of them wholly below:
  11 by 1 kg, 35 by 2, 41 by 3 and Grapplesnake Soldier (19–21) by 4. Only Truffle X (23 kg with
  5% prestretch) is not. These are the Clash 100 v3's counts exactly: the same minimum and the
  same offset.

## Notes

- **82 pairing notes and 7 gut notes**, written to the note order with the profile as step 2:
  49–63 words, median 61. A sample of five was approved first, then all 89.
- **The texts:** as for the rackets before it, the band is stated in kilograms, a disputed
  stiffness gets no figure, and no reviewer or player is named. The Ti.Radical is "the light,
  low-powered 65 RA 95" (written as 98, then changed with the head size): contact flexes but
  feedback stays clear, soft strings add the pace the frame holds back and lift the ball above
  its low line, and in the dense 18×20 snapback is limited, so edges carry the spin. The notes
  don't mention the other frames.

## Natural gut

- **The Regna's seven setups**, at the Regna's tensions less 2 kg, with new notes.
- **Ratings set for the frame** from its profile against the Regna's, one step per rating for all
  seven setups:
  - power minus 6: low against medium-high, one step past the low-medium frames' minus 4 (the Pro
    Staff 97 Classic, the Blade 98 v10, the Radical MP 2025);
  - spin minus 3: both medium, but on the densest bed of the frames added since v1.13, one past
    the 98s with a 16×19 (minus 1);
  - comfort plus 1: both high and both 65 RA; the reviews find it flexing and easy on the arm, as
    the Blade 98 and the EZONE 98 (plus 1). One player's wrist complaint keeps it from plus 2;
  - gut protection plus 3: the dense bed lets the strings move least, so the gut notches least;
    more than the EZONE 98's plus 1 for a tighter 16×19.

  Eight rating words differ:
  - setup 1: power Very High to High, spin Med-High to Medium, gut protection High to Very High;
  - setup 2: power High to Med-High;
  - setup 3: power Very High to High;
  - setups 5 and 7: power Med-High to Medium;
  - setup 6: spin Med-High to Medium.
- **The feel labels** are the Regna's: they describe the setup.

## The vintage Heads at 95 sq in

- **Why:** Head listed both frames at 98 sq in (630 cm²), but its old labels ran about 3 sq in
  over the area inside the hoop, which is what a head size gives.
  - **Head's own relabelling:** Tennis Warehouse's review of the Graphene Touch Prestige MP
    (January 2018) gives its official size as 95 sq in (613 cm²), the same size as the previous
    Prestige MP listed as 98, because Head had moved to measuring the inner hoop. The Prestige
    MPs descend from the Pro Tour 630's PT57 mould.
  - **Pro Tour 630:** Tennisnerd's history of Head's frames, one of its sources, calls the PT57
    frames, from 1993, "630 (95)" in size. A Talk Tennis player gives the Pro Tour 630 and the
    Prestige MPs as 95s (613 cm²), listed as 98.
  - **Ti.Radical MP:** on a different mould, the PT113 it shares with the 2001 i.Radical.
    Tennisnerd's review gives its actual size as 615 cm², 95 sq in, and the old Radicals as 95s.
    The Talk Tennis player measured a Liquidmetal Radical, on what the player believes is the
    i.Radical's mould, at 95.
- **The data** (`scripts/vintage-heads.ts`, a one-off kept for provenance; it asserts its counts,
  and ran on a sample of five first):
  - both rackets' `headSizeSqIn`, 98 to 95;
  - **Pro Tour 630:** a data correction (below). None of its notes or profile texts gives the
    size, so only the card and the menu change;
  - **Ti.Radical MP:** new in this release, so nothing published changes. "65 RA 98" became
    "65 RA 95" in all 89 notes, once in each, and "A 98" became "A 95" in its summary.
- **Tensions:** unchanged. At 95 the rule gives −2.40 for the Ti.Radical, still −2, and −3.40 for
  the Pro Tour 630, still −3, so the 630's fit to the rule stands.

## Tests

- **The round trip** sets the Ti.Radical aside as well (`ADDED_RACQUETS`: 82 pairings and 7 gut
  setups). It also declares the Pro Tour 630's head size, 98 to 95 (`PT630_HEAD`), applied with
  the Regna's RA.
- **Smoke:** "PT630 98 sq in" becomes "PT630 95 sq in".
- **Ten rackets** (the file keeps its name): the test runs on the data's nineteen. The menu lists
  the Ti.Radical MP last under Head, with its specs, and both vintage Heads at 95 sq in.
- **Counts:**
  - nineteen rackets in the menu, the compare menu and search;
  - six Heads in `racquetGroups`;
  - 133 gut setups.
- **The vintage rule's test** checks the data in 2003, when neither the Pro Tour 630 (1994) nor
  the Ti.Radical MP (1999) was ten years old: both fall short of five reviewers, so the test now
  expects both. The rule is unchanged.

## Baselines updated

Approved with screenshots on 2026-12-09, then `--update-snapshots=all`:

- **New:** one pixel view, "Ti.Radical MP" (at both sizes), and two DOM scenarios, the racket
  with Toroline and with Natural gut. That makes 34 views and 58 scenarios.
- **Changed:**
  - **The racket menu** gains the Ti.Radical MP under Head, and both vintage Heads read 95 sq in:
    the "racket menu open" view at both sizes and its DOM scenario.
  - **The Pro Tour 630's size line**, 95 sq in: the "Pro Tour 630" view at both sizes (12 pixels
    each, under the 0.1% tolerance but kept as a real change) and five DOM scenarios that show
    it: "frame details open, then the Pro Tour 630", "Natural gut on all racquets", "Pro Tour
    630, sort by stiffness twice", "search Enter switches to a racket" and "strings carry over on
    a racket switch".
  - No view changes where the pointer rests after a menu pick.
- **Restored:** every other image that differed, only below the per-pixel threshold: eighteen
  after the new racket, sixteen after the head size.

---

## Data corrections

- **Pro Tour 630 head size:** 98 to 95 sq in, its strung area (the owner's call, 2026-12-09).
  v0.990 to v1.28 showed Head's listed 98; v1.12 flagged "really 95" and kept it. None of the
  630's notes gives the size, so no note carries a parenthetical; the card and the menu change,
  and the round trip declares it.

## Flags left open

Since v1.28, plus these. Where a review disagrees, the word rests on the others.

**Ti.Radical MP:**

- **Stiffness:** 65 RA, Tennis Warehouse's spec listing (the owner's call, 2026-12-09). The
  reviews read it as more flexible than the i.Radical, which Tennis Warehouse gives 64: its
  tester finds the i.Radical noticeably stiffer, and a Talk Tennis player finds it more brittle
  and stiffer than the Ti. The reviews give no figure. At 64 the offset would be −3, the Pro
  Tour 630's; at the listed 98 it took 62.
- **The reviews:**
  - Tennisnerd's is a reader's review, strung with a soft poly at 22 kg.
  - Tennis Coffee played a matched pair, a little under the listed weight and balanced down to
    32.3 cm, strung with Head Lynx Touch 1.30 at 23/22, a bed the reviewer found too stiff.
  - Straight To The Point Tennis has no captions or text on screen, so only its chapter titles,
    which carry the scores, could be read.
  - Tennis Warehouse's 2001 review is of the i.Radical. It counts for the Ti.Radical MP because
    the testers played the two side by side: one tester's comparison and the two measured
    swingweights.
  - Not counted: a "Ti Radical Elite" video (a different, pre-strung frame); Windsor's
    old-against-new video and LAFINO's history interview (no play of this frame); a video of a
    player's 1999 racket (a pro stock frame); My Racket Sports (a spec sheet that gives 16×19,
    wrong); a sale listing with mismatched specs.
- **Feel, the closest call.** "Neutral": it flexes, but the feedback is clear rather than muted;
  "damped" would rest on the flex alone.
  - Tennisnerd: a clear, low sound and good feedback.
  - Tennis Warehouse's tester: the i.Radical noticeably stiffer, without the Ti's flexy feel, with
    a little less comfort and feel.
  - Talk Tennis: light and flexible (one player); the i.Radical more brittle and stiffer (a
    second); a third didn't care for its feel, with no detail.
- **Power.** "Low", the spec listing's level; "low-medium" would split the difference.
  - Tennisnerd: low, with a constant depth hard to hold. A Talk Tennis player asks where the
    power is.
  - Tennis Coffee: short of power with a stiff string bed, but the frame gives power to a strong,
    technical swing.
  - Straight To The Point scores it 7 of 10.
- **Launch** rests on Tennisnerd alone: the ball doesn't bounce high and flat shots work well.
  "Low"; "medium" if one review isn't enough.
- **Spin.** "Medium"; "high" would follow Tennis Coffee.
  - Tennisnerd: enough. Straight To The Point: 5 of 10.
  - Tennis Coffee's description says it spins a lot despite the 18×20 and the midplus head; in
    the video the reviewer reads the titanium mesh as easing spin and the dense pattern as
    working against it.
- **Stability.** "Medium"; "high" would follow Straight To The Point's score.
  - Straight To The Point scores it 8 of 10, with net play 4.
  - Tennis Warehouse's tester finds the stiffer i.Radical more stable than the Ti; a Talk Tennis
    player finds the later, more substantial Radicals volley more comfortably.
  - Tennisnerd finds it maneuverable and composed, and a reader asks how to add plow-through.
- **Comfort.** "High". Tennisnerd finds it comfortable, Straight To The Point scores 9, and
  Tennis Warehouse's tester gives it more comfort than the i.Radical. One Talk Tennis player's
  wrist hurt on sudden balls.
- **Control.** "High". Tennisnerd finds it composed and precise, volleys above all; Tennis Coffee
  finds it precise, with a high-control pattern; Straight To The Point scores 9.
- **Specs:**
  - Weight: 305 g strung (Tennis Warehouse, kept); Tennishead gives 295 g, likely unstrung.
  - Swingweight: 312 (Tennis Warehouse's listing, and measured in its i.Radical review, kept); a
    Tennisnerd reader measured about 325 strung.
  - Head: 95 sq in, the strung area (above); Head and Tennis Warehouse's listing give 98.
- **Versions:** Talk Tennis mentions lighter L4 and L5 versions; the profile describes the
  standard MP.
- **Edition:** Tennishead says 1999 brought a whole new mould and the first Radical with
  titanium; Tennis Warehouse says the Ti kept the TwinTube design and added titanium. The two
  agree; both are cited.
- **Construction:** Tennis Coffee reads the titanium mesh as softening the throat and easing
  spin; nothing else says so, so the line names the mesh only.
- **Name:** Tennis Warehouse lists it as the Ti.Radical Midplus, and v1.26 to v1.28 called it the
  Radical Ti Midplus; the card reads "Ti.Radical MP", as the other Head MPs.
- **Tension range:** Tennis Warehouse's 50–62 lb.

**Both vintage Heads:**

- **The head size:** the one source for 98 beyond Head's labels is Tennis Warehouse's listing of
  the Pro Tour 2.0 (2020), on a similar mould, at 98. Tennisnerd gives that frame 95.
- **How Head measured:** the usual explanation is that Head measured the outside of the hoop. A
  Talk Tennis player points out that a Pro Tour 630 measured outside would come to nearer
  700 cm² than 630, so the labels are read as running large, whatever the method.
- **Closed:** the Pro Tour 630's head size (v1.12), now 95.

## Verification

`npm run check` passes: 402 Vitest tests (the tests above changed; none added), and the browser
suite, 129 passed and 59 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  Percept's 89 notes last, and the sixteen added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the new racket at its next
  `npm run build:ios`.

## File size

| | v1.28 | v1.29 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 1,106,933 | 1,156,204 | +49,271 |
| gzip | 133,630 | 137,575 | +3,945 bytes |

All of it is data, measured as JSON:

| | Total | Pairings | Gut setups | Racket and profile |
|---|---:|---:|---:|---:|
| Ti.Radical MP | 49,272 | 39,439 | 5,021 | 4,812 |

The page now passes 1.15 MB, 138 KB compressed.

## Still open

Unchanged from v1.28, except:

- **Nine more rackets:** eight of nine are in. The last is the Prince Tour 98 2026 in v1.30, the
  first Prince, a new brand in the menu, on five reviews, its profile shown first, then a sample
  of five notes, then the rest.
- **Closed:** the vintage frame, now the Ti.Radical MP.
- **The newer Heads' head sizes:** one Talk Tennis player measured a 2021 Radical MP at about
  95.5–96.5 sq in against its listed 98, and a Graphene Touch Speed MP at 98.5 against its 100.
  The Heads from 2025 and 2026 (the Boom MP, Gravity Tour, Radical MP and Speed MP) keep their
  listed sizes until a measurement of those frames turns up.

---

# v1.28 — The Blade 100 v10 and the EZONE 98 2025

**Date:** 2026-12-08
**Base:** v1.27 (the Boom MP 2026 and the Ultra 100 v5)
**Status:** data release. Two more of the nine rackets join: the Wilson Blade 100 v10, a 100, and
the Yonex EZONE 98 2025, a 98, both with a 16×19. Each has its frame profile, a pairing for each
of the 82 strings and hybrids, and seven gut setups. The app now has eighteen rackets. The
owner's calls:
- both profiles approved as drafted (2026-12-08);
- the notes approved after a sample of five for each racket, with the gut ratings, then all 178
  with the screens (2026-12-08).

`TENNIS_DB.version` stays `0.990`.

---

## The rackets

- **In `racquets.json`:**
  - `blade100v10`, Wilson Blade 100 v10, 100 sq in, 16×19, 61 RA;
  - `ezone982025`, Yonex EZONE 98 2025, 98 sq in, 16×19, 63 RA.

  These are Tennis Warehouse's lab figures. Both rackets come last in the file, so a first visit
  still opens on the Regna 100. In the menu, the Blade 100 v10 comes second of five Wilsons,
  after the Blade 98 v10, and the EZONE 98 2025 first of five Yonex frames.
- **Which frames:**
  - the Blade 100 v10 is the 2026 model, the 10th generation, on a constant 22 mm beam;
  - the EZONE 98 2025 is the 8th generation, on a new mould.
- **The Blade's profile:** five hands-on reviews and two articles, Tennis Warehouse's and
  Wilson's product pages, used for construction and specs only.
  - Reviews: TennisCompanion (a full playtest with scores), Tennisnerd (the whole V10 range, with
    a section on the 100), Sportega (two testers, one playing the 100 against the 100 Pro), and
    two videos, read from their transcripts (Solow Sports, and TennCom with two players).
  - Specs: 318 g strung, 4 pts HL, swingweight 319, beam 22/22/22 mm.
  - Construction: SI3D, the FortyFive° layup, the X-Loop shoulders and Direct Connect.
- **The EZONE's profile:** five hands-on reviews and three articles, Tennis Warehouse's product
  page and two of Yonex's, used for construction and specs only.
  - Reviews: Tennis Warehouse (four testers), Tennisnerd, Tennis.com, Tennis Express (a written
    playtest) and Rackets & Runners (a video, read from its transcript).
  - Specs: 323 g strung, 6 pts HL, swingweight 320, beam 23.8/24.5/19.5 mm.
  - Construction: the isometric head, the tapered inner frame, Minolon (silk in the sides of the
    shaft), the Vibration Dampening Mesh in the handle, 2G-Namd Speed, and made in Japan.

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Blade 100 v10 | damped | medium | high | medium | medium | high | high | 7 |
| EZONE 98 2025 | damped | medium | low | medium | high | high | high | 8 |

- **The closest calls**, each flagged below: the Blade's feel and launch, and the EZONE's spin
  and stability.

## Tensions

- **The rule** gives −1 to both: the Regna's tensions less 1 kg, as the Boom MP 2026.
  - **Blade 100 v10:** the Regna's 100 sq in head and 16×19, so the density term is 0 and the
    offset comes from the RA alone. 61 RA gives −0.57, so −1. It would stay −1 for any RA from
    55 to 61.
  - **EZONE 98 2025:** a 98 head on the Regna's 16×19, so the bed is a little denser: the density
    term is −0.24 and the RA term −0.29, together −0.52, so −1. It would stay −1 for any RA from
    57 to 63; at 64 it would be 0.
- **The cap** caps nothing. The Blade is rated 47–57 lb, read as 21–26 kg, and the EZONE 45–60
  lb, read as 20–27 kg; the highest tension after the shift is 25 kg on both. So all 178 items
  (164 pairings, 14 gut setups) take the Regna's tensions less 1 kg. Ranges keep their width;
  splits and prestretch move down whole.
- **The minimum** floors nothing (the owner's call, 2026-12-01). The notes give the bands and
  don't mention it.
  - **Blade 100 v10:** one of 89 starts below 21 kg: Grapplesnake Soldier at 20–22, by 1 kg.
    None is wholly below.
  - **EZONE 98 2025:** none starts below 20 kg.

## Notes

- **164 pairing notes and 14 gut notes**, written to the note order with each profile as step 2:
  the Blade's 50–63 words, median 61; the EZONE's 50–63, median 59. A sample of five for each
  was approved first, then all 178.
- **The texts:** as for the rackets before them, the band is stated in kilograms, a disputed
  stiffness gets no figure, and no reviewer or player is named.
  - **The Blade** is "flexible, muted" at 61 RA: soft, quiet contact, free depth that soft
    strings add to, and a high launch that firm strings bring down and soft ones lift further.
    Its notes name the open 16×19.
  - **The EZONE** is "plush, damped" at 63 RA: muted feedback, easy depth, and a low line that
    firm strings keep and soft ones lift. Its notes name the 98's 16×19.

## Natural gut

- **The Regna's seven setups** for each frame, at the Regna's tensions less 1 kg, with new notes.
- **Ratings set for each frame** from its profile against the Regna's, one step per rating for
  all seven setups:
  - **Blade 100 v10:**
    - power minus 2: medium against medium-high, as the Gravity Tour;
    - spin 0: both medium, on the Regna's head and pattern;
    - comfort plus 1: both high, on a softer 61 RA frame, as the Blade 98 and the Speed MP; one
      review found it only reasonably comfortable, so not the Boom's plus 2;
    - gut protection plus 1: a flexible frame without wide grommets, as the Blade 98.

    One rating word differs: setup 7's power, Med-High to Medium.
  - **EZONE 98 2025:**
    - power minus 2: medium against medium-high;
    - spin minus 1: medium, a 98 with a 16×19 and a low launch, as the Blade 98 and the Radical
      MP;
    - comfort plus 1: both high, a little softer and more damped than the Regna;
    - gut protection plus 1: a little softer than the Regna, with a tighter bed that lets the
      strings move less.

    Three rating words differ: setups 1 and 6 go from Med-High to Medium in spin, and setup 7
    from Med-High to Medium in power.
- **The feel labels** are the Regna's on both frames: they describe the setup.

## Tests

- **The round trip** sets both new rackets aside as well (`ADDED_RACQUETS`: each racket, 82
  pairings and 7 gut setups).
- **Ten rackets** (the file keeps its name): the test runs on the data's eighteen. The menu lists
  the Blade 100 v10 second under Wilson and the EZONE 98 2025 first under Yonex, with their
  specs.
- **Counts:**
  - eighteen rackets in the menu, the compare menu and search;
  - five Wilsons and five Yonex frames in `racquetGroups`;
  - 126 gut setups.

## Baselines updated

Approved with screenshots on 2026-12-08, then `--update-snapshots=all`:

- **New:** two pixel views, "Blade 100 v10" and "EZONE 98 2025" (at both sizes), and four DOM
  scenarios, each racket with Toroline and with Natural gut. That makes 33 views and 56
  scenarios.
- **Changed:**
  - **The racket menu** gains the Blade 100 under Wilson and the EZONE 98 under Yonex. This
    changes the "racket menu open" view at both sizes and its DOM scenario (two new options).
  - **Three phone views** change where the pointer rests after the menu pick. The menu is two
    options longer, so the pointer now rests over a different chip, or none:
    - on the Boom MP 2026 it leaves Solinco, which loses its hover (282 pixels);
    - on the Radical MP 2025 it rests on Solinco and shows that chip's hover (282 pixels);
    - on the Pro Tour 630 it leaves Natural gut, which loses its hover (157 pixels).

    All three are under the 0.1% tolerance but kept as real changes. The app itself is
    unchanged.
- **Restored:** twelve views differed only below the per-pixel threshold.

---

## Data corrections

None: the rackets are new.

## Flags left open

Since v1.27, plus these. Where a review disagrees, the word rests on the others.

**Blade 100 v10:**

- **The reviews:** Sportega's two testers and its editorial team count as one reviewer, and
  TennCom's two players as one. Not counted:
  - Tennis Warehouse, which has reviewed only the Blade 100 Pro;
  - Tennis Express and Tennis Gear Guide, which played only the 98s;
  - Sturdy Racquets, whose page is shop copy without a playtest.
- **Feel, the closest call.** "Damped"; "neutral" would split the difference.
  - TennCom: very soft and flexing, plush and a little muted.
  - Tennisnerd: the range muted, though cleaner than the v9.
  - Sportega's second tester: less lively than the 100 Pro, with less feedback.
  - Solow Sports: smooth.
  - TennisCompanion alone: crisp and responsive, with less pocketing than it likes, despite the
    61 RA.
- **Launch** rests on TennisCompanion alone: higher than control frames with smaller heads, with
  targets lowered over the net and flat drives harder to keep in. The others say nothing of
  trajectory. "High"; "medium", as the Blade 98, if one review isn't enough.
- **Power.** "Medium", one step above the Blade 98.
  - TennisCompanion: moderately high (8.6). Tennisnerd: noticeably more than the 98, more free
    power on serves. Sportega: easier energy.
  - Solow Sports: tame and short of power. TennCom: little free power, but a punch on full
    swings.
  - Tennis Warehouse's spec listing says low-medium.
- **Stability.** "Medium". TennisCompanion scores it 8.5 for its weight, with limited
  plow-through and more mass wanted against heavy serves; TennCom finds it folds against pace;
  Sportega finds the Blade's stability kept.
- **Comfort.** "High"; "medium" would follow TennisCompanion, which finds it reasonably
  comfortable but not a standout, and firmer off centre. TennCom finds it soft on the arm.
- **Spin.** "Medium", as the Blade 98. TennisCompanion scores topspin 8.7 but says spin isn't its
  defining trait; TennCom finds more than the Blade 98.
- **Construction:**
  - StableFeel+ is left out. Tennis Warehouse's product page lists it for the 100; Wilson's own
    page doesn't, and Tennis Express and Sportega put StableFeel+ and Turbo Taper on the 98s
    only.
  - Wilson's page also lists Elite Spec Tolerance. Its name holds a word the `praise-price` rule
    keeps out of shown text, so it is left out too; the rule isn't loosened.
- **Specs:**
  - RA: 61 (Tennis Warehouse and TennisCompanion, kept), 60 (Tennis Express), 62 (Sturdy
    Racquets and Tennis Gear Guide). At 62 the offset would be 0 (−0.43).
  - Solow Sports quotes 55 RA and a 314 swingweight.
  - Balance: Sturdy Racquets says even, against Wilson's own 316 g with a 33 cm strung balance,
    about 4 points head-light. The specs are Tennis Warehouse's, as TennisCompanion's.

**EZONE 98 2025:**

- **The reviews:** Rackets & Runners' is an early review, played with an injured ankle, against
  the previous EZONE 98 and the DR 98. Tennis World Store's review didn't load: the site was
  down.
- **Spin, the closest call.** "Medium"; "high" would follow Tennis Warehouse.
  - Tennis Warehouse: great access to spin (topspin 8.7).
  - Rackets & Runners: more than average for a 98, short of the spin frames.
  - Tennis.com: a conservatively spaced pattern, not a big spin producer.
  - Tennisnerd: not the spinniest. Tennis Express: a touch flatter than the EZONE 100.
- **Stability.** "High", as the Blade 98; "medium" would follow Tennis.com, which says
  high-level players may want more against big shots.
  - Tennis Warehouse lists plow-through as a positive, though two testers want more mass.
  - Tennisnerd: above average for a 98, solid at a 320 swingweight.
  - Tennis Express: stable and planted. Rackets & Runners: steady for its swingweight.
- **Power.** "Medium".
  - Tennis Express: control-leaning and lower-powered.
  - Rackets & Runners: far more than average for a 98, with more easy depth and less top-end
    pace than the previous model.
  - Tennis Warehouse scores it 8.6, Tennis.com finds enough to respect, and Tennisnerd more than
    before. Tennis Warehouse's spec listing says low-medium.
- **Launch.** "Low", one step under the EZONE 100's "medium", as Tennis Express says it hits a
  touch flatter. Tennisnerd and Tennis Express find a lower launch, Rackets & Runners a more
  consistent, less launchy ball than before, Tennis.com an easy flat drive.
- **Feel.** "Damped": all five find it plush and dampened. Tennis Warehouse and Tennis Express
  find it close to the ball; Tennis.com finds minimal feedback and Rackets & Runners a mushy,
  less close feel than the DR 98. The line says muted, not numb, and makes no claim either way
  on closeness.
- **Specs:**
  - RA: 63 (Tennis Warehouse, kept), 62 (Tennis.com), 64 (Tennis Express); Rackets & Runners
    measured 58 strung, and the previous model 63 on the same machine. At 64 the offset would be
    0 (−0.38); at 62 it stays −1.
  - Swingweight: 320 (Tennis Warehouse and Tennisnerd, kept), 318 (Tennis.com), 314 strung
    (Rackets & Runners), 330 (Tennis Express).
  - Balance: 6 pts HL (Tennis Warehouse and Tennis Express, kept), 4 (Tennis.com).
- **Construction:**
  - Rackets & Runners also names shockless grommets. No other source does, so they aren't
    listed.
  - The silk layer sits in the sides of the shaft (Tennis.com, Rackets & Runners); the EZONE
    100's line says only the shaft.

**Both frames:**

- **Tension ranges:** both come from Tennis Warehouse's spec lists; Yonex gives the same 45–60
  lb.

## Verification

`npm run check` passes: 402 Vitest tests, and the browser suite, 125 passed and 57 skipped on the
Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  Percept's 89 notes last, and the fifteen added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the two new rackets at its next
  `npm run build:ios`.

## File size

| | v1.27 | v1.28 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 1,009,880 | 1,106,933 | +97,053 |
| gzip | 126,321 | 133,630 | +7,309 bytes |

All of it is data, measured as JSON:

| | Total | Pairings | Gut setups | Racket and profile |
|---|---:|---:|---:|---:|
| Blade 100 v10 | 48,643 | 39,163 | 5,094 | 4,386 |
| EZONE 98 2025 | 48,412 | 38,168 | 5,072 | 5,172 |

The page now passes 1.1 MB, 134 KB compressed.

## Still open

Unchanged from v1.27, except:

- **Nine more rackets:** eight of nine are in. The last is the Prince Tour 98 2026 in v1.30, the
  first Prince, a new brand in the menu, on five reviews, its profile shown first, then a sample
  of five notes, then the rest. The Head Radical Ti Midplus, a vintage frame, comes before it in
  v1.29.

---

# v1.27 — The Boom MP 2026 and the Ultra 100 v5

**Date:** 2026-12-08
**Base:** v1.26 (a rule for the reviews, the Radical MP 2025 and the Gravity Tour 2025)
**Status:** data release. Two more of the nine rackets join, both 100s with a 16×19: the Head
Boom MP 2026 and the Wilson Ultra 100 v5. Each has its frame profile, a pairing for each of the
82 strings and hybrids, and seven gut setups. The app now has sixteen rackets. The owner's calls:
- both profiles approved as drafted (2026-12-08);
- the notes approved after a sample of five for each racket, with the gut ratings, then all 178
  with the screens (2026-12-08).

`TENNIS_DB.version` stays `0.990`.

---

## The rackets

- **In `racquets.json`:**
  - `boommp2026`, Head Boom MP 2026, 100 sq in, 16×19, 61 RA;
  - `ultra100v5`, Wilson Ultra 100 v5, 100 sq in, 16×19, 67 RA.

  These are Tennis Warehouse's lab figures. Both rackets come last in the file, so a first visit
  still opens on the Regna 100. In the menu, the Boom MP 2026 comes first of five Head frames and
  the Ultra 100 v5 last of four Wilsons.
- **Which frames:**
  - the Boom MP 2026 is the third Boom and the first with Hy-Bor in the shaft;
  - the Ultra 100 v5 is the fifth Ultra 100, less stiff than the v4.
- **The Boom's profile:** six hands-on reviews and one article, Tennis Warehouse's product page,
  used for construction and specs only.
  - Reviews: Tennis Warehouse (four testers); Tennisnerd twice, by two authors (a review of the
    2026 range and an on-court comparison with the Extreme MP); Tennis Express (a written
    playtest); and two videos, read from their transcripts (PH Tennis and Lemuel Cassidy).
  - Specs: 312 g strung, 6 pts HL, swingweight 316, beam 23/24/22 mm.
  - Construction: Hy-Bor (boron in the shaft), Auxetic 2, the teardrop head, the AI-designed
    pattern, the power grommets and Graphene Inside.
- **The Ultra's profile:** five hands-on reviews and one article, Tennis Warehouse's product
  page, used for construction and specs only.
  - Reviews: Tennis Warehouse (four testers), Tennis.com, Tennisnerd, Tennis Express (a written
    playtest) and Sportega's editorial team.
  - Specs: 318 g strung, 4 pts HL, swingweight 322, beam 24/26.5/24.5 mm.
  - Construction: SI3D, the Crush Zone grommets, the FORTYFIVE layup, a full carbon handle and
    parallel drilling.

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Boom MP 2026 | damped | medium-high | high | high | medium | high | medium | 7 |
| Ultra 100 v5 | neutral | high | medium | medium | medium | medium | medium | 6 |

- **The closest calls**, each flagged below: the Boom's stability, and the Ultra's comfort and
  power.

## Tensions

- **The rule:** both frames have the Regna's 100 sq in head and 16×19, so the density term is 0
  and the offset comes from the RA alone.
  - **Boom MP 2026:** 61 RA gives −0.57, so −1: the Regna's tensions less 1 kg. It would stay −1
    for any RA from 55 to 61.
  - **Ultra 100 v5:** 67 RA gives +0.29, so 0: the Regna's tensions as they are. It would stay 0
    for any RA from 62 to 68.
- **The cap** caps nothing. The Boom is rated 48–57 lb, read as 22–26 kg, and the Ultra 50–60 lb,
  read as 23–27 kg; the highest tensions after the shift are 25 and 26. So all 178 items
  (164 pairings, 14 gut setups) take the Regna's tensions less 1 kg, or as they are. Ranges keep
  their width; splits and prestretch move down whole.
- **The minimum** floors nothing (the owner's call, 2026-12-01). The notes give the bands and
  don't mention it.
  - **Boom MP 2026:** 42 of 89 start below 22 kg.
  - **Ultra 100 v5:** 42 of 89 start below 23 kg.
  - On each frame that is 34 ranges and 8 splits: 41 by 1 kg, and Grapplesnake Soldier by 2
    (20–22 on the Boom, 21–23 on the Ultra). None is wholly below.

## Notes

- **164 pairing notes and 14 gut notes**, written to the note order with each profile as step 2:
  the Boom's 50–63 words, median 60; the Ultra's 48–63, median 60. A sample of five for each was
  approved first, then all 178.
- **The texts:** as for the rackets before them, the band is stated in kilograms, a disputed
  stiffness gets no figure, and no reviewer or player is named.
  - **The Boom** is "light, plush" at 61 RA: muted feedback, and a high launch that firm strings
    bring down and soft ones lift further. Its notes name the open 16×19.
  - **The Ultra** is "powerful, thick-beamed" at 67 RA: firm, solid contact with clear feedback,
    a moderate trajectory, and free pace that firm strings check and soft ones add to. Its notes
    name the 100's 16×19.

## Natural gut

- **The Regna's seven setups** for each frame, at the Regna's tensions less 1 kg and as they are,
  with new notes.
- **Ratings set for each frame** from its profile against the Regna's, one step per rating for
  all seven setups:
  - **Boom MP 2026:**
    - power 0: medium-high, the Regna's word, as the Speed MP and the Clash 100;
    - spin plus 3: high against medium, on an open 16×19 in a 100 head, as the Clash 100 and the
      VCORE 100;
    - comfort plus 2: both high, on a damped 61 RA frame, between the Speed MP's plus 1 at 60 RA
      and the Clash's plus 3 at 54 RA;
    - gut protection minus 2: the long dwell and the open pattern move the mains more and wear
      the gut, as on the Clash, while the soft bed takes the shock.

    One rating word differs: setup 5's spin, Med-High to High.
  - **Ultra 100 v5:**
    - power plus 4: high against medium-high, the step the VCORE 100 and the EZONE 100 took;
    - spin 0: both medium, on a 16×19 in a 100 head, with a moderate trajectory rather than a
      high one;
    - comfort minus 3: medium against high, on a stiffer 67 RA frame that stays firm off centre,
      as the Pure Aero 98 (the softer 65 RA VCORE took minus 2);
    - gut protection minus 2: a stiffer frame than the Regna, as the EZONE 100 and the Pure Aero
      98.

    Five rating words differ, all comfort: setups 1, 2 and 5 go from Excellent to Very Good,
    setup 6 from Outstanding to Excellent, and setup 7 from Very Good to Good.
- **The feel labels** are the Regna's on both frames: they describe the setup.

## Tests

- **The round trip** sets both new rackets aside as well (`ADDED_RACQUETS`: each racket, 82
  pairings and 7 gut setups).
- **Ten rackets** (the file keeps its name): the test runs on the data's sixteen. The menu lists
  the Boom MP 2026 first under Head and the Ultra 100 v5 last under Wilson, with their specs.
- **Counts:**
  - sixteen rackets in the menu, the compare menu and search;
  - five Heads and four Wilsons in `racquetGroups`;
  - 112 gut setups.

## Baselines updated

Approved with screenshots on 2026-12-08, then `--update-snapshots=all`:

- **New:** two pixel views, "Boom MP 2026" and "Ultra 100 v5" (at both sizes), and four DOM
  scenarios, each racket with Toroline and with Natural gut. That makes 31 views and 52
  scenarios.
- **Changed:**
  - **The racket menu** gains the Boom under Head and the Ultra under Wilson. This changes the
    "racket menu open" view at both sizes and its DOM scenario (two new options).
  - **Two phone views** change where the pointer rests after the menu pick. The menu is two
    options longer, so the pointer now rests over a different chip:
    - on the Pro Tour 630 it rests on Natural gut and shows that chip's hover (157 pixels);
    - on the Pure Drive 2025 it leaves Solinco, which loses its hover (282 pixels).

    Both are under the 0.1% tolerance but kept as real changes. The app itself is unchanged.
- **Restored:** fifteen views differed only below the per-pixel threshold.

---

## Data corrections

None: the rackets are new.

## Flags left open

Since v1.26, plus these. Where a review disagrees, the word rests on the others.

**Boom MP 2026:**

- **The reviews:** Tennisnerd's two pieces count as two reviewers because they have different
  authors. Jonas Eriksson's review of the 2026 range doesn't say outright that the MP was played,
  and it says less of the MP than of the Pro. Without it or Lemuel Cassidy's video, five reviews
  remain.
- **Stability, the closest call.** Kept "medium", as the Clash 100 v3 at the same 312 g; "low"
  would follow Tennis Warehouse.
  - Tennis Warehouse's lowest score (7.8), with off-centre hits, net play and heavy pace pushing
    it around.
  - Tennis Express: steady for its weight, but pushed around by the biggest balls and at the net.
  - Chris Nash: less stable against heavy balls. Jonas Eriksson: light and short of plow-through.
  - PH Tennis: stable contact.
- **Power.** "Medium-high", as the Clash 100 v3 and the Speed MP 2026.
  - Tennis Warehouse lists excellent power, but one tester finds the top-end pace lacking, and
    its spec listing says low-medium.
  - PH Tennis finds less than the EZONE 100 and the Pure Drive, the pace coming from swing speed.
  - Chris Nash and Tennis Express find free, easy power.
- **Launch.** "High"; "medium" would follow Tennis Express and PH Tennis.
  - For high: Jonas Eriksson (a bit launchy when overhit), Chris Nash (long on flat swings) and a
    Tennis Warehouse tester (easy net clearance and depth).
  - For medium: Tennis Express (the ball stays in on a full swing) and PH Tennis (a consistent
    trajectory).
- **Feel.** Kept "damped". The retired vocabulary keeps the reviews' word for its feel on fast
  swings out of the line, which says "solid and clear".
  - Jonas Eriksson and Tennis Express find the 2026 layup a touch firmer, still plush.
  - Chris Nash finds it plush and a little muted.
  - PH Tennis finds it solid at high swing speeds and less in touch on slow shots.
- **Control.** "Medium".
  - Tennis Warehouse scored it 8.1. One tester finds less control and touch than in player's
    frames, and three struggled with depth on soft volleys.
  - PH Tennis calls it the most controllable of the power frames.
- **Specs:**
  - RA: 61 (Tennis Warehouse, kept), 63 (Tennis Express), about 64–65 (Chris Nash). At 62 or
    more the offset would be 0 (−0.43 at 62).
  - Swingweight: 316 (kept) and 313.
  - Beam: 23/24/22 mm (kept); Tennis Express, Chris Nash and Head give 24 mm.
  - Balance: Lemuel Cassidy gives 1 pt HL, against Tennis Warehouse's 6 strung.
- **Not cited:**
  - Head's review page, a roundup used only to find the two videos;
  - Tennis Gear Guide's preview, which has no hitting.

**Ultra 100 v5:**

- **The reviews:** Sportega's editorial team is unnamed and counts as one reviewer. Not counted:
  - Passionnement Tennis, which didn't answer;
  - Merkezkort and The Tennis Index, which gather specs and others' scores.
- **Comfort, the closest call.** "Medium"; "high" would follow the four.
  - Tennis Warehouse's lowest score (7.1): two testers had wrist or elbow discomfort, and one
    found it less comfortable than the v4.
  - Tennis.com: one of the more comfortable stiff power frames, but firm off centre.
  - Tennisnerd, Tennis Express and Sportega: soft on the arm.
- **Power.** "High", as the EZONE 100 and the Pure Drive; "medium-high" would follow Tennis.com
  and Tennisnerd.
  - Tennis Warehouse scored it 8.4, one tester finding less than expected without more head
    speed; its spec listing says low-medium.
  - Tennis.com: a boost that doesn't go overboard. Tennisnerd: easy and predictable.
  - Tennis Express and Sportega: big, easy power.
- **Stability.** Nobody finds it unsteady: Tennis Warehouse scored it 8.1, and Tennis.com finds it
  good for its weight class. "Medium", as the other 318 g power frames; "high" would read it as
  steady for its weight, as the Speed MP 2026.
- **Feel.** "Neutral".
  - Tennis Warehouse: a little on the firm side.
  - Tennisnerd: plush and damped.
  - Tennis.com: more flexible and damped than before, firm off centre.
  - Tennis Express and Sportega: softer than the v4.
- **Spin.** "Medium". One Tennis Warehouse tester found spin hard to generate; Tennis.com adds
  that spun balls lack weight after the bounce.
- **Control.** "Medium". Tennis Warehouse scored it 7.8, one tester calling control a weakness,
  and Tennisnerd finds it short of the most precise frames. The others find the power easy to
  place.
- **Launch:** no review gives an angle, and Tennisnerd says nothing of it. "Medium" rests on what
  the others say of depth and trajectory.
- **Specs:**
  - RA: 67 (Tennis Warehouse and Tennis.com, kept), 68 (Tennis Express). The offset is 0 either
    way. Tennis Warehouse gives the v4 as 70.
  - Swingweight: 322 (kept), 320 and 326.
  - Beam: 24/26.5/24.5 mm (kept), 24/26/24.5 (Tennis.com).
- **Construction:**
  - Tennisnerd finds the mould unchanged from the v4; the others describe SI3D, a change in how
    the frame flexes, not in its shape.
  - The dual-taper beam isn't listed as construction: its figures are in the specs.

**Both frames:**

- **Tension ranges:** both come from Tennis Warehouse's spec lists.

## Verification

`npm run check` passes: 402 Vitest tests, and the browser suite, 117 passed and 53 skipped on the
Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  Percept's 89 notes last, and the thirteen added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the two new rackets at its next
  `npm run build:ios`.

## File size

| | v1.26 | v1.27 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 911,029 | 1,009,880 | +98,851 |
| gzip | 120,378 | 126,321 | +5,943 bytes |

All of it is data, measured as JSON:

| | Total | Pairings | Gut setups | Racket and profile |
|---|---:|---:|---:|---:|
| Boom MP 2026 | 48,659 | 38,454 | 5,023 | 5,182 |
| Ultra 100 v5 | 50,194 | 40,248 | 5,102 | 4,844 |

The page now passes 1 MB, 126 KB compressed.

## Still open

Unchanged from v1.26, except:

- **Nine more rackets:** six of nine are in. Next, two per release, each on five reviews, its
  profile shown first, then a sample of five notes, then the rest:
  - v1.28: the Blade 100 v10 and the EZONE 98 2025;
  - v1.30: the Prince Tour 98 2026, the first Prince, a new brand in the menu.

---

# v1.26 — A rule for the reviews, the Radical MP 2025 and the Gravity Tour 2025

**Date:** 2026-12-08
**Base:** v1.25 (five reviews per frame, three traits re-read)
**Status:** data release. The validators now hold the five reviews per profile, with an exception
for vintage frames, and each profile carries the frame's year. Two more of the nine rackets join,
both Head 98s: the Radical MP 2025 and the Gravity Tour 2025, each with its frame profile, a
pairing for each of the 82 strings and hybrids, and seven gut setups. The app now has fourteen
rackets. The owner's calls:
- the five-review rule for every racket from here on, held by a validator (2026-12-08);
- a blanket exception for vintage frames, ten or more years since the frame was released, in
  place of the Pro Tour 630's own exception (2026-12-08);
- both profiles approved on five reviews each, the Radical's stability "medium" (2026-12-07);
- the notes approved after a sample of five for each racket, then all 178 with the screens
  (2026-12-08);
- the Head Radical Ti Midplus, a vintage frame, before the Prince Tour 98; Gosen strings after
  this batch of rackets (2026-12-08).

`TENNIS_DB.version` stays `0.990`.

---

## The review rule

- **`profile-reviews`** (`src/core/validate.ts`): a profile needs five hands-on reviewers among
  its sources. A reviewer is counted once per publisher and author, so one reviewer's second
  piece on the same frame doesn't add one, while the Pure Aero 98's two Tennisnerd reviews, by
  two authors, count as two. Articles and players' reports don't count.
- **Vintage frames** (`src/core/frame.ts`, `REVIEWS` and `isVintage`): a frame released ten or
  more years ago needs one review. `validateData` takes the year it checks in, today's by
  default, so a frame turns vintage without a data change: the Percept 100D, from 2023, would in
  2033.
- **`released`** (`src/core/schema.ts`): each profile's year, a whole year after `edition`. It
  is the model year, or for a new design on an older frame, that frame's year.
  `scripts/frame-years.ts` (a one-off, kept for provenance) dated the twelve frames already in
  the data, and asserts each year is in the profile's edition or construction texts:
  - the Regna 100, 2019;
  - the Percept 100D and the Pro Staff 97 Classic, 2023;
  - the Pro Tour 630, 1994;
  - the rest, their model year (2025 or 2026).
- **Today:** the Pro Tour 630 is the one vintage frame, at four reviews. The thirteen others have
  five each, the Regna six. Every frame passes.
- **`schemas/`** regenerated with the new field.
- **CLAUDE.md** records the rule and the exception: vintage frames may rest on vintage-racket
  channels and single players' reviews, and keep the reviews that exist (at least one); the
  changelog says so. The Regna 100 alone of the newer frames may rest on personal blogs.

## The rackets

- **In `racquets.json`:** `radicalmp2025`, Head Radical MP 2025, 98 sq in, 16×19, 66 RA; and
  `gravitytour2025`, Head Gravity Tour 2025, 98 sq in, 16×19, 59 RA (Tennis Warehouse's lab
  figures). They come last in the file, so a first visit still opens on the Regna 100. The menu
  lists four Head frames: the Gravity Tour 2025, the Pro Tour 630, the Radical MP 2025 and the
  Speed MP 2026.
- **Which frames:** the Radical MP 2025 is the second Radical with an auxetic layup; the Gravity
  Tour 2025 is the first Gravity Tour with a 98 sq in head and a 16×19.
- **The Radical's profile:** five hands-on reviews (Tennis Warehouse, seven testers; Tennis.com;
  Tennisnerd; Tennis Express, a written playtest; Rackets & Runners, a video), and Tennis
  Warehouse's product page for construction and specs only. Specs: 318 g strung, 4 pts HL,
  swingweight 323, beam 20/23/21 mm. Construction: Auxetic 2 (in the yoke and at the end of the
  handle), Graphene Inside and a variable beam.
- **The Gravity Tour's profile:** five hands-on reviews (Tennis Warehouse, six testers;
  Tennis.com; Tennisnerd; Tennis Express, a written playtest; Rackets & Runners, a video), and
  two articles for construction and specs only: Tennis Warehouse's product page and Tennisnerd's
  launch article. Specs: 323 g strung, 4 pts HL, swingweight 328, a constant 22 mm box beam.
  Construction: the teardrop head, the box beam, Auxetic 2, a half-cap headguard and Graphene
  Inside.

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Radical MP 2025 | neutral | low-medium | medium | medium | medium | medium | high | 6 |
| Gravity Tour 2025 | damped | medium | high | high | medium | high | high | 7 |

- **The closest calls**, each flagged below: the Radical's feel and stability; the Gravity's power
  and control, which moved from medium-high and medium once all five reviews were read.

## Tensions

- **The rule:** both frames have a 98 sq in head and a 16×19, a density term of −0.24 against
  the Regna's 100. The Radical's 66 RA adds +0.14: −0.09, so 0, and it takes the Regna's
  tensions as they are; it would stay 0 for any RA from 64 to 70. The Gravity's 59 RA adds
  −0.86: −1.09, so −1, the Regna's less 1 kg; it would stay −1 for any RA from 57 to 63.
- **The cap:** both are rated 48–57 lb, read as 22–26 kg. The highest tensions after the shift
  are 26 and 25, so nothing is capped: all 178 items (164 pairings, 14 gut setups) take the
  Regna's tensions, or the Regna's less 1 kg. Ranges keep their width; splits and prestretch
  move down whole.
- **The minimum** floors nothing (the owner's call, 2026-12-01). The notes give the bands and
  don't mention it.
  - **Radical MP 2025:** 1 of 89 starts below 22 kg: Grapplesnake Soldier (21–23), by 1.
  - **Gravity Tour 2025:** 42 of 89 start below 22 kg: 34 ranges and 8 splits, 41 by 1 kg and
    Grapplesnake Soldier (20–22) by 2.
  - None is wholly below.

## Notes

- **164 pairings and 14 gut notes**, written to the note order with each profile as step 2: the
  Radical's 47–63 words, median 60; the Gravity's 51–63, median 61. A sample of five for each
  was approved first, then all 178.
- **The texts:** as for the rackets before them, the band is stated in kilograms, a disputed
  stiffness gets no figure, and no reviewer or player is named.
  - **The Radical** is "firm" and control-first at 66 RA: quick contact, the auxetic yoke
    smoothing off-centre hits, a moderate, fairly flat arc, and pace the frame holds back that
    soft strings supply. Its notes name the 98's 16×19.
  - **The Gravity Tour** is "flexible" and plush at 59 RA: a deep pocket and muted feedback, a
    high arc that firm strings bring down and soft ones lift further, pace from a full swing.
    Its notes name the teardrop head's open 16×19.

## Natural gut

- **The Regna's seven setups** for each frame, at the Regna's tensions and at the Regna's less
  1 kg, with new notes.
- **Ratings set for each frame** from its profile against the Regna's, one step per rating for
  all seven setups:
  - **Radical MP 2025:** power minus 4 (low-medium against medium-high, the Pro Staff's and the
    Blade's word and step); spin minus 1 (both medium, but the 98 head spaces the strings a
    little closer, as on the Blade 98); comfort minus 2 (medium against high, firm but never
    harsh with the auxetic yoke and handle, as the Pro Staff and the VCORE); gut protection 0
    (a little firmer at 66 RA, and the 98's closer spacing moves the mains a little less: the
    two offset each other). Six rating words differ from the Regna's: power on setup 1 (Very
    High to High) and on setups 5 and 7 (Med-High to Medium), spin on setups 1 and 6 (Med-High
    to Medium), and comfort on setup 6 (Outstanding to Excellent).
  - **Gravity Tour 2025:** power minus 2 (medium against medium-high, one word down); spin plus
    2 (high, the 98 head holding it below the Clash 100's plus 3, as the Pure Aero 98); comfort
    plus 2 (both high, on a flexible, plush 59 RA frame: between the Blade's plus 1 at 61 RA and
    the Clash's plus 3 at 54 RA); gut protection minus 1 (the long dwell and the open pattern
    wear the gut more; the soft bed and the 98's closer spacing take most of it back). One
    rating word differs: setup 7's power, Med-High to Medium.
- **The feel labels** are the Regna's on both frames: they describe the setup.

## Tests

- **The review rule** (`tests/data/validate.test.ts`), pinned to 2026 so the tests don't move
  with the clock:
  - four mutations that break `profile-reviews`: a review turned into an article, the Pure Aero
    98's two Tennisnerd reviews given one author, the Pro Tour 630 dated 2017, and the 630's
    reviews turned into players' reports;
  - a frame turns vintage ten years after its year: the Percept 100D with four reviews fails in
    2032 and passes in 2033, and checked in 2003 the Pro Tour 630 alone fails;
  - a schema mutation: a year that isn't a whole number.
- **The round trip** sets both new rackets aside as well (`ADDED_RACQUETS`: each racket, 82
  pairings and 7 gut setups).
- **Ten rackets** (the file keeps its name): the test runs on the data's fourteen. The menu lists
  the Gravity Tour 2025 first and the Radical MP 2025 third under Head, with their specs.
- **Counts:** fourteen rackets in the menu, the compare menu and search, four Heads in
  `racquetGroups`, 98 gut setups.

## Baselines updated

Approved with screenshots on 2026-12-08, then `--update-snapshots=all`:

- **New:** two pixel views, "Radical MP 2025" and "Gravity Tour 2025" (at both sizes), and four
  DOM scenarios, each racket with Toroline and with Natural gut. That makes 29 views and 48
  scenarios.
- **Changed:**
  - the racket menu, which gains the Gravity Tour and the Radical under Head: the "racket menu
    open" view at both sizes and its DOM scenario (two options);
  - three phone views, where the pointer rests after the menu pick: the menu is two options
    longer, so it now rests over a different chip and shows that chip's hover. On the Pure Drive
    2025 it moves from Natural gut to Solinco (439 pixels), on the Pure Aero 2026 from
    Grapplesnake to Natural gut (647), and on the Pure Aero 98 2026 from none to Solinco (283,
    under the 0.1% tolerance but kept, as a real change). The app is unchanged.
- **Restored:** fourteen views differed only below the per-pixel threshold.

---

## Data corrections

None: the rackets are new, and the profile years add a field without changing a value.

## Flags left open

Since v1.25, plus these. Where a review disagrees, the word rests on the others:

- **Radical MP 2025 feel:** Tennis.com ("a little firm"), Rackets & Runners (a short dwell, a
  little hollow on big swings) and Tennis Express (crisp, firm) against Tennis Warehouse and
  Tennisnerd, who find the 2025 softer and more damped than before. Kept "neutral": firm,
  smoothed by the auxetic layup.
- **Radical MP 2025 power:** Tennis Express calls it medium, leaning to control; the other four
  find little top-end pace. Kept "low-medium".
- **Radical MP 2025 launch:** Tennis.com describes a flatter trajectory, which would read "low".
  Kept "medium".
- **Radical MP 2025 stability,** the closest call: Tennis Warehouse's best score (8.5), and
  better than expected for Tennisnerd; Tennis.com, Rackets & Runners and Tennis Express want
  more. Kept "medium" (the owner's call, 2026-12-07).
- **Radical MP 2025 comfort:** Tennis Warehouse's 8.4 could read "high"; the others find it
  firm, never harsh. Kept "medium", as the other 66 RA frames.
- **Radical MP 2025 specs:** 66 RA (Tennis Warehouse, kept), 65 (Tennisnerd), 64 (Tennis
  Express) and 63 strung (Rackets & Runners); at 63 the offset would be −1. Swingweight 323
  (kept), 325 and 321. Unstrung, 305 g (Tennis Warehouse's review) and 300 g (Rackets & Runners,
  Tennis Express).
- **Radical MP 2025 construction:** Tennis Express alone names Sound Grommets; left out.
- **Gravity Tour 2025 feel:** Tennis.com finds it firmer than its 59 RA suggests. Kept "damped".
- **Gravity Tour 2025 power:** Tennis Express calls it low-powered and control-leaning, and Tennis
  Warehouse's testers split (one scored it 6.5; its spec list says low-medium); Tennisnerd,
  Tennis.com and Rackets & Runners find pace from a big swing. "Medium", as the Speed MP 2026.
- **Gravity Tour 2025 control:** Tennis.com didn't find the precision it hoped for, and Tennisnerd
  counts the high launch against it. Kept "high" on Tennis Warehouse's best score (9.1), Rackets
  & Runners and Tennis Express.
- **Gravity Tour 2025 stability:** Tennis Warehouse's testers split (7.5 to 9.2), two finding it
  turns off centre against big hitters; Tennisnerd found it a little unstable with a light swing,
  Tennis Express forgiving. Kept "medium".
- **Gravity Tour 2025 launch:** one Tennis Warehouse tester found it low on a two-handed
  backhand. Kept "high".
- **Gravity Tour 2025 specs:** 59 RA (Tennis Warehouse, kept), 61 (Tennis Express), 58 and 59
  strung (Rackets & Runners); at 61 the offset stays −1. Swingweight 328 (kept), 326, 320 and
  321. Tennis Warehouse's review gives 305 g unstrung, its spec list 323 g strung.
- **Gravity Tour 2025 review:** Tennisnerd tested a pre-release sample, then a retail frame, under
  the name Gravity Tour 98; its specs match the 2025 frame.
- **Not counted:** Tennisnerd's 2026 comparison of the Radical with the Blade 98 (the same
  reviewer as its 2025 review) and a personal blog's Radical review.
- **Tension ranges:** both from Tennis Warehouse's spec lists; Head's stringing chart was not
  read, and Head's pages refused automated reads.

## Verification

`npm run check` passes: 402 Vitest tests (six added, for the review rule), and the browser
suite, 109 passed and 49 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  Percept's 89 notes last, and the eleven added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the two new rackets at its next
  `npm run build:ios`.

## File size

| | v1.25 | v1.26 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 811,949 | 911,029 | +99,080 |
| gzip | 112,914 | 120,378 | +7,464 bytes |

All of it is data: the Radical's 49,128 bytes (39,585 of pairings, 5,064 of gut setups and
4,476 of racket and profile), the Gravity Tour's 49,760 (39,635, 5,096 and 5,026), and the
other twelve profiles' years, 192. The rule's code doesn't ship: the validators run at build
time.

## Still open

Unchanged from v1.25, except:

- **Nine more rackets:** four of nine are in. Next, two per release, each on five reviews, its
  profile shown first, then a sample of five notes, then the rest: v1.27 the Boom MP 2026 and
  the Ultra 100 v5; v1.28 the Blade 100 v10 and the EZONE 98 2025; v1.30 the Prince Tour 98
  2026 (the owner's pick over the 2022 ATS Textreme Tour 98), the first Prince, a new brand in
  the menu.
- **A vintage frame:** v1.29 the Head Radical Ti Midplus, from the early 2000s and made in
  Austria, before the Prince (the owner's call, 2026-12-08). Under the vintage rule its profile
  may rest on vintage-racket channels and single players' reviews, at least one.
- **Gosen:** a new string brand after this batch of rackets (the owner's call, 2026-12-08). Each
  Gosen string needs a note for every racket; the strings are proposed first.
- **Closed:** "a rule for the count", now `profile-reviews`.

---

# v1.25 — Five reviews per frame, three traits re-read

**Date:** 2026-12-08
**Base:** v1.24 (the VCORE 100 2026 and the Pure Aero 98 2026)
**Status:** data release. Each frame profile now rests on five hands-on reviews where five exist:
19 review sources join ten profiles, each cited in the traits it supports, and the card shows no
sources. Read again with them, three traits change: the Percept 100D's feel becomes neutral and
its 89 notes follow, its comfort keeps "medium" with a new line, and the Speed MP 2026's power
becomes medium-high, its gut setups' power with it. No spec changes. The owner's calls:
- five reviews per profile, the existing frames brought up to five before the next two rackets
  ship (2026-12-07);
- independent one-reviewer channels with a regular review format count as reviews
  (2026-12-07);
- the Pro Tour 630 alone may rest on vintage-racket channels, RacketMan TM among them; its empty
  specs stay empty (2026-12-07);
- the VCORE 100 2026 and the Pure Aero 2026 keep "medium" stability (2026-12-07);
- the backfill ships alone, and the Radical MP 2025 and the Gravity Tour 2025 move to v1.26
  (2026-12-07);
- the Percept 100D's feel "neutral" and its comfort "medium" with a new line, and the Speed MP
  2026's power "medium-high" (2026-12-07); the Percept's 89 notes after a sample of five
  (2026-12-08).

`TENNIS_DB.version` stays `0.990`.

---

## The reviews

- **`scripts/backfill-reviews.ts`** (a one-off, kept for provenance) adds each source after the
  frame's last review and cites it in the traits it supports. It asserts 19 sources, 74
  citations, that no source was listed before, and each frame's reviews afterwards: five, the
  Pro Tour 630 four. Run on v1.24's file, it gives this release's sources and its citations
  but six: the three re-read traits (below) cite two new reviews each, 80 citations in all.
- **Where they come from:**
  - retailers' hands-on reviews: Rackets & Runners (Luca Berg's videos and one written review)
    and Tennis Express (Sam Jones's written playtests and one playtest video);
  - independent one-reviewer channels with a regular review format, as Tennisnerd is:
    Gladiators Tribe, TennCom and AC Tennis;
  - for the Pro Tour 630 alone, vintage-racket channels: Tennis Spin (on the Pro Tour 280, the
    same frame under its US name), LandauerTV and RacketMan TM.

| Frame | Reviews | New reviews (traits cited) |
|---|---|---|
| Percept 100D | 3 → 5 | Tennis Express, video, 2023 (feel, power, spin, comfort, control); TennCom, 2024 (feel, power, comfort, control) |
| Pro Tour 630 | 1 → 4 | Tennis Spin, 2020 (power, launch, stability, control); LandauerTV, 2026 (power, spin, control); RacketMan TM, 2024 (spin, control) |
| Pure Drive 2025 | 4 → 5 | Rackets & Runners, 2025 (feel, power, spin, stability, comfort, control) |
| EZONE 100 2025 | 4 → 5 | Rackets & Runners, 2025, against the Pure Drive (the same six) |
| Pure Aero 2026 | 2 → 5 | Rackets & Runners, 2026 (power, spin, stability, comfort, control); Tennis Express, 2026 (the same five); Gladiators Tribe, 2026 (power, spin, stability, control) |
| Pro Staff 97 Classic | 4 → 5 | Rackets & Runners, written, 2023, on the v14 (spin, stability, comfort, control) |
| Blade 98 v10 | 4 → 5 | Rackets & Runners, 2026 (power, control) |
| Speed MP 2026 | 3 → 5 | Gladiators Tribe, 2026 (feel, power, stability); AC Tennis, 2026 (power, launch, stability, comfort, control) |
| VCORE 100 2026 | 2 → 5 | Tennis Express, 2026 (power, launch, spin, comfort, control); Rackets & Runners, first impressions, 2025 (power, launch, spin, control); Gladiators Tribe, 2026 (power, launch, spin, control) |
| Pure Aero 98 2026 | 3 → 5 | Rackets & Runners, 2026 (feel, power, spin, comfort); Tennis Express, 2026 (power, spin, stability, comfort, control) |

The Regna 100 (six) and the Clash 100 v3 (five) are unchanged.

- **Left out:**
  - Tennis Express's Pure Drive and Pro Staff pieces by another writer: retailer copy, not a
    playtest. The Pro Staff piece was already in the data as an article.
  - TennCom's Speed MP video, which reviews the 2025 Speed MP Legend 2, not the 2026.
  - Single players' channels.
  - For the Pro Tour 630: Tennis Spin's two 2021 videos, which hit the 280 side by side with the
    Pro Tour 2.0 (the owner didn't take the 2.0 comparisons); Tennis Spin's 2024 video, whose
    frame they suspect is a remake; and short clips with no review.

## Three traits re-read

Each frame's reviews were read again for the traits a new review disputed. Three changed:

- **Percept 100D feel: crisp → neutral.** Tennis Warehouse and Tennis.com read it crisp and
  solid; Tennis Express and TennCom find the vibration damped by the shaft's film, "not dead".
  - **The new line:** "Firm and solid at contact, with the vibration damped in the shaft." It
    rests on all four.
  - **The summary:** "Contact is crisp and solid" becomes "Contact is firm and solid but damped"
    (49 words).
- **Percept 100D comfort: stays "medium", with a new line.** All four that speak to it find it
  comfortable. Two find it harder off centre, and "harsh" was one tester's word.
  - **The new line:** "Arm-friendly on clean hits; harder off-centre" replaces "Arm-friendly
    on clean hits, harsh on mis-hits". It rests on the same four.
- **Speed MP 2026 power: medium → medium-high.** Four of the five reviews find more than medium
  power, and Tennis Express finds it balanced. AC Tennis puts it below the VCORE 100 and the
  EZONE 100, both "high". Tennis Warehouse found blocked returns got easy depth, against the old
  line.
  - **The new line:** "Real pace and easy depth from the swingweight and the open 16×19, short
    of the most powerful 100s; serves gain good, not big, pace." It rests on all five.
  - **The summary:** "the ball leaves high with controllable pace" becomes "the ball leaves high
    and deep" (64 words).
  - **Its gut setups:** their power was set one word below the Regna's (medium against
    medium-high, −2). Both are now medium-high, so the method gives 0, and the seven setups'
    power goes up 2, to the Regna's: 88, 80, 90, 70, 62, 55 and 60.
    - One rating word moves: setup 7, Medium to Med-High.
    - The notes stay. Two say "the frame's controllable power", which still holds.
- **The Percept's 89 notes** (`scripts/revise-percept-notes.ts`, a one-off kept for provenance):
  - **Every note:** "the firm, crisp 66 RA frame" becomes "the firm but damped 66 RA frame". 71
    notes change only there.
  - **18 notes change one clause more:**
    - 7 notes: "crisp feedback" becomes "clear feedback".
    - 3 notes: the frame's "crisp" contact or feel loses its adjective.
    - 7 notes: "quiet" replaces "damped" where the word would come twice in a sentence.
    - The Hyper-G: its damping now adds to "the frame's own", no longer the flexing shaft's.
  - **What the script asserts:** 82 pairing notes and 7 gut notes, each read before it is
    replaced, and no Percept note left saying "crisp".
  - **Length:** the notes run 52–64 words, one more than before.
  - **No parenthetical:** the frame is read again with more reviews, not corrected for an
    error.

## Rules

- **CLAUDE.md** (Content, frame profiles) records them:
  - five hands-on reviews per profile;
  - a one-reviewer channel with a regular review format counts, but one reviewer's second piece
    on the same frame doesn't;
  - a frame with fewer published reviews keeps what exists, and the changelog says so;
  - the Regna's exception gains a second: the Pro Tour 630 alone may rest on vintage-racket
    channels.
- **The validators** are unchanged. They hold every source cited and every citation listed, not
  the count of reviews (see Still open).

## Tests and baselines

- **`tests/unit/frame.test.ts`:** the switch to the Percept now reads "Feel neutral". The Regna
  is neutral too, so the test also reads "Power low-medium", which tells the two apart.
- **The round trip** applies the Percept's 89 notes last, each replaced whole after v1.22's text
  (`REVISED_PERCEPT_NOTES`). The sources stay aside with the profiles.
- **Baselines**, updated on purpose after the owner saw the screens:
  - **5 pixel views:**
    - the Percept 100D, desktop and phone: the feel pill and the notes;
    - the Speed MP 2026, desktop and phone: the power pill;
    - the Percept's compare panel, desktop: the notes.
  - **7 DOM scenarios:**
    - the Percept's notes in five: its Yonex tab, the racket menu by keyboard, the remembered
      racket and strings after a reload, search jumping to a gut pairing, and comparing two
      strings and a hybrid;
    - its feel pill in four of those;
    - the Speed MP's power pill in two, and its gut power bars and setup 7's word in Natural
      gut.
  - **11 views restored:** they re-rendered with differences only below the per-pixel
    threshold.

---

## Data corrections

None. The three traits and the Percept's notes are read again with more reviews, not corrected
for an error, and no figure changes.

## Flags left open

Since v1.24, except two now closed: "VCORE sources" and "Pure Aero 98 sources" (Tennis Express's
reviews are read and cited). Where a new review disagrees, the word stays and rests on the
others:

- **Pure Drive 2025 launch:** Rackets & Runners finds it consistent and "the opposite of
  launchy"; Tennis Warehouse, TennisCompanion and Tennis.com read high. Kept "high".
- **EZONE 100 2025 launch:** Rackets & Runners finds it higher than the last EZONE's, from the
  more open upper hoop. Kept "medium" on the other three. It measures 65 RA strung; the data has
  Tennis Warehouse's 68.
- **Pro Staff 97 Classic feel and power:** Rackets & Runners finds the v14 plush, closer to a
  Prestige, "not mushy", with "more punch than most frames around this spec". Kept "crisp" and
  "low-medium". It gives 64 RA and swingweight 333; the data has 66 and 325.
- **Blade 98 v10:** Rackets & Runners dissents on three traits: the hoop firm and poppy, "not
  mushy or pillowy anymore" (feel); the frame fluttering until a leather grip went on
  (stability); off-centre hits a bit jarring (comfort). Kept "damped", "high" and "high", on
  three, four and two other sources. It measures 58 RA strung and swingweight 321; the data has
  61 and 322.
- **Speed MP 2026:** Tennis Express finds its power balanced; it "does not lean hard in any
  direction". Kept "medium-high" on the other four. AC Tennis ranks its spin with the Aero's and
  the VCORE's for a full swing, and finds it crisp without a dampener. Kept "medium" spin and
  "neutral" feel.
- **Percept 100D:** Tennis Warehouse and Tennis.com read crisp. The neutral line keeps their
  firm, solid contact. TennCom finds deep pocketing, and the most spin-friendly 18×19 it has
  played. Kept spin "medium". TennCom measures 66 RA strung, as the data.
- **Pure Aero 98 2026:** Rackets & Runners calls it "definitely not a control racket", less
  consistent than the 2023 98; the other four read high. Tennis Express calls its feel crisp,
  refined by the flax. Kept "high" and "neutral". Stiffness: 63–65 RA strung (Rackets &
  Runners) and 67 (Tennis Express), against 66.
- **Pure Aero 2026:** Rackets & Runners finds it plush and muted, unlike the old Aero; Tennis
  Warehouse and Tennisnerd read crisp. Kept "crisp". Stability, the closest call: Rackets &
  Runners finds it "remarkably stable", Gladiators Tribe steadier than before, Tennis Express
  light but stable. Kept "medium", steady for its weight (the owner's call, 2026-12-07).
  Stiffness: 62 RA (Rackets & Runners) and 68 (Tennis Express), against 66.
- **VCORE 100 2026:** stability, the closest call: Gladiators Tribe finds "an illogical amount
  of stability", Rackets & Runners finds it "extremely impressive for a 100 sq in, 300 g
  racket"; Tennis Warehouse and Tennisnerd read steady for its weight. Kept "medium" (the
  owner's call, 2026-12-07). Tennis Express finds it "surprisingly arm-friendly"; kept comfort
  "medium". Stiffness: 62 RA (Rackets & Runners) and 66 (Tennis Express), against 65.
- **Pro Tour 630:**
  - **four reviews, not five:** no more published hands-on reviews of the 1990s frame were
    found.
  - **feel:** three of Tennis Spin's four hitters find it stiff ("stiffer than a Prestige"), and
    RacketMan TM a little firmer than the Prestige Classic 600, though very soft next to modern
    frames; LandauerTV finds it very soft. Kept "damped".
  - **power:** Tennis Spin's host found the ball "rocketed" when swung hard, and RacketMan TM
    gives power four stars of five; the others find little free power. Kept "low".
  - **launch:** RacketMan TM finds the trajectory rises naturally; Tennis Spin finds the ball
    drops in, "more penetrating", the harder it is hit. Kept "low".
  - **stiffness:** the shop owner in LandauerTV's video gives 60 for the retail frame (66 for
    Muster's own). The data's 58 RA has a single source, flagged since v1.11.
  - **specs:** LandauerTV measures 325 g unstrung, about 347 g strung with a dampener,
    swingweight 340 strung, 8 pts HL and 68.5 cm; Tennis Spin weighs two frames about 10 g
    apart, with balance points of 312 and 322 mm. The profile's weight, balance and swingweight
    stay empty: one used frame, and frames that old vary (the owner's call, 2026-12-07).

## Verification

`npm run check` passes: 396 Vitest tests (one changed, the Frame section's switch), and the
browser suite, 101 passed and 45 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  Percept's 89 notes last, and the nine added rackets set aside.
- **iOS:** not rebuilt; nothing native changed.

## File size

| | v1.24 | v1.25 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 806,241 | 811,949 | +5,708 |
| gzip | 111,946 | 112,914 | +968 bytes |

Most of it, 5,278 bytes, is the backfill's 19 sources and 74 citations in `racquets.json`: the
card doesn't show them, but the profiles ship whole. The other 430 are the re-read traits, with
their six citations, and the Percept's notes, whose frame phrase is four characters longer.

## Still open

Unchanged from v1.24, except:

- **Nine more rackets:** two of nine are in. Next, two per release, each on five reviews, its
  profile shown first, then a sample of five notes, then the rest: v1.26 the Radical MP 2025 and
  the Gravity Tour 2025 (both profiles approved, a sample of five notes next); v1.27 the Boom MP
  2026 and the Ultra 100 v5; v1.28 the Blade 100 v10 and the EZONE 98 2025; v1.29 the Prince
  Tour 98 2026 (the owner's pick over the 2022 ATS Textreme Tour 98), the first Prince, a new
  brand in the menu.
- **A rule for the count:** the validators don't hold the five reviews. A rule could, with the
  Pro Tour 630 as its one exception; the owner's call.

---

# v1.24 — The VCORE 100 2026 and the Pure Aero 98 2026

**Date:** 2026-12-07
**Base:** v1.23 (a rule against praise and price words)
**Status:** data release. The first two of nine more rackets: the VCORE 100 2026 (a fourth
Yonex) and the Pure Aero 98 2026 (a third Babolat) join with their frame profiles, a pairing
each for the 82 strings and hybrids, and seven gut setups each. The app now has twelve rackets.
The owner's calls:
- nine more rackets, two per release, the VCORE 100 and the Pure Aero 98 first (2026-12-07);
- both profiles approved as drafted, the Pure Aero 98 at Tennis Warehouse's 66 RA rather than
  Babolat's 71, before any note was written (2026-12-07);
- the notes approved after a sample of five for each racket, then all 178 with the screens
  (2026-12-07).

`TENNIS_DB.version` stays `0.990`.

---

## The rackets

- **In `racquets.json`:** `vcore1002026`, Yonex VCORE 100 2026, 100 sq in, 16×19, 65 RA; and
  `pureaero982026`, Babolat Pure Aero 98 2026, 98 sq in, 16×20, 66 RA (Tennis Warehouse's lab
  figures). They come last in the file, so a first visit still opens on the Regna 100. The menu
  lists the VCORE under Yonex after the Regna 100, and the Pure Aero 98 first under Babolat:
  models sort with their numbers by value, so 98 comes before 2026.
- **Which frames:** the VCORE 100 2026 is the eighth generation; the Pure Aero 98 2026 is the
  ninth generation of the Pure Aero, the 98 sq in, 16×20 frame of the line. The app's Pure Aero
  2026 is its 100; the two are frames of their own.
- **The VCORE's profile:** two hands-on reviews (Tennis Warehouse, four testers; Tennisnerd),
  and two articles for construction and specs only: Tennis Warehouse's and Yonex's product
  pages. Specs: 318 g strung, 4 pts HL, swingweight 325, beam 24/26/23 mm. Construction: the
  Isometric head, the top grommets (wider holes at the top of the hoop), the aerodynamic beam,
  Servo Filter (an elastic film in the layup) and the Vibration Dampening Mesh (in the handle).
- **The Pure Aero 98's profile:** three hands-on reviews (Tennis Warehouse, four testers;
  Tennisnerd's review of the 98; Tennisnerd's review of the 98 and the 100 together), and two
  articles for construction and specs only: Tennis Warehouse's and Babolat's product pages.
  Specs: 323 g strung, 6 pts HL, swingweight 322, beam 21/23/22 mm. Construction: Aeromodular 4
  (a reworked core, built-in grommets, a squarer throat), FSI Spin (the 16×20 with spin grommets
  at 6 and 12 o'clock) and NF2 Tech 2.0 (flax at 3 and 9 o'clock).

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| VCORE 100 2026 | neutral | high | high | high | medium | medium | medium | 4 |
| Pure Aero 98 2026 | neutral | medium-high | medium | high | medium | medium | high | 5 |

- **The closest calls**, each flagged below: the VCORE's launch and spin high and its control
  medium, where the two reviews disagree; the Pure Aero 98's feel neutral and its stability
  medium, where reviewers split.
- **Reworded before the notes:** the Pure Aero 98's feel line first said "clean and connected",
  a word the validators retire; it now says "Clean, with feedback on touch shots and volleys".

## Tensions

- **The rule:** the VCORE has the Regna's 100 sq in, 16×19 and 65 RA, so the offset is 0.00 and
  it takes the Regna's tensions as they are; it would stay 0 for any RA from 62 to 68. The Pure
  Aero 98's denser 16×20 on a 98 gives a density term of −0.88 and its 66 RA +0.14: −0.74, so
  −1. It would stay −1 for any RA from 61 to 67; at Babolat's 71 RA it would be 0 (flagged
  below).
- **The cap:** the VCORE is rated 45–60 lb, read as 20–27 kg, and the Pure Aero 98 46–55 lb,
  read as 21–25 kg. The highest tensions after the shift are 26 and 25, so nothing is capped:
  all 178 items (164 pairings, 14 gut setups) take the Regna's tensions, or the Regna's less 1
  kg. Ranges keep their width; splits and prestretch move down whole.
- **The minimum** floors nothing (the owner's call, 2026-12-01). The notes give the bands and
  don't mention it.
  - **VCORE 100 2026:** no item starts below 20 kg.
  - **Pure Aero 98 2026:** 1 of 89 starts below 21 kg: Grapplesnake Soldier (20–22), by 1. It
    is not wholly below.

## Notes

- **164 pairings and 14 gut notes**, written to the note order with each profile as step 2: the
  VCORE's 53–63 words, median 61; the Pure Aero 98's 48–63, median 59. A sample of five for each
  was approved first, then all 178.
- **The texts:** as for the rackets before them, the band is stated in kilograms, a disputed
  stiffness gets no figure, and no reviewer or player is named. The VCORE is "powerful" and
  high-launching at 65 RA: solid contact, the shock filtered in the shaft and handle, where firm
  strings bring the high launch down and soft ones lift it further; its notes name the
  wide-grommet 16×19 for its snapback. The Pure Aero 98 is "firm", controlled and precise at 66
  RA: clean feedback, the flax filtering the buzz, a moderate arc; its notes name the spin
  grommets that free the 16×20.

## Natural gut

- **The Regna's seven setups** for each frame, at the Regna's tensions and at the Regna's less
  1 kg, with new notes.
- **Ratings set for each frame** from its profile against the Regna's, one step per rating for
  all seven setups:
  - **VCORE 100 2026:** power plus 4 (high, as the Pure Drive, the EZONE and the Pure Aero
    took); spin plus 3 (high, with a high launch and wide top grommets: between the EZONE's plus
    2 and the Pure Aero's plus 4); comfort minus 2 (medium, never harsh at 65 RA with the film
    and the handle mesh, as the EZONE); gut protection minus 3 (the wide grommets free the
    strings to move and wear the gut, as the Pure Aero). Two rating words differ from the
    Regna's: setup 5's spin, Med-High to High, and setup 6's comfort, Outstanding to Excellent.
  - **Pure Aero 98 2026:** power 0 (both medium-high; the 1 kg lower tension only evens out the
    bed, as the tension rule intends); spin plus 2 (high, but the 16×20 and the moderate arc
    hold it below the Pure Aero 2026's plus 4); comfort minus 3 (medium and firm at 66 RA with
    flax, as the Pure Aero 2026); gut protection minus 2 (the spin grommets free the mains, the
    denser 16×20 holds them back a little). Five rating words differ, all comfort: Excellent to
    Very Good on setups 1, 2 and 5, Outstanding to Excellent on setup 6, Very Good to Good on
    setup 7.
- **The feel labels** are the Regna's on both frames: they describe the setup.

## Tests

- **The round trip** sets both aside as well (`ADDED_RACQUETS`: each racket, 82 pairings and 7
  gut setups).
- **Ten rackets** (the file keeps its name): the test runs on the data's twelve. The menu lists
  the Pure Aero 98 2026 first under Babolat and the VCORE 100 2026 last under Yonex, with their
  specs; Home in the keyboard test now lands on the Pure Aero 98, and the next option picked is
  the Pure Aero 2026.
- **Counts:** twelve rackets in the menu, the compare menu and search, three Babolats and four
  Yonex in `racquetGroups`, 84 gut setups.

## Baselines updated

Approved with screenshots on 2026-12-07, then `--update-snapshots=all`:

- **New:** two pixel views, "VCORE 100 2026" and "Pure Aero 98 2026" (at both sizes), and four
  DOM scenarios, each racket with Toroline and with Natural gut. That makes 27 views and 44
  scenarios.
- **Changed:**
  - the racket menu, which gains the Pure Aero 98 under Babolat and the VCORE under Yonex: the
    "racket menu open" view at both sizes and its DOM scenario (two options);
  - the "Pure Aero 2026" view on the phone, 490 pixels: the Pure Aero 2026 is now the second
    option, so after the pick the pointer rests over the Grapplesnake chip and shows its hover.
    The app is unchanged.
- **Restored:** ten images, from nine views, differed only below the per-pixel threshold.

---

## Data corrections

None: the rackets are new.

## Flags left open

Since v1.23, plus these:

- **VCORE sources:** two hands-on reviews only; Tennis Express's review blocks automated reads.
- **VCORE launch:** Tennis Warehouse's four testers found it high; Tennisnerd found it lower than
  the 2023 VCORE 100. Kept "high".
- **VCORE spin:** Tennis Warehouse scored it 8.9; Tennisnerd wouldn't pick it for spin among the
  100s. Kept "high".
- **VCORE control:** Tennis Warehouse's weakest score (7.6), with two of four testers struggling
  with depth; Tennisnerd found it easier to control than the 2023. Kept "medium".
- **VCORE specs:** Tennis Warehouse gives 318 g strung, 4 pts HL, swingweight 325 and 65 RA;
  Yonex lists 300 g unstrung and a 320 mm balance, and no RA.
- **Pure Aero 98 stiffness:** Tennis Warehouse's lab gives 66 RA; Babolat lists 71 ± 3, and
  retailers 69 and 71. The owner chose 66 (2026-12-07): every frame so far has taken Tennis
  Warehouse's lab figure. At 71 the offset would be 0, and the 25 kg maximum would cap 11 items,
  as on the Pure Aero 2026.
- **Pure Aero 98 feel:** one Tennisnerd reviewer found it more muted and less crisp than the 2023
  98; the other found the feedback better on touch shots. Kept "neutral".
- **Pure Aero 98 spin:** Tennisnerd found less spin than on the 2023 98; Tennis Warehouse scored
  topspin 9.2 and slice 9.1. Kept "high".
- **Pure Aero 98 stability:** Tennis Warehouse's testers split (one found it steadier than
  before, one scored it lowest, one wanted more on off-centre hits); Tennisnerd found it calm
  against heavy balls. Kept "medium".
- **Pure Aero 98 flax:** "at 3 and 9 o'clock" is Tennisnerd's; Babolat says only that the flax is
  placed to filter vibration.
- **Pure Aero 98 sources:** Tennis Express's review blocks automated reads.
- **Tension ranges:** both from Tennis Warehouse's spec lists; the makers' stringing charts were
  not read.

## Verification

`npm run check` passes: 396 Vitest tests (the tests above changed; none added), and the browser
suite, 101 passed and 45 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes and the
  nine added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the two new rackets at its next
  `npm run build:ios`.

## File size

| | v1.23 | v1.24 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 709,282 | 806,241 | +96,959 |
| gzip | 104,619 | 111,946 | +7,327 bytes |

All of it is the two rackets' data: the VCORE's 49,053 bytes (40,211 of pairings, 5,114 of gut
setups and 3,728 of racket and profile) and the Pure Aero 98's 47,906 (38,888, 5,086 and 3,932).

## Still open

Unchanged from v1.23, except:

- **Nine more rackets:** two of nine are in. Next, two per release, each profile shown first,
  then a sample of five notes, then the rest: v1.25 the Radical MP 2025 and the Gravity Tour
  2025; v1.26 the Boom MP 2026 and the Ultra 100 v5; v1.27 the Blade 100 v10 and the EZONE 98
  2025; v1.28 the Prince Tour 98 2026 (the owner's pick over the 2022 ATS Textreme Tour 98), the
  first Prince, a new brand in the menu.

---

# v1.23 — A rule against praise and price words

**Date:** 2026-12-07
**Base:** v1.22 (praise and price words out of the notes)
**Status:** validator release. v1.20–v1.22 took praise, popularity, players, dated words and
prices out of every text by hand; a new rule, `praise-price`, now fails the build if one comes
back. One spec line changes to pass it. The owner's calls:
- the rule next, from the open to-dos (2026-12-07);
- Pro Tour Leather's spec line edited rather than exempted (2026-12-07): "Edit to 'Calf
  leather'".

`TENNIS_DB.version` stays `0.990`.

---

## The rule

- **`praise-price`** (`PRAISE_PRICE_LANGUAGE` in `src/core/validate.ts`) checks every string in
  `data/` and `content/`, whole words only, case aside:
  - **praise:** exceptional, excellent, outstanding, superior, superb, impressive, remarkable,
    premium, benchmark, elite, reliable, best, finest, greatest, standout, unmatched,
    unrivalled, unbeatable, incredible, amazing, gold standard, top-tier, high-end, world-class;
  - **popularity and reputation:** legendary, iconic, famous, renowned, reputation, popular,
    best-selling, favourite, beloved, staple, go-to, "world's", "most copied";
  - **players and pros:** pros, professional, ATP, WTA, NCAA, and eleven players' names;
  - **dated words:** recently, newest, latest, anniversary;
  - **prices:** budget, inexpensive, cheap, affordable, economical, low-cost, lower-cost,
    pricey, expensive, bargain, priced, pricing, and a currency sign before a figure.
- **Skipped:** the gut cards' price field (the owner's call, v1.20), and the frame sources'
  titles and addresses, which are the sources' own words and never shown.
- **Left out of the list on purpose:**
  - "cost": a trade-off ("costs precision", "at the cost of gut life");
  - "flagship" and "standard": the makers' names for their lines, kept in v1.20;
  - "price": "control is the price of the power" (the Pure Drive 2025's profile);
  - "widely": "widely stocked" and "Less widely stocked than Fairway" (two grip notes) speak of
    availability.
- **The rating words** "Excellent", "Outstanding" and "Elite" are in the list: the bars show
  them, and no text repeats them.
- The validator runs in Node only (`npm run validate`, the tests and the Vite plugin); its
  lookbehind pattern is not in the app's bundle, so iOS 15's Safari never parses it.

## Data change

- **Pro Tour Leather's spec line,** "Replacement grip · Made in USA · Premium calf leather",
  now ends "Calf leather". It was the one hit in the data. The round trip declares it.

## Tests

- **Seven mutation tests** fire the rule: a pairing note, a gut note, a feel line, a grip spec,
  an About box, a gut card's description (a price in euros) and a frame profile's trait line (a
  player's name).
- **One more test** checks what the rule leaves alone: a trade-off "costs", the price field and
  a source title.

## Baselines updated

- **Pixel views:** none. Six images differed only below the per-pixel threshold and were
  restored.
- **DOM scenarios, 3:** "Premium calf leather" becomes "Calf leather" in Tourna's grips sorted
  by tackiness, grip search and search jumping to a grip.

---

## Data corrections

None.

## Flags left open

Unchanged from v1.22.

## Verification

`npm run check` passes: 396 Vitest tests (8 added), and the browser suite, 93 passed and 41
skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  revised notes and texts, and the seven added rackets set aside.
- **iOS:** not rebuilt for this release; the app took v1.22 the same day. The spec line reaches
  it at the next `npm run build:ios`.

## File size

| | v1.22 | v1.23 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 709,290 | 709,282 | −8 |
| gzip | 104,629 | 104,619 | −10 bytes |

The rule adds nothing to the page; "Premium " is the 8 bytes.

## Still open

Unchanged from v1.22, except:

- **iOS rebuild:** done for v1.22 (2026-12-07), in the Simulator; the owner's phone takes it
  from Xcode.
- **New: 4G mains over gut, comfort.** On every racket this gut setup has the highest comfort
  bar of the seven (95 on the Regna 100) under a "Very Firm" feel label. A rating to check, not
  a wording.

---

# v1.22 — Praise and price words out of the notes

**Date:** 2026-12-07
**Base:** v1.21 (the string feel texts revised)
**Status:** content release. The pairing and gut notes lose the praise and price words the feel
texts lost in v1.21, held to the same rules: no praise, popularity or reputation, no players or
pros, no rankings the app can't back, no dated words or prices. Only the flagged phrase changes;
the rest of each note, and every tension, rating and other field, stays. The owner's calls:
- a sweep of the notes, as its own release (2026-12-07);
- a sample of six approved, for all 111 notes the first sweep found (2026-12-07);
- 11 more notes a wider sweep found, added (2026-12-07): "Add them, 122";
- the screens approved (2026-12-07).

`TENNIS_DB.version` stays `0.990`.

---

## Notes

- **122 notes, each changed in one phrase:** 110 pairing notes (11 strings on each of the ten
  rackets) and 12 gut notes, from 7,132 words to 7,034.

  | Phrase | Becomes | Notes | Where |
  |---|---|---:|---|
  | exceptional tension hold | high tension hold | 30 | Tour M8, 4G; 4G mains over gut (one gut setup per racket) |
  | excellent tension hold | high tension hold | 20 | Hyper-G Round, Vivo |
  | Premium multifilament, Soft premium multifilament | Multifilament, Soft multifilament | 20 | Vanquish Multi, Tour Super 850 Multi |
  | less refined than that of (the) premium shaped strings | harsher than that of most shaped strings | 10 | Big Hitter Blue Rough |
  | Budget hex co-poly, Budget pentagonal co-poly | Hex co-poly, Pentagonal co-poly | 20 | Super Toro, Poly Tour Drive |
  | As a budget cross | As a cross | 10 | Pro Tour |
  | durable and inexpensive | durable | 10 | Pro 16 |
  | , a lower-cost gut than VS Touch | (cut) | 1 | Pro Tour 630, O-Toro Tour mains over Wilson 17 gut |
  | : an economical gut setup | (cut) | 1 | Pro Tour 630, Caviar mains over gut |

- **Big Hitter Blue Rough** is the one note where more than the word changes: dropping
  "premium" alone would leave a claim about all shaped strings. Its comfort bar, 45, is lower
  than 32 of the 36 shaped strings', so the note now says "harsher than that of most shaped
  strings".
- **"High tension hold"** matches the feel texts since v1.21 (4G "high tension maintenance",
  Vivo "a high tension hold"). The app has no tension-hold rating to rank against.
- **Left as they are:**
  - **Trade-offs:** "at the cost of gut life", "costs little spin", "at some cost to control".
  - **Who a string is aimed at,** as in the feel texts.
  - **"Good pocketing", "good dwell", "good energy"** (5 notes): an amount, not praise.
  - **"Less refined contact"** (Revolution, Wasabi Pro): a feel, not praise.
  - **Comparisons the data backs:**
    - Element "soft for a Luxilon": 0.85 kg/mm, the joint softest Luxilon figure.
    - "The softest of these gut setups" (eight rackets): the only one of the seven that pairs
      gut with a string under 1.00 kg/mm (ALU Power Soft, 0.85).
    - "The least plush" (eight rackets): the lowest comfort bar of the seven.

## How it is applied

- **`scripts/revise-note-words.ts`**, a one-off kept for provenance, writes the notes in
  `scripts/revise-note-words.json` into `pairings.json` and `gutHybrids.json`. Each entry holds
  the whole new note and the one it replaces. The script asserts ten rackets with 11 notes each
  (110), 12 gut notes, and that every note still reads its old text, so a second run stops at
  its first note.
- **The round trip** applies the three original rackets' 38 (33 pairing, 5 gut), asserted, after
  v1.19's texts; the seven newer rackets' 84 are set aside with them.

## Baselines updated

Shown on 2026-12-07 (the Regna 100's changed rows brand by brand, and the Pro Tour 630 gut table
before and after), then `--update-snapshots=all`:

- **Pixel views, 1 (desktop and phone):** the Pro Tour 630's gut table, shorter by a line where
  two notes lost their clauses. Seven images differed only below the per-pixel threshold and
  were restored.
- **DOM scenarios, 35:** 43 lines, each an old note replaced by its new one: the Toroline and
  Natural gut pages of the seven newer rackets, the first load, the Percept's Yonex tab and the
  scenarios that pass through them. No scenario gains or loses a line.

---

## Data corrections

None. Blue Rough's comparison is reworded to what its comfort bar backs; it wasn't contradicted.

## Flags left open

Unchanged from v1.21.

## Verification

`npm run check` passes: 388 Vitest tests (the round trip extended; none added), and the browser
suite, 93 passed and 41 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  revised notes and texts, and the seven added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the new notes at its next
  `npm run build:ios`.

## File size

| | v1.21 | v1.22 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 710,299 | 709,290 | −1,009 |
| gzip | 104,723 | 104,629 | −94 bytes |

Shorter notes: 98 words fewer across the 122.

## Still open

Unchanged from v1.21, except:

- **Praise words in the notes:** done, with the price words a wider sweep found.

---

# v1.21 — The string feel texts revised

**Date:** 2026-12-07
**Base:** v1.20 (grip texts and the gut intro revised)
**Status:** content release. The summary and feel line under each string and hybrid are held to
the rules v1.20 set for the grip texts: no praise, popularity or reputation, no players or pros,
no rankings the app can't back, no dated words or prices. Who a string is aimed at, and
comparisons the app's data backs, stay. No rating, tag or other field changes. The owner's
calls:
- the feel texts next, from the open to-dos (2026-12-07);
- a sample of five approved (2026-12-07);
- all 24 approved as drafted (2026-12-07), then the screens.

`TENNIS_DB.version` stays `0.990`.

---

## Feel texts

- **24 fields of 19 strings and 3 hybrids, each replaced whole:** 22 feel lines and 2 summaries,
  from 336 words to 261. The other 53 strings and 7 hybrids have nothing to change.
- **Taken out:**
  - **Praise:** unusually, exceptional (ALU Power, 4G, 4G Rough), exceptionally (Truffle X now
    "very low stiffness", its band), excellent (Confidential, Sync), reliable (Poly Tour Pro),
    "the benchmark control-oriented co-poly" (ALU Power), "Good spin generation" (101), "Pure
    spin machine" (Wasabi Pro's summary, now "Square bite, slick snapback"), and its "maximum
    edge bite" and "maximum snapback".
  - **Popularity, reputation and marketing:** "the ATP standard for two decades" (ALU Power),
    "Tournament-grade durability" and "Workhorse string" (Pro 16), "Marketed as a bridge between
    performance and environmental responsibility" and "a more sustainable construction" (Eco
    Power), "The most distinctive spin profile in the Tourna line" (Big Hitter Black 7).
  - **Players and pros:** "For pros who want the firmest possible reference response" (4G), "A
    favorite among NCAA and lower-tour pros" (Big Hitter Black 7).
  - **Rankings the app can't back:** Poly Tour Strike's "the best tension hold in the Yonex
    range" (now "a strong tension hold"), 4G's "the longest-lasting playability of any Luxilon",
    K-Pop Spin's "the highest string-to-ball friction" and "the lowest string-to-string
    friction" (now high and low), and Element's "The most comfort-oriented Luxilon mainline
    string": its comfort bar, 78, ties M2 Pro's. It now reads "oriented to comfort".
  - **A review site's score:** Vivo's "100/100 tension maintenance on Racketpedia", now "a high
    tension hold" (the frame-profile rule: no shown text quotes a review site's score).
  - **Prices:** "Budget" and "entry-level" (Super Toro's summary and feel line, now "Softer,
    simpler hex"), "sold at an entry-level price" (Poly Tour Drive), "at an entry-level price"
    (Pro 16), "at a friendlier price point" (Big Hitter Blue Rough), "without the cost" (Quasi-Gut
    Armor, now "without natural gut's upkeep"), "a budget cross" (Pro Tour).
- **Kept:** construction, shape and material; who a string is aimed at (Element, Big Hitter
  Blue Rough, Pro 16, Quasi-Gut Armor, Pro Tour); and comparisons the app's data backs: Poly
  Tour Air the softest Yonex poly (0.72 kg/mm), Poly Tour Force more powerful than average (68
  against 52.9), Game Changer's above-average spin (92 against 74.5), Tour M8 between Alpha
  (0.90) and Tour Sniper (1.05), 4G stiffer than ALU Power (1.18 against 1.05), Wasabi soft for
  a shaped string (comfort 72 against the shaped strings' 62). ALU Power Rough keeps "Same 1.05
  kg/mm" as ALU Power: the figure is disputed (`stiffness.disputed`) but the table shows it.

## How it is applied

- **`scripts/revise-feel.ts`**, a one-off kept for provenance, writes the texts in
  `scripts/revise-feel.json` into `strings.json` and `hybrids.json`. Each entry holds the new
  text and the one it replaces. The script asserts 19 strings, 3 hybrids and 24 fields, and
  that every field still reads its old text, so a second run stops at its first field.
- **The round trip** applies the 24 texts to v0.990's data (asserted), after v1.2's stiffness
  words, which two of them carry (Poly Tour Strike, Poly Tour Drive).

## Baselines updated

Shown at phone width on 2026-12-07, brand by brand (the feel line shows on phone cards and in
the compare window; the desktop table shows the summary), then `--update-snapshots=all`:

- **Pixel views:** none; no view's screenshot shows a changed text. Six images differed only
  below the per-pixel threshold and were restored.
- **DOM scenarios, 22:** 42 lines, each an old text replaced by its new one, all of them the two
  summaries (Super Toro, Wasabi Pro) in the Toroline table at desktop size: the first load, the
  seven newer rackets' Toroline pages, the compare, filter, chip, racket-menu and search
  scenarios that pass through it. No scenario gains or loses a line. The 22 feel lines are in no
  baseline (the desktop table doesn't render them); the round trip and the screens checked
  them.

---

## Data corrections

None. The one ranking the bars didn't back (Element's comfort, tied with M2 Pro) is dropped and
listed above, as v1.19 did, not given a correction line.

## Flags left open

Unchanged from v1.20.

## Verification

`npm run check` passes: 388 Vitest tests (the round trip extended; none added), and the browser
suite, 93 passed and 41 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  revised notes and texts, and the seven added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the new texts at its next
  `npm run build:ios`.

## File size

| | v1.20 | v1.21 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 710,906 | 710,299 | −607 |
| gzip | 105,026 | 104,723 | −303 bytes |

Shorter texts: the changed fields from 336 words to 261.

## Still open

Unchanged from v1.20, except:

- **The string feel texts:** done.
- **New: praise words in the notes.** 70 of the 820 pairing notes and 10 of the 70 gut notes,
  across all ten rackets, still carry "exceptional tension hold" (Tour M8, 4G, and the 4G mains
  over gut), "excellent tension hold" (Hyper-G Round, Vivo) or "Premium multifilament" (Vanquish
  Multi, Tour Super 850 Multi, Big Hitter Blue Rough). The feel texts above them no longer do.
  The notes rule bans verdicts; whether "no praise" extends to the notes is the owner's call.

---

# v1.20 — Grip texts and the gut intro revised

**Date:** 2026-12-04
**Base:** v1.19 (the three rackets' notes revised)
**Status:** content release. The grip texts, the three grip About boxes, the Natural gut intro
and the two gut string cards beneath it are held to the rules the notes follow: no praise,
popularity or reputation, no players or pros, no rankings the app can't back, no dated words or
prices. No rating, tag or other field changes. The owner's calls:
- the grip texts and the gut intro next, from the open to-dos (2026-12-04);
- the whole sweep rather than only the four lines flagged since v0.991, after a sample of six
  (2026-12-04);
- every text approved as drafted (2026-12-04);
- the two gut string cards' descriptions too, their prices kept (2026-12-04).

`TENNIS_DB.version` stays `0.990`.

---

## Grips

- **46 fields of 28 grips, each replaced whole:** 27 notes, 10 feel lines and 9 summaries, from
  1,286 words to 1,164. Seven grips have nothing to change: Hi-Soft EX Ultra-Thin, Ana Spa
  Twin, Ana Spiral, Wave Grap, Clean Grap, Tourna Grip XL and Tourna Grip Pro Thin.
- **Taken out:**
  - **Praise:** exceptional, outstanding, superior, excellent, great, impressive, premium,
    reliable, "a good middle ground", "competitive but not distinctive", "decorative yet
    functional", "fits the hand well", and "The default choice for maximum grip security and
    control" (Hi-Soft EX).
  - **Popularity and reputation:** "widely regarded as the tackiest overgrip on the market",
    "one of the most popular grips in the lineup", world-famous, renowned, "long regarded as the
    reference", "a tour staple for decades", "the most copied overgrip in tennis", "one of the
    world's best-selling grips", "Most players already get this from their racket manufacturer".
  - **Players and pros:** Wawrinka, Tiafoe and Shapovalov (Wet Super Grap), "world-class touring
    professionals" (Neo-Dry), "many touring pros" (Kimony's Tourna), "typical tour pro changes
    it every match" (Tourna Grip Original).
  - **Market rankings the app can't back:** the thinnest leather grip, overgrip or synthetic
    grip "available", "Japan's highest-grade", "highest-quality", "outlasts most competitors",
    "thicker than many competitors", "unique design".
  - **Dated words and a price:** "recently rebranded", "one of Kimony's newer additions",
    "celebrating its 30th+ anniversary", Pro Tour Leather's "€18-22 vs Fairway's €25-30".
  - **One instruction:** Neo-Dry's "overlap less when wrapping" now reads "so it wraps with less
    overlap".
- **Kept:** construction, thickness, origin and dates; the makers' names for their lineups
  ("flagship", "standard"); and comparisons within the app that the rating bars back: Hi-Soft
  EX Ultra-Thin's bevel feel within the Hi-Soft family, Punch against Hi-Soft EX, Last Dry's ~3×
  the durability of Tourna Grip Original, Wet Super Grap (JP) tackier than the standard one, Dry
  Super Grap's tack among the Yonex dry grips, and the two claims the `bar-claims` rule checks
  (Mega Tac, Tourna Grip Original).
- **Rankings the bars contradicted, dropped:** Legend's "maximum sweat absorption" and "maximum
  tackiness" (its 92 and 90; the highest are 96 and 97), Legend Rocky's "the strongest grip
  security in the lineup" (tackiness 92 against Hi-Soft EX's 97), Last Dry's "Outstanding
  durability" (its 92 reads Excellent on the app's scale). Where a level is still named it is
  the bar's own: "very high" absorption for Legend, Legend Rocky and Dry Grap (88–92).

## About boxes, gut intro and gut cards

- **Kimony:** "Renowned for … widely considered the tackiest overgrip material available"
  becomes "The Hi-Soft polyurethane formula is the base of its flagship wet grip"; its
  replacement grips are no longer "premium".
- **Yonex:** "The world's largest racket sports manufacturer" becomes "Japanese racket sports
  manufacturer"; "one of the best-selling overgrips globally – enough tape sold to wrap around
  the world six times" becomes "The Super Grap line launched in 1987"; Ultimum Leather is "the
  leather replacement grip", no longer "the premium" one.
- **Tourna:** "built its reputation on … the most copied grip in tennis" becomes "Tourna's line
  starts from the original blue dry overgrip of the 1970s"; Tourna Grip Original, "the
  reference for sweat absorption (… typical pro changes it every match)", now "has the highest
  absorption rating here, with intentionally low durability".
- **The Natural gut intro** no longer calls gut "the most elastic, comfortable, and powerful
  string material available" or names "the Federer setup" and "the Djokovic setup". It reads
  "its elasticity gives it its comfort and power", and the two configurations keep their
  trade-offs.
- **The gut string cards:** Babolat VS Touch's "The reference natural gut since 1925 … Premium
  feel and exceptional tension stability" becomes "Babolat's natural gut, made since 1925 …
  Holds tension well"; Wilson Natural Gut's "17 gauge is the thinnest mainstream gut available"
  becomes "The 17 gauge (1.25) is thinner than any VS Touch gauge (1.30)". The prices stay (the
  owner's call): they are a field of their own.

## How it is applied

- **`scripts/revise-grips.ts`**, a one-off kept for provenance, writes the texts in
  `scripts/revise-grips.json` into `grips.json`, `copy.json` and `gutStrings.json`. Each entry
  holds the new text and the one it replaces. The script asserts 28 grips and 46 fields, the
  three About boxes, the intro and two gut strings, and that every field still reads its old
  text, so a second run stops at its first field.
- **The round trip** applies the grip and gut string texts to v0.990's data (46 and 2,
  asserted), after v1.8's "racket", which two of these grip notes carry. The About boxes and the
  intro are undone on the copy before it meets v0.990's page.

## Baselines updated

Shown with the texts on 2026-12-04, then `--update-snapshots=all` after the owner's pick for the
gut cards:

- **Pixel views, 9:** the Grips page (desktop and phone), the grip filters with Dry active, the
  Yonex Dry Grap row (desktop and phone), Natural gut on the Regna 100 and the Pro Tour 630's gut
  table (each desktop and phone). Eight images differed only below the per-pixel threshold and
  were restored.
- **DOM scenarios, 14:** 90 lines, each an old text replaced by its new one: the ten Natural gut
  scenarios (the intro and the two cards) and four grip scenarios (Tourna sorted by tackiness,
  the Dry chip, grip search, search jumping to a grip). No scenario gains or loses a line.

---

## Data corrections

- **Forte:** its notes called it the most durable overgrip in the Kimony lineup and more durable
  than the Hi-Soft EX, and its feel line gave it "the longest lifespan of any Kimony overgrip";
  the durability bars put Hi-Soft EX at 93, Forte at 92. Now "about as durable as the Hi-Soft
  EX", closing with "(Earlier notes called it the most durable Kimony overgrip - the durability
  data puts Hi-Soft EX a point higher.)".
- **Super Grap Pure:** its notes gave it "enhanced absorbency"; the bars put it at 80, the Wet
  Super Grap at 82. Closing line: "(Earlier notes gave it more absorbency than the standard
  Super Grap - the absorption data puts it 2 points lower.)".
- **Mega Tac's summary,** "Maximum stickiness", becomes "Tourna's stickiest". Its note has
  carried the correction since v0.990 (Hi-Soft EX and Wet Super Grap (JP) rate tackier); the
  summary had been missed.

## Flags left open

Unchanged from v1.19.

## Verification

`npm run check` passes: 388 Vitest tests (the round trip extended; none added), and the browser
suite, 93 passed and 41 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  revised notes and texts, and the seven added rackets set aside. The About boxes and the gut
  intro, undone, still match v0.990's page.
- **iOS:** not rebuilt; nothing native changed. The app takes the new texts at its next
  `npm run build:ios`.

## File size

| | v1.19 | v1.20 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 712,635 | 710,906 | −1,729 |
| gzip | 105,715 | 105,026 | −689 bytes |

Shorter texts: the changed grip fields from 1,286 words to 1,164, the About boxes from 230 to
195, the gut intro from 51 to 43.

## Still open

Unchanged from v1.19, except:

- **Grip texts with verdict-like phrasing** (listed since v0.991) **and the gut intro's player
  names:** done.
- **New: the string feel texts.** The summary and feel line under each string were part of
  neither v1.19's notes nor this release, and at least 8 carry the same kind of wording: ALU
  Power "the ATP standard for two decades", 4G "For pros who want…", Big Hitter Black 7 "A
  favorite among…", Poly Tour Strike "the best tension hold in the Yonex range". A sweep like
  this one, a sample first.

---

# v1.19 — The three rackets' notes revised

**Date:** 2026-12-04
**Base:** v1.18 (the Speed MP 2026 and the Clash 100 v3)
**Status:** content release. The 246 pairing notes and 21 gut notes of the three original
rackets (Regna 100, Percept 100D, Pro Tour 630) are rewritten against their frame profiles, in
the note order the seven newer rackets follow. No tension, rating or other field changes. The
owner's calls:
- revise the notes now, from the open to-dos (2026-12-04);
- a sample of five approved (2026-12-04), with three decisions: the Regna 100 reads
  "medium-flex" at 65 RA; claims that stopped holding as rackets were added are dropped and
  listed here, not given correction lines; the 21 gut notes are included;
- all 267 approved with the screens (2026-12-04).

`TENNIS_DB.version` stays `0.990`.

---

## Notes

- **267 notes, each replaced whole:** 82 pairing notes and 7 gut notes per racket. 47–63 words,
  median 59 (the Regna 100's 47–63, median 60; the Percept 100D's 51–63 and the Pro Tour 630's
  50–63, median 59 each). The old notes ran 29–73, median 51.
- **Step 2 from each profile:**
  - **Regna 100**, "medium-flex 65 RA": solid, direct contact with some pop, a medium launch
    and a flat, carrying ball. The open 16×19 gives both bite and snapback.
  - **Percept 100D**, "firm, crisp 66 RA": crisp contact, little free power and a low launch;
    the flexing shaft smooths the contact. The dense 18×19 restricts snapback, so the edges
    carry the spin, and the dense bed shows tension loss early.
  - **Pro Tour 630**, "very flexible, damped 58 RA": the graphite and Twaron layup makes a firm
    string play soft and quiet, with no ping; low power and a low launch. The dense 18×20 pins
    snapback, so the edges carry the spin, and a round string gets little.
- **As for the seven newer rackets:** each note states its band in kilograms with the gauge
  lever, gives no figure for a disputed stiffness (20 strings), and names no reviewer, lab or
  player. Every figure and gauge the 216 string notes cite was checked against `strings.json`:
  129 figures and 335 gauges.
- **Taken out of the old notes** (counts over the 267):
  - **Rankings within the app, in 38:** "the most flexible frame here", "the firmest frame here",
    "the least spin-friendly combination in this database", "the softest Yonex poly",
    "the middle Grapplesnake option on this frame" and the like. Several stopped holding when
    the seven rackets came in, and the note rules exclude them anyway.
  - **"N kg below the Regna", 132:** the band is stated instead.
  - **People named, in 15:** the players Ruud, Shapovalov, Osaka, Shelton, Kyrgios, Julien
    Cash, Karue Sell, Dustin Brown, Steve Johnson, Federer, Djokovic and Murray, and Ben Johnson
    of TheTennis101, in Yonex and Toroline notes and four gut notes.
  - **Reviewers and labs named, in 19**, and **hours of play, in 8** ("stays playable 10+
    hours", "expect 6–8 hours rather than 15+").
  - **Stiffness doubts, 8**, now in the flags below (the owner's call of 2026-11-18): A5's
    figure (Regna and Pro Tour 630), Vamos's (Percept and Pro Tour 630), Poly Tour Force's
    (Percept and Pro Tour 630), Poly Tour Pro's and Eco Power's (Regna).
  - **Em dashes, in 135.**
- **One reading aligned:** the Pro Tour 630's O-Toro Octa note said the octagonal profile
  maximises edge contact; it now reads, as in the other nine rackets' notes, that the eight
  shallower edges bite less but last longer.
- **The Pro Tour 630's PEEK strings:** Enso Pro Carbon and Truffle X are listed at a 16 kg
  maximum, their knot ceiling. Their notes say "Up to 16 kg, the knot ceiling, so tension can't
  firm it."
- **Search reads the notes,** so "caviar" on the Regna 100 now finds five strings fewer: A5,
  A5 Infrared, Cash, Enso Pro Carbon and O-Toro Spin, whose old notes compared them with
  Caviar.

## How it is applied

- **`scripts/revise-notes.ts`**, a one-off kept for provenance, writes the texts in
  `scripts/revise-notes.json` into `pairings.json` and `gutHybrids.json`. It asserts the file
  holds exactly the three rackets' 246 pairings and 21 gut setups and that every note changes.
  `--sample` printed the five approved first.
- **The round trip** applies the same texts to v0.990's data, last, each replacing its note
  whole (246 and 21, asserted), so a later edit to any of these notes still fails it.
- **The smoke test** that finds the Hyper-G note on the Regna 100 looks for a phrase of the new
  note.

## Baselines updated

Approved with the notes on 2026-12-04, then `--update-snapshots=all`:

- **Pixel views, 14:** every view with a note of the three rackets on screen, at desktop size
  (default, racket menu open, Percept 100D, Pro Tour 630, Natural gut on the Regna and the Pro
  Tour 630, filters open, compare open, compare modal on the Percept, search "caviar", search
  results "gut") and three at phone size (the Pro Tour 630's gut table, search "caviar", search
  results "gut"). Nine images differed only below the per-pixel threshold and were restored.
- **DOM scenarios, 22:** in 20 of them, 424 lines, each an old note replaced by its new one;
  in the two "caviar" scenarios (the search palette and the filter panel's text filter), the
  new notes and the five strings above gone from the results.

---

## Data corrections

None new. The 12 corrections the old notes carried stay, as a closing line without the old
source names:

- **Regna 100:** Revolution "(Earlier notes called it five-sided.)", 4G "(Earlier notes gave
  1.10 kg/mm.)".
- **Pro Tour 630:** Poly Tour Rev "(Earlier notes called it round.)", Poly Tour Drive "(Earlier
  notes described it as a round power poly.)", Zero "(Earlier notes called it square.)", Aspera
  Triplum "(Earlier notes called it triangular.)", Irukandji "(Earlier notes gave 0.45 kg/mm.)",
  Dreddy "(Earlier notes described a Caviar and O-Toro pairing.)", 101 "(Earlier notes described
  Toro Toro mains.)", Wasabi Pro "(Earlier notes described Wasabi over Caviar.)", What The Hybrid
  "(Earlier notes described Snapper over O-Toro.)", Snapaholic "(Earlier notes described O-Toro
  Tour over Snap.)".

## Flags left open

Since v1.18, plus these, which until now were stated in the notes:

- **A5's stiffness:** Racketpedia measures 0.90 kg/mm, while Toroline's own ranking puts A5 near
  the stiff end of its line. Kept 0.90; the notes give no figure.
- **Poly Tour Pro's stiffness:** 1.05 kg/mm (Racketpedia), above Strike's 0.92, while every
  source describes Pro as the softer string. Kept 1.05; the notes give no figure.
- **Eco Power's stiffness:** the dispute in the data since v1.5 (ours 1.00, Racketpedia 1.05).
- **No lab stiffness:** Vamos, Poly Tour Force and Cash, their bands inferred, as since v0.989.
  The notes give no figure.

## Verification

`npm run check` passes: 388 Vitest tests (one smoke test changed; none added), and the browser
suite, 93 passed and 41 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes, the
  267 revised notes and the seven added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the new notes at its next
  `npm run build:ios`.

## File size

| | v1.18 | v1.19 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 702,819 | 712,635 | +9,816 |
| gzip | 117,087 | 105,715 | −11,372 bytes |

All of it is the notes: longer (median 59 words against 51), so more bytes, but they compress
better. A string's ten notes sit together in the data, and 712 of the 820 pairing notes now
open with the same sentence as most of that string's other notes; `pairings.json` alone goes
from 48,363 to 37,138 bytes gzipped.

## Still open

Unchanged from v1.18, except:

- **The three rackets' notes:** done. All ten rackets' notes now follow the same order and
  rules.

---

# v1.18 — The Speed MP 2026 and the Clash 100 v3

**Date:** 2026-12-03
**Base:** v1.17 (the Blade 98 v10)
**Status:** data release. The last two of the common rackets, in one release: the Speed MP 2026
(a second Head) and the Clash 100 v3 (a third Wilson) join with their frame profiles, a pairing
each for the 82 strings and hybrids, and seven gut setups each. The app now has ten rackets.
The owner's calls:
- both rackets in one release (2026-12-03);
- both profiles approved as drafted, the Clash at 54 RA, before any note was written
  (2026-12-03);
- the notes were approved after a sample of five for each racket, then all 178 with the screens
  (2026-12-03).

`TENNIS_DB.version` stays `0.990`.

---

## The rackets

- **In `racquets.json`:** `speedmp2026`, Head Speed MP 2026, and `clash100v3`, Wilson Clash 100
  v3: both 100 sq in and 16×19, at 60 and 54 RA (Tennis Warehouse's lab figures). They come
  last in the file, so a first visit still opens on the Regna 100. The menu lists the Speed MP
  under Head after the Pro Tour 630, and the Clash under Wilson between the Blade 98 v10 and the
  Pro Staff 97 Classic.
- **Which frames:** the Speed MP 2026 is the first Speed with boron fibres in the shaft; the Clash
  100 v3 is the 2025 model, the third generation. The app has the standard 100s; the lighter and
  Pro versions are frames of their own.
- **The Speed MP's profile:** three hands-on reviews (Tennis Warehouse, four testers; Tennis
  Express's playtest; Tennisnerd's comparison with Babolat's PP01), and three
  articles for construction and specs only: Tennis Warehouse's and Head's product pages and
  Tennisnerd's launch article. Specs: 318 g strung, 4 pts HL, swingweight 329, a constant 23 mm
  beam. Construction: Hy-Bor (boron fibres in the shaft), Auxetic 2 (in the yoke and handle),
  Graphene Inside, directional drilling, the Speed beam (an aerodynamic cross-section).
- **The Clash's profile:** five hands-on reviews (Tennis Warehouse, six testers; Tennisnerd;
  Tennis.com; TennisCompanion; Tennis Express's playtest), and two articles for construction and
  specs only: Wilson's and Tennis Warehouse's product pages. Specs: 312 g strung, 7 pts HL,
  swingweight 308, a constant 24.5 mm beam. Construction: SI3D (a flexible hoop and a stiffer
  throat), Hit Stabilizer (more inertia at 3 and 9 o'clock), FortyFive° (fibres laid at 45°),
  StableSmart (the shaft and yoke geometry). Wilson's bumper and grommet system is left out: it
  doesn't change how the frame plays.

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Speed MP 2026 | neutral | medium | high | medium | high | high | medium | 6 |
| Clash 100 v3 | damped | medium-high | high | high | medium | high | medium | 7 |

- **The closest calls**, each flagged below: the Speed MP's feel neutral rather than damped, its
  power medium rather than low-medium and its spin medium rather than high; the Clash's stability
  medium, between reviews that find it unstable and very stable, and its control medium rather
  than low.
- **Reworded before the notes:** three profile lines first said "connected", a word the
  validators retire; they now say "firmer, more direct" and "solid and direct". The Clash's feel
  line had the v2 the wrong way round: the reviews find the v3 plusher than the v2, and the line
  now says so. The owner approved both with the sample notes.

## Tensions

- **The rule:** both frames have the Regna's 100 sq in and 16×19, so the density term is 0 and
  the RA alone sets the offset. The Speed MP: (60 − 65) / 7 = −0.71, so −1, and it would stay
  −1 for any RA from 55 to 61. The Clash: (54 − 65) / 7 = −1.57, so −2; at 55 RA it would be −1
  (flagged below).
- **The cap:** the Speed MP is rated 48–57 lb, read as 22–26 kg, and the Clash 50–60 lb, read as
  23–27 kg. The highest tensions after the shift are 25 and 24, so nothing is capped: all 178
  items (164 pairings, 14 gut setups) take the Regna's tensions less 1 or 2 kg. Ranges keep their
  width; splits and prestretch move down whole.
- **The minimum** floors nothing (the owner's call, 2026-12-01). The notes give the bands and
  don't mention it.
  - **Speed MP 2026:** 42 of 89 items start below 22 kg (34 ranges, 8 splits): 41 by 1 kg and
    Grapplesnake Soldier (20–22) by 2. None is wholly below.
  - **Clash 100 v3:** 88 of 89 start below 23 kg (71 ranges, 17 splits), 48 of them wholly
    below: 11 by 1 kg, 35 by 2, 41 by 3 and Grapplesnake Soldier (19–21) by 4. Only Truffle X
    (23 kg with 5% prestretch) is not.

## Notes

- **164 pairings and 14 gut notes**, written to the note order with each profile as step 2: the
  Speed MP's 49–63 words, median 60; the Clash's 52–63, median 61. A sample of five for each was
  approved first, then all 178.
- **The texts:** as for the five rackets before them, the band is stated in kilograms, a disputed
  stiffness gets no figure, and no reviewer or player is named. The Speed MP is "flexible" at
  60 RA: a plush yet solid bed with clear feedback and a high arc, which firm strings bring down
  and soft ones lift further. The Clash is "very flexible, damped" at 54 RA: a trampoline-like
  bed with long dwell and muted feedback, where soft strings stack with the frame's softness and
  firm ones tighten the bed and lower the launch. Both have the open 16×19, which every note
  names for its snapback.

## Natural gut

- **The Regna's seven setups** for each frame, at the Regna's tensions less 1 and 2 kg, with new
  notes.
- **Ratings set for each frame** from its profile against the Regna's, by the Pro Staff's and the
  Blade's method (one step per rating, for all seven setups):
  - **Speed MP 2026:** power minus 2 (medium against medium-high: one word down, half the Blade's
    minus 4 for two); spin plus 1 (both medium, with the same head and pattern, and a higher
    launch with easy topspin); comfort plus 1 (both high, on a more flexible, plush 60 RA frame);
    gut protection 0 (the softer frame and the slightly freer string movement of the higher
    launch offset each other). One rating word differs from the Regna's: setup 7's power, Med-High
    to Medium.
  - **Clash 100 v3:** power 0 (both medium-high; the 2 kg lower tension only evens out the bed, as
    the tension rule intends); spin plus 3 (high against medium, the step the EZONE and the Pure
    Drive took); comfort plus 3 (both high, but on a very flexible, damped 54 RA frame: more than
    the Blade's plus 1 at 61 RA); gut protection minus 2 (long dwell and freer mains movement wear
    the gut more; the soft bed takes back a little of the minus 3 to minus 5 the stiff spin frames
    took). Three rating words differ: comfort Very Good to Excellent on setups 3 and 4, and spin
    Med-High to High on setup 5.
- **The feel labels** are the Regna's on both frames: they describe the setup.

## Tests

- **The round trip** sets both aside as well (`ADDED_RACQUETS`: each racket, 82 pairings and 7
  gut setups).
- **Ten rackets:** the test now runs on the data's ten, and its two placeholders are gone. Its
  fixture leaves out the Clash 100 v3's gut setups, so one racket still has none: the empty gut
  message and search's check with no gut results use it. The menu lists the real Speed MP 2026
  and Clash 100 v3 with their specs.
- **Counts:** ten rackets in the menu and in search, two Heads and three Wilsons in
  `racquetGroups`, 70 gut setups.

## Baselines updated

Approved with screenshots on 2026-12-03, then `--update-snapshots=all`:

- **New:** two pixel views, "Speed MP 2026" and "Clash 100 v3" (at both sizes), and four DOM
  scenarios, each racket with Toroline and with Natural gut. That makes 25 views and 40
  scenarios.
- **Changed:** the racket menu, which gains the Speed MP under Head and the Clash under Wilson:
  the "racket menu open" view at both sizes and its DOM scenario (two options). Eight images,
  from seven views, differed only below the per-pixel threshold and were restored.

---

## Data corrections

None: the rackets are new.

## Flags left open

Since v1.17, plus these:

- **Speed MP stiffness:** Tennis Warehouse's lab and Tennis Gear Guide give 60 RA, Tennis
  Express 63. Kept 60. At 63 the offset would be 0.
- **Speed MP swingweight:** 329, 327 or 325, depending on the source. Kept 329.
- **Speed MP feel:** one source calls it dampened, one tester crisp; the reviews read it as plush
  yet solid. Kept "neutral".
- **Speed MP power:** Tennis Warehouse's listing says low-medium; Tennisnerd found real power.
  Kept "medium".
- **Speed MP spin:** easy topspin, close to a spin frame's. Kept "medium" rather than "high".
- **Speed MP stability:** one Tennis Warehouse tester found it less steady against twisting.
  Kept "high".
- **Speed MP tension range:** 48–57 lb from a retailer's spec list; Head's stringing chart was
  not read.
- **Clash stiffness:** Tennis Warehouse's lab and TennisCompanion give 54 RA, Tennis.com and
  Tennis Express 55. The owner chose 54 (2026-12-03): every frame so far has taken Tennis
  Warehouse's lab figure. At 55 the offset would be −1, with 77 items below the minimum, 10 of
  them wholly.
- **Clash swingweight:** 305–311 across sources; Tennis Warehouse's product page now says 311.
  Kept 308, Tennis Warehouse's lab figure.
- **Clash strung weight:** Tennis Warehouse gives 312 g, Wilson 308.5. Kept 312.
- **Clash beam:** Tennis Express gives 24 mm. Kept 24.5.
- **Clash power:** Tennis Warehouse's listing says low-medium, and Tennis.com and TennisCompanion
  describe moderate pace. Kept "medium-high", for the easy depth the reviews find.
- **Clash stability:** Tennis Warehouse found it unstable at times; Tennis.com and Tennisnerd
  found it very stable for its weight. Kept "medium".
- **Clash control:** Tennisnerd lists control as a weakness, which would support "low". Kept
  "medium".
- **Clash spin:** TennisCompanion found less rotation than on stiff spin frames. Kept "high".
- **Clash feel:** Tennisnerd found it connected. Kept "damped".
- **Clash tension range:** Wilson's page gives no rated range; 50–60 lb is from a retailer's
  spec list.
- **Clash construction:** only Tennis Express names FortyFive° and StableSmart, and its tester
  quotes say "Clash 100" without the generation.

## Verification

`npm run check` passes: 388 Vitest tests (the tests above changed; none added), and the browser
suite, 93 passed and 41 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes and the
  seven added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the seven new rackets at its next
  `npm run build:ios`.

## File size

| | v1.17 | v1.18 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 604,307 | 702,819 | +98,512 |
| gzip | 108,881 | 117,087 | +8,206 bytes |

All of it is the two rackets' data: the Speed MP's 48,716 bytes (39,102 of pairings, 5,068 of
gut setups and 4,546 of racket and profile) and the Clash's 49,798 (39,586, 5,081 and 5,131).

## Still open

Unchanged from v1.17, except:

- **Common rackets:** done. The seven proposed in v1.10 are all in, and the app has ten rackets.
  A further frame would follow the same steps: its profile shown first, then a sample of five
  notes, then the rest.

---

# v1.17 — The Blade 98 v10

**Date:** 2026-12-03
**Base:** v1.16 (the Pro Staff 97 Classic)
**Status:** data release. The fifth of the common rackets, and the second Wilson: the Blade 98
v10 joins with its frame profile, a pairing for each of the 82 strings and hybrids, and seven
gut setups. The owner's calls:
- the Blade 98 v10 was picked as the next racket, the 16×19 (2026-12-01);
- the profile was approved as drafted, before any note was written (2026-12-01);
- the notes were approved after a sample of five, then all 89 with the screens (2026-12-03).

`TENNIS_DB.version` stays `0.990`.

---

## The racket

- **In `racquets.json`:** `blade98v10`, Wilson Blade 98 v10, 98 sq in, 16×19, 61 RA (Tennis
  Warehouse's lab figure). It comes last in the file, so a first visit still opens on the
  Regna 100. The menu lists it first under Wilson, before the Pro Staff 97 Classic.
- **Which frame:** the 2026 model, the 10th generation, and the first Blade 98 with a tapered
  beam. The app has the 16×19; the 18×20 is a frame of its own.
- **The profile:** four hands-on reviews of the v10 (Tennis Warehouse, four testers;
  Tennisnerd; Tennis Express's playtest; Punto de Break), and two articles for construction and
  specs only: Wilson's and Tennis Warehouse's product pages. Specs: 323 g strung, 4 pts HL,
  swingweight 322, beam 21.5 mm in the hoop and 20.5 mm at the throat. Construction: Turbo
  Taper (the tapered beam), StableFeel+ (against twisting), FortyFive° (fibres laid at 45°),
  X-Loop (the shoulder geometry), Direct Connect (the end cap fused to the handle).

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Blade 98 v10 | damped | low-medium | medium | medium | high | high | high | 6 |

- **The closest calls**, each flagged below: power low-medium rather than medium, stability
  high rather than medium, feel damped rather than neutral, spin medium rather than high.

## Tensions

- **The rule** gives an offset of −1. The 98 head makes the 16×19 a little denser than the
  Regna's (−0.24), and (61 − 65) / 7 adds −0.57; −0.81 rounds to −1. It would stay −1 for any
  RA from 57 to 63.
- **The cap:** Tennis Warehouse rates the frame 47–57 lb. 57 lb is 25.9 kg, read as 26 kg, as
  for the Pro Staff. The highest tension after the shift is 25, so nothing is capped: all 89
  items (82 pairings, 7 gut setups) take the Regna's tensions less 1 kg. Ranges keep their
  width; splits and prestretch move down whole.
- **The minimum:** 47 lb is 21.3 kg. One item falls below 21 and stays as the rule gives it:
  Grapplesnake Soldier, 20–22. Its note gives the band and doesn't mention the minimum.

## Notes

- **82 pairings and 7 gut notes**, written to the note order with the profile as step 2: 52–63
  words, median 61. A sample of five was approved first, then all 89.
- **The texts:** as for the four rackets before it, the band is stated in kilograms, a disputed
  stiffness gets no figure, and no reviewer or player is named. The frame is "flexible, damped"
  at 61 RA, with a plush bed and long dwell. Its moderate arc, the open 16×19 and the pace the
  frame holds back carry the profile into the notes. Soft strings add to the frame's softness;
  the plush hoop takes the edge off firm ones.

## Natural gut

- **The Regna's seven setups**, at the Regna's tensions less 1 kg, with new notes.
- **Ratings set for this frame** from its profile against the Regna's, by the Pro Staff's
  method:
  - **Power:** the Regna's minus 4, low-medium against medium-high, the Pro Staff's word and
    step. The 1 kg lower tension only evens out the bed, as the tension rule intends.
  - **Spin:** minus 1. Both frames are medium, but the 98 head spaces the strings a little
    closer than the Regna's 100.
  - **Comfort:** plus 1. Both are high, and the Blade is more flexible and damped (61 against
    65 RA, damped against neutral).
  - **Gut protection:** plus 1. A softer bed, and the closer spacing moves the mains a little
    less.
- **Five rating words differ** from the Regna's: three power, two spin. The feel labels are the
  Regna's, as on the EZONE, the other damped frame: they describe the setup.

## Tests

- **The round trip** sets the Blade aside as well (`ADDED_RACQUETS`: its racket, 82 pairings and
  7 gut setups).
- **Ten rackets:** the data's eight plus two placeholders. The Blade 98 placeholder is gone: the
  menu lists the real one under Wilson, and the page-building test and search's gut check use
  it. The empty gut message and search's string check move to the Clash 100 placeholder.
- **Counts:** eight rackets in the menu and in search, two Wilsons in `racquetGroups`, 56 gut
  setups.

## Baselines updated

Approved with screenshots on 2026-12-03, then `--update-snapshots=all`:

- **New:** one pixel view, "Blade 98 v10" (at both sizes), and two DOM scenarios, "Blade 98
  v10, Toroline" and "Blade 98 v10, Natural gut". That makes 23 views and 36 scenarios.
- **Changed:** the racket menu, which gains the Blade under Wilson: the "racket menu open" view
  at both sizes and its DOM scenario (one option). Eight images, from five views, differed only
  below the per-pixel threshold and were restored.

---

## Data corrections

None: the racket is new.

## Flags left open

Since v1.16, plus these:

- **Blade name:** Wilson writes "V10"; the app writes "Blade 98 v10", as the owner does.
- **Blade stiffness:** Tennis Warehouse's lab measures 61 RA and Tennis Express gives 62;
  Baseline Laboratory's and Love Tennis Blog's listings, seen in search results only, give 63
  and 58; a Tennisnerd reader measured 63–66 unstrung. Kept 61. Any figure from 57 to 63 gives
  the same offset.
- **Blade strung weight:** Wilson gives 321 g, Tennis Warehouse 323. Kept 323.
- **Blade swingweight:** Tennis Warehouse gives 322, Tennis Express 320. Kept 322.
- **Blade beam:** Tennis Express gives 21.6 mm in the hoop and 20.6 at the throat. Kept 21.5 and
  20.5, Wilson's and Tennis Warehouse's figures.
- **Blade composition:** Wilson's page says "100% Carbon"; Tennis Warehouse says braided
  graphite. The profile follows Tennis Warehouse.
- **Blade construction:** Tennis Warehouse calls the frame one piece, Tennis Express two. The
  profile says neither.
- **Blade tension range:** 47–57 lb (Tennis Warehouse); some shops list 48–57, and Baseline
  Laboratory 50–60. The cap uses 57 lb, read as 26 kg; 60 lb would change nothing. A 48 lb
  minimum (21.8 kg) would put 42 items below 22 kg, a 50 lb minimum (22.7 kg) 77 below 23.
- **Blade power:** all four reviews find more power than the v9, and all say the pace has to
  come from the swing. Kept "low-medium" rather than "medium".
- **Blade stability:** all four reviews name it a strength; a commenter on Tennisnerd found the
  v10 less stable than the v9. Kept "high" rather than "medium".
- **Blade feel:** three reviews read it as plush or muted; Punto de Break reads a balance of
  firm and sensitive. Kept "damped" rather than "neutral".
- **Blade spin:** reviewers call it spin-friendly for a control frame, not a spin frame. Kept
  "medium" rather than "high".
- **Blade sources not read:** RacquetGuys, TennCom, Tennis Gear Guide, Baseline Laboratory,
  Love Tennis Blog and Sturdy Racquets.

## Verification

`npm run check` passes: 388 Vitest tests (the tests above changed; none added), and the browser
suite, 85 passed and 37 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes and the
  five added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the five new rackets at its next
  `npm run build:ios`.

## File size

| | v1.16 | v1.17 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 555,124 | 604,307 | +49,183 |
| gzip | 104,123 | 108,881 | +4,758 bytes |

All of it is the Blade's data: 39,376 bytes of pairings, 5,051 of gut setups and 4,757 of
racket and profile.

## Still open

Unchanged from v1.16, except:

- **Common rackets:** the Blade 98 v10 is done. Two remain, one per release, each with its
  profile shown first, then a sample of five notes: Speed MP 2026 (−1), Clash 100 v3 (−2). Their
  items below the maker's minimum (42 and 88 by the earlier survey) are recounted with each
  profile's rated range.

---

# v1.16 — The Pro Staff 97 Classic

**Date:** 2026-12-01
**Base:** v1.15 (the Pure Aero 2026)
**Status:** data release. The fourth of the common rackets, and the first Wilson: the Pro
Staff 97 Classic joins with its frame profile, a pairing for each of the 82 strings and
hybrids, and seven gut setups. The owner's calls, 2026-12-01:
- the maker's minimum tension does not floor a new frame's tensions (below);
- the Pro Staff 97 "v15" was picked as the next racket, under Wilson's name for it, the Pro
  Staff 97 Classic;
- the profile was approved as drafted, before any note was written;
- the maximum tension was read as 26 kg;
- the notes were approved after a sample of five, then all 89 with the screens.

`TENNIS_DB.version` stays `0.990`.

---

## The minimum tension

The owner's call, 2026-12-01, chosen from four options (no floor; no floor, with a clause in the
note; a floor at the minimum, with a new "min" kind; a floor 2 kg below it). The tension rule
caps a new frame's tensions at the maker's maximum. It does not floor them at the minimum: the
maximum guards the frame, while stringing below the minimum doesn't harm it and is common with
polyester. A floor would also flatten the spread between strings: on the Clash 100 v3, 73 of
the 89 items would read "min 23".
- **A tension below the minimum** stays as the rule gives it.
- **Its note** gives the band as it is and doesn't mention the minimum.
- **The changelog** counts the items below it, frame by frame. For the Pro Staff the count is 0
  (below).
- **CLAUDE.md** records the rule under "Content (a new frame's tensions and gut)".

## The racket

- **In `racquets.json`:** `prostaff97classic`, Wilson Pro Staff 97 Classic, 97 sq in, 16×19,
  66 RA (the figure most listings give). It comes last in the file, so a first visit still
  opens on the Regna 100. The menu gains a Wilson group, between Head and Yonex.
- **Which frame:** the 2026 model, the 15th generation, is the v14 frame (2023) in a new black
  design. Tennis Warehouse calls it a cosmetic-only update, and Tennis Express says the layup is
  the same. The hands-on reviews of the v14 therefore describe this frame, as the Regna V2's do
  the V3.
- **The profile:** four hands-on reviews of the v14 (Tennis Warehouse, four testers;
  TennisCompanion; Tennisnerd; Tennishead), and three articles for construction and specs only:
  Wilson's product page, Tennis Warehouse's product page and Tennis Express's review of the
  Classic. Specs: 332 g strung, 7 pts HL, swingweight 325, beam 21.5 mm throughout.
  Construction: Paradigm Bending (a layup that moves the flex into the shaft), Braid 45, aramid
  fibres in the graphite, String Mapping (a 16×19 spaced closer in the centre).

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Pro Staff 97 Classic | crisp | low-medium | low | medium | high | medium | high | 7 |

- **One word changed after approval:** the feel line read "Solid, clean and connected at
  contact". "Connected" is retired vocabulary (a rule since v0.989), so it reads "Solid, clean
  and direct at contact". The owner was told with the notes review.
- **Not used:** iq.tennis, a database page with no hitting; Tennis Gear Guide's review of the
  Classic, which mixes its own testing with others' reports and gives 64 RA.

## Tensions

- **The rule** gives an offset of 0. The 97 head makes the 16×19 a little denser than the
  Regna's (−0.36), and (66 − 65) / 7 adds 0.14; −0.21 rounds to 0. It would stay 0 for any RA
  from 64 to 68.
- **The cap:** Tennis Warehouse and Tennis Express rate the Classic 47–57 lb; Wilson's page gives
  no range. 57 lb is 25.9 kg, read as 26 kg (the owner's call, as Wilson converts it). The
  Regna's highest tension is 26, so nothing is capped: all 89 items (82 pairings, 7 gut setups)
  take the Regna's tensions unchanged.
- **The minimum:** 47 lb is 21.3 kg. Nothing falls below 21: the lowest band is Soldier's
  21–23.

## Notes

- **82 pairings and 7 gut notes**, written to the note order with the profile as step 2: 47–63
  words, median 61. A sample of five was approved first, then all 89.
- **The texts:** as for the three rackets before it, the band is stated in kilograms, a
  disputed stiffness gets no figure, and no reviewer or player is named. The frame is "firm" at
  66 RA and "low-powered". Its crisp contact, the flexing shaft, the flat, penetrating flight
  and the compact 16×19 carry the profile into the notes. Soft and powerful strings supply "the
  pace the frame holds back"; firm ones leave it to the swing.

## Natural gut

- **The Regna's seven setups**, at the Regna's tensions, with new notes.
- **Ratings set for this frame** from its profile against the Regna's, checked against the
  Percept 100D. The owner's own ratings there are for a frame with the Pro Staff's words: crisp,
  66 RA, low-medium power, medium comfort.
  - **Power:** the Regna's minus 4, low-medium against medium-high. The Percept's like setups
    sit 0–2 below the Regna's, strung about 1 kg looser.
  - **Spin:** minus 2. Both frames are medium, but the 97 head has its centre strings closer.
  - **Comfort:** minus 2, medium against high. The Percept's sit 0–2 below, and 332 g strung
    absorbs more than the Pure Aero's 300 g.
  - **Gut protection:** minus 1. The frame is a little firmer than the Regna (66 against 65 RA,
    crisp against neutral), and the closer centre spacing moves the mains less.
- **Six rating words differ** from the Regna's: three power, two spin, one comfort. The feel
  labels are the Regna's, each checked against the profile.

## Tests

- **The round trip** sets the Pro Staff aside as well (`ADDED_RACQUETS`: its racket, 82
  pairings and 7 gut setups).
- **Ten rackets:** the data's seven plus three placeholders. The Pro Staff placeholder is gone:
  the menu lists the real one under Wilson, the compare checks (a page built after the
  selection, the modal opening on the racket on screen) use it, and so does search's gut check.
- **Counts:** seven rackets in the menu and in search, a Wilson group in `racquetGroups`, 49 gut
  setups.

## Baselines updated

Approved with screenshots on 2026-12-01, then `--update-snapshots=all`:

- **New:** one pixel view, "Pro Staff 97 Classic" (at both sizes), and two DOM scenarios, "Pro
  Staff 97 Classic, Toroline" and "Pro Staff 97 Classic, Natural gut". That makes 22 views and
  34 scenarios.
- **Changed:** the racket menu, which gains the Wilson group: the "racket menu open" view at both
  sizes and its DOM scenario (one group, one option). Seven views differed only below the
  per-pixel threshold and were restored.

---

## Data corrections

None: the racket is new.

## Flags left open

Since v1.15, plus these:

- **Pro Staff name:** Wilson sells it as the Pro Staff 97 Classic; retailers and players call it
  the v15. The app uses Wilson's name.
- **Pro Staff reviews:** all four hands-on reviews tested the v14 (2023). They are used on the
  word of Tennis Warehouse and Tennis Express that the Classic changes only the cosmetics.
- **Pro Staff composition:** Wilson's page says "100% Carbon"; Tennis Warehouse, Tennisnerd and
  Tennis Express name aramid fibres in the graphite. The profile follows the three.
- **Pro Staff swingweight:** 325 (Tennis Warehouse's lab and TennisCompanion); Tennis Express
  gives 328, Tennisnerd's spec table 332 and his demo frame 322. Kept 325.
- **Pro Staff strung weight:** Wilson gives 330 g, Tennis Warehouse 332. Kept 332.
- **Pro Staff tension range:** 47–57 lb for the Classic (Tennis Warehouse, Tennis Express);
  Tennisnerd's table gives 50–60 lb (22–27 kg) for the v14; Wilson's page gives none. The cap
  uses 57 lb, read as 26 kg. With the v14's 60 lb nothing would change. Its 50 lb minimum is
  22.7 kg: 42 items start below 23 kg, one below 22.
- **Pro Staff feel:** Tennisnerd finds it more damped than the v13; the other reviews read it as
  solid, clean and firm. Kept "crisp".
- **Pro Staff power:** Tennis Warehouse's spec listing says "Low"; one Tennishead tester found a
  lot of power, likely in the 100 tested beside it. Kept "low-medium".
- **Pro Staff spin:** Tennis Warehouse's testers found topspin easy to find; TennisCompanion
  calls it modest. Kept "medium".
- **Pro Staff control:** one Tennishead tester found it hard to control; the others precise.
  Kept "high".

## Verification

`npm run check` passes: 388 Vitest tests (the tests above changed; none added), and the browser
suite, 81 passed and 35 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes and the
  four added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the four new rackets at its next
  `npm run build:ios`.

## File size

| | v1.15 | v1.16 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 505,157 | 555,124 | +49,967 |
| gzip | 99,549 | 104,123 | +4,574 bytes |

All of it is the Pro Staff's data: 39,892 bytes of pairings, 5,213 of gut setups and 4,863 of
racket and profile.

## Still open

Unchanged from v1.15, except:

- **Common rackets:** the Pro Staff 97 Classic is done. Three remain, one per release, each with
  its profile shown first, then a sample of five notes: Blade 98 v10 (−1), Speed MP 2026 (−1),
  Clash 100 v3 (−2). Their items below the maker's minimum (42, 42 and 88 by the earlier survey)
  are recounted with each profile's rated range.
- **A minimum tension:** decided (above).

---

# v1.15 — The Pure Aero 2026

**Date:** 2026-12-01
**Base:** v1.14 (the EZONE 100 2025)
**Status:** data release with two visible changes. The first is the third of the common
rackets: the Babolat Pure Aero 2026 joins with its frame profile, a pairing for each of the 82
strings and hybrids, and seven gut setups. The owner's calls, 2026-11-30:
- the Pure Aero was picked as the next racket;
- the profile was approved as drafted, before any note was written;
- the notes were approved after a sample of five.

The second, the owner's call on 2026-12-01: split tensions name their sides, "Mains 23 /
Crosses 24" where they read "23/24".

`TENNIS_DB.version` stays `0.990`.

---

## The racket

- **In `racquets.json`:** `pureaero2026`, Babolat Pure Aero 2026, 100 sq in, 16×19, 66 RA
  (Tennis Warehouse's strung figure; Babolat gives 69 ± 3 unstrung). It comes last in the file,
  so a first visit still opens on the Regna 100. The menu lists it first under Babolat (models
  A–Z).
- **The profile:** two hands-on reviews (Tennis Warehouse, four testers; Tennisnerd, three), and
  four articles for construction and specs only: Babolat's two pages, Tennisnerd's launch article
  and Tennis Warehouse's product page. Specs: 318 g strung, 4 pts HL, swingweight 320, beam
  23/26/23 mm. Construction: Aeromodular 4 (a throat and beam reshaped to cut drag), FSI Spin (a
  tight 16×19 with spin grommets at 6 and 12 o'clock and the Woofer system), NF2 Tech 2.0 (flax
  in the handle).

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Pure Aero 2026 | crisp | high | medium | high | medium | medium | medium | 6 |

- **The closest calls:** feel is "crisp", not "neutral": four testers read it as crisp, firm,
  lively or a little metallic, one as plush; the others give no reading. Comfort is "medium",
  not "high": both reviews find it comfortable for its stiffness, and "high" on the Regna means
  easy even on a tendinitis-prone arm.
- **Not used:** Tennis Express's review (the site refuses automated reading); Tennis Gear
  Guide's "review", which involves no hitting; RacquetGuys' article, whose text could not be
  read. Tennis.com and TennisCompanion have not reviewed this frame.

## Tensions

- **The rule** gives an offset of 0: the same 16×19 and head size as the Regna, and
  (66 − 65) / 7 rounds to 0.
- **The cap:** Babolat rates the frame 21–25 kg (46–55 lb), and 11 of the 89 items (82
  pairings, 7 gut setups) went above 25. As for the Pure Drive, nothing goes above the maker's
  maximum:
  - 8 ranges stop at 25 (24–26 → 24–25): Snapper, Super Toro, Vanquish Multi, Poly Tour Air,
    Tour Super 850 Multi, M2 Pro, Quasi-Gut Armor, Pro Tour;
  - 3 gut splits move down whole, keeping their mains/crosses gap: VS Touch over ALU Power
    26/24 → 25/23, VS Touch over Caviar 26/23 → 25/22, Caviar over VS Touch 24/26 → 23/25.

  No range would start at 25, so no item is "max 25"; Truffle X stays at 25 kg with 5%
  prestretch. Nothing falls below the 21 kg minimum. The capped notes give their band as it now
  stands.

## Notes

- **82 pairings and 7 gut notes**, written to the note order with the profile as step 2: 49–63
  words, median 61. A sample of five was approved first, then all 89.
- **The texts:** as for the Pure Drive and the EZONE, the band is stated in kilograms, a
  disputed stiffness gets no figure, and no reviewer or player is named. The frame is "firm" at
  66 RA where the other two are "stiff"; its crisp contact, the flax in the handle, the moderate
  launch and the spin grommets carry the profile into the notes. The pattern reads "the
  spin-grommet 16×19" where the other frames have "the open 16×19" (the sample's five: "the
  tight 16×19").

## Natural gut

- **The Regna's seven setups**, at the Regna's tensions capped as above, with new notes.
- **Ratings set for this frame** from its profile against the Regna's: power as the Pure Drive's
  and the EZONE's (all three high on the same 16×19); spin the Regna's plus 4, a step above both,
  for the spin frame; comfort midway between the Pure Drive's and the EZONE's, a frame less stiff
  than either but crisp where the EZONE is damped; gut protection as the Pure Drive's, a firm
  frame whose spin grommets let the mains move more. Nine rating words differ from the Regna's
  (three power, one spin, five comfort); the feel labels are the Regna's.

## Split tensions

The owner's calls, 2026-12-01: a split tension, for a hybrid or a gut setup, read as two bare
numbers ("23/24"). It now names its sides, mains first.
- **The label** (`tensionLabel`, `src/core/pairings.ts`) reads "Mains 23 / Crosses 24" in
  every view: the hybrid tables, the gut tables, the compare window, the phone cards and search,
  which now matches the new text in place of "23/24". Ranges, "max" and prestretch labels are
  unchanged.
- **The gut table's header** reads "Tension (kg)" where it read "Tension (M/X)", like the
  strings tables.
- **The layout:** a split may break after its slash and nowhere else (`tensionHtml`,
  `src/ui/tables.ts`). On one line the label pushed the desktop gut table past its frame and cut
  off the notes. Now the desktop tables show it on two lines, "Mains 23 /" over "Crosses 24".
  The phone cards and the compare window have the room and keep it on one line. The other
  labels still never break.
- **The notes are unchanged** (the owner's call): 79 notes give a split as "22/23 kg". They are
  58 of the 60 hybrid notes (28 in the owner's three rackets, 30 in the new three) and the new
  rackets' 21 gut notes.

## Tests

- **The round trip** sets the Pure Aero aside as well (`ADDED_RACQUETS`: its racket, 82 pairings
  and 7 gut setups).
- **Ten rackets:** the data's six plus four placeholders. The Pure Aero placeholder is gone: the
  keyboard step lands on the real one, the checks that need a racket without gut pairings (the
  empty gut message, search) use the Blade 98 placeholder, and search's gut check uses the real
  Pure Aero.
- **Counts:** six rackets in the menu and in search, 42 gut setups.
- **The split label:** the round trip prints a split as v0.990 did, "23/24" (`legacyTension`),
  and every other kind by `tensionLabel`, so the data is still compared value for value. A new
  unit test checks each kind's label (`tests/unit/labels.test.ts`).

## Baselines updated

Approved with screenshots on 2026-12-01, then `--update-snapshots=all`:

- **New:** one pixel view, "Pure Aero 2026" (at both sizes), and two DOM scenarios, "Pure Aero
  2026, Toroline" and "Pure Aero 2026, Natural gut". That makes 21 views and 32 scenarios.
- **Changed:** the racket menu, which lists the Pure Aero first under Babolat: the "racket menu
  open" view at both sizes and its DOM scenario (one option added). The Pure Drive 2025 phone
  view changed too, by one button's hover shade (157 pixels): its option sits a row lower in the
  menu, so the pointer now rests on Natural gut after the pick. Nine views differed only below
  the per-pixel threshold and were restored.
- **Changed by the split label** (approved with screenshots the same day, then a second
  `--update-snapshots=all`):
  - 25 of the 32 DOM scenarios, each one that shows a hybrid table, a gut table or a hybrid in
    compare. The changes are 215 labels and 6 gut headers, nothing else.
  - Four pixel views: "compare open (2 strings + 1 hybrid)" and "compare modal panel, Percept"
    at both sizes, "Natural gut (Regna)" on desktop, and "Natural gut table (Pro Tour 630)" at
    both sizes (73 pixels taller on desktop, from the two-line labels).
  - Six more views differed only below the per-pixel threshold and were restored.

---

## Data corrections

None: the racket is new.

## Flags left open

Since v1.14, plus these:

- **Pure Aero power:** Tennis Warehouse's spec listing says "Low-Medium", against "high" in both
  playtests. The word rests on the playtests.
- **Pure Aero feel:** one Tennis Warehouse tester finds it plush and softer; four others crisp,
  firm, lively or a little metallic. Kept "crisp".
- **Pure Aero launch:** one Tennis Warehouse tester finds it launchy at times; two others there
  find it normal, and Tennisnerd flatter and lower. Kept "medium".
- **Pure Aero stability:** rests on Tennis Warehouse alone, whose four testers find it stable;
  Tennisnerd's review does not cover it for the 100. Kept "medium".
- **Pure Aero control:** one Tennis Warehouse tester finds it less precise than the Pure Aero
  98, and one Tennisnerd tester had to shorten the backhand swing; the others find it
  directional. Kept "medium".
- **Pure Aero handle technology:** Tennisnerd's review calls it "Flex Tech 2.0"; Babolat and
  Tennisnerd's launch article, NF2 Tech 2.0. Kept Babolat's name.
- **Pure Aero flax:** Babolat says only that the flax is placed strategically, and Tennis
  Warehouse "in key locations"; both Tennisnerd pages put it in the handle. The texts follow
  Tennisnerd.

## Verification

`npm run check` passes: 388 Vitest tests (the tests above changed; one was added, for the
tension labels), and the browser suite, 77 passed and 33 skipped on the Mac. On CI the pixel
views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes and the
  three added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the three new rackets at its next
  `npm run build:ios`.

## File size

| | v1.14 | v1.15 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 455,574 | 505,157 | +49,583 |
| gzip | 94,538 | 99,549 | +5,011 bytes |

Nearly all of it is the Pure Aero's data: 39,805 bytes of pairings, 5,141 of gut setups and
4,093 of racket and profile. The split label's code and CSS add 545 bytes (170 gzipped).

## Still open

Unchanged from v1.14, except:

- **Common rackets:** the Pure Aero 2026 is done. Four remain, one per release, each with its
  profile shown first, then a sample of five notes: Pro Staff 97 v15 (offset 0), Blade 98 v10
  (−1), Speed MP 2026 (−1), Clash 100 v3 (−2).
- **A minimum tension:** now needed before any of the four. The rule caps tensions at the
  maker's maximum but says nothing of the minimum: the Pro Staff, Blade and Speed would start 42
  ranges below theirs, the Clash 48 items wholly below.
- **The three rackets' notes:** still to be revised against the profiles, a sample of five
  first.
- **New flags:** above.

---

# v1.14 — The EZONE 100 2025

**Date:** 2026-11-30
**Base:** v1.13 (the Pure Drive 2025)
**Status:** data release with a visible change: the second of the common rackets. The Yonex
EZONE 100 2025 joins with its frame profile, a pairing for each of the 82 strings and hybrids,
and seven gut setups. The owner's calls, 2026-11-30:
- the EZONE was picked as the next racket: the only candidate whose rated range takes every
  tension the rule gives;
- the profile was approved as drafted, before any note was written;
- the notes were approved after a sample of five.

`TENNIS_DB.version` stays `0.990`.

---

## The racket

- **In `racquets.json`:** `ezone1002025`, Yonex EZONE 100 2025, 100 sq in, 16×19, 68 RA
  (Tennis Warehouse's strung figure). It comes last in the file, so a first visit still opens on
  the Regna 100. The menu lists it first under Yonex (models A–Z).
- **The profile:** four hands-on reviews, and Yonex's own pages for construction and specs only.
  Specs: 318 g strung, 4 pts HL, swingweight 315, beam 24.5/26.5/23 mm. Construction: the
  Isometric head (longer and wider at the top), the tapered inner frame, Minolon (a silk layer
  in the shaft), the Vibration Dampening Mesh in the handle, 2G-Namd Speed; made in Japan.

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| EZONE 100 2025 | damped | high | medium | high | medium | medium | medium | 6 |

- **The closest calls:** comfort is "medium", not "high": two reviews make it a highlight, but
  one warns that the firm layup may still bother a sore arm, and "high" on the Regna means easy
  even on a tendinitis-prone arm. Feel is "damped" on three reviews' reading (plush, cushioned,
  a little muted); one reads it as crisp.

## Tensions

- **The rule** gives an offset of 0: the same 16×19 and head size as the Regna, and
  (68 − 65) / 7 rounds to 0. Every tension is the Regna's.
- **No cap:** Yonex rates the frame 45–60 lb (20–27 kg), and all 89 items (82 pairings, 7 gut
  setups) fall inside it. No item is capped and none is "max".
- **The candidates' ranges**, checked against the rule before the pick (for the Still open list
  below): the Pure Aero 2026 (21–25 kg) would cap 11 items at 25; the Pro Staff 97 v15
  (23–27), Blade 98 v10 and Speed MP 2026 (22–26) would start 42 ranges below their rated
  minimum; the Clash 100 v3 (23–27, offset −2) would put 48 items wholly below it.

## Notes

- **82 pairings and 7 gut notes**, written to the note order with the profile as step 2: 45–63
  words, median 60. A sample of five was approved first, then all 89.
- **The texts:** as for the Pure Drive, the band is stated in kilograms, a disputed stiffness
  gets no figure, and no reviewer or player is named. The frame's damping, its flat launch and
  the tapered hoop's pocketing carry the profile into the notes.

## Natural gut

- **The Regna's seven setups**, at the Regna's tensions, with new notes.
- **Ratings set for this frame** from its profile against the Regna's: power as the Pure
  Drive's (both high on the same 16×19); spin a little above the Regna's and below the Pure
  Drive's, since the EZONE launches flatter; comfort and gut protection between the two, a frame
  as stiff as the Pure Drive but damped. Seven rating words differ from the Regna's (three power,
  four comfort); the feel labels are the Regna's.

## Tests

- **The round trip** sets the EZONE aside as well (`ADDED_RACQUETS`: its racket, 82 pairings and
  7 gut setups).
- **Ten rackets:** the data's five plus five placeholders; the EZONE placeholder is gone, and the
  test's menu click and compare steps use the real one.
- **Counts:** five rackets in the menu and in search, 35 gut setups.

## Baselines updated

Approved with screenshots on 2026-11-30, then `--update-snapshots=all`:

- **New:** one pixel view, "EZONE 100 2025" (at both sizes), and two DOM scenarios, "EZONE 100
  2025, Toroline" and "EZONE 100 2025, Natural gut". That makes 20 views and 30 scenarios.
- **Changed:** the racket menu, which lists the EZONE first under Yonex: the "racket menu open"
  view at both sizes and its DOM scenario (one option added). No other view changed. Five views
  differed only below the per-pixel threshold and were restored.

---

## Data corrections

None: the racket is new.

## Flags left open

Since v1.13, plus these:

- **EZONE swingweight:** 316 at Tennis.com, 315 at Tennis Warehouse, Tennisnerd and
  TennisCompanion. Kept 315.
- **EZONE beam:** Tennis.com lists 23.8/24.5/19.5 mm, against Yonex's 24.5/26.5/23, which
  three reviews also give. Kept Yonex's.
- **EZONE power:** the spec listing says "Low-Medium", against "high" in every playtest. The word
  rests on the playtests.
- **EZONE feel:** TennisCompanion finds it crisp; the other three plush, cushioned or a little
  muted. Kept "damped".
- **EZONE launch:** TennisCompanion finds it slightly higher; the other three flat or lower. Kept
  "medium".
- **EZONE stability:** Tennis.com calls it remarkably stable; one Tennis Warehouse tester wanted
  weight in the hoop, and TennisCompanion finds heavy pace pushes it around. Kept "medium".
- **EZONE comfort:** Tennis Warehouse and Tennisnerd make comfort a highlight; Tennis.com warns
  about the firm layup for a sore arm, and TennisCompanion calls it respectable, not plush. Kept
  "medium". One Tennisnerd reader's wrist and shoulder pain is a single report and was not used.

## Verification

`npm run check` passes: 387 Vitest tests (the tests above changed, none were added), and the
browser suite, 73 passed and 31 skipped on the Mac. On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes and the
  two added rackets set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the Pure Drive and the EZONE at its
  next `npm run build:ios`.

## File size

| | v1.13 | v1.14 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 406,837 | 455,574 | +48,737 |
| gzip | 89,646 | 94,538 | +4,892 bytes |

All of it is the EZONE's data: 38,934 bytes of pairings, 5,083 of gut setups and 4,721 of racket
and profile. Its notes share much of their wording with the Pure Drive's, so the page grows by
less gzipped than the Pure Drive's did.

## Still open

Unchanged from v1.13, except:

- **Common rackets:** the EZONE 100 2025 is done. Five remain, one per release, each with its
  profile shown first, then a sample of five notes: Pure Aero 2026 (offset 0, 11 items capped at
  25), Pro Staff 97 v15 (0), Blade 98 v10 (−1), Speed MP 2026 (−1), Clash 100 v3 (−2).
- **A minimum tension:** the rule caps tensions at the maker's maximum but says nothing of the
  minimum. The Pro Staff, Blade and Speed would start 42 ranges below theirs, the Clash 48 items
  wholly below; the owner decides before those frames.
- **The three rackets' notes:** still to be revised against the profiles, a sample of five
  first.
- **New flags:** above.

---

# v1.13 — The Pure Drive 2025

**Date:** 2026-11-25
**Base:** v1.12 (frame profiles)
**Status:** data release with a visible change: the first racket beyond the owner's three, the
first of the common rackets. The Babolat Pure Drive 2025 joins with its frame profile, a pairing
for each of the 82 strings and hybrids, and seven gut setups. The owner's calls, 2026-11-23:
- the profile was approved before any note was written, with stability "medium";
- tensions follow the tension rule (offset +1), capped at Babolat's 25 kg maximum (option A);
- the notes were approved after a sample of five;
- each frame's gut setups get their own ratings, set from its profile, not copied from the
  Regna's.

`TENNIS_DB.version` stays `0.990`.

---

## The racket

- **In `racquets.json`:** `puredrive2025`, Babolat Pure Drive 2025, 100 sq in, 16×19, 69 RA
  (Tennis Warehouse's strung figure, as for every new frame). It comes last in the file, so a
  first visit still opens on the Regna 100. The menu lists it first, under Babolat (brands A–Z).
- **The profile:** four hands-on reviews. Specs: 318 g strung, 4 pts HL, swingweight 317, beam
  23/26/23 mm. Construction: NF2 Tech 2.0 (a flax throat), HTR, FSI Power, the elliptical beam.

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Pure Drive 2025 | crisp | high | high | high | medium | medium | medium | 4 |

## Tensions

- **The rule:** the Regna 100's tension shifted by one whole-kg offset, from string-bed density
  and RA (v1.12, Still open). For the Pure Drive the offset is +1.
- **The cap** (owner, option A): Babolat rates the frame 21–25 kg, and the rule put 41 of the 89
  items (82 pairings, 7 gut setups) above 25. After the shift nothing goes above the maker's
  maximum:
  - 24 ranges stop at 25 (24–26 → 24–25);
  - 9 ranges that would start at 25 become "max 25" (Snapper, Super Toro, Vanquish Multi, Poly
    Tour Air, Tour Super 850 Multi, Element, M2 Pro, Quasi-Gut Armor, Pro Tour);
  - the prestretch and 7 splits move down whole, so each keeps its mains/crosses gap: Truffle X
    26 → 25 (5% PS), Stevie 24/26 → 23/25, and six of the gut setups (27/25 → 25/23,
    27/24 → 25/22, 26/24 → 25/23, 25/27 → 23/25, and 24/26 → 23/25 twice).

  Rejected: the rule as is (41 items above the maker's range), and shifting every item to fit
  (63 of 89 at 23–25). The nine "max 25" notes read "Up to 25 kg, the frame's rated
  maximum"; the other capped notes give their band as it now stands.
- **CLAUDE.md** now records the rule, the cap and the gut ratings under "Content (a new frame's
  tensions and gut)".

## Notes

- **82 pairings and 7 gut notes**, written to the note order with the profile as step 2: 47–62
  words, median 58. A sample of five was approved first, then all 89.
- **The texts:** the band is stated in kilograms, never as "the Regna's plus one". A disputed
  stiffness gets no figure. No reviewer or player is named.

## Natural gut

- **The Regna's seven setups**, with tensions by the rule and the cap and new notes.
- **Ratings set for this frame** (owner): power, spin, comfort and gut protection come from the
  profile against the Regna's. The Pure Drive has more power (high against medium-high) and more
  spin (high against medium on the same 16×19), and less comfort (medium against high). Firm poly
  mains pass more of the frame through, and hex edges wear the gut harder at its ball speed. Nine
  rating words differ from the Regna's, and Caviar over VS Touch reads "Firm · Crisp" instead of
  "Med-Firm · Crisp".
- **Two notes fixed in review** to agree with these ratings: O-Toro Tour over VS Touch no longer
  claims more power than the Caviar version, and Tour Bite over Wilson gut is "the least plush" of
  the seven rather than "the firmest".

## Tests

- **The round trip** sets the added rackets aside before converting back to v0.990
  (`ADDED_RACQUETS`), asserting each one's racket, 82 pairings and 7 gut setups.
- **Ten rackets:** the data's four plus six placeholders; the Pure Drive placeholder is gone, and
  the test's menu, keyboard and search steps use the real one.
- **Counts:** four rackets in the menu and in search, 28 gut setups. The v0.992 clearing test
  loops over the pages built so far.

## Baselines updated

Approved with screenshots on 2026-11-25, then `--update-snapshots=all`:

- **New:** one pixel view, "Pure Drive 2025" (at both sizes), and two DOM scenarios, "Pure Drive
  2025, Toroline" (ranges, "max 25", the prestretch and the splits) and "Pure Drive 2025,
  Natural gut". That makes 19 views and 28 scenarios.
- **Changed:** the racket menu, which lists the Pure Drive under Babolat: the "racket menu open"
  view at both sizes and its DOM scenario (one group and option added, the later groups'
  ids renumbered). The Percept 100D and Pro Tour 630 phone views changed too, by one button's
  hover shade (157 and 282 pixels): the menu's options sit lower now, so the pointer rests on a
  different strings button after the pick. Five views differed only below the per-pixel
  threshold and were restored.

---

## Data corrections

None: the racket is new.

## Flags left open

Since v1.12, plus these:

- **Pure Drive RA:** 68 at Tennisnerd, 69 at Tennis Warehouse. Kept 69 (Tennis Warehouse's
  strung figure for every frame).
- **Pure Drive weight and swingweight:** 315 g and 315 at Tennis.com, 318 g and 317 at Tennis
  Warehouse. Kept 318 and 317.
- **Pure Drive power:** Babolat's spec sheet says "Low-Medium", against "high" in every
  playtest. The word rests on the playtests.
- **Pure Drive stability:** one review calls it top-notch; the others find it solid for its
  weight but pushed around by heavy pace. Kept "medium".
- **The Regna's gut ratings:** Caviar over VS Touch has more power than O-Toro Tour over VS Touch
  (70 against 62). The O-Toro Tour note says the reverse, and so do the strings' own power
  ratings (38 against 30). Left as is; the Pure Drive's ratings follow the note.

## Verification

`npm run check` passes: 387 Vitest tests (the same number as v1.12; the tests above changed, none
were added), and the browser suite, 69 passed and 29 skipped on the Mac. On CI the pixel views
are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes and the
  Pure Drive set aside.
- **iOS:** not rebuilt; nothing native changed. The app takes the Pure Drive at its next
  `npm run build:ios`.

## File size

| | v1.12 | v1.13 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 359,353 | 406,837 | +47,484 |
| gzip | 81,924 | 89,646 | +7,722 bytes |

All of it is the Pure Drive's data: 38,693 bytes of pairings, 4,990 of gut setups and 3,802 of
racket and profile (9,509 gzipped together). Six more frames at this size would add about
46 KB gzipped.

## Still open

Unchanged from v1.12, except:

- **Common rackets:** the Pure Drive 2025 is done. Six remain, one per release, each with its
  profile shown first, then a sample of five notes: Pure Aero 2026 (offset 0), EZONE 100 2025 (0),
  Pro Staff 97 v15 (0), Blade 98 v10 (−1), Speed MP 2026 (−1), Clash 100 v3 (−2). Each one's
  rated tension range is checked for the cap.
- **The three rackets' notes:** still to be revised against the profiles, a sample of five
  first.
- **New flags:** above.

---

# v1.12 — Frame profiles

**Date:** 2026-11-23
**Base:** v1.11 (the Regna 100 at 65 RA)
**Status:** visible release and data release: each racket gets a frame profile, kept in
`racquets.json` and shown in the card. A profile holds what the frame is made of, its measured
specs, and how published reviews and players describe its play, trait by trait. The owner's calls
on 2026-11-23:
- the profile lives in the data and in the app;
- a trait is one word from a fixed list plus a line;
- only published sources count, with the Regna 100 the exception (below);
- the three rackets get profiles now, and their 246 notes are revised against them later, a
  sample of five first;
- the card shows no sources, and the texts never say who said what;
- the Pro Tour 630's texts leave out the 2020 Pro Tour 2.0, a different frame.

`TENNIS_DB.version` stays `0.990`.

---

## The frame profile

- **In the data:** each racket in `racquets.json` has a `profile`, with:
  - `edition`: which frame exactly;
  - a `summary` of 35–70 words;
  - `construction`: materials, damping and build, a name and a line each;
  - `specs`: strung weight, balance, swingweight and beam, null where no figure is published;
  - `traits`: feel, power, launch, spin, stability, comfort and control, each a word and a line;
  - `sources`: each a review, players' reports or an article, with its publisher, title, author,
    date, address and the model it covers.

  Every line cites its sources by id. The schema is `FrameProfileSchema` in `src/core/schema.ts`;
  the words and helpers are in `src/core/frame.ts`.
- **The words:**
  - feel: damped, neutral or crisp;
  - power: Tennis Warehouse's five steps (low, low-medium, medium, medium-high, high);
  - launch, spin, stability, comfort and control: low, medium or high.
- **Evidence:** a trait rests on a hands-on review or on players' reports that agree. Articles
  (maker or retailer copy, news, spec listings) give construction and specs only. A trait no
  source supports is left out.
- **The Regna 100 exception** (owner): no professional review of the 100 exists, so personal blogs
  and single players' posts count for it alone. Its profile has 13 sources:
  - five Japanese hands-on blogs;
  - Talk Tennis owners' threads;
  - Tennis Bear's user comments;
  - Tennisnerd's Regna 98 review, for the production figure only;
  - spec and launch articles.

  Most describe the 2019 frame (V2). The 2022 model (V3, the owner's) is the same frame in a new
  design.
- **No attribution in the texts** (owner, after a sample of five): the lines say how the frame
  plays, never who said it or a review site's score. Where sources disagree, the line gives the
  reading its word rests on, and the disagreement is flagged below.

| | Feel | Power | Launch | Spin | Stability | Comfort | Control | Sources |
|---|---|---|---|---|---|---|---|---:|
| Regna 100 | neutral | medium-high | medium | medium | medium | high | high | 13 |
| Percept 100D | crisp | low-medium | low | medium | medium | medium | high | 3 |
| Pro Tour 630 | damped | low | low | medium | high | high | high | 4 |

## In the card

- **A Frame row** sits last in the card, under Strings, with each trait's word ("Feel neutral",
  "Power medium-high", …). On phones the words run as one line of text, with Details beside the
  label, so the row stays short on the first screen.
- **Details** opens under the row and shows:
  - the edition and summary;
  - the specs line ("312 g strung · 3 pts HL · swingweight 318 · beam 21.5/23/21 mm");
  - the line behind each word;
  - the construction.

  It starts closed on each visit and stays open across racket switches; the button is a
  disclosure (`aria-expanded`). A racket without a profile shows no Frame row; only the
  ten-rackets test's placeholders lack one. The code is in `src/ui/frame.ts`, the styles in
  `additions.css`.
- **No sources on screen** (owner): the source list, its numbered citations and its links were
  shown in review, then taken out as clutter. The sources stay in the data, where the validators
  hold every line to them.

## Validators

- **Schema:** it checks the profile's fields, the word lists and source kinds, dates (a year,
  month or day), web addresses and 1–3 beam widths, with no unknown keys. `schemas/` is
  regenerated.
- **New rules:**
  - `profile-present`: every racket in `data/` has a profile.
  - `profile-sources`: ids are unique, every cited id is listed, every listed source is cited,
    and specs with a figure cite a source.
  - `profile-evidence`: every trait cites a review or players' reports.
  - `profile-summary`: the summary is 35–70 words.
- **`neutral-text`** now covers the profile's texts.
- **The `racket` rule skips web addresses** (owner's pick): five source addresses keep
  "racquet" in their path. No address is shown.
- **Mutation tests:** 12 for the rules, 10 for the schema, and one showing that an address may
  hold "racquet".

## Baselines updated

Approved with screenshots on 2026-11-23, then `--update-snapshots=all`:

- **New:** one pixel view, "frame details open" (at both sizes), and one DOM scenario, "frame
  details open, then the Pro Tour 630". That makes 18 views and 26 scenarios.
- **DOM scenarios:** 21 of 25 changed, each only by the Frame row: 1,092 added lines, none
  removed. The four grips scenarios don't show the card and are unchanged.
- **Pixel views:** 19 files changed. Every view showing the card moved down, since the card grew
  55 px on desktop and 125 px on a phone. The Pro Tour 630 gut table close-up differs only by
  anti-aliasing at its new position; its text is the same. Two views differed only below the
  per-pixel threshold and were restored.

---

## Data corrections

None: the profiles are new.

## Flags left open

Since v1.11, plus these from the profiles:

- **Regna 100, V2 or V3:** most sources describe the 2019 frame (V2). tennis-torasan and most
  Talk Tennis owners say the 2022 model (V3) is the same frame in a new design. Two posters
  disagree: one measures the shaft 1 mm thinner, one reads 63 RA (model unstated). Treated as one
  frame.
- **Regna 100 at Tension Lab:** 64 RA and swingweight 317, against Tennis Warehouse's 65 and the
  profile's 318. Kept.
- **Regna 100 spin:** reviewers split, from spin-frame levels to little; "medium" is the middle.
- **Regna 100 comfort:** one player reports arm pain after moving from heavier frames; the others
  find it easy on the arm.
- **Percept 100D swingweight:** 318 at Tennis Warehouse, 319 at Tennis.com. Kept 318.
- **Percept 100D comfort:** "harsh on mis-hits" rests on one tester, and the others find it
  arm-friendly. The line keeps it, since "medium" rests on it.
- **Pro Tour 630 head size:** 98 sq in by Head's outside measurement, "really 95" for some
  players. Kept 98; the frame's tension offset (−3) is the same either way.
- **Pro Tour 630 spin:** Talk Tennis players report strong spin with their own setups; the
  hands-on review finds it adequate.

## Verification

`npm run check` passes: 387 Vitest tests (357 in v1.11; the new ones cover the profile rules and
schema, and the card's Frame section), and the browser suite, 65 passed and 27 skipped on the Mac.
On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes. The
  round trip leaves the profile out, since v0.990 had none.
- **iOS:** not rebuilt; nothing native changed. The app takes the profiles at its next
  `npm run build:ios`.

## File size

| | v1.11 | v1.12 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 341,878 | 359,353 | +17,475 |
| gzip | 76,953 | 81,924 | +4,971 bytes |

The three profiles are 11,629 bytes of data (3,597 gzipped), 4,933 of them the sources that
aren't shown. The rest is the Frame section's code and styles.

## Still open

Unchanged from v1.11, except:

- **Common rackets:** the owner decided two rules on 2026-11-23:
  - **Tension rule:** a new frame takes the Regna 100's tensions shifted by one whole-kg offset,
    from its string-bed density and RA. For the Pure Drive 2025 the offset is +1.
  - **Natural gut:** each new racket gets the Regna's seven gut hybrids.

  Next is the Pure Drive 2025: its profile, its tensions by the rule and its 82 notes, a sample
  of five first.
- **The three rackets' notes:** their 246 notes are to be revised against the profiles, a sample
  of five first. Note order step 2 now includes the frame profile.
- **New flags:** above.

---

# v1.11 — The Regna 100 at 65 RA

**Date:** 2026-11-23
**Base:** v1.10 (a racket menu)
**Status:** data release: the specs check for the common rackets (the first step of that to-do),
and the one correction it found, the Regna 100's stiffness. The owner's calls on 2026-11-19:
Tennis Warehouse's strung figure is the RA of every frame; the new rackets carry their generation
in the name; the Regna 100 takes 65 in place of 64, and its notes change the figure and nothing
else. `TENNIS_DB.version` stays `0.990`.

---

## The specs check

For each proposed frame: the current generation, head size, string pattern and RA, from Tennis
Warehouse's spec tables ("Average Strung Specs"), checked against the maker's own pages. Nothing
is in `data/` yet: each racket comes with its pairings (Still open).

| Menu name | Generation | Head | Pattern | RA | The maker's RA |
|---|---|---:|---|---:|---|
| Babolat Pure Drive 2025 | Gen 11 | 100 | 16×19 | 69 | 72 ± 3, unstrung |
| Babolat Pure Aero 2026 | Gen 9 | 100 | 16×19 | 66 | 69 ± 3, unstrung |
| Head Speed MP 2026 | 2026 | 100 | 16×19 | 60 | not published |
| Wilson Blade 98 v10 | v10, 16×19 (April 2026) | 98 | 16×19 | 61 | not published |
| Yonex EZONE 100 2025 | 8th generation | 100 | 16×19 | 68 | not published |
| Wilson Clash 100 v3 | v3 (2025) | 100 | 16×19 | 54 | 51 on one listing |
| Wilson Pro Staff 97 v15 | v15, the "Classic" finish on v14's specs | 97 | 16×19 | 66 | not published |

- **RA:** Tennis Warehouse's figure for every frame: one method across the brands, measured
  strung, as the frame plays; it matches the Percept 100D's 66. Only Babolat publishes RA, unstrung
  and about three points higher. Retailers and reviews scatter around the lab figure (Pure Drive
  65–72, Pure Aero 66–70, Blade 61–63, EZONE 67–69, Clash 54–56, Pro Staff 64–66).
- **Head size and pattern:** the makers agree on all seven. All are 16×19, so the Percept 100D
  (18×19) and the Pro Tour 630 (18×20) stay the only dense patterns.
- **Names carry the generation**, each brand's own way (years for Babolat, Head and Yonex,
  v-numbers for Wilson), since RA moves between generations: the Blade 98 16×19 measured 62 as v9
  and 61 as v10.

## The Regna 100 at 65 RA

- **The correction:** Tennis Warehouse measures the Regna 100 at 65; the data had 64 since v0.990,
  with no source recorded. `racquets.json` now says 65, so the card, the racket menu and search
  read "65 RA · 16×19 · 100 sq in".
- **67 notes** cited the figure ("In the 64 RA frame…", "Full bed in the 64 RA frame…"). Each now
  reads 65 and nothing else in it changed: the owner's call, no parenthetical in the notes, this
  entry lists the correction. The other 15 Regna notes don't cite it. A sample of five was shown
  first: O-Toro Tour, Tour Bite Soft, SLAP (Ltd. Edition), 4G Soft and Cole.
- **By `scripts/regna-ra.ts`** (one-off): it asserts the racket stands at 64 and that the notes
  citing "64 RA" are exactly the 67 listed, each once and all in the Regna, and afterwards that
  no "64 RA" is left in `data/` or `content/`. With `--sample` it prints five and writes nothing.
- **Against v0.990:** a declared change, like v1.8's spelling. The round trip sets 65 on v0.990's
  Regna and applies the 67 edits after the other text edits: 98 fields (was 40), since 9 of the
  67 notes had an earlier edit.

## Baselines updated

Approved with screenshots on 2026-11-20 (the card, the menu, the O-Toro Tour note), then
`--update-snapshots=all`:

- **DOM scenarios:** 13 of 25, those showing the Regna card or its notes. Every changed line
  (206) is "64 RA" becoming "65 RA".
- **Pixel views:** 11 files: the default view, the card, the racket menu, filters open and
  Natural gut (Regna), each at both sizes, and compare open (desktop). Each change is under the
  0.1% tolerance (25 to 478 pixels), so a plain `--update-snapshots` would have left them out.
  Six views came out different only below the per-pixel threshold and were restored.

---

## Data corrections

- **Regna 100, RA 64 → 65**, and the figure in 67 Regna notes (above).

## Flags left open

Since v1.5, plus:

- **Pro Tour 630 at 58 RA:** the original PT630, with Twaron. No published figure was found to
  check it against (the 2020 Pro Tour 2.0, a different layup, is listed at 65). Kept.

## Verification

`npm run check` passes: 357 Vitest tests, as in v1.10 (the round trip now applies 98 text edits
and the RA), and the browser suite, 62 passed and 26 skipped on the Mac. On CI the pixel views are
skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the declared changes.
- **iOS:** not rebuilt; nothing native changed, and the app takes the data at its next
  `npm run build:ios`.

## File size

| | v1.10 | v1.11 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 341,878 | 341,878 | 0 |
| gzip | 76,955 | 76,953 | −2 bytes |

Each change swaps one digit for another, the version number included.

## Still open

Unchanged from v1.10, except:

- **Common rackets:** the specs check is done (above). Next, the tension rule (how a frame's
  tension band follows from its specs), to the owner first; then the first racket with a sample
  of five notes, and one or two rackets per release.
- **New flag:** the Pro Tour 630's RA (above).

---

# v1.10 — A racket menu

**Date:** 2026-11-19
**Base:** v1.9 (phones and iOS)
**Status:** visible release, the first step of the owner's new to-do (common rackets, see Still
open): a UI that takes about ten rackets before any is added. The owner's picks on 2026-11-19: a
racket menu with specs, grouped by brand, in the card and in the compare window; search lists
each string once, for the racket on screen; the strings choice carries over when the racket
switches; the last racket and strings are remembered; rackets are searchable. No data changed;
`TENNIS_DB.version` stays `0.990`.

---

## The racket menu

- **One button in the Racket row:** it names the racket on screen ("Regna 100 ▾") and opens a list
  of every racket, grouped by brand: brands A–Z, then models A–Z (Head: Pro Tour 630; Yonex:
  Percept 100D, Regna 100), each with its spec ("64 RA · 16×19 · 100 sq in"). The racket on
  screen is ticked. A first visit still opens on Regna 100, the first in `racquets.json`.
- **Why:** the row held the three names side by side, and on phones it scrolled sideways once a
  fourth didn't fit. The menu was checked with ten, seven placeholder rackets injected in the
  browser only (nothing in `data/` changed).
- **Keyboard:** a listbox. ↑ ↓ Home End move, Enter or Space picks, Escape closes and puts focus
  back on the button; Tab or a click elsewhere closes it.
- **Phones:** the list spans the card and scrolls past 70% of the screen height.
- **The compare window** uses the same menu in place of its three tabs, and still opens on the
  racket on screen. Escape closes the menu, not the window.

## The strings choice carries over

- **Switching racket keeps the strings on screen:** Yonex on the Regna 100 stays Yonex on the Pro
  Tour 630, and Natural gut stays Natural gut (a racket with no gut pairings shows its message).
  Until now each racket kept its own choice.
- **Remembered:** the app opens on the last racket and strings, in the browser and in the iOS app
  (`localStorage`, key `strung.choice`). A first visit opens on Regna 100 × Toroline. A racket or
  brand the data no longer has falls back to the first, and storage that refuses (a private
  window) is survived: the app opens as on a first visit.

## Search

- **Each string once:** results list each string and hybrid once, matched against its own fields
  and the racket on screen's tension and note, and open in that racket. Until now each string
  came once per racket (three "Caviar" results). Gut pairings are the racket on screen's (7 on
  the Regna 100, was 21).
- **Rackets come first:** a new group, the model with brand and spec under it and a racket icon;
  choosing one switches to it ("pro tour" finds the Pro Tour 630).
- **Placeholder:** "Rackets, strings, grips… (try 'caviar', 'gut', 'hex')", and on phones "Search
  rackets, strings, grips…" (were "Search strings, grips, gut pairings…" with and without the
  hint).

## Under the hood

- **One card:** the card, its strings row and the filter badge exist once, at the top of the
  Strings page; each racket's page had its own. The legend and the version line come once, after
  the pages.
- **Pages built on first show:** a racket's page (its tables and its gut view) is built the first
  time it is shown and kept. At load the page holds 124 table rows (117 + 7 gut), was 302 (281 +
  21). Filters cover every page built so far, and a page built while a filter is on is filtered
  when it is shown; the compare ticks follow onto a new page.
- **Code:** `src/ui/picker.ts` (the menu, card and compare window) and `src/ui/prefs.ts` (the
  remembered choice) are new; the order comes from `racquetGroups` in `src/core/labels.ts` (no
  DOM), the index from `buildSearchIndex(db, racquet)`. `state.brand` replaces the per-racket
  choice; the bus gains `page` (a page was built) and `pick` (a menu choice). The CSS for the
  racket row and the compare tabs is gone.
- **Ten rackets proved from data:** `tests/unit/fourth-racquet.test.ts` became
  `ten-rackets.test.ts`. Seven placeholder rackets (Pure Drive, Pure Aero, Speed MP, Blade 98,
  Clash 100, Pro Staff 97, EZONE 100) with the Regna 100's pairings: the menu, the pages, the
  carry-over, the remembered choice, filters, compare and search follow.

## Baselines updated

Approved with screenshots on 2026-11-19 (the menu, with three rackets and with ten, and the
placeholder), then `--update-snapshots=all`:

- **Pixel views:** 17 (was 16). New: the racket menu, open. "compare modal panel, Percept tab"
  became "compare modal panel, Percept", picked from the menu. Changed: the default view, Percept
  100D, Pro Tour 630, the card, filters open, Natural gut (Regna), Natural gut table (Pro Tour
  630), compare open (the card), the search palette (each string once) and the gut search
  results (one racket's pairings): 20 files. Unchanged: topbar, Grips, grip filters, the Yonex
  grip row and the search field; two of them (grip filters and the search field, desktop) came
  out different only below the per-pixel threshold and were restored.
- **DOM scenarios:** 25 (was 20). New: racket menu by keyboard, racket menu open, strings carry
  over on a racket switch, remembered racket and strings after a reload (a new `reload` step in
  `tests/visual/dom.ts`), and search Enter switches to a racket. "compare 2 strings + hybrid,
  Percept tab" became "…, Percept"; "search jumps to a gut pairing" switches to the Percept 100D
  first, since search lists the racket on screen's pairings. All 19 that kept their name changed,
  since each holds the compare window's header.
- **The offline check** counts 124 rows (was 302) and switches racket through the menu.
- 3.4 MB of pixel baselines and 1.4 MB of DOM baselines.

---

## Data corrections

None.

## Flags left open

Unchanged since v1.5.

## Verification

`npm run check` passes: 357 Vitest tests (339 in v1.9: the ten-rackets test has 14, the
fourth-racquet test had 11; the remembered choice, 9; the racket order, 2; search, 2 more, the
racket on screen's note and the Rackets group; and two smoke tests, no other page built at load
and a page first shown under a filter is filtered) and the browser suite, 62 passed and 26
skipped on the Mac. On CI the pixel views are skipped as well.

- **iOS:** `npm run build:ios` synced, `xcodebuild` for the simulator succeeds, and in the
  Simulator the menu switches racket and the choice survives quitting and reopening the app.

## File size

| | v1.9 | v1.10 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 335,502 | 341,878 | +6.4 KB (+1.9%) |
| gzip | 74,828 | 76,955 | +2.1 KB |

The menu and the remembered choice, and the menu's styles with their comments (CSS isn't
minified). The page builds less at load (124 rows, was 302).

## Still open

Unchanged from v1.9, except:

- **New: common rackets.** The owner's to-do (2026-11-19): 5–7 commonly used rackets beside the
  three, so the app is useful to other players. Proposed: Babolat Pure Drive, Babolat Pure Aero,
  Head Speed MP, Wilson Blade 98 and Yonex EZONE 100, then Wilson Clash 100 and Wilson Pro Staff
  97. Each needs a `racquets.json` entry and a pairing (tension and note) for all 82 strings and
  hybrids, gut pairings optional: about 4,300 words and +9.4 KB gzip per racket. In order:
  1. the specs check: generation, RA, pattern and head size against a spec source;
  2. the tension rule: how a frame's tension band follows from its specs, to the owner first;
  3. the first racket with a sample of five notes, then one or two rackets per release.

---

# v1.9 — Phones and iOS

**Date:** 2026-11-19
**Base:** v1.8 (racket + strings at the centre)
**Status:** visible release, phones and touch screens only: three items from Still open (the
phone grip cards, iOS zooming into text fields, the palette hint on phones), picked by the owner
on 2026-11-19. Desktop looks as it did. No data changed; `TENNIS_DB.version` stays `0.990`.

---

## Grip cards on phones

- **Model and specs each get a line:** "MODEL: KGT100" (with the pack variants under it), then
  "SPECS: 0.50mm / 29mm × 105cm". Until now the two cells shared a line with no gap, so the specs
  ran straight into the model ("KGT1010.33mm"), and the separator dot landed after the last pack
  variant. The replacement grip cards already had a "Specs:" line and are unchanged.

## No zoom into text fields on iOS

- **16px on phones and touch screens:** iOS zooms the page into any text field under 16px when it
  gets focus. The search palette's field was 15.7px and the two filter searches 13.6px; all
  three are now 16px wherever the screen is at most 900px wide or the pointer is a finger (an
  iPad too). Pinch zoom is untouched: the fix is the font size, not a viewport limit.
- **Checked in the iOS app** (Simulator, iPhone 18 Pro): tapping the filter search and typing
  "caviar", and tapping the palette's field, leave the page at its width and scale.

## The palette on phones

- **The keyboard hint is hidden** ("Esc to close · ↑↓ to navigate") on the same screens: it means
  little without a keyboard, and it ran off the right edge. `search.css` already hid it below
  900px, but the palette's own rule in `chrome.css` showed it again.
- **Shorter placeholders** on the same screens, since at 16px the desktop ones were cut off
  ("…gut pairings… (tr"): "Search strings, grips, gut pairings…", "Search by name, shape,
  notes…" and "Search by name, model, notes…". Each field names its short text in
  `data-short-placeholder`; `src/ui/placeholders.ts` swaps it in and back as the screen changes.
  Desktop keeps "… (try 'caviar', 'gut', 'hex')" and the rest as they were.

## Baselines updated

Approved with screenshots on 2026-11-19:

- **Pixel views, phone only:** Grips, grip filters, the Yonex grip row (the card), filters open
  (the placeholder), the search field and the search palette (the hint): 6 files.
- **DOM scenarios:** 6 of 20 show a search field, which now carries `data-short-placeholder`.
- **A gap found on the way:** `--update-snapshots` rewrites only the views that fail, and the
  hint was 277 pixels of the phone palette view, under the 0.1% tolerance, so its old baseline
  still passed. The baselines were rewritten with `--update-snapshots=all`; four views that came
  out different only below the per-pixel threshold (anti-aliasing, 0 pixels over it) were
  restored. CLAUDE.md now says so.

---

## Data corrections

None.

## Flags left open

Unchanged since v1.5.

## Verification

`npm run check` passes: 339 Vitest tests (337 in v1.8, plus two for the placeholders: short on a
small screen and back when it widens, untouched on a large one) and the browser suite, 55 passed
and 21 skipped on the Mac. On CI the pixel views are skipped as well.

- **iOS:** `npm run build:ios` synced, `xcodebuild` for the simulator succeeds, and the app was
  checked in the Simulator as above.
- **Desktop:** the field sizes (15.7px and 13.6px), the hint and the placeholders are unchanged.

## File size

| | v1.8 | v1.9 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 334,138 | 335,502 | +1.4 KB (+0.4%) |
| gzip | 74,333 | 74,828 | +0.5 KB |

The new rules with their comments (CSS isn't minified), the placeholders module and the three
short placeholders.

## Still open

Unchanged from v1.8, except:

- **Closed:** the phone grip cards, iOS zooming into text fields, and the palette hint on phones.
- **Still open from the iOS item:** tapping the status bar to scroll to the top can't be checked
  in the Simulator; it needs a device.

---

# v1.8 — Racket + strings at the centre

**Date:** 2026-11-19
**Base:** v1.7 (the stringing log removed)
**Status:** visible release, the second of the redesign: the racket + string choice in one card
at the top of the page, natural gut as one more choice of strings, and "racket" wherever the app
speaks (the owner's calls on 2026-11-19). Six phrases in the data changed spelling and nothing
else; `TENNIS_DB.version` stays `0.990`.

---

## The card

- **One card at the top of each racket's page:** the title names the pair, "Regna 100 ×
  Toroline", in large type; under it the brand and spec ("Yonex · 64 RA · 16×19 · 100 sq in"),
  then a Racket row and a Strings row. The title follows the choice. While filters span every
  brand, "— showing all" sits on the spec line.
- **Out of the top bar:** the racket tabs. The top bar now holds Strings / Grips, Search and
  Filters, the same on every page. The "Yonex Regna 100 · 64 RA · …" line above the tables went
  into the card; the Grips page keeps its own line.
- **Phone:** the card is tighter and the racket names stay on one line; the row scrolls sideways
  if a fourth frame doesn't fit.

## Natural gut as a choice of strings

- **"Natural gut"** is the last choice in every racket's Strings row, in the gut amber. Picking it
  shows what the strip held (the gut intro, the two gut cards and the pairings table, gut mains
  first), and the title reads "Regna 100 × Natural gut".
- **Gone:** the collapsible gut strip at the top of each page, with its toggle and pairing count.
- **Filters** match strings and hybrids only, so while they span every brand the gut view steps
  aside and its button greys out with the rest; clearing them brings back whatever was picked,
  natural gut included.
- **Search:** a gut pairing result opens that racket's Natural gut view and flashes the row (it
  expanded the strip before).
- **At load:** the gut tables now render with the page instead of on first expand, so the page
  holds 302 table rows (281 + 21).

## "Racket", never "racquet"

The owner's call: the app says "racket" in everything a reader sees.

- **UI:** the card's row label, and the message a racket without gut pairings shows.
- **Data and copy:** six phrases changed spelling and nothing else, by
  `scripts/racket-spelling.ts` (one-off; it asserts each phrase occurs once where listed and that
  no "racquet" is left in any text of `data/` or `content/`):
  - Revolution, Regna note: "lower racket-head speeds";
  - Ultimum Leather, feel: "direct racket feedback";
  - Synthetic Leather Excel Grip: "pre-installed on many Yonex rackets";
  - Tourna Grip XL: "16″ extended-length rackets";
  - Synthetic Pro (Tourna): "from their racket manufacturer";
  - the Yonex About box: "the world's largest racket sports manufacturer".
- **Kept that way:** a validator rule, `racket`, fails on "racquet" in any text of `data/` or
  `content/` (three mutation tests), and a smoke test checks the rendered page. Code names
  (`racquets.json`, `racquetId`, `data-racquet`, CSS classes) keep the old spelling: nobody
  reads them. CLAUDE.md records the convention.
- **Against v0.990:** the six phrases are declared changes in the round trip: the note joins the
  text edits (40 fields, was 39), the four grip texts are applied to v0.990's grips, and the About
  box is changed back before its verbatim check.

## Baselines updated

Approved with screenshots on 2026-11-19, then `npx playwright test --update-snapshots`:

- **Pixel views:** 16 (was 15). New: the card, close up. "gut hybrids expanded" and "gut strip
  expanded (Pro Tour 630)" became "Natural gut (Regna)" and "Natural gut table (Pro Tour 630)",
  a close-up of the gut view. Changed: the default view, topbar, Percept 100D, Pro Tour 630,
  filters open, the search palette, compare open (desktop) and the search field (phone): 14 files.
  Unchanged: Grips, grip filters, the Yonex grip row, the compare panel and the gut search
  results.
- **DOM scenarios:** 20 (was 19). "gut strips expanded on all racquets" became "Natural gut on all
  racquets", and "Natural gut, filter, clear" is new; the other 18 changed too, since each holds
  the top of the page.
- **The offline check** counts 302 rows (was 281).
- 3.1 MB of pixel baselines and 1.1 MB of DOM baselines.

---

## Data corrections

None. The six spelling changes above correct nothing.

## Flags left open

Unchanged since v1.5.

## Verification

`npm run check` passes: 337 Vitest tests (330 in v1.7: the card, the Natural gut choice on every
racket and under filters, the gut rows at load, no "racquet" on the page, and the `racket` rule's
three mutation tests; the gut strip's pairing-count test is gone, and its other tests now open
the Natural gut view) and the browser
suite, 55 passed and 21 skipped on the Mac (the DOM scenarios and the offline check run at one
viewport). On CI the pixel views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, with the six declared phrases.

## File size

| | v1.7 | v1.8 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 334,676 | 334,138 | −0.5 KB (−0.2%) |
| gzip | 74,159 | 74,333 | +0.2 KB |

The gut strip's styles and toggle went; the card's styles came.

## Still open

Unchanged from v1.7, except:

- **Closed:** the card and the Natural gut choice (decided in v1.7).

---

# v1.7 — The stringing log removed

**Date:** 2026-11-19
**Base:** v1.6 (rating words from the score)
**Status:** visible release, the first of the redesign. The owner's decisions on 2026-11-19:
Strung is now for telling how racquet + string combinations play, not a personal tool, so the
stringing log goes (it may come back later); the racquet + string choice becomes the centre of
the page, with the gut hybrids as one more choice in the strings row (the next release); and the
pixel and DOM comparison with v0.990's page is retired, since the redesign changes every view.
No data changed; `TENNIS_DB.version` stays `0.990`.

---

## The log removed

- **Gone from the page:** the Log strip and panel in every racquet (adding, editing, pinning,
  "Clear all", rating stars), the Export / Import backups, the "Strung … @ 23/24 kg" or "nothing
  logged yet" slot in the racquet line, and log entries in search results. The search field's
  placeholder now reads "Search strings, grips, gut pairings…" (was "…log entries…").
- **Gone from the code:** `src/core/log` (schema, model, merge, store, tension parser),
  `src/ui/log.ts` and `src/ui/context-line.ts`, `src/platform/storage.ts` and `files.ts`,
  `src/styles/log.css` and the log rules in `chrome.css` and `additions.css`, the `log`
  event, and `schemas/stringing-log.schema.json`. The tension limits (5–40 kg) moved into the
  data schema, their only user now.
- **iOS:** `@capacitor/preferences`, `@capacitor/filesystem` and `@capacitor/share` were used
  only by the log and are uninstalled; the iOS project is synced and builds for the simulator.
- **Logs already saved** in a browser (`localStorage`, key `tennis_log_v2`) or in the iOS app
  (Preferences) are left where they are, unread: nothing deletes them, so a returning log can
  pick them up.

## The comparison with v0.990 retired

Until v1.6 every release was checked against v0.990's page, view by view (15 pixel views at two
sizes, 25 DOM scenarios), with each visible change reproduced on the old page by a patch. The
redesign changes the top of every page, so that comparison is replaced by baselines of the app
itself (`tests/visual/baselines`):

- **Pixel baselines:** the same 15 views, the first screen or a close-up, at 1440×900 and
  390×844, threshold 0.1 and at most 0.1% of pixels differing. Made on macOS; they run only
  there, because CI runs Linux, which renders text differently. 3.2 MB.
- **DOM baselines:** 19 of the 25 scenarios (the six log ones went with the log), the rendered
  DOM as normalised text; elements that don't render are left out, which keeps them to 1.2 MB
  instead of 15 MB. They run everywhere, CI included.
- **Updating them** is deliberate: a visible change is approved with screenshots first, then
  `npx playwright test --update-snapshots` in the same commit.
- **Kept:** the data round trip against v0.990 (`tests/data/legacy-roundtrip.test.ts`); the
  functions that apply the declared data changes moved from `tests/visual/legacy-fixes.ts` to
  `tests/data/v0990-changes.ts`.
- **Retired:** `legacy-fixes.ts` (patches A–K), the legacy static server, the CSS split test
  (`tests/data/legacy-css.test.ts`), the DOM-difference unit test, and the backup test.
- **A harness fix found on the way:** the view tests now pause 150 ms after each click. The filter
  panel focuses its search field 10 ms after opening; under load the next click sometimes came
  first, and the field kept its focus ring only sometimes ("filters open, Hex active" failed 1 run
  in 40). Since then 60 of 60 runs of that view and 208 of 208 of the suite passed under load.
- **Checked that they catch changes:** a changed word (a rating cut-off moved) fails 12 DOM
  baselines; a changed colour (the wordmark line) fails the desktop topbar view.
- **The first CI run failed, and was fixed before deploying:** the DOM baselines include the
  palette's shortcut hint, which reads "⌘K" on a Mac and "Ctrl K" on Linux. The harness now pins
  `navigator.platform` to a Mac in every test; with Linux pinned locally, all 19 DOM baselines
  fail the same way CI did.

---

## Data corrections

None.

## Flags left open

Unchanged since v1.5.

## Verification

`npm run check` passes: 330 Vitest tests (372 in v1.6: the log's unit tests, its fourth-racquet
and search cases, the CSS split test and the DOM-difference test are gone) and the browser suite,
52 passed and 20 skipped on the Mac (the DOM scenarios run at one viewport). On CI the pixel
views are skipped as well.

- **Against v0.990:** the data equals v0.990's value for value, as before.
- **iOS:** `npm run build:ios` synced, and `xcodebuild` for the simulator succeeds without the
  three plugins.

## File size

| | v1.6 | v1.7 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 443,775 | 334,676 | −109.1 KB (−24.6%) |
| gzip | 103,424 | 74,159 | −29.3 KB |

The log validated its backups with Zod at run time; without it the bundle carries no Zod at all,
and the three plugins' web code is gone too.

## Still open

Unchanged from v1.6, except:

- **Next (decided):** the racquet + string choice in one card at the top ("Regna 100 ×
  Toroline", a Racquet row and a Strings row, the racquet tabs out of the top bar), and the gut
  hybrids as "Natural gut", one more choice in the Strings row, instead of the strip at the top.
- **Closed:** the log's open items (the iOS date-field width; the log itself).

---

# v1.6 — Rating words from the score

**Date:** 2026-11-18
**Base:** v1.5 (stiffness figures re-checked)
**Status:** visible release. Phase 2 step 4, second half
(`docs/phase-2-data-model.md`, D5): every rating is stored as its score, and
the word beside its bar is derived from the score on one of two scales, so a
word always agrees with its bar. The owner chose this (option A) on
2026-11-18 after a sample of five and before-and-after screenshots. No score
and no bar changes; `TENNIS_DB.version` stays `0.990`.

With this release, Phase 2 is complete.

---

## The scales

| Scale | Ratings | Words, from the score shown |
|---|---|---|
| Amount | power, spin, tackiness, absorption, gut protection | Low · Low-Med 35 · Medium 45 · Med-High 60 · High 75 · Very High 85 · Elite 95 |
| Quality | control, comfort, durability | Low · Moderate 45 · Good 60 · Very Good 78 · Excellent 88 · Outstanding 95 |

- Gut pairings use the same scales (their power and spin are amounts, comfort
  a quality); their own words ("Med" and the rest) are gone.
- The cut-offs were chosen to change the fewest of today's words (a search over
  cut-offs in steps of 5; for quality, 78 and 88 fit today's words better than
  80 and 85): **137 of the 458 ratings change**, 15 of them only in
  spelling ("Mod-High" → "Med-High", "Med" → "Medium" and so on). Where two
  neighbouring words used to share scores, the score now decides.
- `ratingLabel()` and `ratingBar()` in `src/core/ratings.ts` derive the
  word and bar; the data stores `power: 38`, not `{ score: 38, label: "Low-Med" }`.
- Longer words ("Outstanding", "Very Good") widen some rating columns a
  little, so a few rows wrap one more line of notes.
- One spin rating loses a note: "High (Slice)" is now "High".

## Words that change (137)

| Rows | Rating | Was → now | Ratings | e.g. (score) |
|---|---|---|---:|---|
| Strings | Control | Excellent → Outstanding | 6 | O-Toro Tour 95, Tour Bite 95, Confidential 96 |
| Strings | Control | Very High → Very Good | 4 | Vamos 85, A5 82, O-Toro Snap Tour Flex 85 |
| Strings | Spin | Very High → Elite | 1 | O-Toro 95 |
| Strings | Comfort | High → Very Good | 15 | O-Toro 82, Toro Toro 78, Enso Pro (Carbon) 82 |
| Strings | Power | Med-Low → Low-Med | 2 | O-Toro Octa 42, Vivo 42 |
| Strings | Spin | Mod-High → Med-High | 6 | O-Toro Snap 68, Hyper-G Round 70, Poly Tour Fire 68 |
| Strings | Spin | High → Very High | 2 | Wasabi 85, Confidential 85 |
| Strings | Control | Good → Very Good | 2 | Wasabi 78, Revolution 78 |
| Strings | Spin | Moderate → Med-High | 3 | Enso Pro (Carbon) 60, Poly Tour Strike 62, Tour Sniper 65 |
| Strings | Control | Moderate → Good | 3 | Snapper 62, SLAP (Ltd. Edition) 65, Tour Mako 60 |
| Strings | Spin | Low-Med → Medium | 1 | Truffle X 45 |
| Strings | Control | Low-Med → Low | 1 | Truffle X 40 |
| Strings | Comfort | Elite → Outstanding | 1 | Truffle X 98 |
| Strings | Comfort | Low-Mod → Moderate | 4 | Hyper-G 45, Tour Sniper 45, ALU Power Rough 45 |
| Strings | Spin | High (Slice) → High | 1 | Barb Wire 78 |
| Strings | Spin | Moderate → Medium | 4 | Outlast 58, Poly Tour Pro 55, Poly Tour Force 58 |
| Strings | Spin | Low → Low-Med | 3 | Vanquish (Multi) 35, Tour Super 850 (Multi) 35, Quasi-Gut Armor 35 |
| Strings | Comfort | Very High → Excellent | 4 | Vanquish (Multi) 92, Poly Tour Air 90, Tour Super 850 (Multi) 92 |
| Strings | Comfort | Low-Mod → Low | 3 | Poly Tour Spin 42, 4G 42, 4G Rough 40 |
| Strings | Power | Med-Low → Medium | 8 | ALU Power 50, ALU Power Rough 48, ALU Power Spin 50 |
| Strings | Spin | Medium → Med-High | 6 | ALU Power 60, ALU Power Soft 60, 4G 60 |
| Strings | Comfort | Med-Low → Moderate | 5 | ALU Power 50, ALU Power Spin 50, Adrenaline 50 |
| Strings | Power | Medium → Med-High | 4 | ALU Power Soft 60, ALU Power Feel 60, M2 Pro 60 |
| Strings | Comfort | Med-High → Good | 1 | ALU Power Soft 70 |
| Strings | Comfort | Medium → Good | 3 | ALU Power Feel 60, 4G Soft 60, Big Hitter Silver Rough 60 |
| Strings | Power | Low → Low-Med | 2 | 4G 38, 4G Rough 36 |
| Strings | Spin | Med-Low → Medium | 1 | Element 50 |
| Strings | Comfort | Medium → Moderate | 1 | Eco Power 58 |
| Grips | Absorption | High → Med-High | 1 | Hi-Soft EX Ultra-Thin 72 |
| Grips | Absorption | Excellent → Very High | 7 | Punch (Perforated) 93, Ana Spiral 90, Legend 92 |
| Grips | Tackiness | Moderate → Med-High | 1 | Forte 60 |
| Grips | Absorption | Very High → High | 2 | Wet Super Grap 82, Wet Super Grap (JP) 82 |
| Grips | Tackiness | Elite → Very High | 1 | Wet Super Grap (JP) 93 |
| Grips | Absorption | Moderate → Med-High | 1 | Wave Grap 62 |
| Grips | Tackiness | Moderate → Low-Med | 1 | Dry Super Grap 42 |
| Grips | Absorption | Med-Low → Medium | 1 | Tac 45 |
| Grips | Durability | Medium → Good | 2 | Tac 60, Mega Tac 60 |
| Grips | Absorption | Low → Low-Med | 1 | Mega Tac 35 |
| Grips | Absorption | High → Very High | 1 | Tourna Grip Pro Thin 88 |
| Gut pairings | Spin | Med → Med-High | 4 | gh-regna-1 60, gh-regna-6 60, gh-percept-3 60 |
| Gut pairings | Gut protection | Med-Low → Medium | 2 | gh-regna-2 50, gh-percept-2 50 |
| Gut pairings | Spin | Med-Low → Medium | 1 | gh-regna-3 50 |
| Gut pairings | Power | Med → Med-High | 7 | gh-regna-5 62, gh-regna-7 60, gh-percept-5 62 |
| Gut pairings | Power | Med-Low → Medium | 3 | gh-regna-6 55, gh-percept-7 52, gh-pt630-5 52 |
| Gut pairings | Spin | Med → Medium | 2 | gh-percept-1 58, gh-percept-7 58 |
| Gut pairings | Spin | Med-High → High | 1 | gh-percept-4 75 |
| Gut pairings | Gut protection | Med → Med-High | 1 | gh-pt630-1 60 |

`scripts/derive-rating-words.ts` (one-off) ran on a sample batch first (the
five the owner saw). Before writing, it asserts 458 ratings, 137 words that
change, 15 of them only in spelling, and each sample change.

**Validation.** The schema stores a whole score from 0 to 100 and nothing
else; a stored word fails it. The per-axis word lists and the `rating-order`
rule are retired: a derived word can't be out of order.

## Declared differences from v0.990 (added in v1.6)

| Difference | Visible? | Legacy patch |
|---|---|---|
| 137 rating words derived from their scores | yes | K: `V0990_RATING_WORDS` derives legacy's words from its own bar widths (it throws unless 137 change), and the 310 words beside the rating bars on the page follow (strings and hybrids in three racquets, grips once). Compare and the gut table draw from the data |

The round-trip test applies the same function to the v0.990 blob.

---

## Data corrections

None: the words follow the scores, which are unchanged.

## Flags left open

Unchanged since v1.5.

## Verification

`npm run check` passes: 372 Vitest tests (352 in v1.5), 62 Playwright tests.

- **New tests:** 26 in `tests/unit/ratings.test.ts` (each word's first score
  and the one below it on both scales, the bar, a missing rating); schema
  checks for a score that isn't whole, a stored word on a string and on a gut
  pairing, and a JSON Schema check for a stored word. Four `rating-order`
  tests and five word-list schema tests are retired.
- **Against v0.990:** with every declared change applied to the blob, the data
  equals v0.990's value for value and serialises to the same length.
- **Parity:** all 16 pixel views and 25 DOM scenarios pass. Without patch K,
  33 of them fail.

## File size

| | v1.5 | v1.6 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 455,640 | 443,775 | −11.9 KB (−2.6%) |
| gzip | 104,075 | 103,424 | −0.7 KB |

The data no longer stores a word with each of the 458 ratings.

## Still open

Unchanged from v1.5, except:

- **Closed:** the rating words (D5). Phase 2 has no step left.

What remains is listed above (the disputed stiffness figures, the unclear
Racketpedia entries) and under v1.5 and earlier: the gut hybrid section's
layout, the 15 ranking-style notes, the phone grip cards, iOS input zoom and
date width, the palette hint on phones, the feel taxonomy, the grip Thin chip,
the Wasabi X record.

---

# v1.5 — Stiffness figures re-checked

**Date:** 2026-11-18
**Base:** v1.4 (one colour per tag label)
**Status:** data release with four visible figure changes. Phase 2 step 4,
first half (`docs/phase-2-data-model.md`, D1): every stiffness figure checked
against Racketpedia, with a second lab as tie-breaker where the two disagree.
The owner approved the method after a sample of five, the classification
after the full comparison, and the handling of the disagreements after the
second-lab check, all on 2026-11-18. `TENNIS_DB.version` stays `0.990`.

---

## Method

- **Racketpedia**, the lab the footers cite, read from its brand listings for
  all seven brands (163 entries; average static stiffness in kg/mm, per colour
  and gauge). Each string was matched by name, colour and gauge: the 1.25
  gauge or the nearest one sold, or the gauge whose figure we already store.
- **Where the two disagree**, Tennis Warehouse University's string database
  (`twu.tennis-warehouse.com`) was the tie-breaker. It measures dynamic
  stiffness in lb/in, a different property: on the 22 string-and-gauge pairs
  where Racketpedia agrees with our data, it explains only a third of the
  variation (r = 0.57, about ±0.09 kg/mm), so it can rank but not supply a
  figure. No manufacturer publishes stiffness for these strings.
- **Racketpedia's own figures vary**: ALU Power at 1.25 reads 0.78 in Silver
  and up to 1.05 in other colours; Outlast's 1.25 sits above its 1.20 and 1.30;
  Hyper-G Soft's 1.30 page reads "105 kg/mm".

## Results

| | Strings | |
|---|---:|---|
| Confirmed | 30 | Our figure equals Racketpedia's; now `source: "Racketpedia"`, `retrieved: "2026-11"` and the `pages` it comes from. Six match at a gauge other than 1.25 (Mach-10 and Element at 1.30, Hyper-G Round at 1.20; Sync, Zero and Tour M8 store a range across two gauges). Hyper-G Round's "~" goes: the figure is a measurement now |
| Adopted | 4 | Below |
| Disputed, ours kept | 20 | Below |
| Not on Racketpedia | 15 | Vamos, Cash, A5 Infrared, O-Toro Octa, O-Toro Spin, O-Toro Snap, O-Toro Snap Tour Flex, Poly Tour Force, Soldier, Game Changer, Tour Mako Short Fin, M2 Pro, Pro 16, Quasi-Gut Armor, Pro Tour |
| Unclear entry | 3 | "Big Hitter Rough" names no colour (our Blue Rough or Silver Rough); "Tour Super 850 Pro" may not be our Tour Super 850 |

**Adopted (visible):**

| String | Was | Now | Why |
|---|---|---|---|
| 4G | Very Firm · 1.10 | Very Firm · 1.18 | TWU ranks 4G clearly stiffest (259 lb/in) |
| Barb Wire | Medium · ~0.95 | Med-Soft · 0.90 | TWU sides with Racketpedia (183 lb/in) |
| Confidential Soft | Medium (no figure) | Med-Soft · 0.85 | a figure where we had none; 0.85–0.90 across three gauges |
| Vanquish (Multi) | Soft (no figure) | Very Soft · 0.55–0.65 | a figure where we had none; no 1.25 tested, so 1.20 and 1.30 |

No Firm/Soft chip moves. Bars follow the scale: 4G 93% → 100%, Barb Wire
70% → 63%, Confidential Soft 70% → 55%, Vanquish 45% → 18%.

**Disputed: Racketpedia's reading kept in the data, ours shown.** Where TWU
sides with our figure, or there is no second source, or Racketpedia's reading
looks wrong, our figure stays (`source: "legacy"`), and the reading is
stored as `stiffness.disputed` with its page. By the owner's decision the notes
say nothing of it: the disclaimer is irrelevant to the reader.

| String | Brand | Shown | Racketpedia | TWU (lb/in, 1.25) | Why ours stays |
|---|---|---|---|---:|---|
| ALU Power | Luxilon | Firm · 1.05 | 0.78 at 1.25 | 209 | sides with ours |
| ALU Power Rough | Luxilon | Firm · 1.05 | 0.72 at 1.25 | 209 | sides with ours |
| ALU Power Soft | Luxilon | Med-Soft · 0.85 | 0.73 at 1.25 | 198 | sides with ours |
| ALU Power Spin | Luxilon | Med-Firm · 1.00 | 0.83 at 1.27 | 214 (1.27) | sides with ours |
| ALU Power Feel | Luxilon | Medium · 0.95 | 0.78 at 1.20 | 187 (1.20) | sides with ours |
| 4G Rough | Luxilon | Very Firm · 1.10 | 0.83 at 1.25 | 216 | sides with ours |
| 4G Soft | Luxilon | Medium · 0.95 | 1.13 at 1.25 | 217 | sides with ours |
| Adrenaline | Luxilon | Med-Firm · 1.00 | 0.77 at 1.25 | 203 | sides with ours |
| Eco Power | Luxilon | Med-Firm · 1.00 | 1.05 at 1.25 | 195 | sides with ours |
| Big Hitter Black 7 | Tourna | Med-Firm · 1.00 | 0.77 at 1.25 | 223 | sides with ours |
| Revolution | Solinco | Med-Firm · ~1.00 | 1.15 at 1.25 | 213 | sides with ours |
| TB Diamond Rough | Solinco | Medium · ~0.95 | 0.55 at 1.25 | 192 | sides with ours |
| Poly Tour Drive | Yonex | Med-Soft · ~0.90 | 0.60 at 1.25 | 196 | sides with ours |
| Outlast | Solinco | Med-Soft · ~0.90 | 1.08 at 1.25 | 208 | between the two |
| SLAP (Ltd. Edition) | ReString | Medium · ~0.95 | 0.75 at 1.23 | — | no data |
| Paradox Pro | Grapplesnake | Medium · ~0.95 | 0.70 at 1.29 | — | no data |
| Aspera Triplum | Grapplesnake | Med-Soft · ~0.85 | 0.50 at 1.19 | — | no data |
| Irukandji | Grapplesnake | Med-Soft · ~0.85 | 0.60 at 1.17 | — | no data |
| Hyper-G Soft | Solinco | Medium · 0.95 | 1.10 at 1.25 | 172 | as stiff as Hyper-G; its 1.30 page reads "105" |
| Truffle X | Toroline | Very Soft | 0.20 at 1.30 | — | a third of natural gut (0.55) |

## Declared differences from v0.990 (added in v1.5)

| Difference | Visible? | Legacy patch |
|---|---|---|
| Five stiffness labels and four bars (the adopted figures, Hyper-G Round's "~") | yes | J: the labels set on legacy's data (it throws unless each reads as expected), `V0990_STIFFNESS_SCALE` redraws exactly four bars, and the 15 rows on the page follow |
| Two text corrections (below) | yes | G, with v1.2's edits (39 changed texts now) |

---

## Data corrections

- **4G:** 1.10 → 1.18 kg/mm (Racketpedia, 1.25 Gold). Its Regna note gave
  1.10; it now reads "Firmer than ALU Power (1.18 kg/mm)" and ends with
  "(Earlier notes gave 1.10 kg/mm.)".
- **Barb Wire:** ~0.95 → 0.90 kg/mm (Racketpedia, 1.25 Black), so Medium →
  Med-Soft; its feel text "medium stiffness" now reads "medium-soft
  stiffness".
- **Confidential Soft** 0.85 and **Vanquish** 0.55–0.65: figures where the
  band was an estimate (Medium → Med-Soft, Soft → Very Soft).

## Flags left open

- **The 20 disputed figures** above, in the data and here, not in the notes.
- **The 3 unclear entries** (Big Hitter Blue Rough and Silver Rough, Tour
  Super 850).
- From v0.989, unchanged: Poly Tour Pro's figure (now confirmed by
  Racketpedia at 1.05) against its softer reported feel, still flagged in its
  note; Eco Power's conflict is now this release's dispute (Racketpedia 1.05,
  ours 1.00, TWU sides with ours).

## Verification

`npm run check` passes: 352 Vitest tests (349 in v1.4), 62 Playwright tests.

- **New tests, 3:** `stiffness-provenance` fires on a Racketpedia figure
  without its pages and on a legacy figure with some; the schema rejects a
  disputed reading without its page. The rule's first case now uses a legacy
  figure, since Caviar is Racketpedia's.
- **Against v0.990:** with every declared change applied to the blob (v1.1's
  rule, v1.3's scale, this release's labels and bars, the text edits, v1.4's
  grip tags), the data equals v0.990's value for value and serialises to the
  same length.
- **Parity:** all 16 pixel views and 25 DOM scenarios pass. Without patch J,
  all 25 DOM scenarios fail. `scripts/recheck-stiffness.ts` (one-off) asserts
  that each confirmed figure equals the stored one, the 30 / 4 / 20 split, 34
  Racketpedia figures in all, and that each text edit's text occurs once.

## File size

| | v1.4 | v1.5 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 451,116 | 455,640 | +4.4 KB (+1.0%) |
| gzip | 103,328 | 104,075 | +0.7 KB |

The provenance (pages, month) and the 20 disputed readings add the bytes.

## Still open

Unchanged from v1.4, except:

- **The footers** still say "Stiffness (kg/mm) from Racketpedia lab testing".
  34 figures now are, the 20 disputed ones are earlier figures, and 15 strings
  are not on Racketpedia; by the owner's decision no caveat is added.
- **Closed:** re-verifying the legacy stiffness figures (D1).

Next in Phase 2 step 4: unifying the rating words (D5), sample of five first.

---

# v1.4 — One colour per tag label

**Date:** 2026-11-18
**Base:** v1.3 (one stiffness scale)
**Status:** visible release. Phase 2 step 3, fourth and last release
(`docs/phase-2-data-model.md`, D8): a feel tag stores its label, and its
colour comes from a table, so one label always has one colour. On the grips
four labels had two colours; the owner chose scheme A on 2026-11-18, after
screenshots: each label takes the colour most grips already used, and five
grip tags change. No note content changed; `TENNIS_DB.version` stays
`0.990`.

With this, Phase 2 step 3 is complete.

---

## Tag colours

| Label | Was | Now | Tags that change |
|---|---|---|---|
| Tacky | red ×8, amber ×1 | red | Tourna Tac |
| Dry | indigo ×7, amber ×1 | indigo | Yonex Dry Grap |
| Firm | amber ×5, red ×1 | amber | Kimony Forte |
| Classic | red ×3, amber ×2 | red | Kimony Tourna, Tourna Grip Original |

The leather replacement grips look as before (Firm amber, Classic red).
Every other grip label already had one colour and keeps it.

- **Two tables** in `src/core/tags.ts`: strings and hybrids use v0.990's
  (unchanged; no string or hybrid tag changes colour), grips their own. A
  grip's "Smooth" (amber) and a string's "Smooth" (indigo) stay different, as
  in v0.990: they sit on different pages and describe different things. Mega
  Tac's "Very Tacky" is its own label and stays amber.
- **The data stores the label only:** `feelTags: ["Crisp", "Firm"]`, no
  colour. `feelTagsHtml()` looks the colour up.

`scripts/derive-tag-colours.ts` (one-off) ran on a sample batch first. Before
writing, it asserts that each of the 182 tags has its table's colour except
exactly the five above.

**Validation.** The schema allows only a table's labels: a tag with no colour,
a grip tag on a string and a string tag on a grip all fail it. v0.990's
`tag-variant` rule is retired; `tag-css` now checks every colour in the
tables has its CSS rule.

## Declared differences from v0.990 (added in v1.4)

| Difference | Visible? | Legacy patch |
|---|---|---|
| Five grip tags in their label's colour | yes | I: the five changes (`GRIP_TAG_CHANGES`) applied to legacy's data and to the tags on the page; it throws unless exactly five are recoloured |

**A limit of the pixel comparison, found here.** Pale amber and pale red tags
are within the colour threshold (0.1) of each other, so no pixel view can see
four of the five changes, however close up. A new close-up view of Yonex Dry
Grap's row, whose tag goes from amber to indigo, sees the fifth; the DOM
scenarios see all five through the tags' classes. `CLAUDE.md` records the
limit next to the 0.1% rule.

---

## Data corrections

None.

## Flags left open

Unchanged since v1.2.

## Verification

`npm run check` passes: 349 Vitest tests (348 in v1.3), 62 Playwright tests
(60 in v1.3).

- **New tests:** three shapes the schema rejects (a label with no colour, a
  grip tag on a string, a string tag on a grip) and a stored colour; the
  close-up pixel view at both viewports. Two `tag-variant` mutation tests and
  the schema test for an unknown colour retired. The smoke check "each tag
  label has one colour" now reads the rendered tags.
- **Against v0.990:** with the five changes applied to the blob, the data
  equals v0.990's value for value and serialises to the same length.
- **Parity:** all 16 pixel views and 25 DOM scenarios pass. Without patch I,
  all 25 DOM scenarios and the new close-up fail.

## File size

| | v1.3 | v1.4 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 455,235 | 451,116 | −4.0 KB (−0.9%) |
| gzip | 103,327 | 103,328 | 0.0 KB |

The data no longer repeats a colour with each of the 182 tags.

## Still open

Unchanged from v1.3, except:

- **Closed:** grip tag colours.

Phase 2 step 4 is what remains of the plan, later and separately: re-checking
the 62 stiffness figures against named sources with dates (D1), and unifying
the rating words (D5), sample of five first.

---

# v1.3 — One stiffness scale

**Date:** 2026-11-18
**Base:** v1.2 (stiffness words in the notes)
**Status:** visible release. Phase 2 step 3, third release
(`docs/phase-2-data-model.md`, D3): every stiffness bar is drawn on one scale
for every brand, derived, no longer stored, and the brand footers say so. The
owner approved the scale on 2026-11-04 and the preview, the footer wording (A)
and hybrids at their band's midpoint on 2026-11-18. No note content changed;
`TENNIS_DB.version` stays `0.990`.

---

## The scale

- **0.55 kg/mm is drawn at 10% and 1.15 kg/mm at 100%**, linear, rounded to a
  whole percent (a half up), never below 4%: Tour Mako (0.45) sits at 4%.
  A range is drawn at its midpoint.
- **Without a figure** a bar sits at its band's midpoint, an estimate: Very Soft
  0.65, Soft 0.78, Med-Soft 0.88, Medium 0.95, Med-Firm 1.01, Firm 1.07, Very
  Firm 1.12. That covers the 10 strings without a figure and **all 10 hybrids**,
  so a hybrid's bar matches its label and the strings beside it. The
  differences set by hand within a band are gone: Stevie (68), Wasabi Pro (65)
  and K-Pop (75), all Med-Firm, are all at 79.
- `stiffnessWidth()` in `src/core/stiffness.ts` derives every bar; the data
  stores no width. Sorting by stiffness follows the scale.

Before, bars were set by hand within each brand: 1.05 kg/mm was drawn at 78,
82, 88 and 92 depending on the brand. Now it is 85 everywhere.

**68 of the 72 string bars and all 10 hybrid bars change.** Unchanged: ALU
Power Soft, Element, M2 Pro and Confidential.

| String | Brand | Stiffness | Was | Now |
|---|---|---|---:|---:|
| O-Toro Tour | Toroline | Very Firm · 1.10 | 88 | 93 |
| Caviar | Toroline | Med-Firm · 1.00 | 72 | 78 |
| Vamos | Toroline | Medium (midpoint) | 62 | 70 |
| Cash | Toroline | Med-Firm (midpoint) | 74 | 79 |
| A5 | Toroline | Med-Soft · 0.90 | 60 | 63 |
| A5 Infrared | Toroline | Med-Soft (midpoint) | 45 | 60 |
| O-Toro | Toroline | Medium · 0.95 | 58 | 70 |
| O-Toro Octa | Toroline | Very Firm · ~1.10 | 88 | 93 |
| O-Toro Spin | Toroline | Medium · ~0.95 | 58 | 70 |
| O-Toro Snap | Toroline | Medium · ~0.95 | 60 | 70 |
| Wasabi | Toroline | Medium · 0.95–1.00 | 65 | 74 |
| Toro Toro | Toroline | Medium · 0.95 | 58 | 70 |
| Enso Pro (Carbon) | Toroline | Med-Soft · 0.90 | 50 | 63 |
| Snapper | Toroline | Med-Soft · 0.85 | 42 | 55 |
| Super Toro | Toroline | Med-Soft · 0.90 | 50 | 63 |
| Truffle X | Toroline | Very Soft (midpoint) | 15 | 25 |
| O-Toro Snap Tour Flex | Toroline | Med-Firm (midpoint) | 72 | 79 |
| Tour Bite | Solinco | Very Firm · 1.12 | 95 | 96 |
| Confidential | Solinco | Med-Firm · 1.00 | 78 | 78 |
| Confidential Soft | Solinco | Medium (midpoint) | 58 | 70 |
| Hyper-G | Solinco | Very Firm · 1.10 | 88 | 93 |
| Mach-10 | Solinco | Med-Soft · 0.85 | 50 | 55 |
| Tour Bite Soft | Solinco | Med-Soft · 0.85 | 50 | 55 |
| Hyper-G Soft | Solinco | Medium · 0.95 | 62 | 70 |
| Revolution | Solinco | Med-Firm · ~1.00 | 72 | 78 |
| TB Diamond Rough | Solinco | Medium · ~0.95 | 65 | 70 |
| Hyper-G Round | Solinco | Medium · ~0.95 | 62 | 70 |
| Barb Wire | Solinco | Medium · ~0.95 | 60 | 70 |
| Outlast | Solinco | Med-Soft · ~0.90 | 55 | 63 |
| Vanquish (Multi) | Solinco | Soft (midpoint) | 30 | 45 |
| Poly Tour Spin | Yonex | Firm · 1.08 | 95 | 90 |
| Poly Tour Strike | Yonex | Medium · 0.92 | 72 | 66 |
| Poly Tour Pro | Yonex | Firm · 1.05 | 82 | 85 |
| Poly Tour Rev | Yonex | Med-Soft · 0.85–0.95 | 68 | 63 |
| Poly Tour Drive | Yonex | Med-Soft · ~0.90 | 65 | 63 |
| Poly Tour Force | Yonex | Med-Firm (midpoint) | 62 | 79 |
| Poly Tour Fire | Yonex | Soft · 0.80 | 52 | 48 |
| Poly Tour Air | Yonex | Soft · 0.72 | 40 | 36 |
| Poly Tour Tough | Yonex | Soft · 0.77 | 48 | 43 |
| Tour Super 850 (Multi) | Yonex | Soft (midpoint) | 28 | 45 |
| Vivo | ReString | Firm · 1.05 | 88 | 85 |
| Sync | ReString | Med-Soft · 0.85–0.95 | 68 | 63 |
| Zero | ReString | Firm · 1.05–1.10 | 90 | 89 |
| SLAP (Ltd. Edition) | ReString | Medium · ~0.95 | 65 | 70 |
| Tour Sniper | Grapplesnake | Firm · 1.05 | 92 | 85 |
| Soldier | Grapplesnake | Med-Firm · ~1.00 | 85 | 78 |
| Tour M8 | Grapplesnake | Medium · 0.90–0.95 | 72 | 66 |
| Alpha | Grapplesnake | Med-Soft · 0.90 | 65 | 63 |
| Aspera Triplum | Grapplesnake | Med-Soft · ~0.85 | 58 | 55 |
| Game Changer | Grapplesnake | Med-Soft · ~0.90 | 65 | 63 |
| Paradox Pro | Grapplesnake | Medium · ~0.95 | 72 | 70 |
| Tour Mako | Grapplesnake | Very Soft · 0.45 | 25 | 4 |
| Tour Mako Short Fin | Grapplesnake | Med-Firm (midpoint) | 68 | 79 |
| Irukandji | Grapplesnake | Med-Soft · ~0.85 | 58 | 55 |
| ALU Power | Luxilon | Firm · 1.05 | 78 | 85 |
| ALU Power Rough | Luxilon | Firm · 1.05 | 78 | 85 |
| ALU Power Soft | Luxilon | Med-Soft · 0.85 | 55 | 55 |
| ALU Power Spin | Luxilon | Med-Firm · 1.00 | 72 | 78 |
| ALU Power Feel | Luxilon | Medium · 0.95 | 65 | 70 |
| 4G | Luxilon | Very Firm · 1.10 | 84 | 93 |
| 4G Rough | Luxilon | Very Firm · 1.10 | 84 | 93 |
| 4G Soft | Luxilon | Medium · 0.95 | 65 | 70 |
| Element | Luxilon | Med-Soft · 0.85 | 55 | 55 |
| Adrenaline | Luxilon | Med-Firm · 1.00 | 72 | 78 |
| M2 Pro | Luxilon | Med-Soft · 0.85 | 55 | 55 |
| Eco Power | Luxilon | Med-Firm · 1.00 | 72 | 78 |
| Big Hitter Black 7 | Tourna | Med-Firm · 1.00 | 72 | 78 |
| Big Hitter Blue Rough | Tourna | Firm · 1.05 | 78 | 85 |
| Big Hitter Silver Rough | Tourna | Medium · 0.92 | 62 | 66 |
| Pro 16 | Tourna | Med-Firm · 0.98 | 70 | 75 |
| Quasi-Gut Armor | Tourna | Very Soft · 0.65 | 38 | 25 |
| Pro Tour | Tourna | Very Soft · 0.55 | 30 | 10 |
| K-Pop | hybrid | Med-Firm (midpoint) | 75 | 79 |
| K-Pop Spin | hybrid | Medium (midpoint) | 58 | 70 |
| Dreddy | hybrid | Med-Firm (midpoint) | 70 | 79 |
| Stevie | hybrid | Med-Firm (midpoint) | 68 | 79 |
| 101 | hybrid | Med-Soft (midpoint) | 48 | 60 |
| O-Snap | hybrid | Medium (midpoint) | 55 | 70 |
| Wasabi Pro | hybrid | Med-Firm (midpoint) | 65 | 79 |
| What The Hybrid | hybrid | Medium (midpoint) | 60 | 70 |
| Snapaholic | hybrid | Med-Firm (midpoint) | 68 | 79 |
| Cole | hybrid | Med-Firm (midpoint) | 70 | 79 |

Six of these are one point wider than the preview the owner saw (A5 Infrared,
Poly Tour Rev, Poly Tour Air, Sync, Pro 16, 101): their exact value ends in a
half, which the preview's floating-point arithmetic rounded down and the
release rounds up.

## Footers

In each of the 7 brand footers (5 brands, 2 with a Pro Tour 630 variant):

- **Was:** Bars are relative within the Toroline lineup.
- **Now:** Stiffness bars share one scale across every brand, 0.55 to 1.15
  kg/mm; a string without a figure is drawn at its band's midpoint. The rating
  bars are relative within the Toroline lineup.

Luxilon and Tourna have no footer, as before.

`scripts/derive-stiffness-widths.ts` (one-off) ran on a sample batch first.
Before writing, it asserts that 68 string bars and 10 hybrid bars change and
which four don't, the ends of the scale (Pro Tour at 10%, Tour Mako at 4%),
Poly Tour Force at Med-Firm's midpoint, 1.05 kg/mm at 85% in four brands, and
that each of the 7 footers holds its sentence exactly once.

**Validation.** The schema stores no stiffness width for strings or hybrids.

## Declared differences from v0.990 (added in v1.3)

| Difference | Visible? | Legacy patch |
|---|---|---|
| 78 stiffness bars on one scale | yes | H: `V0990_STIFFNESS_SCALE` sets legacy's widths from its labels after F (it throws unless exactly 78 change); the 234 bars on the page (78 × 3 racquets) are redrawn. Compare and sorting read the patched data and bars |
| The footers' sentence about bars | yes | H: the old sentence is swapped for the new in the 15 footers on the page (5 brands × 3 racquets) |

`tests/data/legacy-roundtrip.test.ts` applies the scale to the v0.990 blob
after v1.1's rule, and checks every footer against v0.990 with the declared
sentence swapped back.

---

## Data corrections

None.

## Flags left open

Unchanged since v1.2.

## Verification

`npm run check` passes: 348 Vitest tests (341 in v1.2), 60 Playwright tests.

- **New tests, 7:** five in `tests/unit/stiffness.test.ts` (the scale's
  points, a half rounding up, the 4% floor, 1.05 kg/mm at one width in every
  brand, band midpoints for strings and hybrids); two shapes the schema
  rejects (a stored width on a string and on a hybrid).
- **Against v0.990:** with v1.1's rule, v1.2's edits and this scale applied to
  the blob, the data equals v0.990's value for value and serialises to the
  same length; the footers equal v0.990's but for the declared sentence.
- **Parity:** all 15 pixel views and 25 DOM scenarios pass, sorting by
  stiffness included. Without patch H, 25 DOM scenarios and 10 pixel views
  fail.

## File size

| | v1.2 | v1.3 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 454,870 | 455,235 | +0.4 KB (+0.1%) |
| gzip | 103,312 | 103,327 | 0.0 KB |

## Still open

Unchanged from v1.2, except:

- **Closed:** the bar scale and the footers' wording.
- The footers still say "Stiffness (kg/mm) from Racketpedia lab testing";
  every figure is marked `source: "legacy"` until the re-check (D1, step 4).

Next in Phase 2 step 3: one colour per grip tag label (D8), with screenshots
first. That is the last of step 3.

---

# v1.2 — Stiffness words in the notes

**Date:** 2026-11-18
**Base:** v1.1 (stiffness bands by rule)
**Status:** content release. Phase 2 step 3, second release
(`docs/phase-2-data-model.md`, D2): the texts that still used a stiffness word
v1.1's bands no longer support, and the hybrids' side labels. Approved by the
owner on 2026-11-18 after a sample of five. Each edit changes only the
stiffness words; the rest of every text is verbatim. `TENNIS_DB.version` stays
`0.990`.

---

## Scope

v1.1 counted 51 texts in 17 moved rows that use their old band word. Read one
by one, most stay true and are unchanged:

- "firm" on a string now Very Firm or Med-Firm, "soft" on one now Very Soft or
  Med-Soft: still the right side and still accurate;
- descriptions of the strung bed in a given frame ("the extra crosses firm up
  the 0.90 stiffness into a medium bed");
- relative claims backed by the figures ("softer and more elastic than Tour")
  and quotes (Yonex's "comfortably firm").

What changed: **23 texts in 11 strings**, where a word named the string's own
band and is now wrong ("medium-firm" on a string now Medium or Med-Soft), or a
firm-side word sat on one of the 8 strings v1.1 moved to Soft; and **14 hybrid
side labels**, whose stiffness word now names the band of the string they link
to.

## Texts (23, in 24 edits)

| String | Text | Was | Now |
|---|---|---|---|
| Poly Tour Strike | feel text | with a firm, penetrating response | with a penetrating response |
| Poly Tour Strike | note, Regna 100 | 0.92 kg/mm: firm, penetrating | 0.92 kg/mm: penetrating |
| Poly Tour Strike | note, Regna 100 | Full bed in the 64 RA frame is firm and clear without being sharp | Full bed in the 64 RA frame: medium stiffness, clear without being sharp |
| Poly Tour Strike | note, Pro Tour 630 | plays mid-firm and stable | plays medium and stable |
| Poly Tour Rev | feel summary | Firm but dampened | Octagonal, damped |
| Poly Tour Rev | feel text | Stiff stringbed | Medium-soft stringbed |
| Sync | note, Pro Tour 630 | softening the string's firmness | softening the string's stiffness |
| Tour M8 | feel summary | Octagonal, medium-firm | Octagonal, medium stiffness |
| Tour M8 | note, Regna 100 | frame: medium-firm, good pocketing | frame: medium stiffness, good pocketing |
| Tour M8 | note, Percept 100D | Medium-firm stiffness through the extra crosses | Medium stiffness through the extra crosses |
| Paradox Pro | feel text | with firm, traditional feel | with a solid, traditional feel |
| Paradox Pro | note, Regna 100 | frame: medium-firm, low launch | frame: medium stiffness, low launch |
| Paradox Pro | note, Pro Tour 630 | softens the metal-infused firmness | softens the metal-infused string |
| ALU Power Feel | note, Pro Tour 630 | Medium-firm bed in the 58 RA frame | Medium bed in the 58 RA frame |
| 4G Soft | note, Regna 100 | frame: medium-firm, more dwell | frame: medium stiffness, more dwell |
| 4G Soft | note, Percept 100D | Medium-firm round poly | Medium-stiffness round poly |
| Big Hitter Silver Rough | note, Regna 100 | frame: medium-firm, more dwell | frame: medium stiffness, more dwell |
| Poly Tour Drive | feel summary | Pentagonal, medium-firm | Pentagonal, medium-soft |
| Poly Tour Drive | feel text | Medium-firm pentagonal co-poly | Medium-soft pentagonal co-poly |
| Poly Tour Drive | note, Regna 100 | moderate pocketing, medium-firm feedback that stays clear | moderate pocketing, feedback that stays clear |
| Poly Tour Drive | note, Percept 100D | the string's medium stiffness | the string's medium-soft stiffness |
| Poly Tour Drive | note, Pro Tour 630 | Shaped, medium-firm and inexpensive | Shaped, medium-soft and inexpensive |
| Poly Tour Tough | feel summary | Low-powered, firm | Low-powered, muted |
| Game Changer | note, Regna 100 | medium stiffness, more launch | medium-soft stiffness, more launch |

## Hybrid side labels (14)

| Hybrid | Side | Was | Now |
|---|---|---|---|
| K-Pop | mains (Wasabi) | Square · Firm | Square · Medium |
| K-Pop Spin | mains (O-Toro Spin) | Pentagonal · Med | Pentagonal · Medium |
| K-Pop Spin | crosses (O-Toro) | Hexagonal · Med-Soft | Hexagonal · Medium |
| Dreddy | mains (O-Toro Tour) | Hexagonal · Firm | Hexagonal · Very Firm |
| Dreddy | crosses (O-Toro Snap) | Round · Soft | Round · Medium |
| Stevie | mains (O-Toro Tour) | Hexagonal · Firm | Hexagonal · Very Firm |
| 101 | mains (O-Toro) | Hexagonal · Med-Soft | Hexagonal · Medium |
| 101 | crosses (O-Toro Snap) | Round · Soft | Round · Medium |
| O-Snap | mains (O-Toro) | Hexagonal · Med-Soft | Hexagonal · Medium |
| Wasabi Pro | mains (Wasabi) | Square · Firm | Square · Medium |
| What The Hybrid | mains (Wasabi) | Square · Firm | Square · Medium |
| What The Hybrid | crosses (Toro Toro) | Hexagonal · Med-Soft | Hexagonal · Medium |
| Snapaholic | mains (Snapper) | Octagonal · Firm | Octagonal · Med-Soft |
| Cole | mains (O-Toro Tour 1.23 Mint) | Hexagonal · Firm | Hexagonal · Very Firm |

Wasabi Pro's crosses (Wasabi X) has no record and keeps "Round · Med-Soft".
The new rule `hybrid-side-band` keeps every linked label's word equal to its
string's band, so a future change to a figure flags the labels it affects.

`scripts/stiffness-words.ts` (one-off) holds the edits and ran on a sample
batch first (the five the owner saw). Before writing, it asserts that each
edit's text occurs exactly once where it is listed, 23 texts in 11 strings, 14
labels, and that every linked label then names its string's band.

## Declared differences from v0.990 (added in v1.2)

| Difference | Visible? | Legacy patch |
|---|---|---|
| The 23 texts and 14 labels above | yes | G: `V0990_TEXT_EDITS` applies the same edits (`STIFFNESS_WORD_EDITS`) to legacy's data, each text found exactly once, and swaps the old text for the new in the cells already on the page (a feel text and a side label in each racquet's row, a note in its racquet's row). Compare reads the data |

`tests/data/legacy-roundtrip.test.ts` applies the same edits to the v0.990
blob, after v1.1's rule.

---

## Data corrections

Two feel summaries were already at odds with their band in v1.0, before v1.1's
rule:

- **Poly Tour Drive:** "Pentagonal, medium-firm" on a Medium string with the
  Soft chip; now "Pentagonal, medium-soft" (Med-Soft since v1.1). Its feel
  text and three notes said "medium-firm" too.
- **Poly Tour Tough:** "Low-powered, firm" on a Med-Soft string with the Soft
  chip; now "Low-powered, muted", the word its Regna note uses ("muted rather
  than soft").

No note carries a parenthetical for these: the owner's call for this pass is
that the changelog lists each change, before and after.

## Flags left open

Unchanged since v0.989 (listed under v0.991), plus one stated here: Poly Tour
Rev's Regna note says "Firmer than Pro", which the figures contradict (Rev
0.85–0.95, Pro 1.05). It reports feel, and it is the same conflict Poly Tour
Pro's note already flags ("flagged, not resolved"); left as written.

## Verification

`npm run check` passes: 341 Vitest tests (339 in v1.1), 60 Playwright tests.

- **New tests, 2:** `hybrid-side-band` fires on a side label naming the wrong
  band, and on a figure change that moves a linked string's band.
- **Against v0.990:** with v1.1's rule and these edits applied to the blob, the
  data equals v0.990's value for value and serialises to the same length.
- **Parity:** all 15 pixel views and 25 DOM scenarios pass. Without patch G,
  25 DOM scenarios and the desktop "filters open, Hex active" view fail.

## File size

| | v1.1 | v1.2 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 454,826 | 454,870 | +0.0 KB |
| gzip | 103,314 | 103,312 | 0.0 KB |

## Still open

Unchanged from v1.1, except:

- **Closed:** the texts that use an old band word, and the hybrid side labels.
- The wording these edits left alone is unchanged, including the ranking-style
  phrases already listed (Strike's "Best tension maintenance in the Yonex
  lineup").

Next in Phase 2 step 3: the bar scale and the footers' new wording (D3), the
wording to the owner first; then one colour per grip tag label (D8), with
screenshots first.

---

# v1.1 — Stiffness bands by rule

**Date:** 2026-11-17
**Base:** v1.0 (plain-text data)
**Status:** visible release. Phase 2 step 3, first release
(`docs/phase-2-data-model.md`, D2 and the Firm/Soft part of D8): a string's
stiffness band is derived from its lab figure by fixed thresholds, and the
Firm/Soft feel chip from the band. 33 stiffness labels change and 8 strings
move from the Firm chip to the Soft one. The owner approved the full list on
2026-11-17 after a preview with screenshots. No note content changed;
`TENNIS_DB.version` stays `0.990`.

---

## The rule

| Very Soft | Soft | Med-Soft | Medium | Med-Firm | Firm | Very Firm |
|---|---|---|---|---|---|---|
| < 0.70 | 0.70–0.84 | 0.85–0.91 | 0.92–0.97 | 0.98–1.04 | 1.05–1.09 | ≥ 1.10 |

On the figure in kg/mm, or a range's midpoint. "Med" folds into "Medium".
Med-Firm and firmer carry the Firm chip, Medium and softer the Soft one, as
in v0.990.

- **62 strings with a figure** store no band any more: `bandFor()` in
  `src/core/stiffness.ts` derives it.
- **10 strings without a figure** store their band as an estimate, and the
  hybrids store theirs as a judgement of the bed. Only Vamos changes: "Med"
  becomes "Medium".
- **Firm/Soft** is no longer stored in `feelAttr`, which now holds Crisp,
  Plush and Lively only (25 rows hold none); `feelTokens()` adds Firm or Soft
  from the band, in v0.990's place, after Crisp.
- **Bar widths** are unchanged until D3, so a bar can sit out of step with its
  new label until then (ALU Power Soft reads Med-Soft on its old bar).

## Labels that change (33)

| String | Brand | Was | Now | Chip |
|---|---|---|---|---|
| O-Toro Tour | Toroline | Firm · 1.10 | Very Firm · 1.10 | |
| Vamos | Toroline | Med | Medium | |
| A5 | Toroline | Med · 0.90 | Med-Soft · 0.90 | |
| O-Toro | Toroline | Med-Soft · 0.95 | Medium · 0.95 | |
| O-Toro Octa | Toroline | Firm · ~1.10 | Very Firm · ~1.10 | |
| Snapper | Toroline | Soft · 0.85 | Med-Soft · 0.85 | |
| Tour Bite | Solinco | Firm · 1.12 | Very Firm · 1.12 | |
| Hyper-G | Solinco | Firm · 1.10 | Very Firm · 1.10 | |
| Poly Tour Strike | Yonex | Med-Firm · 0.92 | Medium · 0.92 | Firm → Soft |
| Poly Tour Pro | Yonex | Med-Firm · 1.05 | Firm · 1.05 | |
| Poly Tour Rev | Yonex | Med-Firm · 0.85–0.95 | Med-Soft · 0.85–0.95 | Firm → Soft |
| Poly Tour Drive | Yonex | Medium · ~0.90 | Med-Soft · ~0.90 | |
| Poly Tour Fire | Yonex | Medium · 0.80 | Soft · 0.80 | |
| Poly Tour Tough | Yonex | Med-Soft · 0.77 | Soft · 0.77 | |
| Sync | ReString | Med-Firm · 0.85–0.95 | Med-Soft · 0.85–0.95 | Firm → Soft |
| Soldier | Grapplesnake | Firm · ~1.00 | Med-Firm · ~1.00 | |
| Tour M8 | Grapplesnake | Med-Firm · 0.90–0.95 | Medium · 0.90–0.95 | Firm → Soft |
| Alpha | Grapplesnake | Medium · 0.90 | Med-Soft · 0.90 | |
| Game Changer | Grapplesnake | Medium · ~0.90 | Med-Soft · ~0.90 | |
| Paradox Pro | Grapplesnake | Med-Firm · ~0.95 | Medium · ~0.95 | Firm → Soft |
| Irukandji | Grapplesnake | Medium · ~0.85 | Med-Soft · ~0.85 | |
| ALU Power Soft | Luxilon | Med · 0.85 | Med-Soft · 0.85 | |
| ALU Power Spin | Luxilon | Firm · 1.00 | Med-Firm · 1.00 | |
| ALU Power Feel | Luxilon | Med-Firm · 0.95 | Medium · 0.95 | Firm → Soft |
| 4G Soft | Luxilon | Med-Firm · 0.95 | Medium · 0.95 | Firm → Soft |
| Element | Luxilon | Med · 0.85 | Med-Soft · 0.85 | |
| Adrenaline | Luxilon | Firm · 1.00 | Med-Firm · 1.00 | |
| M2 Pro | Luxilon | Med · 0.85 | Med-Soft · 0.85 | |
| Big Hitter Black 7 | Tourna | Firm · 1.00 | Med-Firm · 1.00 | |
| Big Hitter Silver Rough | Tourna | Med-Firm · 0.92 | Medium · 0.92 | Firm → Soft |
| Pro 16 | Tourna | Firm · 0.98 | Med-Firm · 0.98 | |
| Quasi-Gut Armor | Tourna | Soft · 0.65 | Very Soft · 0.65 | |
| Pro Tour | Tourna | Soft · 0.55 | Very Soft · 0.55 | |

Of the 32 moves with a figure, 22 go one step softer, 7 one step firmer and 3
two steps softer; Vamos is the fold. The Firm chip now shows 27 strings
(was 35) and Soft 45 (was 37). The hybrids' chips don't change.

`scripts/derive-stiffness-bands.ts` (one-off) ran on a sample batch first.
Before writing, it asserts exactly these moves by id, the fold and the 8
chips, that every other band and chip comes out as stored, that Firm or Soft
sat in its usual place in every `feelAttr`, and that 25 rows are left with no
stored token.

**Validation.** The schema allows a stored band exactly when there is no
figure, drops "Med", and keeps Firm and Soft out of `feelAttr`. v0.990's
`firm-xor-soft` and `firm-soft-band` rules are retired: both hold by
construction.

## Declared differences from v0.990 (added in v1.1)

| Difference | Visible? | Legacy patch |
|---|---|---|
| 33 stiffness labels (above) | yes | F: `V0990_STIFFNESS_RULE` applies the rule to legacy's own labels and data (it throws unless exactly 33 labels and 8 chips move); the 99 label cells on the page (33 × 3 racquets) and each row's `data-feel` are redrawn. Compare reads the patched data |
| 8 strings under Soft instead of Firm | in the Feel filters | F, as above |

The rule in patch F works from v0.990's labels, not from the app's code, and
`tests/data/legacy-roundtrip.test.ts` compares the data with the same change
applied to the v0.990 blob, so everything else is still checked value for
value. A new DOM scenario, "Firm chip", covers the chips.

---

## Data corrections

None. The label changes are the rule's, listed above.

## Flags left open

Unchanged since v0.989 (listed under v0.991). Poly Tour Pro moves to Firm at
1.05; its source conflict stays flagged.

## Verification

`npm run check` passes: 339 Vitest tests (317 in v1.0), 60 Playwright tests
(59 in v1.0).

- **New tests:** 20 in `tests/unit/stiffness.test.ts` (every band's lower
  bound and the value below it, range midpoints without floating-point drift,
  labels, feel tokens and their order, the 8 chips); four shapes the schema
  rejects (a stored band beside a figure, no figure and no band, "Med", a
  stored Firm token); the "Firm chip" DOM scenario. Two mutation tests retired
  with `firm-xor-soft` and `firm-soft-band`.
- **Against v0.990:** with the declared change applied to the blob, the data
  equals v0.990's value for value and serialises to the same length.
- **Parity:** all 15 pixel views and 25 DOM scenarios pass. Without patch F,
  the load and "Firm chip" DOM scenarios and the phone's default and compare
  views fail. (On the desktop pixel views the changed labels stay under the
  0.1% threshold; the DOM scenarios check every label's text.)

## File size

| | v1.0 | v1.1 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 456,362 | 454,826 | −1.5 KB (−0.3%) |
| gzip | 103,102 | 103,314 | +0.2 KB |

The data loses the 62 derived bands and 82 Firm/Soft tokens; the code adds
the rule.

## Still open

Unchanged from v1.0, except:

- **New: texts that use an old band word.** 51 texts in 17 of the moved rows
  (notes, feel summaries and feel texts) still use the old band word, some now
  at odds with their row: Poly Tour Rev's summary "Firm but dampened" sits
  under the Soft chip, Tour M8's "Octagonal, medium-firm" beside Medium. They
  are the next release, the notes pass, starting with a sample of five.
- **New: hybrid side labels.** 14 of the hybrids' side labels ("Hexagonal ·
  Firm") name a band word their string no longer has: 8 already did, 6 are
  new (O-Toro Tour's three, O-Toro's three). Left as written by the owner's
  decision, for the notes pass.

Next in Phase 2 step 3: the notes that use an old band word (D2), sample of
five first; then the bar scale and the footers' wording (D3); then one colour
per grip tag label (D8).

---

# v1.0 — Plain-text data

**Date:** 2026-11-17
**Base:** v0.999 (ratings as values)
**Status:** model release, no visible change. Phase 2 step 2, sixth and last
move (`docs/phase-2-data-model.md`, D9): nothing in `data/` is HTML any more.
The one grip spec that held markup is structured, and notes are rendered as
text. No note content changed; `TENNIS_DB.version` stays `0.990`.

The first release of the new numbering (the owner's decision, 2026-11-16):
the version tag reads v1.0. The iOS app's own version number was already 1.0.

With this, Phase 2 step 2 is complete: every move that renders identically has
shipped. Step 3, the visible changes, is next.

---

## Grip specs as values

| | Was | Now |
|---|---|---|
| Kimony Tourna, second spec | `"<em style=\"color:#d97706;\">Made in USA</em>"` | `{ text: "Made in USA", emphasis: true }` |
| Any other spec | `"29mm × 105cm"` | `{ text: "29mm × 105cm", emphasis: false }` |

- All 73 specs on the 35 grips take the same shape, `emphasis` always stated,
  so every reader handles one shape. Exactly one is emphasised.
- Tourna Tac's "Made in USA" was plain in v0.990 and stays plain.
- `specHtml()` in `src/ui/tables.ts` draws an emphasised spec in the same
  amber `<em>` as before.

## Notes as text

None of the 302 notes (246 pairing notes, 35 grip notes, 21 gut notes) held a
tag or an entity, so none changed. The string and hybrid tables and compare
injected them as HTML, as v0.990 did; they now escape them like any other
text. The grip and gut tables already did. `raw()` is left for the views' own
markup and the HTML copy in `content/copy.json`.

## Search: a markup quirk fixed

Search read the spec's inline HTML, so searching "d97706" or "style" found
Kimony Tourna. It now reads the text only. "Made in USA" still finds it. No
parity view searches for these, so the suite needs no declared difference;
`tests/unit/search.test.ts` checks both.

`scripts/migrate-specs.ts` (one-off) ran on a sample batch first (Kimony
Tourna, Hi-Soft EX, Tourna Tac). Before writing, it asserts 35 grips, 73
specs, exactly one emphasised, that every spec prints back to the string it
was, that nothing else in `grips.json` changes, and that none of the 4,066
strings in `data/` holds a tag or an entity.

**Validation.** The schema fixes the spec shape (`GripSpec`). New rule:
`plain-text`, no string anywhere in `data/` holds a tag or a character
entity; a bare "&" is text ("Anti-bacterial & deodorizing").

## Declared differences from v0.990

None added.

---

## Data corrections

None.

## Flags left open

Unchanged since v0.989 (listed under v0.991).

## Verification

`npm run check` passes: 317 Vitest tests (309 in v0.999), 59 Playwright tests.

- **New tests, 8:** four `plain-text` cases (a tag in a pairing note, an
  entity in a gut note, a tag in a grip spec, a tag in a string's feel
  text); two shapes the schema rejects (a spec as a string, a spec without
  its emphasis flag); a standard JSON Schema validator rejecting a spec as a
  string; and the search check above.
- **Against v0.990:** converted back with `specHtml`, the data still equals
  v0.990's value for value, and serialises to the same length.
- **Parity:** all 15 pixel views and 24 DOM scenarios pass with no new
  declared difference. Both the grips view and the compare view draw specs or
  notes, now through escaping.
- **Schemas:** `schemas/tennisdb.schema.json` regenerated with a `GripSpec`
  definition.

## File size

| | v0.999 | v1.0 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 454,685 | 456,362 | +1.7 KB (+0.4%) |
| gzip | 102,987 | 103,102 | +0.1 KB |

The structured specs add the bytes: `emphasis` on each of the 73.

## Still open

Unchanged from v0.999. Next, Phase 2 step 3, the visible changes, one release
each with declared differences:

- stiffness labels and the 8 Firm/Soft chips (D2, D8);
- the notes that use an old band word, sample of five first (D2);
- the bar scale and the footers' new wording (D3);
- one colour per grip tag label, with screenshots first (D8).

---

# v0.999 — Ratings as values

**Date:** 2026-11-16
**Base:** v0.998 (stiffness as values)
**Status:** model release, no visible change. Phase 2 step 2, fifth move
(`docs/phase-2-data-model.md`, D5): every rating is stored as a score and a
label, and renders exactly as before. No note content changed and no rating
word changed; `TENNIS_DB.version` stays `0.990`.

This is the last release numbered v0.99x. By the owner's decision the next one
is **v1.0**.

---

## Ratings as values

| | Was | Now |
|---|---|---|
| A rating | `{ label: "Low-Med", width: 38 }` | `{ score: 38, label: "Low-Med" }` |
| Gut protection on a gut-crosses pairing | `null` | `null` |

- **458 ratings:** 308 on strings and hybrids (72 strings × power, spin,
  control, comfort; 10 hybrids × power, spin), 78 on grips (26 × tackiness,
  absorption, durability; the 9 replacement grips have none), 72 on gut
  pairings (21 × power, spin, comfort, plus 9 gut-protection ratings).
- The score is the number that was the bar's width. `ratingBar()` in
  `src/core/ratings.ts` gives the views the bar they drew before.
- Stiffness is not a rating and is untouched; its band and width wait for D2
  and D3.

**The word lists.** Each label is checked against the list of today's words for
its axis, lowest first (`RATING_WORDS` in `src/core/ratings.ts`):

| Axis | Words, lowest first |
|---|---|
| Power (strings, hybrids) | Low · Low-Med · Med-Low · Medium · Med-High · High · Very High |
| Spin (strings, hybrids) | Low · Low-Med · Med-Low · Medium · Moderate · Mod-High · Med-High · High · High (Slice) · Very High · Elite |
| Control | Low-Med · Moderate · Good · Very Good · Very High · Excellent · Outstanding |
| Comfort | Low · Low-Mod · Med-Low · Moderate · Medium · Good · Med-High · Very Good · High · Very High · Excellent · Elite |
| Grip tackiness | Low · Low-Med · Moderate · High · Very High · Elite |
| Grip absorption | Low · Med-Low · Medium · Moderate · High · Very High · Excellent · Elite |
| Grip durability | Low · Moderate · Medium · Good · Very Good · Excellent |
| Gut power, spin, protection | Med-Low · Med · Med-High · High · Very High |
| Gut comfort | Very Good · Excellent · Outstanding |

- Gut pairings have their own lists: they say "Med" where the strings say
  "Medium", and their scale sits higher (a gut pairing's "Med-Low" power is
  52–55, a string's 42–50).
- Near-synonyms are placed by the lowest score each is used at, so "Medium"
  comes before "Moderate" on spin and after it on comfort and on the grips.
  That placing is provisional. Unifying the words is the later content pass
  D5 sets aside, starting with a sample of five.

`scripts/migrate-ratings.ts` (one-off) ran on a sample batch first (a string,
a hybrid, a grip and two gut pairings). Before writing, it asserts the counts
above, that every label is on its list, that every listed word is in use, that
the lowest scores never fall along a list, that no `{ label, width }` bar is
left, and that converting back gives the data as it was, character for
character.

**Validation.** The schema fixes each axis's words, so a word from another
list ("Med" on a string) or the old bar shape fails. New rule:
`rating-order`, along each list a word's lowest score never falls below that
of the word before it. It catches a word used far below its place (a "High" at
20). It does not catch one used too high (a "Low" at 90): the scores of
neighbouring words overlap today, so no stricter rule holds until the words
are unified.

## Declared differences from v0.990

None added.

---

## Data corrections

None.

## Flags left open

Unchanged since v0.989 (listed under v0.991).

## Verification

`npm run check` passes: 309 Vitest tests (299 in v0.998), 59 Playwright tests.

- **New tests, 10:** four ratings that break the order (a string, a hybrid, a
  grip, a gut pairing); five shapes the schema rejects (a word not on its
  list, a gut word on a string, a string's word on a gut pairing, a grip word
  from another axis, a stored bar width), where two bar-width tests became
  score tests; and one check that a standard JSON Schema validator rejects a
  word from another list and the old bar shape.
- **Against v0.990:** converted back with `ratingBar`, the data still equals
  v0.990's value for value, and serialises to the same length.
- **Parity:** all 15 pixel views and 24 DOM scenarios pass with no new
  declared difference.
- **Schemas:** `schemas/tennisdb.schema.json` regenerated; the single `Bar`
  definition is replaced by one named definition per axis (`PowerRating`,
  `GutProtectionRating` and so on).

## File size

| | v0.998 | v0.999 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 454,575 | 454,685 | +0.1 KB (+0.0%) |
| gzip | 102,842 | 102,987 | +0.1 KB |

## Still open

Unchanged from v0.998, except:

- **Closed: version numbers.** The release after this one is v1.0.
- **New: the rating words.** The lists record today's words as they are,
  near-synonyms included; `rating-order` is as strict as they allow.
  Unifying them is Phase 2 step 4.

Next in Phase 2 step 2, as v1.0: plain-text notes and the structured grip spec
(D9).

---

# v0.998 — Stiffness as values; "strung" title and "Notes" headers

**Date:** 2026-11-16
**Base:** v0.997 (racquet fields as values)
**Status:** model release with two small visible changes. Phase 2 step 2,
fourth move (`docs/phase-2-data-model.md`, D1): stiffness is stored as a band
plus a figure with its provenance, and renders exactly as before. Separately,
at the owner's request, the tab title and the notes column headers changed.
No note content changed; `TENNIS_DB.version` stays `0.990`.

---

## 1. Stiffness as values

| | Was | Now |
|---|---|---|
| String with a figure | `{ label: "Firm · ~1.10", width: 88 }` | `{ band: "Firm", figure: { kgPerMm: 1.1, approx: true, source: "legacy", retrieved: null }, width: 88 }` |
| Range | `"Medium · 0.95–1.00"` | `kgPerMm: { min: 0.95, max: 1 }` |
| String without a figure | `{ label: "Med", width: 62 }` | `{ band: "Med", figure: null, width: 62 }` |
| Hybrid | `{ label: "Med-Firm", width: 75 }` | `{ band: "Med-Firm", width: 75 }` |

- 62 of the 72 strings have a figure: 15 approximate, 5 ranges. All 62 are
  marked `source: "legacy"` with no retrieval date, the decision for D1; a
  later check upgrades each to a named source and a month.
- The figure is a nested object, a refinement of the D1 sketch (which had its
  fields flat): the provenance travels with the figure, and the 10 strings
  without one carry none. Hybrids never have a lab figure and store band and
  width only.
- The band and the bar width are still stored. Deriving the band from the
  figure is D2 and the width D3, each a visible release. "Med" and "Medium"
  both remain until then.
- `stiffnessLabel()` in `src/core/stiffness.ts` prints the label as before.

`scripts/migrate-stiffness.ts` (one-off) ran on a sample batch first (one of
each form and a hybrid). Before writing, it asserts 72 strings (62 with a
figure, 15 approximate, 5 ranges, 10 without), 10 hybrids, the count in each of
the eight bands, and that every label prints back exactly.

**Validation.** The schema fixes the band list, so the `stiffness-band` rule
moved into it. New rules: `stiffness-range` (a range runs forwards) and
`stiffness-provenance` (a figure has a retrieval date exactly when its source
isn't `legacy`).

## 2. Tab title and "Notes" headers

- **Tab title:** "strung" (was "Strung — Selim S."). The home-screen name
  stays "Strung".
- **Notes column:** the string and hybrid tables' "Notes for Your Setup" is now
  "Notes", as the grip and gut tables already said; compare's "Note" row is
  "Notes" too. This closes the "Notes for Your Setup" item under Still open.

## Declared differences from v0.990 (added in v0.998)

| Difference | Visible? | Legacy patch |
|---|---|---|
| "Notes" heads the notes column in the string and hybrid tables and in compare | yes | E: the 24 table headers renamed (the patch throws on any other count); compare's header renamed whenever its table is redrawn |

The tab title is not part of the page the parity suite compares.

---

## Data corrections

None.

## Flags left open

Unchanged since v0.989 (listed under v0.991).

## Verification

`npm run check` passes: 299 Vitest tests (292 in v0.997), 59 Playwright tests.

- **New tests, 8:** a backwards range, a non-legacy source without a date, a
  legacy figure with one; and five shapes the schema rejects (an unknown band,
  a figure written as text, a stored label, a figure on a hybrid, a retrieval
  date that isn't a month). One mutation test retired with `stiffness-band`.
- **Against v0.990:** converted back with `stiffnessBar`, the data still
  equals v0.990's value for value.
- **Parity:** all 15 pixel views and 24 DOM scenarios pass. Without patch E,
  the desktop page view and the compare DOM scenario fail.
- **A harness weakness found and fixed.** One phone view ("compare open")
  failed about 1 run in 175 under load. Both pages were right; they had been
  left at different scroll positions, because Playwright re-scrolls when the
  fixed compare bar covers the checkbox it is about to click, and a full-page
  screenshot draws fixed elements wherever the page is scrolled. Full-page
  captures are now taken from the top of the page. Since then the compare
  tests passed 280 of 280 runs under load and the full suite 177 of 177.

## File size

| | v0.997 | v0.998 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 450,038 | 454,575 | +4.4 KB (+1.0%) |
| gzip | 102,556 | 102,842 | +0.3 KB |

## Still open

Unchanged from v0.997, except:

- **Closed:** the "Notes for Your Setup" table header.
- **New: the gut hybrid section's UX.** The owner finds the Natural Gut / Poly
  Hybrids strip confusing as it is; how it should work is to be worked out
  later. Nothing changed here.
- **Version numbers.** v0.999 is the last number in this scheme, and Phase 2
  has more releases left than that; the numbering needs a decision before the
  release after next.

Next in Phase 2 step 2: ratings as `{ score, label }` (D5).

---

# v0.997 — Racquet fields as values

**Date:** 2026-11-16
**Base:** v0.996 (hybrid sides linked)
**Status:** model release, Phase 2 step 2, third move (`docs/phase-2-data-model.md`,
D4). Racquets store head size and pattern as numbers. The page renders exactly
as before; `TENNIS_DB.version` stays `0.990`.

---

## 1. The fields

| Field | Was | Now |
|---|---|---|
| Head size | `headSize: "100 sq in"` | `headSizeSqIn: 100` |
| Pattern | `pattern: "16×19"` | `pattern: { mains: 16, crosses: 19 }` |
| Label | `label: "Yonex Regna 100"` | not stored; derived as brand plus model |

`id`, `brand`, `model` and `ra` are unchanged. Head size stays in square
inches, the owner's pick for D4. The label was exactly brand plus model in all
three records; a racquet whose display name isn't would need the field back.

`racquetLabel()` and `racquetSpec()` in `src/core/labels.ts` derive the
context line's name and its "64 RA · 16×19 · 100 sq in" spec.

## 2. The migration

`scripts/migrate-racquets.ts`, a one-off kept for provenance. With three
racquets, the sample shown before the run was the full set. Before writing, it
asserts three racquets and that each record's label and spec line print back
exactly from the new fields.

## 3. Validation

The schema takes whole numbers within sane bounds (head size 80–140 sq in,
mains 12–22, crosses 14–24, RA 40–80 as before) and no longer accepts a
`label` key.

## Declared differences from v0.990 (added in v0.997)

None. The parity suite passed unchanged.

---

## Data corrections

None.

## Flags left open

Unchanged since v0.989 (listed under v0.991).

## Verification

`npm run check` passes: 292 Vitest tests (289 in v0.996), 59 Playwright tests.

- **New tests, 3:** a head size written as text, a pattern written as text, and
  a stored `label` key are each rejected by the schema.
- **Against v0.990:** converted back (head size and pattern as text, the label
  from `racquetLabel`), the data still equals v0.990's value for value.
- **Parity:** all 15 pixel views at both viewports and all 24 DOM scenarios
  pass unchanged.

## File size

| | v0.996 | v0.997 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 450,022 | 450,038 | +16 bytes |
| gzip | 102,549 | 102,556 | +7 bytes |

## Still open

Unchanged from v0.996. Next in Phase 2 step 2: stiffness storage (D1).

---

# v0.996 — Hybrid sides linked to their strings

**Date:** 2026-11-09
**Base:** v0.995 (pairings and numeric tensions)
**Status:** model release, Phase 2 step 2, second move (`docs/phase-2-data-model.md`,
D7). Each hybrid's mains and crosses now name the string they use by id. The
page renders exactly as before; `TENNIS_DB.version` stays `0.990`.

---

## 1. The links

Every hybrid side gained a `stringId` next to its text, as gut pairings
already had. The text stays as it was and is still what the page shows. 19 of
the 20 sides are linked. The links come from a table the owner approved, not
from name matching:

- 15 sides name a string exactly (K-Pop, K-Pop Spin, Dreddy, Stevie, 101 and
  What The Hybrid in full, plus the mains of O-Snap, Wasabi Pro and
  Snapaholic).
- **"O-Toro Snap TF"** (O-Snap and Snapaholic crosses) →
  `toroline-o-toro-snap-tour-flex`. Both hybrids' notes say "Snap Tour Flex",
  and the side's "Round · Med-Firm" matches Tour Flex, not O-Toro Snap
  (Medium). Matching on the start of the name would have linked O-Toro Snap.
- **Cole:** "O-Toro Tour 1.23 Mint" → `toroline-o-toro-tour` and "O-Toro 1.23
  Green" → `toroline-o-toro`; the gauge and colour are part of the name.
- **"Wasabi X"** (Wasabi Pro crosses) stays unlinked (`null`). It is described
  as round and slick, while Wasabi is square, and there's no record for it.

`scripts/link-hybrid-sides.ts` (one-off) holds the table, checks each side's
text before linking, and asserts 20 sides with 19 links.

## 2. Validation

- New rule `hybrid-string-refs`: a link names a single string in the data,
  not a hybrid or an unknown id.
- The schema requires `stringId` on every side (a string id or `null`).

## Declared differences from v0.990 (added in v0.996)

None. The parity suite passed unchanged.

---

## Data corrections

None. The links add information; no text changed.

## Flags left open

Unchanged since v0.989 (listed under v0.991).

## Verification

`npm run check` passes: 289 Vitest tests (286 in v0.995), 59 Playwright tests.

- **New tests, 3:** a link to an unknown id, a link to a hybrid, and a side
  without its `stringId`.
- **Against v0.990:** with the links removed, the data still equals v0.990's
  value for value.
- **Parity:** all 15 pixel views at both viewports and all 24 DOM scenarios
  pass unchanged.

## File size

| | v0.995 | v0.996 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 448,794 | 450,022 | +1.2 KB |
| gzip | 102,605 | 102,549 | −56 bytes |

## Still open

Unchanged from v0.995, plus:

- **Wasabi X** is the crosses string of the Wasabi Pro hybrid, but the data
  has no record for it, so that side can't be linked. Adding it would be new
  content: a string record and a note for each racquet.

Next in Phase 2 step 2: the racquet fields (D4).

---

# v0.995 — Pairings and numeric tensions

**Date:** 2026-11-06
**Base:** v0.994 (data schemas)
**Status:** model release, Phase 2 step 2, first move (`docs/phase-2-data-model.md`,
D6 and D7). The data is stored differently; the page renders exactly as before.
No content changes; `TENNIS_DB.version` stays `0.990`.

---

## 1. Pairings

How each string and hybrid is strung in each racquet moved out of the item
into `data/pairings.json`: 246 records (72 strings and 10 hybrids, 3 racquets
each) of `{ itemId, itemKind, racquetId, tension, note }`. Strings and
hybrids no longer carry `perRacquet`. A fourth racquet is now a racquet
record plus its pairings.

Gut pairings stay whole records: four combinations appear in more than one
racquet, but their feel and bars differ every time, so each is already a
racquet-specific pairing. `data/gutHybrids.json` went from a map keyed by
racquet to a flat list of 21, each with a `racquetId` after its `id`. This
adjusts D7 as written, which had them join the pairings list.

The views read pairings through one lookup, `src/core/pairings.ts`: the
tables, compare, search and the gut strip.

## 2. Tensions as numbers

| Kind | Count | Was | Now |
|---|---:|---|---|
| range | 212 | `22–24` | `{ kind: "range", minKg: 22, maxKg: 24 }` |
| max | 2 | `max 16` | `{ kind: "max", maxKg: 16 }` |
| prestretch | 2 | `25 (5% PS)` | `{ kind: "prestretch", kg: 25, prestretchPct: 5 }` |
| split | 51 | `23/24` | `{ kind: "split", mainsKg: 23, crossesKg: 24 }` |

Strings take a range, a maximum or a prestretch; hybrids and gut pairings
take a split. The schemas enforce both, with every value between 5 and 40 kg.
`tensionLabel()` prints them as before.

## 3. The migration

`scripts/migrate-pairings.ts`, a one-off kept for provenance. It ran on a
sample batch first (one of each tension kind, a hybrid and a gut pairing),
shown before the full run. Before writing, it asserts:

- 216 string, 30 hybrid and 21 gut pairings;
- tension kinds 212 / 2 / 2 / 51, with split for hybrids and gut only;
- every tension prints back to exactly its original text;
- all 246 notes carried over unchanged and in order.

`scripts/extract-legacy.ts` writes the v0.990 shapes, so running it again
would undo this; its `npm run extract` shortcut is removed.

## 4. Validation

- `pairings-complete` replaces `per-racquet-keys`: every string and hybrid
  has exactly one pairing per racquet.
- New: `pairing-refs` (a pairing names a real item of its kind, and a real
  racquet) and `tension-range` (a range doesn't run backwards).
- `gut-racquets` now checks each gut pairing's `racquetId`.
- Schema issues on a pairing name it by item and racquet, e.g.
  `data: pairings.toroline-k-pop/regna.tension`.

## Declared differences from v0.990 (added in v0.995)

None. The parity suite passed unchanged.

---

## Data corrections

None.

## Flags left open

Unchanged since v0.989 (listed under v0.991).

## Verification

`npm run check` passes: 286 Vitest tests (278 in v0.994), 59 Playwright tests.

- **Against v0.990:** the data, converted back to the v0.990 shape with the
  app's own `tensionLabel`, equals the blob embedded in v0.990: every key and
  value, arrays in order, and the same length when serialised. Until v0.994
  this was a byte-for-byte comparison. It can't be now: in 18 of the 82 strings
  and hybrids (all 12 Luxilon and all 6 Tourna), v0.990 put `perRacquet` in
  the middle of the record, and key order carries no meaning in JSON.
- **Parity:** all 15 pixel views at both viewports and all 24 DOM scenarios
  pass with no new declared difference.
- **New tests, 8:** two pairing gaps (a missing and a duplicated pairing), two
  bad pairing references, a backwards range, three tensions the schema
  rejects (the wrong kind for a hybrid, text instead of numbers, 60 kg), and the
  length check above. One mutation test was retired with `per-racquet-keys`.

## File size

| | v0.994 | v0.995 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 425,033 | 448,794 | +23.8 KB (+5.6%) |
| gzip | 100,771 | 102,605 | +1.8 KB (+1.8%) |

Explicit pairing records repeat their key names 246 times, which compresses
well. On disk, `data/` grew from 246 KB to 275 KB (pretty-printed).

## Still open

Unchanged from v0.994. Next in Phase 2 step 2: linking hybrid mains and
crosses to strings by id (D7), then the racquet fields (D4).

---

# v0.994 — Data schemas

**Date:** 2026-11-04
**Base:** v0.993 (rename)
**Status:** model release, Phase 2 step 1 (`docs/phase-2-data-model.md`, D9 and
D10). Every collection and the UI copy now have a schema. No data, content or
behaviour changes; `TENNIS_DB.version` stays `0.990`.

---

## 1. Schemas

`src/core/schema.ts` has a Zod schema per collection (racquets, brands,
strings, hybrids, grips, gut strings, gut pairings) plus the UI copy,
describing the data exactly as stored today. They own its shape:

- every field, required or optional, with no unknown keys allowed;
- formats: kebab-case ids, hex colours, whole-number bar widths 0–100, the
  "100 sq in" and "16×19" forms, the data version;
- the vocabularies: the shape and feel tokens the filter chips match, the six
  tag colours, the three grip types, the two gut configurations.

The TypeScript types are now inferred from the schemas instead of written by
hand. The imports are type-only, so the app bundle doesn't carry the schemas.

## 2. What the schemas found

On their first run they caught two places where the hand-written types had
been wrong about the data. The data was right; the types now say so:

| Field | The old type said | The data has |
|---|---|---|
| `gutProtection` on a gut pairing | always a bar | `null` in all 12 gut-crosses pairings (the strip shows a dash) |
| `gauge` on each side of a hybrid | non-empty | empty for Toroline Cole, whose gauges are part of the string names |

## 3. Validation

`npm run validate` (and every build) runs the schemas first. If the shape is
wrong, it reports only that, with the record's id in the location, e.g.
`data: strings.toroline-caviar.feelAttr`. The content and cross-record rules
in `validate.ts` run on well-formed data, as before.

The schemas took over four checks: the `feel-tokens` and `shape-tokens`
rules, and the `topPick` key and `"square-textured"` parts of `retired`
(the "Connected" check stays). The other rules stay in `validate.ts`, not as
schema refinements: JSON Schema can't carry code, and these are checks on this
repo's content (neutral text, a note per racquet, references, CSS coverage)
rather than facts about the data's shape.

## 4. JSON Schema export

`npm run schemas` writes `schemas/tennisdb.schema.json`, `copy.schema.json`
and `stringing-log.schema.json` (draft 2020-12), for a future native app. The
named parts (TennisDb, Racquet, Brand, String, Hybrid, Grip, GutString,
GutPairing, Bar, FeelTag, PerRacquet) become definitions. Every constraint
above is plain JSON Schema (types, patterns, enums), so it carries over. The
files are generated and left out of Prettier.

---

## Data corrections

None. The two findings above corrected the types, not the data.

## Flags left open

Unchanged since v0.989 (listed under v0.991).

## Verification

`npm run check` passes: 278 Vitest tests (261 in v0.993), 59 Playwright tests.

- **Schema mutations, 14:** a feel or shape token no chip matches,
  "square-textured", a `topPick` key, an unknown key on a grip, a missing
  field, a bar width over 100 or written as text, a colour that isn't hex, an
  id that isn't kebab-case, an unknown grip type, tag colour or gut
  configuration, and copy without the gut intro. Each is reported as a schema
  issue at the right record, and nothing else runs.
- **Export, 7:** each `schemas/` file matches a fresh export; a standard JSON
  Schema validator (Ajv 8, a new dev dependency) accepts the data, the copy
  and a log backup, and rejects a bad feel token, an unknown key and an
  uppercase id.
- The four mutation tests for the retired rules became schema tests.

## File size

| | v0.993 | v0.994 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 424,956 | 425,033 | +77 bytes |
| gzip | 100,738 | 100,771 | +33 bytes |

## Still open

Unchanged from v0.993. Next in Phase 2 (D10 step 2): the moves that render
identically, starting with tension and pairings.

---

# v0.993 — Renamed to Strung

**Date:** 2026-10-27
**Base:** v0.992 (bug-fix release)
**Status:** name and icon release — the app is called Strung, with a new icon.
No data, content or behaviour changes; `TENNIS_DB.version` stays `0.990`.

---

## 1. The name

| Where | Was | Now |
|---|---|---|
| iOS home screen (`CFBundleDisplayName`, Capacitor `appName`) | EquipDB | Strung |
| Web app manifest (`name` / `short_name`) | Tennis equipment database / EquipDB | Strung / Strung |
| Home-screen name Safari suggests (`apple-mobile-web-app-title`, new) | the page title | Strung |
| Browser tab (`<title>`) | Tennis equipment database — Selim S. | Strung — Selim S. |
| Topbar wordmark (desktop; hidden on phones, as before) | EQUIP + a dimmed DB, in Space Mono | "strung" in heavy DM Sans with a blue line under it, like the icon |
| Log backup file | `tennisdb-log-YYYY-MM-DD.json` | `strung-log-YYYY-MM-DD.json` |

Unchanged on purpose: the iOS app id (`com.selimsaukkomaa.tennisdb`), the
address (`/tennisdb/`) and the repository. Installed copies, the iOS app and
the home-screen web app, update in place and keep their stringing log. Import
still accepts backups under the old file name.

## 2. The icon

"strung" in heavy DM Sans (the app's own body font) with a line under it, like
a string, white on electric blue (`#1f4fff`). It replaces the Space Mono
"EQUIP / DB" wordmark on near-black. One design at every size: the PWA icons
(192, 512, maskable 512 with the word inside the safe circle), the apple-touch
icon, the favicon and the iOS app icon. The launch screen stays plain
`#f0efeb`. `npm run icons` regenerates them; the alternatives it was picked
from (optic yellow, coral, pink) stay in its preview mode.

The topbar wordmark follows the icon: "strung" in DM Sans at weight 800 with a
2 px `#1f4fff` line under it. The v0.990 font declarations stop at weight 700,
so one more `@font-face` maps 800 to the same bundled variable file. The
wordmark stays hidden on phones.

## Declared differences from v0.990 (added in v0.993)

| Difference | Visible? | Legacy patch |
|---|---|---|
| Topbar wordmark reads "strung" in heavy DM Sans with a blue line | yes, on desktop | D: the wordmark's text and style, and the weight-800 font, as in the app |

The title, manifest and icons are not part of the page the parity suite
compares.

## Data corrections

None.

## Flags left open

Unchanged since v0.989 (listed under v0.991).

## Verification

`npm run check` passes: 261 Vitest tests, 59 Playwright tests (57 in v0.992).

- **New view:** a close-up of the top bar at both viewports. At full-page size
  the wordmark is too few pixels for the 0.1% threshold; the close-up fails
  without patch D (2.7% of pixels differ on desktop). On phones the wordmark is
  hidden, so that viewport passes either way.
- Without patch D the DOM comparison fails too (checked on the first scenario;
  every scenario includes the top bar).
- The patch loads the weight-800 face itself and waits for it, since the
  harness waits for fonts before patching. The browser suite then passed 177 of
  177 runs under load.

## Still open

Unchanged from v0.992, plus (nothing changed):

- **"Strung" is also a label inside the app:** the context line reads
  "STRUNG Caviar @ 23 kg" for the string currently in a racquet.
- **`.topbar-mark-dim`** in the v0.990 stylesheet is now a dead rule.

---

# v0.992 — Three v0.990 bugs fixed

**Date:** 2026-10-27
**Base:** v0.991 (repository port)
**Status:** bug-fix release — the three v0.990 bugs v0.991 kept for parity
are fixed. No data or content changes; `TENNIS_DB.version` stays `0.990`.
**Cutover:** the first release live on GitHub Pages from this repository,
deployed by GitHub Actions from `main` on 2026-10-27; it replaces v0.990.

---

## 1. Grip filters cover every brand (bug A)

Under any grip filter, v0.990 force-showed only the Kimony and Yonex sections,
and Tourna had no filter header. Tourna's matches stayed hidden unless the
Tourna tab was the one selected, yet the status counted them as shown: with
Dry on, "9 of 35 grips" listed six.

- Every grip brand's section is shown under a filter, each with its header.
  A brand with no match is hidden along with its header, as before.
- Tourna's header uses `#1e40af`, Tourna's colour on light backgrounds
  everywhere else in the app (compare, log, gut, search).
- A new validator rule, `grip-header-css`, requires a header colour for every
  grip brand, so a new brand can't repeat this.

## 2. One string filter state for every racquet (bug B)

v0.990 kept one set of active chips for all racquets but filtered only the
racquet on screen. Filter on Regna, switch to Percept and clear: back on Regna
the hex-only rows, the "— showing all" badge and the all-brands view were
still there, with no chip active.

- Every filter pass now covers every racquet, so they are filtered and cleared
  together. The status still counts the racquet on screen.
- Unchanged: an active filter still follows you when you switch racquet, as in
  v0.990.

## 3. The search clear button shows

The palette's ✕ was hidden by its CSS (`display: none`), and its script only
ever reset the inline style, so it never appeared. Chrome and Safari drew their
own blue ✕ inside the field instead; Firefox drew none.

- The palette's ✕ now shows inside the field's right edge while the field has
  text, in the palette's grey with its existing hover state. Clicking it
  empties the field and closes the results, as v0.990's code intended. It is
  a real button, so Tab reaches it.
- The browser's own ✕ is hidden, so there is one in every browser.
- The hint ("Esc to close · ↑↓ to navigate") doesn't move.

## Declared differences from v0.990 (added in v0.992)

The parity suite now patches each fix into the legacy page before comparing
(`tests/visual/legacy-fixes.ts`), so the rest of every view and DOM scenario
is still compared in full. Bugs A and B are patched through legacy's own
filter functions; the CSS repeats the app's rules.

| Difference | Visible? | Legacy patch |
|---|---|---|
| Tourna shown under grip filters, with a `#gfh-tourna` header | yes, under a grip filter | `getGripBrandSections` returns all three sections; header and colour added |
| Every racquet filtered and cleared together | yes, after switching racquet | `applyFilters` runs legacy's own pass for each racquet, the active one last |
| Palette ✕ shown while the field has text; browser ✕ hidden | yes, in the palette | the class toggle and CSS; legacy's inline `display` removed |

---

## Data corrections

None.

## Flags left open

Unchanged since v0.989 (listed under v0.991).

---

## Verification

`npm run check` passes locally and in CI.

The new close-up first failed intermittently in CI (2 of 3 runs): both pages
focus the palette's field and select its text 10 ms after opening, and under
load the test sometimes typed first, so the selection appeared on one page
and not the other, or swallowed the first keys ("caviar" became "viar"). It
reproduced locally under load (23 of 40 runs). Typing into the palette's field
now waits for that focus (`typeInto` in `tests/visual/dom.ts`); since then
the search tests passed 325 of 325 runs under the same load, and the full
browser suite 171 of 171. CI failures now show as public annotations
(Playwright's `github` reporter), so they can be read without signing in.

**iOS Simulator** (iPhone 18 Pro): the palette's ✕ is the only one in the
field, shows with text, and a tap empties the field and closes the results.
The log entry saved under v0.991 survived installing v0.992 over it.

**Vitest: 261 tests** (248 in v0.991).

- **Fixes, 12 new** (`tests/smoke/fixes-v0992.test.ts`, jsdom): A (5),
  B (3), search clear button (4). They state the fixed behaviour without
  reference to legacy. Run against v0.991's code, 8 fail; the other 4 guard
  behaviour that already worked.
- **Validator, 1 new:** a mutation test for `grip-header-css`.

**Playwright: 57 tests** (55 in v0.991; 27 skipped by design, as before).

- **New view:** the search field with text and the ✕ hovered, as a close-up
  at both viewports. At full-page size the ✕ is fewer pixels than the 0.1%
  threshold, so only a close-up can see it.
- **Each patch checked** by running the suite without it: without A, all 24
  DOM scenarios and the Dry view fail (the Tourna header is in every page);
  without B, the three filter scenarios that use it fail; without C, the
  search scenarios and the close-up fail.
- The two DOM scenarios named after the bugs are renamed after the fixes.

## File size

| | v0.991 | v0.992 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 423,044 | 424,103 | +1.1 KB |
| gzip | 100,020 | 100,374 | +0.4 KB |

## Still open

Unchanged from v0.991, plus one observation (nothing changed):

- **The palette hint on phones** ("Esc to close · ↑↓ to navigate") is wider
  than the field leaves room for and is cut off at the right edge. Its
  keyboard hints mean little on a touch screen.

---

# v0.991 — Repository port

**Date:** 2026-10-27
**Base:** v0.990 (polish release)
**Status:** platform release — the single HTML file becomes a repository that
builds a PWA on GitHub Pages and an iOS app. Same behaviour, same look, same
data. No note, tag, chip, bar or label changed; `TENNIS_DB.version` stays
`0.990`.

---

## 1. From one file to a repository

| v0.990 (one file) | v0.991 |
|---|---|
| `TENNIS_DB`, a 188 KB JSON blob in a script tag | `data/`, one JSON file per collection, UTF-8, key order kept. Reassembled, it equals the v0.990 blob exactly (tested). |
| Copy in markup and JS: 5 brand footers (with PT630 overrides for Toroline and Solinco), the Toroline hybrid card, 3 grip About boxes, the gut intro, legends | `content/copy.json`, verbatim |
| ~2,600 lines of CSS layered by version | `src/styles/`, split into 8 files verbatim and imported in the same cascade order; v0.991 rules in `additions.css` |
| 7 inline scripts talking through window globals, with v0.97 and ux988 wrapper chains | TypeScript modules: `src/core` (data, filters, search, log; no DOM) and `src/ui` (rendering, events). The wrappers became direct calls. |
| The three racquets hard-coded in about nine places (three `showBrand` variants, four `getActiveRacquet` copies probing `style.display`, per-racquet ID prefixes) | One shell generated from `racquets.json` × brands, one `showBrand(racquet, brand)`, and a state module. A fourth racquet needs only data. |
| `build_990.py` invariants, checked when the file was built | `src/core/validate.ts`, run by every dev and production build, in CI and by `npm run validate` |
| `smoke_v990.js` | Vitest suite (see Verification) |
| Google Fonts | the same woff2 files, self-hosted |

The context line now re-renders when the log changes, instead of on every
click anywhere in the page.

## 2. Stringing log v2

The log is rebuilt behind a storage interface, so the web and iOS store it
differently but behave the same.

| | v0.990 (v1) | v0.991 (v2) |
|---|---|---|
| Storage key | `tennis_log_v1` | `tennis_log_v2` (localStorage on the web, Capacitor Preferences on iOS) |
| Entry id | timestamp plus a random suffix | UUID |
| Tension | free text, shown with " kg" appended | numbers: `{ mainsKg, crossesKg }` |
| Pin | flag on the entry | `pins: { racquet: entryId }` |
| Delete / Clear all | removes the entry | marks it deleted (`deletedAt`), so imports and a future sync can't bring it back |
| Timestamps | none | `createdAt`, `updatedAt` |

- **Tension input** keeps its text field and accepts `24`, `23/24`, `23.5`,
  `24 kg` and a decimal comma, between 5 and 40 kg. Unparseable input is
  marked in red and blocks saving. The context line reads `@ 23/24 kg`; v0.990
  showed `@ 24 kg kg` when the field already said kg.
- **Backups:** Export and Import links in the log panel footer.
  - Export writes `tennisdb-log-YYYY-MM-DD.json`: a download on the web, the
    share sheet (Files, AirDrop, Mail) on iOS.
  - Import validates the file, merges by entry id (the newer `updatedAt` wins,
    deletions are respected, the local pin wins) and reports how many entries
    were added and updated.
- A stored log that fails validation is moved to a backup key rather than
  overwritten.
- **No v1 migration**, as decided. The log starts empty; a v0.990 log stays in
  the browser under `tennis_log_v1`, untouched and unread.

## 3. PWA, iOS and deploy

- **PWA:** manifest ("Tennis equipment database", short name EquipDB,
  standalone, `#f0efeb`), a dark wordmark icon (192, 512, maskable,
  apple-touch) and a service worker that precaches the whole app, fonts and
  data included (29 files, 654 KiB). It works offline and updates itself on
  the next visit.
- **iOS:** Capacitor 8 app "EquipDB" (`com.selimsaukkomaa.tennisdb`, iOS 15+),
  wrapping the same build. The log lives in Preferences (UserDefaults) and
  exports through the share sheet. A strip in the page colour sits behind the
  status bar so the page doesn't show under the clock; the launch screen is
  plain `#f0efeb`. The service worker is web-only.
- **Deploy:** a GitHub Actions workflow runs every check on each push and pull
  request and builds the `/tennisdb/` site each time. It deploys only from
  `main`. Cutover (merge, then switch the Pages source to GitHub Actions) has
  not happened: the live site still serves v0.990.

## 4. Declared differences from v0.990

Everything else renders identically (see Verification). Each difference below
is masked or erased in the parity tests, with the reason in the test.

| Difference | Visible? | In the tests |
|---|---|---|
| Version tag reads v0.991 (×3); the data stays 0.990 | yes | masked; erased from DOM snapshots |
| Export / Import links in the log footer; the footer shows on an empty log too | yes | `.log-backup` masked; erased from DOM snapshots |
| Unparseable tension marked in red and not saved | yes, on error | unit and smoke tests |
| Context line no longer doubles "kg" | yes, when tension was typed with kg | unit tests |
| Log entry ids are UUIDs | no | `data-entry-id` / `data-form-id` normalised |
| Deletes are soft (tombstones) | no | log core tests |
| Brand-section, switcher and filter-header ids follow one scheme, `<racquet>-<brand>-…` (v0.990: no prefix, `p-`, `h-`); nothing styles or reads them | no | ids dropped from DOM snapshots |
| Inline `onclick` handlers replaced by `data-nav-*` hooks | no | dropped from DOM snapshots |
| `data-render-section` (on three Luxilon sections, read by nothing) dropped | no | dropped from DOM snapshots |
| Fonts served from the app instead of Google | no | both sides load the same files |
| Favicon, apple-touch icon, theme colour and manifest in `<head>` | browser tab and home screen | n/a |
| Status-bar strip | iOS app only | n/a |

---

## Data corrections

None. Every validator passes on the v0.990 data as shipped.

## Flags left open (unchanged since v0.989)

- **Poly Tour Pro** — 1.05 kg/mm, above Strike's 0.92, while every source
  describes Pro as the softer string. Flagged in the Regna note.
- **Eco Power** — 1.00 kg/mm sits nearer standard ALU Power than ALU Power
  Soft, where Luxilon positions it. Flagged.
- **No lab stiffness:** Cash, Vamos and Poly Tour Force (bands inferred, stated
  in-note).
- **Mach-10** — the "slightly muted" summary is inferred from stiffness.
- **Fonseca** — attributed to Poly Tour Force only; not independently
  verified.

---

## Verification

`npm run check` passes, locally and in CI (run on `a7dac7f`).

**Vitest: 248 tests.**

- **Smoke port, 105 checks:** `smoke_v990.js`'s 106 less the 3 v0.989
  regression checks, plus the search-index check v0.990 always skipped
  (`GLOBAL_SEARCH_API` was never defined), plus a guard that the tag-variant
  scan finds all six variants. 84 run against the app in jsdom; 21 scan a
  fresh production build (dead-code needles, no "Connected", CSS for every tag
  variant).
- **Data, 70:** the round trip to the v0.990 blob (33), the CSS split against
  v0.990's stylesheet (1), and the validators (36): the data passes, the file
  checks pass, every rule has a mutation test that breaks it, and a fourth
  racquet without notes is reported 82 times.
- **Unit, 73:** fourth racquet (14: topbar button, container, brand sections,
  tables, gut strip, log strip, compare tab, search entries), filters (9),
  compare (4), gut (3), search (8), log core (32: schema, tension parser,
  model, merge, store), DOM snapshot normaliser (3).

**Playwright: 55 tests** (27 more are skipped by design: each is desktop-only
or phone-only).

- **Pixel parity, 28:** 13 views at 1440×900 and 390×844, legacy and v0.991
  side by side in the same browser, at most 0.1% of pixels differing, plus a
  check that the harness catches a difference. Views: default, Percept, Pro
  Tour 630, Grips, gut strip expanded (page and element), filters with Hex,
  grip filters with Dry, compare open (2 strings + 1 hybrid) and its Percept
  tab, log with two entries and a pin, search on "caviar", search results for
  "gut".
- **DOM parity, 24:** live DOM snapshots compared node for node across
  navigation, sorting, filters (bugs A and B included), compare, gut, search
  and log scenarios.
- **Backups, 2:** export → clear → import restores the log; the footer on an
  empty log stays inside the panel.
- **Offline, 1:** with the network off, a reload renders all 281 rows in the
  right fonts and racquet switching works.

**iOS Simulator** (iPhone 18 Pro, iOS 27.1): strings and grips views, racquet
switching, safe areas, fonts from the bundle; a log entry saved in
Preferences survived quitting and reinstalling; Export opens the share sheet.
Import was not run on iOS.

## File size

v0.990 was one file; v0.991 is a page, a script and a stylesheet (bytes):

| | v0.990 | v0.991 | Δ |
|---|---:|---:|---|
| Page (HTML + JS + CSS) | 411,239 | 423,044 | +11.8 KB (+2.9%) |
| gzip | 79,811 | 100,020 | +20.2 KB (+25%) |
| Fonts | from Google | 184,224 (10 woff2) | self-hosted |

The data is the same 187 KB. Most of the gzip growth is Zod (~25 KB), which
validates the log on load and import; Capacitor's core adds ~3 KB. The CSS is
not minified: the minifier drops the unprefixed `backdrop-filter`, which
removes the blur in Chromium. The whole site, with icons and the service
worker, is 736 KB.

---

## Scheduled for v0.992: v0.990 bugs kept for parity

These reproduce exactly in v0.991 so the parity tests could hold. Each fix
will get a behaviour test, and the affected views become declared
differences.

- **A. Grip filters skip Tourna.** Only Kimony and Yonex are shown under a
  grip filter, and Tourna has no filter header. Tourna matches stay hidden
  unless the Tourna tab is active, yet count as shown.
- **B. Stale filters on the racquet switched away from.** Filtering touches
  only the active racquet: filter on Regna, switch to Percept, clear, and
  Regna keeps its hidden rows when you switch back.
- **Search clear button never shows.** The ✕ in the palette's search field
  is never made visible.

## Still open

Carried from v0.990:

- **Feel taxonomy:** a Medium band, a damping axis (Transmitting / Damped),
  possibly a Bite / Snapback chip, and an audit of what Crisp means under the
  neutral model.
- **Poly Tour Pro and Eco Power stiffness conflicts:** still flagged, not
  resolved.
- **Stiffness labels vs numbers are not consistent across brands.** O-Toro
  0.95 is Med-Soft, Toro Toro 0.95 is Medium, Sync 0.85–0.95 is Med-Firm. A
  threshold rule is proposed in the Phase 2 sketch (not applied); it would
  move 32 labels and 8 Firm/Soft chips.
- **Grip Thin chip:** Tourna Original (0.45 mm) isn't tagged thin while Dry
  Super Grap (0.45 mm) is.

New observations, nothing changed:

- **Grip tags are not one label, one colour.** Tacky, Firm and Classic appear
  in both the firm and crisp variants; Dry in both round and crisp. v0.990
  normalised strings and hybrids only.
- **15 notes with ranking-style phrasing**, for a future content pass:
  - O-Toro Tour / PT630, Vanquish Multi / PT630, Tour Super 850 Multi /
    PT630, Quasi-Gut Armor / PT630: "the most flexible frame here"
  - Caviar / Regna, Confidential / Regna: tension maintenance "is the
    standout"
  - Poly Tour Strike / Regna, 4G / Regna, Vivo / PT630, gh-regna-6: "best
    tension maintenance / hold / stability" in the database
  - Tour Bite / Regna: "the most tunable string here"
  - TB Diamond Rough / Regna: "the most surface grip in the Solinco line"
  - Cash / PT630: "shows best"; Wasabi / Percept: "do their best work"
  - Sync / Regna: TennCom's "best round poly in the world" (attributed)
- **Grip text with verdict-like phrasing:** Hi-Soft EX "The default choice
  for maximum grip security and control"; Last Dry "Outstanding durability";
  Expert Techni Leather "Superior bevel feel"; Synthetic Pro "Most players
  already get this from their racquet". Wet Super Grap's "one of the world's
  best-selling grips" is a sales fact and probably fine.
- **"Notes for Your Setup"** table header is second person.
- **CSS quirks:** Tourna's later grip subheadings sit 32px below the table
  above, where other brands use 20px; `.active-tourna` is defined twice; dead
  rules `.percept-placeholder`, `.subtitle`, `.racquet-label`, `.brand-label`,
  `.category-label`, `.grip-towel`.
- **Phone grip cards:** the model runs straight into its specs
  ("KGT1010.33mm").
- **iOS:** text inputs under 16px zoom the page on focus; the log's date
  input is slightly wider than the panel; tapping the status bar to scroll to
  the top can't be checked in the Simulator and needs a device.
