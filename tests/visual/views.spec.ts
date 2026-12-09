// Pixel baselines: key views of the app, compared with approved screenshots in
// tests/visual/baselines/pixels (threshold 0.1, at most 0.1% of pixels differing). They are made
// on macOS and run only there: CI runs Linux, which renders text differently, so CI checks the
// DOM baselines (dom.spec.ts) and `npm run check` on the Mac checks both before a release.
//
// A visible change is approved first, then the baselines are updated on purpose:
//   npx playwright test --update-snapshots
import type { Page } from '@playwright/test';
import { typeInto } from './dom';
import { expect, loadedFontFamilies, open, test } from './support';

const HEX = '[data-filter-group="shape"][data-filter-value="hexagonal"]';
const GRIP_DRY = '[data-gfilter-group="feel"][data-gfilter-value="dry"]';
const compareBox = (id: string): string => `#regna-content input[data-compare-id="${id}"]`;

interface View {
  name: string;
  /** Selectors clicked in order before the screenshot. */
  clicks: string[];
  /** Capture only this element instead of the page. */
  element?: string;
  /** Text typed into a field after the clicks: [selector, text]. */
  type?: [string, string];
  /** Element the mouse rests on for the screenshot. */
  hover?: string;
}

/** Clicks that pick the racquet `to` in a racquet menu: open it, then the option (v1.10). */
const pick = (menu: 'card' | 'compare', to: string): string[] => [
  `[data-rpick="${menu}"] [data-rpick-toggle]`,
  `[data-rpick="${menu}"] [data-rpick-value="${to}"]`,
];
const racquet = (to: string): string[] => pick('card', to);

const VIEWS: View[] = [
  { name: 'default (Strings / Regna / Toroline)', clicks: [] },
  // Close up, so a change to the wordmark is more than a rounding error.
  { name: 'topbar', clicks: [], element: '#topbar' },
  // Close up: the racquet + strings card, the centre of the page.
  { name: 'selector card', clicks: [], element: '#selector' },
  // The racket menu (v1.10), open on the racket on screen.
  { name: 'racket menu open', clicks: ['[data-rpick="card"] [data-rpick-toggle]'] },
  // The frame profile's details (v1.12), open under the card's Frame row.
  { name: 'frame details open', clicks: ['[data-frame-toggle]'] },
  { name: 'Percept 100D', clicks: racquet('percept') },
  { name: 'Pro Tour 630', clicks: racquet('headpt630') },
  // The first racket beyond the owner's three (v1.13): Toroline shows all four tension kinds.
  { name: 'Pure Drive 2025', clicks: racquet('puredrive2025') },
  // The second (v1.14): a Yonex beside the owner's two, at the Regna's tensions.
  { name: 'EZONE 100 2025', clicks: racquet('ezone1002025') },
  // The third (v1.15): the Regna's tensions capped at Babolat's 25 kg maximum.
  { name: 'Pure Aero 2026', clicks: racquet('pureaero2026') },
  // The fourth (v1.16): the first Wilson, at the Regna's tensions under a 26 kg maximum.
  { name: 'Pro Staff 97 Classic', clicks: racquet('prostaff97classic') },
  // The fifth (v1.17): a second Wilson, at the Regna's tensions less 1 kg.
  { name: 'Blade 98 v10', clicks: racquet('blade98v10') },
  // The sixth and seventh (v1.18): a second Head at the Regna's tensions less 1 kg, and a third
  // Wilson less 2 kg.
  { name: 'Speed MP 2026', clicks: racquet('speedmp2026') },
  { name: 'Clash 100 v3', clicks: racquet('clash100v3') },
  // The eighth and ninth (v1.24): a fourth Yonex at the Regna's tensions, and a second Babolat
  // less 1 kg.
  { name: 'VCORE 100 2026', clicks: racquet('vcore1002026') },
  { name: 'Pure Aero 98 2026', clicks: racquet('pureaero982026') },
  // The tenth and eleventh (v1.26): a third Head at the Regna's tensions, and a fourth less 1 kg.
  { name: 'Radical MP 2025', clicks: racquet('radicalmp2025') },
  { name: 'Gravity Tour 2025', clicks: racquet('gravitytour2025') },
  // The twelfth and thirteenth (v1.27): a fifth Head less 1 kg, and a fourth Wilson at the
  // Regna's tensions.
  { name: 'Boom MP 2026', clicks: racquet('boommp2026') },
  { name: 'Ultra 100 v5', clicks: racquet('ultra100v5') },
  // The fourteenth and fifteenth (v1.28): a fifth Wilson and a fifth Yonex, both at the Regna's
  // tensions less 1 kg.
  { name: 'Blade 100 v10', clicks: racquet('blade100v10') },
  { name: 'EZONE 98 2025', clicks: racquet('ezone982025') },
  // The sixteenth (v1.29): a sixth Head, a vintage frame, at the Regna's tensions less 2 kg.
  { name: 'Ti.Radical MP', clicks: racquet('tiradicalmp') },
  // The seventeenth (v1.30): the first Prince, at the Regna's tensions.
  { name: 'Tour 98 2026', clicks: racquet('tour982026') },
  { name: 'Grips', clicks: ['#btn-cat-grips'] },
  { name: 'Natural gut (Regna)', clicks: ['#btn-gut'] },
  {
    name: 'Natural gut table (Pro Tour 630)',
    clicks: [...racquet('headpt630'), '#btn-gut'],
    element: '#headpt630-gut-section',
  },
  { name: 'filters open, Hex active', clicks: ['#btn-filters', HEX] },
  { name: 'grip filters open, Dry active', clicks: ['#btn-cat-grips', '#btn-filters', GRIP_DRY] },
  {
    // Close up, so a tag colour is more than a rounding error (pale amber and red are within
    // the colour threshold of each other; only the DOM baselines tell those two apart).
    name: 'Yonex Dry Grap row, Dry tag',
    clicks: ['#btn-cat-grips', '#btn-grip-yonex'],
    element: 'tr[data-id="yonex-dry-grap"]',
  },
  {
    name: 'compare open (2 strings + 1 hybrid)',
    clicks: [
      compareBox('toroline-o-toro-tour'),
      compareBox('toroline-caviar'),
      compareBox('toroline-k-pop'),
      '#compare-open',
    ],
  },
  {
    name: 'compare modal panel, Percept',
    clicks: [
      compareBox('toroline-o-toro-tour'),
      compareBox('toroline-caviar'),
      compareBox('toroline-k-pop'),
      '#compare-open',
      ...pick('compare', 'percept'),
    ],
    element: '.compare-modal-panel',
  },
  {
    name: 'search palette open on "caviar"',
    clicks: ['#btn-palette'],
    type: ['#search-input', 'caviar'],
  },
  {
    // Close up and hovered, so the clear button is more than a rounding error (fix C).
    name: 'search field with text, clear button hovered',
    clicks: ['#btn-palette'],
    type: ['#search-input', 'caviar'],
    element: '#palette .search-bar-inner',
    hover: '#search-clear',
  },
  {
    name: 'search results, "gut"',
    clicks: ['#btn-palette'],
    type: ['#search-input', 'gut'],
    element: '#search-results',
  },
];

