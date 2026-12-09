// The data invariants hold for the current data, and each rule actually fires when the data
// breaks it (so none of them passes vacuously).
import { describe, expect, test } from 'vitest';
import type { Copy, TennisDb } from '../../src/core/types';
import { validateData } from '../../src/core/validate';
import { fileIssues, loadFromDisk } from '../../scripts/validate-data';

const base = loadFromDisk();

/**
 * The year the mutations are checked in, so they don't change with the clock: frames turn vintage
 * as the years pass (profile-reviews). The current data is checked in the current year.
 */
const YEAR = 2026;

function rulesAfter(mutate: (db: TennisDb, copy: Copy) => void, css = base.css): string[] {
  const db = structuredClone(base.db);
  const copy = structuredClone(base.copy);
  mutate(db, copy);
  return [...new Set(validateData(db, copy, css, YEAR).map((i) => i.rule))];
}

const str = (db: TennisDb, id: string) => db.strings.find((s) => s.id === id)!;
const pairing = (db: TennisDb, itemId: string, racquetId: string) =>
  db.pairings.find((p) => p.itemId === itemId && p.racquetId === racquetId)!;
const gutOf = (db: TennisDb, racquetId: string) =>
  db.gutHybrids.find((p) => p.racquetId === racquetId)!;
/** A racket's frame profile (since v1.12). */
const profile = (db: TennisDb, id: string) => db.racquets.find((r) => r.id === id)!.profile!;
const grip = (db: TennisDb, name: string) =>
  Object.values(db.grips)
    .flatMap((t) => Object.values(t).flat())
    .find((g) => g!.name === name)!;

test('the current data passes every invariant', () => {
  expect(validateData(base.db, base.copy, base.css)).toEqual([]);
});

test('data files are UTF-8 without \\u escapes, and code has no smart quotes', () => {
  expect(fileIssues()).toEqual([]);
});

