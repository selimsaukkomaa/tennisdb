# Strung

Strung (this repo is `tennisdb`) is a tennis equipment database: how strings, hybrids, gut
pairings and grips play in twenty rackets, so a racket + string combination can be judged
without searching around. The racket + string choice is the centre of the app. It ships as a
PWA on GitHub Pages (`https://selimsaukkomaa.github.io/tennisdb/`) and as an iOS app
(Capacitor). It was called EquipDB until v0.993, and was a personal tool with a stringing log
until v1.6; the owner removed the log in v1.7 (it may come back).

v0.991 was a parity port of the single-file v0.990 app in `legacy/`: same behaviour, same
look, same data. v0.992 fixed three v0.990 bugs; v0.993 renamed the app. v0.999 was the last
number of that scheme; v1.0 came next. Release history is in `CHANGELOG.md`;
v0.989 and v0.990 are in `legacy/`.

## Conventions

These are the owner's rules. Follow them exactly.

### Content (notes)

- A note describes how a string behaves in a given frame, in this order:
  1. what its construction and stiffness do;
  2. interaction with the frame: its profile (construction, damping, the trait words; since
     v1.12), RA, pattern and head size;
  3. what to expect: feedback, dwell, launch, spin mechanism, tension hold;
  4. tension band and gauge lever;
  5. typical deployment: full bed, mains or crosses.
- About 50 words. No second person, no verdicts, no ranking, no stroke-specific ranking.
- Each racket's notes are written around its own profile, so the same string reads differently
  from racket to racket; a new frame's notes don't start from another frame's wording (the
  owner's request, 2026-12-09: v1.30 retuned the sixteen newer frames' 1,424 notes this way,
  keeping each string's first sentence, band, gauges and deployment word for word).