/** File name for a view: "compare open (2 strings + 1 hybrid)" -> "compare-open-2-strings-1-hybrid". */
const slug = (name: string): string =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// The version tag changes every release; it is masked.
const mask = (page: Page) => [page.locator('.version-tag')];

test.beforeEach(() => {
  test.skip(
    process.platform !== 'darwin',
    'pixel baselines are made on macOS; CI checks the DOM baselines',
  );
});

test('fonts: the vendored DM Sans and Space Mono load', async ({ context }) => {
  expect(await loadedFontFamilies(await open(context))).toEqual(['DM Sans', 'Space Mono']);
});

for (const view of VIEWS) {
  test(`view: ${view.name}`, async ({ context }) => {
    const page = await open(context);
    // Each click, then a pause: panels focus their fields 10 ms after opening, and a later click
    // must not race that timer (the filter field would keep focus only sometimes).
    for (const selector of view.clicks) {
      await page.locator(selector).first().click();
      await page.waitForTimeout(150);
    }
    if (view.type) {
      await typeInto(page, view.type[0], view.type[1]);
      await page.locator('.search-results-visible').waitFor();
    }
    if (view.hover) await page.locator(view.hover).hover();
    const options = { animations: 'disabled' as const, caret: 'hide' as const, mask: mask(page) };
    if (view.element) {
      await expect(page.locator(view.element).first()).toHaveScreenshot(
        `${slug(view.name)}.png`,
        options,
      );
    } else {
      // The first screen, from the top: fixed elements land wherever the page is scrolled.
      await page.evaluate('window.scrollTo(0, 0)');
      await expect(page).toHaveScreenshot(`${slug(view.name)}.png`, options);
    }
  });
}