describe('each rule fires on broken data', () => {
  test.each<[string, (db: TennisDb, copy: Copy) => void]>([
    ['neutral-text', (db) => (pairing(db, 'toroline-caviar', 'regna').note += ' Ideal for your game.')],
    ['neutral-text', (db) => (gutOf(db, 'regna').notes += ' Avoid it.')],
    ['neutral-grip-text', (db) => (grip(db, 'Tac').notes = 'Best for sweaty hands.')],
    ['neutral-grip-text', (_db, copy) => (copy.gripAbout.kimony += ' A strong pick.')],
    ['notes-present', (db) => (pairing(db, 'toroline-caviar', 'percept').note = 'Short.')],
    ['notes-present', (db) => (gutOf(db, 'percept').notes = '')],
    ['stiffness-range', (db) => (str(db, 'toroline-caviar').stiffness.figure!.kgPerMm = { min: 1.0, max: 0.9 })],
    ['stiffness-provenance', (db) => (str(db, 'luxilon-alu-power').stiffness.figure!.source = 'manufacturer')],
    ['stiffness-provenance', (db) => (str(db, 'luxilon-alu-power').stiffness.figure!.retrieved = '2026-11')],
    ['stiffness-provenance', (db) => delete str(db, 'toroline-caviar').stiffness.figure!.pages],
    ['stiffness-provenance', (db) => (str(db, 'luxilon-alu-power').stiffness.figure!.pages = ['luxilon-alu-power-silver-125'])],
    ['plain-text', (db) => (pairing(db, 'toroline-caviar', 'regna').note += ' <b>Firm.</b>')],
    ['plain-text', (db) => (gutOf(db, 'regna').notes += ' Gut &amp; poly.')],
    ['plain-text', (db) => (grip(db, 'Tac').specs[0]!.text = '<em>Wet/tacky</em>')],
    ['plain-text', (db) => (str(db, 'toroline-caviar').feelExpand += '<br>')],
    ['crisp-tag', (db) => (str(db, 'toroline-caviar').feelAttr = '')],
    ['feel-chip-coverage', (db) => db.strings.forEach((s) => (s.feelAttr = s.feelAttr.split(',').filter((t) => t !== 'lively').join(',')))],
    ['grip-tags', (db) => (grip(db, 'Tac').gripFeelAttr = '')],
    ['grip-tags', (db) => (grip(db, 'Tourna Grip Original').gripFeelAttr = 'absorbent')],
    ['grip-tags', (db) => (grip(db, 'Mega Tac').gripFeelAttr = 'firm')],
    ['grip-tags', (db) => (grip(db, 'Pro Tour Leather').gripFeelAttr = 'firm')],
    ['bar-claims', (db) => (grip(db, 'Mega Tac').tackiness = 99)],
    ['bar-claims', (db) => (grip(db, 'Tac').tackiness = 95)],
    ['bar-claims', (db) => (grip(db, 'Last Dry').absorption = 99)],
    ['ids-unique', (db) => (db.strings[1]!.id = db.strings[0]!.id)],
    ['brand-refs', (db) => (str(db, 'toroline-caviar').brand = 'wilson')],
    ['pairings-complete', (db) => db.pairings.splice(db.pairings.indexOf(pairing(db, 'toroline-caviar', 'headpt630')), 1)],
    ['pairings-complete', (db) => db.pairings.push({ ...pairing(db, 'toroline-caviar', 'regna') })],
    ['pairing-refs', (db) => (pairing(db, 'toroline-caviar', 'regna').itemId = 'toroline-nope')],
    ['pairing-refs', (db) => (pairing(db, 'toroline-caviar', 'regna').racquetId = 'pure98')],
    ['tension-range', (db) => (pairing(db, 'toroline-caviar', 'regna').tension = { kind: 'range', minKg: 24, maxKg: 22 })],
    ['gut-racquets', (db) => (gutOf(db, 'regna').racquetId = 'pure98')],
    ['gut-string-refs', (db) => (gutOf(db, 'regna').crosses.stringId = 'luxilon-nope')],
    ['hybrid-string-refs', (db) => (db.hybrids[0]!.mains.stringId = 'toroline-nope')],
    ['hybrid-string-refs', (db) => (db.hybrids[0]!.crosses.stringId = 'toroline-k-pop-spin')],
    ['hybrid-side-band', (db) => (db.hybrids[0]!.mains.shapeFeelLabel = 'Square · Firm')],
    ['hybrid-side-band', (db) => (str(db, 'toroline-wasabi').stiffness.figure!.kgPerMm = 1.1)],
    ['copy-refs', (_db, copy) => (copy.brandFooters.toroline!.byRacquet = { nope: '<p>x</p>' })],
    ['copy-refs', (_db, copy) => (copy.gripAbout.wilson = 'About Wilson')],
    ['retired', (db) => (str(db, 'toroline-caviar').feelSummary = 'Connected, direct')],
    ['praise-price', (db) => (pairing(db, 'toroline-caviar', 'regna').note += ' Exceptional tension hold.')],
    ['praise-price', (db) => (gutOf(db, 'percept').notes += ' An economical gut setup.')],
    ['praise-price', (db) => (str(db, 'toroline-caviar').feelExpand += ' Popular with pros.')],
    ['praise-price', (db) => (grip(db, 'Pro Tour Leather').specs[2]!.text = 'Premium calf leather')],
    ['praise-price', (_db, copy) => (copy.gripAbout.yonex += ' Recently rebranded.')],
    ['praise-price', (db) => (db.gutStrings[0]!.description += ' About €45 a set.')],
    ['praise-price', (db) => (profile(db, 'regna').traits.feel!.basis += ' As Federer found.')],
    ['racket', (db) => (pairing(db, 'toroline-caviar', 'regna').note += ' Racquet-head speed matters.')],
    ['racket', (db) => (grip(db, 'Tac').notes += ' Fits any racquet.')],
    ['racket', (_db, copy) => (copy.gripAbout.kimony += ' Racquet sports.')],
    ['neutral-text', (db) => (profile(db, 'regna').summary += ' Ideal for your game.')],
    ['neutral-text', (db) => (profile(db, 'percept').traits.spin!.basis = 'Avoid it for heavy topspin.')],
    ['plain-text', (db) => (profile(db, 'percept').construction[1]!.text += ' <b>Servo</b>')],
    ['racket', (db) => (profile(db, 'percept').sources[0]!.title = 'Percept 100D racquet review')],
    ['profile-present', (db) => delete db.racquets[2]!.profile],
    ['profile-sources', (db) => profile(db, 'percept').traits.feel!.sources.push('tw-2099')],
    ['profile-sources', (db) => profile(db, 'percept').sources.push({ ...profile(db, 'percept').sources[0]!, id: 'tw-2099' })],
    ['profile-sources', (db) => profile(db, 'percept').sources.push({ ...profile(db, 'percept').sources[0]! })],
    ['profile-sources', (db) => (profile(db, 'percept').specs.sources = [])],
    ['profile-evidence', (db) => (profile(db, 'regna').traits.power!.sources = ['tennisnerd-2021', 'tennisnavi-2020'])],
    ['profile-summary', (db) => (profile(db, 'regna').summary = 'Thin-beam 100, light and head-light.')],
    ['profile-summary', (db) => (profile(db, 'regna').summary += ' ' + profile(db, 'regna').summary)],
    // since v1.26: five reviewers, one per publisher and author, or one for a vintage frame
    ['profile-reviews', (db) => (profile(db, 'percept').sources.find((s) => s.id === 'tenncom-2024')!.kind = 'article')],
    ['profile-reviews', (db) => (profile(db, 'pureaero982026').sources.find((s) => s.id === 'tennisnerd-aero-2026')!.author = 'Chris Nash')],
    ['profile-reviews', (db) => (profile(db, 'headpt630').released = 2017)],
    ['profile-reviews', (db) => profile(db, 'headpt630').sources.forEach((s) => s.kind === 'review' && (s.kind = 'players'))],
  ])('%s', (rule, mutate) => {
    expect(rulesAfter(mutate)).toContain(rule);
  });

  test('praise-price leaves trade-offs, the price field and the sources alone', () => {
    const rules = rulesAfter((db) => {
      pairing(db, 'toroline-caviar', 'regna').note += ' Late contact costs precision.';
      db.gutStrings[0]!.priceNote = '~€99/set';
      profile(db, 'regna').sources[0]!.title = 'The best frame of the year: a review';
    });
    expect(rules).not.toContain('praise-price');
  });

  test('a frame turns vintage ten years after its year, and keeps the reviews it has', () => {
    const db = structuredClone(base.db);
    const p = profile(db, 'percept');
    p.sources.find((s) => s.id === 'tenncom-2024')!.kind = 'article';
    const rules = (year: number) =>
      validateData(db, base.copy, base.css, year).map((i) => `${i.rule} ${i.where}`);
    expect(p.released).toBe(2023);
    expect(rules(2032)).toEqual(['profile-reviews percept']);
    expect(rules(2033)).toEqual([]);
    // the Pro Tour 630 (1994) and the Ti.Radical MP (1999, four reviewers) were not vintage in 2003
    expect(validateData(base.db, base.copy, base.css, 2003).map((i) => i.where)).toEqual([
      'headpt630',
      'tiradicalmp',
    ]);
  });

  test('tag-css', () => {
    expect(rulesAfter(() => {}, base.css.replace(/\.tag-plush\s*\{/g, '.tag-gone {'))).toContain('tag-css');
  });
  test('grip-header-css', () => {
    expect(
      rulesAfter(() => {}, base.css.replace(/\.gfilter-header-tourna\s*\{/g, '.gone {')),
    ).toContain('grip-header-css');
  });
});

/** Schema issues after a mutation, as "where: message" lines. */
function schemaAfter(mutate: (db: TennisDb, copy: Copy) => void): string[] {
  const db = structuredClone(base.db);
  const copy = structuredClone(base.copy);
  mutate(db, copy);
  const issues = validateData(db, copy, base.css);
  expect(issues.every((i) => i.rule === 'schema')).toBe(true);
  return issues.map((i) => `${i.where}: ${i.message}`);
}
const loose = (o: object): Record<string, unknown> => o as Record<string, unknown>;

describe('the schemas catch a bad shape, and nothing else runs until it is fixed', () => {
  test.each<[string, string, (db: TennisDb, copy: Copy) => void]>([
    ['a feel token no chip matches', 'strings.toroline-caviar.feelAttr', (db) => (str(db, 'toroline-caviar').feelAttr += ',muted')],
    ['a shape token no chip matches', 'strings.toroline-caviar.shapeAttr', (db) => (str(db, 'toroline-caviar').shapeAttr = 'hex')],
    ['"square-textured" (retired in v0.990)', 'strings.solinco-tb-diamond-rough.shapeAttr', (db) => (str(db, 'solinco-tb-diamond-rough').shapeAttr = 'square-textured')],
    ['a topPick key (retired in v0.989)', 'strings.toroline-caviar', (db) => (loose(str(db, 'toroline-caviar')).topPick = true)],
    ['an unknown key on a grip', 'grips.tourna.wet.tourna-tac', (db) => (loose(grip(db, 'Tac')).rating = 5)],
    ['a missing field', 'strings.toroline-caviar.feelSummary', (db) => delete loose(str(db, 'toroline-caviar')).feelSummary],
    ['a rating score over 100', 'strings.toroline-caviar.spin', (db) => (str(db, 'toroline-caviar').spin = 120)],
    ['a rating score as text', 'strings.toroline-caviar.power', (db) => (loose(str(db, 'toroline-caviar')).power = '38')],
    ['a rating score that is not whole', 'grips.tourna.wet.tourna-tac.durability', (db) => (grip(db, 'Tac').durability = 55.5)],
    ['a stored rating word (derived since v1.6)', 'strings.toroline-caviar.power', (db) => (loose(str(db, 'toroline-caviar')).power = { score: 38, label: 'Low-Med' })],
    ['a stored gut rating word', 'gutHybrids.gh-regna-1.power', (db) => (loose(gutOf(db, 'regna')).power = { score: 88, label: 'Very High' })],
    ['a colour that is not hex', 'brandsStrings.toroline.accent', (db) => (db.brandsStrings.toroline!.accent = 'gold')],
    ['an id that is not kebab-case', 'strings.Toroline Caviar.id', (db) => (str(db, 'toroline-caviar').id = 'Toroline Caviar')],
    ['an unknown grip type', 'grips.tourna.wet.tourna-tac', (db) => (loose(grip(db, 'Tac')).gripType = 'hybrid')],
    ['a tag label with no colour', 'strings.toroline-caviar.feelTags.', (db) => (str(db, 'toroline-caviar').feelTags as string[]).push('Zingy')],
    ['a grip tag on a string', 'strings.toroline-caviar.feelTags.', (db) => (str(db, 'toroline-caviar').feelTags as string[]).push('Tacky')],
    ['a string tag on a grip', 'grips.tourna.wet.tourna-tac.feelTags.1', (db) => (grip(db, 'Tac').feelTags as string[]).push('Lively')],
    ['a stored tag colour (from the table since v1.4)', 'strings.toroline-caviar.feelTags.0', (db) => (loose(str(db, 'toroline-caviar')).feelTags = [{ label: 'Crisp', variant: 'crisp' }])],
    ['a gut pairing with an unknown config', 'gutHybrids.gh-regna-1.config', (db) => (loose(gutOf(db, 'regna')).config = 'gut-both')],
    ['a tension kind the item cannot take', 'pairings.toroline-k-pop/regna.tension', (db) => (loose(pairing(db, 'toroline-k-pop', 'regna')).tension = { kind: 'range', minKg: 22, maxKg: 24 })],
    ['a tension written as text', 'pairings.toroline-caviar/regna.tension', (db) => (loose(pairing(db, 'toroline-caviar', 'regna')).tension = '22–24')],
    ['a tension outside 5–40 kg', 'pairings.toroline-caviar/regna.tension', (db) => (pairing(db, 'toroline-caviar', 'regna').tension = { kind: 'max', maxKg: 60 })],
    ['a head size written as text', 'racquets.regna.headSizeSqIn', (db) => (loose(db.racquets[0]!).headSizeSqIn = '100 sq in')],
    ['a pattern written as text', 'racquets.regna.pattern', (db) => (loose(db.racquets[0]!).pattern = '16×19')],
    ['a stored racquet label (derived since v0.997)', 'racquets.regna', (db) => (loose(db.racquets[0]!).label = 'Yonex Regna 100')],
    ['an unknown stiffness band', 'strings.toroline-vamos.stiffness', (db) => (loose(str(db, 'toroline-vamos').stiffness).band = 'Stiffish')],
    ['"Med" (folded into "Medium" in v1.1)', 'strings.toroline-vamos.stiffness', (db) => (loose(str(db, 'toroline-vamos').stiffness).band = 'Med')],
    ['a stored band beside a figure (derived since v1.1)', 'strings.toroline-caviar.stiffness', (db) => (loose(str(db, 'toroline-caviar').stiffness).band = 'Med-Firm')],
    ['no figure and no band', 'strings.toroline-vamos.stiffness', (db) => delete loose(str(db, 'toroline-vamos').stiffness).band],
    ['a stored Firm token (derived since v1.1)', 'strings.toroline-caviar.feelAttr', (db) => (str(db, 'toroline-caviar').feelAttr = 'crisp,firm')],
    ['a stiffness figure written as text', 'strings.toroline-caviar.stiffness', (db) => (loose(str(db, 'toroline-caviar').stiffness.figure!).kgPerMm = '1.00')],
    ['a stored stiffness label (derived since v0.998)', 'strings.toroline-caviar.stiffness', (db) => (loose(str(db, 'toroline-caviar').stiffness).label = 'Med-Firm · 1.00')],
    ['a disputed reading without its page', 'strings.luxilon-alu-power.stiffness', (db) => delete loose(str(db, 'luxilon-alu-power').stiffness.disputed!).pages],
    ['a figure on a hybrid', 'hybrids.toroline-k-pop.stiffness', (db) => (loose(db.hybrids[0]!.stiffness).figure = null)],
    ['a stored stiffness width (derived since v1.3)', 'strings.toroline-caviar.stiffness', (db) => (loose(str(db, 'toroline-caviar').stiffness).width = 72)],
    ['a stored hybrid stiffness width (derived since v1.3)', 'hybrids.toroline-k-pop.stiffness', (db) => (loose(db.hybrids[0]!.stiffness).width = 75)],
    ['a retrieval date that is not a month', 'strings.toroline-caviar.stiffness.figure.retrieved', (db) => (str(db, 'toroline-caviar').stiffness.figure!.retrieved = 'last year')],
    ['a grip spec as a string (structured since v1.0)', 'grips.kimony.dry.kimony-tourna.specs.0', (db) => (loose(grip(db, 'Tourna')).specs = ['Dry type', 'Made in USA'])],
    ['a grip spec without its emphasis flag', 'grips.kimony.dry.kimony-tourna.specs.1.emphasis', (db) => delete loose(grip(db, 'Tourna').specs[1]!).emphasis],
    ['a hybrid side without its link', 'hybrids.toroline-k-pop.mains.stringId', (db) => delete loose(db.hybrids[0]!.mains).stringId],
    ['copy without the gut intro', 'copy: gutIntro', (_db, copy) => delete loose(copy).gutIntro],
    ['a trait word from no list', 'racquets.regna.profile.traits.feel.word', (db) => (loose(profile(db, 'regna').traits.feel!).word = 'lively')],
    ['a power word off the power scale', 'racquets.percept.profile.traits.power.word', (db) => (loose(profile(db, 'percept').traits.power!).word = 'very high')],
    ['a trait outside the list', 'racquets.percept.profile.traits', (db) => (loose(profile(db, 'percept').traits).sound = { word: 'crisp', basis: 'Ping.', sources: ['tw-2023'] })],
    ['a trait that cites nothing', 'racquets.percept.profile.traits.control.sources', (db) => (profile(db, 'percept').traits.control!.sources = [])],
    ['a source of an unknown kind', 'racquets.percept.profile.sources.tw-2023.kind', (db) => (loose(profile(db, 'percept').sources[0]!).kind = 'blog')],
    ['a source date that is not a date', 'racquets.percept.profile.sources.tw-2023.date', (db) => (profile(db, 'percept').sources[0]!.date = 'October 2023')],
    ['a source address that is not a web address', 'racquets.percept.profile.sources.tw-2023.url', (db) => (profile(db, 'percept').sources[0]!.url = 'tennis-warehouse.com')],
    ['a spec written as text', 'racquets.percept.profile.specs.strungWeightG', (db) => (loose(profile(db, 'percept').specs).strungWeightG = '320 g')],
    ['a beam with four widths', 'racquets.percept.profile.specs.beamMm', (db) => (profile(db, 'percept').specs.beamMm = [23, 23, 23, 23])],
    ['a profile without its edition', 'racquets.regna.profile.edition', (db) => delete loose(profile(db, 'regna')).edition],
    ['a profile year that is not a whole year', 'racquets.regna.profile.released', (db) => (profile(db, 'regna').released = 2019.5)],
  ])('%s', (_name, where, mutate) => {
    const issues = schemaAfter(mutate);
    expect(issues.length).toBeGreaterThan(0);
    expect(issues.some((i) => i.includes(where))).toBe(true);
  });
});

test('a source address may say "racquet": readers see its title, not the address', () => {
  const rules = rulesAfter((db) => {
    const p = profile(db, 'regna');
    p.sources[0]!.url = 'https://www.tennis-warehouse.com/learning_center/racquet_reviews/x.html';
  });
  expect(rules).toEqual([]);
});

test('a fourth racquet without notes lists exactly what it is missing', () => {
  const db = structuredClone(base.db);
  db.racquets.push({ ...db.racquets[0]!, id: 'test4', model: 'Test 4' });
  const issues = validateData(db, base.copy, base.css);
  const missing = issues.filter((i) => i.rule === 'notes-present');
  expect(missing).toHaveLength(72 + 10);
  expect(missing[0]!.where).toBe('toroline-o-toro-tour/test4');
  expect(issues.filter((i) => i.rule === 'pairings-complete')).toHaveLength(82);
});