- No praise and no prices, as in the grip and feel texts below (the owner's call, v1.22).
- Never change note content without asking. For any content rewrite, show a sample batch of
  about five first.
- "Racket", never "racquet", in anything the app shows: UI words, notes, copy (the owner's
  call, v1.8; the `racket` rule and a smoke test hold it). Code names keep the old spelling
  (`racquets.json`, `racquetId`, `data-racquet`): nobody reads them. So do the frame sources'
  web addresses, which are never shown (the rule skips `url` fields, the owner's call, v1.12).

### Content (grip texts and copy)

The grip texts (summary, feel line, notes), the grip About boxes, the Natural gut intro and the
gut string cards follow the same rules (the owner's call, v1.20): no praise, popularity or
reputation, no players or pros, no rankings the app can't back, no dated words or prices; the
gut cards' price field stays. Comparisons within the app stay where the rating bars back them.
The string and hybrid feel texts (summary and feel line) follow them too (the owner's call,
v1.21); who a string is aimed at stays, and so do comparisons its stiffness or ratings back.
Since v1.23 the `praise-price` rule holds these words out of every shown text in `data/` and
`content/` (`PRAISE_PRICE_LANGUAGE` in `src/core/validate.ts`); a word it misses or catches
wrongly is discussed, like any rule.

### Content (frame profiles)

Each racket has a `profile` in `racquets.json` (since v1.12; `src/core/frame.ts`): edition,
summary (35–70 words), construction, measured specs, seven traits (one word from a fixed list
plus a line) and its sources. The owner's calls, 2026-11-23:

- Published sources only: a trait rests on a hands-on review or on players' reports that agree;
  articles (maker or retailer copy, news, spec listings) give construction and specs only. A
  trait no source supports is left out. The owner's own play is not a source.
- Five hands-on reviews per profile (the owner's call, 2026-12-07; since v1.25), for every
  racket; the validators hold it since v1.26 (`profile-reviews`, the owner's call,
  2026-12-08). A one-reviewer channel with a regular review format counts, as Tennisnerd does.
  Reviews count once per reviewer (publisher and author), so one reviewer's second piece on the
  same frame doesn't.
- Vintage frames (the owner's call, 2026-12-08): a frame released ten or more years ago may
  rest on vintage-racket channels and single players' reviews of the old frame, and keeps the
  reviews that exist where five don't (at least one); the changelog says so. The profile's
  `released` year decides it: the model year, or for a new design on an older frame, that
  frame's year. The Pro Tour 630 (1994) and the Ti.Radical MP (1999) are two.
- The Regna 100 alone of the newer frames may rest on personal blogs and single players' posts
  (no professional review of it exists). No other racket gets that exception.
- The card shows no sources, and no shown text says who said what or quotes a review site's
  score. Where sources disagree, the line gives the reading its word rests on and the changelog
  flags the disagreement.
- Each profile describes that exact frame: the Pro Tour 630 is the 1990s Twaron frame, and its
  texts and notes never mention or compare the 2020 Pro Tour 2.0.
- A new frame's profile is drafted and shown to the owner before its notes are written.

### Content (a new frame's tensions and gut)

The owner's calls, 2026-11-23 (first applied to the Pure Drive 2025, v1.13):

- **Tension rule:** a new frame takes the Regna 100's tension for every string and hybrid,
  shifted by one whole-kg offset per frame: round(23.51 × (D_regna / D_frame − 1) + (RA − 65) / 7),
  where D = (mains + crosses) / √head (sq in) and 23.51 is the Regna's average midpoint. Ranges
  keep their width; splits, prestretch and `max` shift too. It fits the existing frames: Percept
  −1 (82 of 82 exact), Pro Tour 630 −3 (69 of 82 within 0.5 kg).
- **The maker's maximum caps it:** after the shift, nothing goes above the frame's rated
  maximum. A range stops there (24–26 → 24–25 under a 25 kg maximum); a range that would start
  at it becomes the `max` kind ("max 25"); splits and prestretch move down whole, so a hybrid
  keeps its mains/crosses gap (27/25 → 25/23). A `max` item's note says so ("Up to 25 kg, the
  frame's rated maximum").
- **The maker's minimum does not floor it** (the owner's call, 2026-12-01). The maximum guards
  the frame; stringing below the minimum doesn't harm it and is common with polyester, and a
  floor would flatten the spread between strings (on the Clash 100 v3, 73 of 89 items would
  read "min 23"). A tension below the minimum stays as the rule gives it. Its note gives the
  band as it is and doesn't mention the minimum; the changelog counts the items below it, frame
  by frame.
- **Natural gut:** each new frame gets the Regna's seven gut setups, tensions by the same rule
  and cap, and new notes. Their ratings (power, spin, comfort, gut protection) and feel label are
  set for that frame from its profile against the Regna's, never copied.

### Data changes

- Data corrections are never silent. The corrected note carries a one-line parenthetical
  pointing to the old error, and the changelog lists it.
- Unresolved source conflicts are stated as flags in the changelog and kept in the data
  (`stiffness.disputed` for a stiffness figure), not in the note text: the owner's call
  (2026-11-18), a disclaimer is irrelevant to the reader.
- Every bulk transform asserts its expected match count. Run a small sample batch and show it
  before running the full set.
- Data changes go through the validators (`npm run validate`). A rule that a change breaks is
  discussed, not loosened.

### Files and code

- UTF-8 everywhere. Never ASCII-escape `×`, `–` or `·` in data files. In Python, use
  `io.open(..., encoding='utf-8')` and `json.dumps(..., ensure_ascii=False)`.
- Straight ASCII quotes and apostrophes in code and markup, never smart quotes. Prettier turns
  unicode escapes for quote characters into the literal characters, so code that needs a
  curly quote builds it from its code point (`String.fromCharCode`, as in
  `src/ui/filter-panel.ts`).
- Filter visibility uses the `filter-hidden` / `gfilter-hidden` classes, never `style.display`.
- Feel filters use token matching (split on commas), never substring matching.
- Metric units: kg, mm, kg/mm.

### Releases

Each release updates `CHANGELOG.md` in the existing style: scope, data corrections, flags left
open, verification counts, file size and Still open.

## Working agreement

- Commit only when asked. Never push without an explicit go-ahead, and push branches only:
  `main` changes only by the owner's decision.
- Never ask for or accept a GitHub token or password in chat. Git over HTTPS uses a token in
  the macOS Keychain.
- Decisions go to the owner as 2–4 options with a recommendation; wait for the pick.
- Stop after each step with a short summary, plus screenshots when the UI is involved.

## Layout

```
data/              TENNIS_DB, one JSON file per collection (meta, racquets, brandsStrings,
                   strings, hybrids, pairings, grips, gutStrings, gutHybrids). 2-space, UTF-8.
                   pairings.json: how each string and hybrid is strung in each racquet.
content/copy.json  UI copy that lived in v0.990's markup and JS (HTML strings, verbatim)
src/core/          no DOM: data schemas (schema.ts; types.ts infers the types from them), db
                   assembly, chips, filter predicates, compare, gut, search index and scoring,
                   pairings, stiffness, ratings, tags, frame (profile words and helpers),
                   validators
src/ui/            DOM layer: shell, tables, nav, picker (the racket menu, card and compare),
                   prefs (the remembered racket and strings), frame (the card's Frame
                   section), filters, filter panel, compare, gut, search, palette,
                   placeholders (short ones on phones); html`` / raw() escaping helpers
src/platform/      native check (the service worker registers only on the web)
src/styles/        v0.990 CSS split verbatim, imported in cascade order; additions.css last
schemas/          JSON Schema exported from the Zod schemas (generated: npm run schemas)
scripts/           validate-data, export-schemas, make-icons, vendor-fonts; one-offs kept for
                   provenance (extract-legacy, migrate-pairings, link-hybrid-sides,
                   migrate-racquets, migrate-stiffness, migrate-ratings, migrate-specs,
                   derive-stiffness-bands, stiffness-words, derive-stiffness-widths,
                   derive-tag-colours, recheck-stiffness, derive-rating-words,
                   racket-spelling, regna-ra, revise-notes, revise-grips, revise-feel,
                   revise-note-words and revise-percept-notes with their JSON files,
                   backfill-reviews, frame-years, vintage-heads) are not meant to run again
tests/             data/, unit/, smoke/ (Vitest); visual/ (Playwright, with baselines/)
ios/               Capacitor project (SPM)
legacy/            v0.990 HTML, build_990.py, smoke_v990.js, v0.989/v0.990 changelogs (reference)
```

## Commands

```bash
npm run dev          # Vite dev server
npm run check        # everything below, in CI order
npm run validate     # data validators (also run by every vite build)
npm run schemas      # regenerate schemas/ after changing a Zod schema
npm run typecheck
npm run lint
npm test             # Vitest: data, unit, smoke
npm run test:visual  # Playwright: pixel and DOM baselines, offline
npm run build        # dist/ (BASE_PATH=/tennisdb/ for Pages; default '/')
npm run build:ios    # build + cap sync ios; then npm run ios:open or run from Xcode
```

## Architecture rules

- `src/core` has no DOM access; ESLint's `no-restricted-globals` enforces it. Keep data and
  logic there so a native SwiftUI app can reuse the model later.
- `src/ui` renders with the `html` tagged template, which escapes interpolations; `raw()` is
  only for trusted HTML from `content/`. Everything in `data/` is plain text since v1.0 (the
  `plain-text` rule). Events go through delegation on `data-*` hooks.
- Modules talk through `state.ts` (active category, racquet and strings) and its event bus
  (`category`, `racquet`, `page`, `pick`, `filtered`), not window globals.
- One card (`#selector`) sits at the top of the Strings page for every racket. A racket's page
  (`[data-racquet-page]`: its tables and gut view) is built the first time it is shown and
  kept (`page` fires), so code that acts on pages covers the ones built so far, and a page
  built later must pick up the current strings choice, filters and compare ticks.
- Racquets are data-driven. A new frame needs a `racquets.json` entry with its frame profile,
  a pairing (tension and note) in `pairings.json` for every string and hybrid, and optionally
  gut pairings; `tests/unit/ten-rackets.test.ts` proves the UI follows for the data's rackets
  (ten since v1.18, twelve since v1.24, fourteen since v1.26, sixteen since v1.27, eighteen since
  v1.28, nineteen since v1.29, twenty since v1.30; its fixture leaves out the Clash 100 v3's gut
  setups, so one racket still has none).
  The menu orders brands A–Z, then models A–Z with numbers by value, so the Pure Aero 98 2026
  comes before the Pure Aero 2026 (`racquetGroups`); the first in `racquets.json` is where a
  first visit opens. Brand colours are per brand in CSS and need nothing. Views read pairings
  through `src/core/pairings.ts`, never directly.
- String brands are data-driven too. A new one needs a `brandsStrings.json` entry (name and
  accent), its strings with a pairing in every racket, and its colour in the five rules each
  string brand has (the active tab, the compare chip and column head, the gut view's pill, the
  highlighted search result), in `additions.css` since v0.990's stylesheet stays as it was
  (Gosen, v1.31). Its tab and search entries follow from the data; a footer and a hybrid card are
  optional.

## Visual baselines

Until v1.6 every view was compared with the v0.990 page; that comparison was retired with the
redesign in v1.7. The app is now checked against its own approved baselines
(`tests/visual/baselines`):

- pixel baselines (`tests/visual/views.spec.ts`): 35 views at 1440×900 and 390×844, the first
  screen or a close-up, threshold 0.1, at most 0.1% of pixels differing. Made on macOS and run
  only there: CI runs Linux, which renders text differently. Run `npm run check` on the Mac
  before every release.
- DOM baselines (`tests/visual/dom.spec.ts`): 60 scenarios, the rendered DOM normalised to
  text (`tests/visual/dom.ts`; elements that don't render are left out). Run everywhere, CI
  included. Steps click, type, pick an option, press a key or reload (which keeps what the page
  stored); each test starts with empty storage.
- a visible change is shown to the owner with screenshots first; once approved, the baselines
  are updated on purpose (`npx playwright test --update-snapshots`) in the same commit, and the
  changelog says so.

A close-up (`element`, `hover`) makes a small change more than 0.1% of the screenshot. A colour
change must also exceed the per-pixel threshold: the pale amber and red tags (`.tag-crisp`,
`.tag-firm`) are within 0.1 of each other, so only the DOM baselines tell them apart.
`--update-snapshots` rewrites only the views that fail, so an approved change under 0.1% stays
out of its baseline (v1.9's palette hint, 277 pixels of the phone palette view): after it, run
`--update-snapshots=all` and restore the views whose new image differs from the old only below
the per-pixel threshold (anti-aliasing), so they don't churn. After each
click the view tests pause 150 ms: panels focus their fields 10 ms after opening, and a later
click must not race that timer. After a pick from the racket menu the pointer rests where the
option was, so a view can show a hover there; a racket added to the menu moves the options and
can change it (v1.24: the Pure Aero 2026 phone view, the Grapplesnake chip; v1.26: three
Babolat phone views; v1.27: the Pro Tour 630 and Pure Drive 2025 phone views; v1.28: the Boom MP
2026, Pro Tour 630 and Radical MP 2025 phone views; v1.29: none; v1.30: the Radical MP 2025,
Speed MP 2026 and Ti.Radical MP phone views). A string brand added to the strings row moves its
buttons and can change it too (v1.31, Gosen: none).

Fonts are vendored in `src/assets/fonts`, and the tests block every request that isn't local.
They also pin `navigator.platform` to a Mac (`tests/visual/support.ts`): the palette's shortcut
hint reads "⌘K" there and "Ctrl K" elsewhere, and the DOM baselines must read the same on CI.

The data is still compared with v0.990's (`tests/data/legacy-roundtrip.test.ts`): converted back
to the v0.990 shape, with every declared data change applied to the v0.990 blob
(`tests/data/v0990-changes.ts`), it must equal v0.990's value for value. Rackets added since
(`ADDED_RACQUETS` in that test: the Pure Drive 2025, the EZONE 100 2025, the Pure Aero 2026, the
Pro Staff 97 Classic, the Blade 98 v10, the Speed MP 2026, the Clash 100 v3, the VCORE 100 2026,
the Pure Aero 98 2026, the Radical MP 2025, the Gravity Tour 2025, the Boom MP 2026, the Ultra 100
v5, the Blade 100 v10, the EZONE 98 2025, the Ti.Radical MP and the Prince Tour 98 2026) are set
aside first, their pairing and gut counts asserted, since v0.990 had none of them. String brands
added since (`ADDED_STRING_BRANDS`: Gosen, v1.31) are set aside before them, with their strings
and pairings, the counts asserted. The Pro Tour
630's head size, corrected from 98 to 95 sq in in v1.29 (`scripts/vintage-heads.ts`), is applied
with the Regna's RA. The three original rackets' 267 notes, revised in v1.19, are applied last,
each replaced whole by its text in `scripts/revise-notes.json`, so a later edit to one of them
still fails the test. v1.20's grip and gut string texts are applied the same way
from `scripts/revise-grips.json`, which also holds the About boxes and the gut intro it revised;
those are undone on the copy before it is compared with v0.990's page. v1.21's string and hybrid
feel texts (summary and feel line) come from `scripts/revise-feel.json` the same way, and v1.22's
notes without praise or price words from `scripts/revise-note-words.json` (the three original
rackets' 38, after v1.19's texts). v1.25's Percept notes for its neutral feel come last, from
`scripts/revise-percept-notes.json` (all 89, after v1.22's texts).

## Data validation

The Zod schemas in `src/core/schema.ts` run first and own the data's shape: fields, types,
formats, no unknown keys, the chip token lists, rating scores from 0 to 100. Keep every
schema constraint expressible in
JSON Schema (no `.refine`), so the export in `schemas/` stays complete. Then
`src/core/validate.ts` holds the content and cross-record rules from build_990.py and more:
neutral text, notes present for every racquet, Crisp chip ⇔ Crisp tag, every feel chip used,
grip type ⇔ chip, CSS for every tag colour, a filter-header colour for every grip brand,
bar-backed claims (Mega Tac, Tourna Grip Original), hybrid side labels that name their
string's band, id and reference integrity, no "Connected" vocabulary, no "racquet" in any
text of `data/` or `content/` (web addresses aside), no praise, popularity, players, dated
words or prices in it either (since v1.23; the gut cards' price field and the frame sources
aside), no tag or entity anywhere in `data/`, and
since v1.12 the frame profiles: one for every racket, every source cited and every citation
listed, every trait backed by a review or players' reports, a summary of 35–70 words, and since
v1.26 five hands-on reviewers (one per publisher and author), or one for a vintage frame;
`validateData` takes the year it checks in, today's by default, so a frame turns vintage
without a data change. Some of v0.990's rules hold by construction instead: the stiffness band
comes from the figure, Firm/Soft from the band (`src/core/stiffness.ts`), a tag's colour from
its label (`src/core/tags.ts`), and a rating's word from its score (`src/core/ratings.ts`).
`scripts/validate-data.ts` adds file checks: UTF-8 literals in data, no smart quotes in
source, `index.html`, these two docs or `docs/`. Every rule and each kind of schema check has
a mutation test in `tests/data/validate.test.ts`; `tests/data/schemas.test.ts` checks that
`schemas/` is current and that a standard JSON Schema validator agrees with Zod.

## iOS

- App id `com.selimsaukkomaa.tennisdb`, display name Strung, iOS 15+. The display name can
  change freely; the app id stays, so installed copies update in place.
- `BridgeViewController` (`ios/App/App/SceneDelegate.swift`) adds a #f0efeb strip behind the
  status bar; `contentInset: 'automatic'` keeps the page below it.
- The service worker registers only on the web (`!isNative()`).
- Icons and splash come from `npm run icons` (`scripts/make-icons.ts`): "strung" in heavy DM Sans,
  white on `#1f4fff`. The icon never uses Space Mono (the owner's call); the topbar wordmark
  matches it (`additions.css`).

## Deploy

`.github/workflows/deploy.yml` runs the full check on every push and pull request and builds
for Pages each time; it deploys only from `main`. The cutover from the v0.990 single file
needs the repo's Pages source set to "GitHub Actions".

## Tooling notes

- TypeScript is pinned to ~6.0 until typescript-eslint supports 7.
- Prettier runs with `embeddedLanguageFormatting: "off"` so it leaves `html` templates alone.
- `build.cssMinify` is off: Lightning CSS drops the unprefixed `backdrop-filter` when the
  `-webkit-` form is present, which removes the blur in Chromium.
