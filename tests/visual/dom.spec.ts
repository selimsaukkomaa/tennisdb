// DOM baselines: after the same steps, the page's live DOM (normalised, see dom.ts) must equal
// the approved snapshot in tests/visual/baselines/dom. Plain text, so they run everywhere,
// CI included, and catch what a screenshot can miss: hooks, attributes, hidden elements, text.
//
// A change is approved first, then the baselines are updated on purpose:
//   npx playwright test --update-snapshots
import { runSteps, snapshotDom, type Step } from './dom';
import { expect, open, test } from './support';

interface Scenario {
  name: string;
  steps: Step[];
}

const chip = (group: string, value: string): string =>
  `[data-filter-group="${group}"][data-filter-value="${value}"]`;
const gripChip = (group: string, value: string): string =>
  `[data-gfilter-group="${group}"][data-gfilter-value="${value}"]`;
const box = (racquet: string, id: string): string =>
  `#${racquet}-content input[data-compare-id="${id}"]`;

/** Clicks that pick the racquet `to` in a racquet menu: open it, then the option (v1.10). */
const pick = (menu: 'card' | 'compare', to: string): string[] => [
  `[data-rpick="${menu}"] [data-rpick-toggle]`,
  `[data-rpick="${menu}"] [data-rpick-value="${to}"]`,
];
const racquet = (to: string): string[] => pick('card', to);

const SCENARIOS: Scenario[] = [
  { name: 'load', steps: [] },
  // navigation and sorting
  {
    name: 'Percept, Yonex tab',
    steps: [...racquet('percept'), '#strings-switcher button:nth-child(3)'],
  },
  {
    name: 'Pro Tour 630, sort by stiffness twice',
    steps: [
      ...racquet('headpt630'),
      '#headpt630-content .brand-section.active th[data-col="stiffness"]',
      '#headpt630-content .brand-section.active th[data-col="stiffness"]',
    ],
  },
  {
    name: 'Grips, Tourna, sort by tackiness',
    steps: ['#btn-cat-grips', '#btn-grip-tourna', '#grip-tourna-section th[data-col="tackiness"]'],
  },
  // the racket menu (v1.10)
  {
    // Opens on the racket on screen; Up moves to the Percept, Enter picks it.
    name: 'racket menu by keyboard',
    steps: ['[data-rpick="card"] [data-rpick-toggle]', { key: 'ArrowUp' }, { key: 'Enter' }],
  },
  {
    name: 'racket menu open',
    steps: ['[data-rpick="card"] [data-rpick-toggle]'],
  },
  {
    name: 'strings carry over on a racket switch',
    steps: ['#btn-yonex', ...racquet('headpt630')],
  },
  {
    name: 'remembered racket and strings after a reload',
    steps: [...racquet('percept'), '#btn-solinco', { reload: true }],
  },
  // the Pure Drive 2025 (v1.13): Toroline has ranges, "max 25", a prestretch and splits;
  // its gut setups carry their own ratings
  {
    name: 'Pure Drive 2025, Toroline',
    steps: racquet('puredrive2025'),
  },
  {
    name: 'Pure Drive 2025, Natural gut',
    steps: [...racquet('puredrive2025'), '#btn-gut'],
  },
  // the EZONE 100 2025 (v1.14): the Regna's tensions with its own notes, and its own gut ratings
  {
    name: 'EZONE 100 2025, Toroline',
    steps: racquet('ezone1002025'),
  },
  {
    name: 'EZONE 100 2025, Natural gut',
    steps: [...racquet('ezone1002025'), '#btn-gut'],
  },
  // the Pure Aero 2026 (v1.15): the Regna's tensions capped at 25 kg (a range stopped at 24–25
  // in Toroline, gut splits moved down whole), and its own gut ratings
  {
    name: 'Pure Aero 2026, Toroline',
    steps: racquet('pureaero2026'),
  },
  {
    name: 'Pure Aero 2026, Natural gut',
    steps: [...racquet('pureaero2026'), '#btn-gut'],
  },
  // the Pro Staff 97 Classic (v1.16): the Regna's tensions, nothing capped, its own gut ratings
  {
    name: 'Pro Staff 97 Classic, Toroline',
    steps: racquet('prostaff97classic'),
  },
  {
    name: 'Pro Staff 97 Classic, Natural gut',
    steps: [...racquet('prostaff97classic'), '#btn-gut'],
  },
  // the Blade 98 v10 (v1.17): the Regna's tensions less 1 kg, one below the 21 kg minimum, its own
  // gut ratings
  {
    name: 'Blade 98 v10, Toroline',
    steps: racquet('blade98v10'),
  },
  {
    name: 'Blade 98 v10, Natural gut',
    steps: [...racquet('blade98v10'), '#btn-gut'],
  },
  // the Speed MP 2026 and the Clash 100 v3 (v1.18): the Regna's tensions less 1 and 2 kg, many
  // items below the makers' minimums, their own gut ratings
  {
    name: 'Speed MP 2026, Toroline',
    steps: racquet('speedmp2026'),
  },
  {
    name: 'Speed MP 2026, Natural gut',
    steps: [...racquet('speedmp2026'), '#btn-gut'],
  },
  {
    name: 'Clash 100 v3, Toroline',
    steps: racquet('clash100v3'),
  },
  {
    name: 'Clash 100 v3, Natural gut',
    steps: [...racquet('clash100v3'), '#btn-gut'],
  },
  // the VCORE 100 2026 and the Pure Aero 98 2026 (v1.24): the Regna's tensions and less 1 kg,
  // their own gut ratings
  {
    name: 'VCORE 100 2026, Toroline',
    steps: racquet('vcore1002026'),
  },
  {
    name: 'VCORE 100 2026, Natural gut',
    steps: [...racquet('vcore1002026'), '#btn-gut'],
  },
  {
    name: 'Pure Aero 98 2026, Toroline',
    steps: racquet('pureaero982026'),
  },
  {
    name: 'Pure Aero 98 2026, Natural gut',
    steps: [...racquet('pureaero982026'), '#btn-gut'],
  },
  // the Radical MP 2025 and the Gravity Tour 2025 (v1.26): the Regna's tensions and less 1 kg,
  // their own gut ratings
  {
    name: 'Radical MP 2025, Toroline',
    steps: racquet('radicalmp2025'),
  },
  {
    name: 'Radical MP 2025, Natural gut',
    steps: [...racquet('radicalmp2025'), '#btn-gut'],
  },
  {
    name: 'Gravity Tour 2025, Toroline',
    steps: racquet('gravitytour2025'),
  },
  {
    name: 'Gravity Tour 2025, Natural gut',
    steps: [...racquet('gravitytour2025'), '#btn-gut'],
  },
  // the Boom MP 2026 and the Ultra 100 v5 (v1.27): the Regna's tensions less 1 kg and as they
  // are, their own gut ratings
  {
    name: 'Boom MP 2026, Toroline',
    steps: racquet('boommp2026'),
  },
  {
    name: 'Boom MP 2026, Natural gut',
    steps: [...racquet('boommp2026'), '#btn-gut'],
  },
  {
    name: 'Ultra 100 v5, Toroline',
    steps: racquet('ultra100v5'),
  },
  {
    name: 'Ultra 100 v5, Natural gut',
    steps: [...racquet('ultra100v5'), '#btn-gut'],
  },
  // the Blade 100 v10 and the EZONE 98 2025 (v1.28): the Regna's tensions less 1 kg, their own
  // gut ratings
  {
    name: 'Blade 100 v10, Toroline',
    steps: racquet('blade100v10'),
  },
  {
    name: 'Blade 100 v10, Natural gut',
    steps: [...racquet('blade100v10'), '#btn-gut'],
  },
  {
    name: 'EZONE 98 2025, Toroline',
    steps: racquet('ezone982025'),
  },
  {
    name: 'EZONE 98 2025, Natural gut',
    steps: [...racquet('ezone982025'), '#btn-gut'],
  },
  // the Ti.Radical MP (v1.29): a vintage frame, the Regna's tensions less 2 kg, its own gut ratings
  {
    name: 'Ti.Radical MP, Toroline',
    steps: racquet('tiradicalmp'),
  },
  {
    name: 'Ti.Radical MP, Natural gut',
    steps: [...racquet('tiradicalmp'), '#btn-gut'],
  },
  // the Tour 98 2026 (v1.30): the first Prince, at the Regna's tensions, its own gut ratings
  {
    name: 'Tour 98 2026, Toroline',
    steps: racquet('tour982026'),
  },
  {
    name: 'Tour 98 2026, Natural gut',
    steps: [...racquet('tour982026'), '#btn-gut'],
  },
  // the frame profile (v1.12): the details stay open across a racket switch
  {
    name: 'frame details open, then the Pro Tour 630',
    steps: ['[data-frame-toggle]', ...racquet('headpt630')],
  },
  // filters
  {
    name: 'Hex + Soft, panel closed (summary)',
    steps: ['#btn-filters', chip('shape', 'hexagonal'), chip('feel', 'soft'), '#btn-filters'],
  },
  {
    name: 'Firm chip',
    steps: ['#btn-filters', chip('feel', 'firm')],
  },
  {
    name: 'remove a chip from the summary',
    steps: [
      '#btn-filters',
      chip('shape', 'hexagonal'),
      '#btn-filters',
      '.fsum-chip[data-fsum="chip"]',
    ],
  },
  {
    name: 'search text filter',
    steps: ['#btn-filters', { type: ['#filter-search', 'caviar'] }, '#btn-filters'],
  },
  {
    name: 'filter, switch racquet, clear, switch back ',
    steps: [
      '#btn-filters',
      chip('shape', 'hexagonal'),
      ...racquet('percept'),
      '#filter-clear',
      ...racquet('regna'),
    ],
  },
  {
    name: 'grip Dry chip ',
    steps: ['#btn-cat-grips', '#btn-filters', gripChip('feel', 'dry')],
  },
  {
    name: 'grip search',
    steps: ['#btn-cat-grips', '#btn-filters', { type: ['#grip-filter-search', 'leather'] }],
  },
  // compare
  {
    name: 'compare 2 strings + hybrid, Percept',
    steps: [
      box('regna', 'toroline-o-toro-tour'),
      box('regna', 'toroline-caviar'),
      box('regna', 'toroline-k-pop'),
      '#compare-open',
      ...pick('compare', 'percept'),
    ],
  },
  {
    name: 'compare full (4), rest disabled',
    steps: ['toroline-o-toro-tour', 'toroline-caviar', 'toroline-vamos', 'toroline-cash'].map(
      (id) => box('regna', id),
    ),
  },
  {
    name: 'compare: remove a column, Escape',
    steps: [
      box('regna', 'toroline-caviar'),
      box('regna', 'toroline-k-pop'),
      '#compare-open',
      '.cmp-col-remove',
      { key: 'Escape' },
    ],
  },
  // gut
  {
    // Since v1.10 the strings choice carries over, so one click shows gut on every racquet.
    name: 'Natural gut on all racquets',
    steps: ['#btn-gut', ...racquet('percept'), ...racquet('headpt630')],
  },
  {
    // Filters span every brand, so the gut view steps aside; clearing them brings it back.
    name: 'Natural gut, filter, clear',
    steps: ['#btn-gut', '#btn-filters', chip('shape', 'hexagonal'), '#filter-clear'],
  },
  // search and palette
  {
    name: 'search "caviar", arrow keys',
    steps: [
      '#btn-palette',
      { type: ['#search-input', 'caviar'] },
      { key: 'ArrowDown' },
      { key: 'ArrowDown' },
    ],
  },
  {
    name: 'search Enter jumps to a hybrid',
    steps: ['#btn-palette', { type: ['#search-input', 'k-pop spin'] }, { key: 'Enter' }],
  },
  {
    // The Rackets group comes first (v1.10); Enter switches to the racket.
    name: 'search Enter switches to a racket',
    steps: ['#btn-palette', { type: ['#search-input', 'pro tour'] }, { key: 'Enter' }],
  },
  {
    name: 'search jumps to a grip',
    steps: ['#btn-palette', { type: ['#search-input', 'mega tac'] }, '.search-result'],
  },
  {
    // Since v1.10 search lists the gut pairings of the racquet on screen.
    name: 'search jumps to a gut pairing',
    steps: [
      ...racquet('percept'),
      '#btn-palette',
      { type: ['#search-input', 'vs touch'] },
      '.search-result[data-result-key^="guthybrid:gh-percept"]',
    ],
  },
];

const slug = (name: string): string =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

test.describe('DOM baselines', () => {
  test.beforeEach(() => {
    test.skip(test.info().project.name !== 'desktop', 'the DOM does not depend on the viewport');
  });

  for (const scenario of SCENARIOS) {
    test(scenario.name, async ({ context }) => {
      const page = await open(context);
      page.on('dialog', (d) => void d.accept());
      await runSteps(page, scenario.steps);
      const lines = await snapshotDom(page);
      expect(lines.join('\n') + '\n').toMatchSnapshot(['dom', `${slug(scenario.name)}.txt`]);
    });
  }
});
