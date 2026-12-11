// The data must still hold exactly the v0.990 data. Since v0.995 it is stored differently
// (pairings.json, numeric tensions, gut pairings as a list), so it is converted back to the
// v0.990 shape, tensions printed by the app's own tensionLabel, and compared value for value:
// every key and every value, arrays in order. (Until v0.994 this was a byte comparison. Key
// order inside a record can no longer match, because v0.990 put perRacquet mid-record in some
// records, and key order carries no meaning in JSON.)
//
// Since v1.1 the stiffness labels and Firm/Soft chips are derived by a rule that moves 33 labels
// and 8 chips. The blob is compared with that declared change applied to it, by the same code
// that patches the legacy page in the parity suite (V0990_STIFFNESS_RULE), so everything else is
// still checked value for value. v1.2's edits to the stiffness words in 23 texts and 14 hybrid
// side labels are applied the same way (V0990_TEXT_EDITS, patch G), and v1.3's stiffness scale
// (V0990_STIFFNESS_SCALE, patch H), which also changes one sentence in the brand footers.
// v1.8's "racket" for "racquet" (scripts/racket-spelling.ts) changes one note, four grip texts
// and the Yonex About box; each is applied here, or undone on the copy, phrase by phrase.
// v1.11 corrects the Regna 100's RA from 64 to 65 (scripts/regna-ra.ts): the figure, and "64 RA"
// in the 67 Regna notes that cite it, applied after the other text edits. v1.29 corrects the Pro
// Tour 630's head size from 98 to 95 sq in, its strung area (scripts/vintage-heads.ts), applied
// with it; none of its notes gives the size.
// v1.13 adds the Pure Drive 2025, a racket v0.990 never had: it is set aside with its 82
// pairings and 7 gut pairings before the conversion (ADDED_RACQUETS), and nothing else is.
// v1.14 adds the EZONE 100 2025, v1.15 the Pure Aero 2026, v1.16 the Pro Staff 97 Classic,
// v1.17 the Blade 98 v10, v1.18 the Speed MP 2026 and the Clash 100 v3, v1.24 the VCORE 100
// 2026 and the Pure Aero 98 2026, v1.26 the Radical MP 2025 and the Gravity Tour 2025, v1.27 the
// Boom MP 2026 and the Ultra 100 v5, v1.28 the Blade 100 v10 and the EZONE 98 2025, v1.29 the
// Ti.Radical MP, and v1.30 the Prince Tour 98 2026 the same way.
// v1.31 adds Gosen, a string brand v0.990 never had: the brand, its 6 strings and their 120
// pairings (20 rackets each) are set aside first (ADDED_STRING_BRANDS), then the rackets.
// v1.15 also names a split's sides ("Mains 23 / Crosses 24"); v0.990 printed "23/24", so the
// conversion prints splits that way (legacyTension) and every other kind by tensionLabel.
// v1.19 revises every note of the three original rackets (scripts/revise-notes.ts): 246
// pairing notes and 21 gut notes, each replaced whole by its declared text, applied last.
// v1.20 revises 46 fields of 28 grips and the two gut string descriptions the same way
// (scripts/revise-grips.ts), and the three grip About boxes and the gut intro, which are undone
// on the copy before it meets v0.990's. v1.21 revises 24 feel texts of 19 strings and 3 hybrids
// the same way (scripts/revise-feel.ts). v1.22 takes praise and price words out of 122 notes
// (scripts/revise-note-words.ts); the 38 on the three original rackets are applied here, after
// v1.19's texts, and the other 84 are set aside with their rackets. v1.23 drops "Premium" from
// Pro Tour Leather's spec line, the one word the new praise-price rule found. v1.25 revises the
// Percept 100D's 82 pairing notes and 7 gut notes for its new feel word, neutral
// (scripts/revise-percept-notes.ts), each replaced whole after v1.22's text, applied last.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, test } from 'vitest';
import { assembleDb, copy } from '../../src/core/db';
import { racquetLabel } from '../../src/core/labels';
import { tensionLabel } from '../../src/core/pairings';
import { ratingBar, type RatingAxis } from '../../src/core/ratings';
import type { GutPairing, Hybrid, Tension, TennisDb } from '../../src/core/types';
import { feelTokens, stiffnessBar } from '../../src/core/stiffness';
import { GRIP_TAG_COLOURS, STRING_TAG_COLOURS } from '../../src/core/tags';
import { specHtml } from '../../src/ui/tables';
import { GRIP_TAG_CHANGES } from '../../scripts/derive-tag-colours';
import { RACKET_ABOUT_EDITS, RACKET_GRIP_EDITS } from '../../scripts/racket-spelling';
import { REGNA_RA } from '../../scripts/regna-ra';
import { REVISED_FEEL } from '../../scripts/revise-feel';
import { REVISED_GRIPS } from '../../scripts/revise-grips';
import { PT630_HEAD } from '../../scripts/vintage-heads';
import { REVISED_NOTE_WORDS } from '../../scripts/revise-note-words';
import { REVISED_NOTES } from '../../scripts/revise-notes';
import { REVISED_PERCEPT_NOTES } from '../../scripts/revise-percept-notes';
import { STIFFNESS_WORD_EDITS } from '../../scripts/stiffness-words';
import { NEW_BAR_SENTENCE, OLD_BAR_SENTENCE } from '../../scripts/derive-stiffness-widths';
import {
  V0990_ALL_TEXT_EDITS,
  V0990_RATING_WORDS,
  V0990_RECHECK_LABELS,
  V0990_STIFFNESS_RULE,
  V0990_STIFFNESS_SCALE,
  V0990_TEXT_EDITS,
} from './v0990-changes';

const legacyHtml = readFileSync(
  fileURLToPath(new URL('../../legacy/tennis_equipmentdb_v0_990.html', import.meta.url)),
  'utf8',
);
const legacyJson = legacyHtml.match(
  /<script id="tennis-data" type="application\/json">([\s\S]*?)<\/script>/,
)![1]!;

/** Rackets added since v0.990, with how many pairings and gut pairings each brought. */
const ADDED_RACQUETS = [
  { id: 'puredrive2025', pairings: 82, gutHybrids: 7 },
  { id: 'ezone1002025', pairings: 82, gutHybrids: 7 },
  { id: 'pureaero2026', pairings: 82, gutHybrids: 7 },
  { id: 'prostaff97classic', pairings: 82, gutHybrids: 7 },
  { id: 'blade98v10', pairings: 82, gutHybrids: 7 },
  { id: 'speedmp2026', pairings: 82, gutHybrids: 7 },
  { id: 'clash100v3', pairings: 82, gutHybrids: 7 },
  { id: 'vcore1002026', pairings: 82, gutHybrids: 7 },
  { id: 'pureaero982026', pairings: 82, gutHybrids: 7 },
  { id: 'radicalmp2025', pairings: 82, gutHybrids: 7 },
  { id: 'gravitytour2025', pairings: 82, gutHybrids: 7 },
  { id: 'boommp2026', pairings: 82, gutHybrids: 7 },
  { id: 'ultra100v5', pairings: 82, gutHybrids: 7 },
  { id: 'blade100v10', pairings: 82, gutHybrids: 7 },
  { id: 'ezone982025', pairings: 82, gutHybrids: 7 },
  { id: 'tiradicalmp', pairings: 82, gutHybrids: 7 },
  { id: 'tour982026', pairings: 82, gutHybrids: 7 },
] as const;

/** String brands added since v0.990, with how many strings and pairings each brought. */
const ADDED_STRING_BRANDS = [{ id: 'gosen', strings: 6, pairings: 120 }] as const;

/**
 * The data without the string brands and rackets added since v0.990; asserts each took exactly
 * its own. The brands go first, so each added racket then holds v0.990's 82 items.
 */
function withoutAdded(db: TennisDb): TennisDb {
  const brands = new Set<string>(ADDED_STRING_BRANDS.map((b) => b.id));
  for (const b of ADDED_STRING_BRANDS) {
    expect(db.brandsStrings[b.id]).toBeDefined();
    const own = new Set(db.strings.filter((s) => s.brand === b.id).map((s) => s.id));
    expect(own.size).toBe(b.strings);
    expect(db.hybrids.filter((h) => h.brand === b.id)).toHaveLength(0);
    expect(db.pairings.filter((p) => own.has(p.itemId))).toHaveLength(b.pairings);
  }
  const addedStrings = new Set(db.strings.filter((s) => brands.has(s.brand)).map((s) => s.id));
  const base: TennisDb = {
    ...db,
    brandsStrings: Object.fromEntries(
      Object.entries(db.brandsStrings).filter(([id]) => !brands.has(id)),
    ),
    strings: db.strings.filter((s) => !brands.has(s.brand)),
    pairings: db.pairings.filter((p) => !addedStrings.has(p.itemId)),
  };
  const ids = new Set<string>(ADDED_RACQUETS.map((r) => r.id));
  for (const r of ADDED_RACQUETS) {
    expect(base.racquets.filter((x) => x.id === r.id)).toHaveLength(1);
    expect(base.pairings.filter((p) => p.racquetId === r.id)).toHaveLength(r.pairings);
    expect(base.gutHybrids.filter((g) => g.racquetId === r.id)).toHaveLength(r.gutHybrids);
  }
  return {
    ...base,
    racquets: base.racquets.filter((r) => !ids.has(r.id)),
    pairings: base.pairings.filter((p) => !ids.has(p.racquetId)),
    gutHybrids: base.gutHybrids.filter((g) => !ids.has(g.racquetId)),
  };
}

/** v1.6 stores a rating as its score (v0.999-v1.5: { score, label }); v0.990 had the bar. */
function withBars<T extends object>(rec: T, fields: readonly RatingAxis[]): T {
  const copy = { ...rec } as Record<string, unknown>;
  for (const field of fields) {
    const score = copy[field] as number | null | undefined;
    if (score !== null && score !== undefined) copy[field] = ratingBar(field, score);
  }
  return copy as T;
}

/** A tension as v0.990 printed it: a split as "23/24", every other kind by tensionLabel. */
const legacyTension = (t: Tension): string =>
  t.kind === 'split' ? `${t.mainsKg}/${t.crossesKg}` : tensionLabel(t);

/** TENNIS_DB as v0.990 stored it: perRacquet inside each item, gut pairings keyed by racquet. */
function toV0990(db: TennisDb): unknown {
  const { pairings, ...rest } = db;
  const perRacquet = (itemId: string) =>
    Object.fromEntries(
      pairings
        .filter((p) => p.itemId === itemId)
        .map((p) => [p.racquetId, { tension: legacyTension(p.tension), note: p.note }]),
    );
  // v0.996 linked each hybrid side to its string; v0.990 had only the name.
  const withoutLink = (side: Hybrid['mains']) => {
    const copy: Partial<Hybrid['mains']> = { ...side };
    delete copy.stringId;
    return copy;
  };
  type V0990GutPairing = Omit<GutPairing, 'racquetId' | 'tension'> & { tension: string };
  const gut: Record<string, V0990GutPairing[]> = {};
  for (const { racquetId, ...p } of db.gutHybrids) {
    (gut[racquetId] ??= []).push({
      ...withBars(p, ['power', 'spin', 'comfort', 'gutProtection']),
      tension: legacyTension(p.tension),
    });
  }
  return {
    ...rest,
    // v0.997 stores head size and pattern as values and derives the label.
    racquets: db.racquets.map((r) => ({
      id: r.id,
      brand: r.brand,
      model: r.model,
      headSize: `${r.headSizeSqIn} sq in`,
      pattern: `${r.pattern.mains}×${r.pattern.crosses}`,
      ra: r.ra,
      label: racquetLabel(r),
    })),
    // v0.998 stores stiffness as a figure (v1.1: the band derived from it); v0.990 had the
    // label. v1.1 derives Firm/Soft from the band; v0.990 stored them with the other tokens.
    strings: db.strings.map((s) => ({
      ...withBars(s, ['power', 'spin', 'control', 'comfort']),
      feelAttr: feelTokens(s),
      // v1.4 stores a tag's label; the colour comes from the table.
      feelTags: s.feelTags.map((label) => ({ label, variant: STRING_TAG_COLOURS[label] })),
      stiffness: stiffnessBar(s.stiffness),
      perRacquet: perRacquet(s.id),
    })),
    hybrids: db.hybrids.map((h) => ({
      ...withBars(h, ['power', 'spin']),
      feelAttr: feelTokens(h),
      feelTags: h.feelTags.map((label) => ({ label, variant: STRING_TAG_COLOURS[label] })),
      stiffness: stiffnessBar(h.stiffness),
      mains: withoutLink(h.mains),
      crosses: withoutLink(h.crosses),
      perRacquet: perRacquet(h.id),
    })),
    grips: Object.fromEntries(
      Object.entries(db.grips).map(([brand, byType]) => [
        brand,
        Object.fromEntries(
          Object.entries(byType).map(([type, list]) => [
            type,
            list.map((g) => ({
              ...withBars(g, ['tackiness', 'absorption', 'durability']),
              // v1.0 stores a spec as { text, emphasis }; v0.990 had the markup the page draws.
              specs: g.specs.map((s) => specHtml(s).value),
              feelTags: g.feelTags.map((label) => ({ label, variant: GRIP_TAG_COLOURS[label] })),
            })),
          ]),
        ),
      ]),
    ),
    gutHybrids: gut,
  };
}

/**
 * The v0.990 blob with the declared changes applied: v1.1's stiffness rule (33 labels, 8 chips)
 * v1.2's stiffness words (23 texts, 14 hybrid side labels), v1.3's scale (78 bars) and v1.4's
 * grip tag colours (5 tags).
 */
const applyStiffnessRule = new Function(`return ${V0990_STIFFNESS_RULE}`)() as (db: unknown) => unknown;
const applyTextEdits = new Function(`return ${V0990_TEXT_EDITS}`)() as (
  db: unknown,
  edits: typeof STIFFNESS_WORD_EDITS,
) => unknown[];
const applyStiffnessScale = new Function(`return ${V0990_STIFFNESS_SCALE}`)() as (
  db: unknown,
  expected?: number,
) => unknown;
const applyRatingWords = new Function(`return ${V0990_RATING_WORDS}`)() as (db: unknown) => number;
const expected = (): unknown => {
  const db = applyStiffnessScale(applyStiffnessRule(JSON.parse(legacyJson))) as {
    strings: { id: string; stiffness: { label: string } }[];
  };
  // v1.5: the re-check's five labels, then their bars on the scale.
  for (const [id, was, now] of V0990_RECHECK_LABELS) {
    const s = db.strings.find((x) => x.id === id)!;
    expect(s.stiffness.label).toBe(was);
    s.stiffness.label = now;
  }
  applyStiffnessScale(db, 4);
  // v1.6: every rating's word from its score (patch K).
  expect(applyRatingWords(db)).toBe(137);
  // 39 fields until v1.7; v1.8's "racket" adds Revolution's Regna note; v1.11's Regna RA adds
  // the 58 of its 67 notes that no earlier edit touched (98).
  expect(applyTextEdits(db, V0990_ALL_TEXT_EDITS)).toHaveLength(98);
  // v1.11: the Regna 100 at 65 RA (scripts/regna-ra.ts).
  const regna = (db as unknown as { racquets: { id: string; ra: number }[] }).racquets.find(
    (r) => r.id === REGNA_RA.racquet,
  )!;
  expect(regna.ra).toBe(REGNA_RA.from);
  regna.ra = REGNA_RA.to;
  // v1.29: the Pro Tour 630 at 95 sq in, its strung area (scripts/vintage-heads.ts).
  const pt630 = (
    db as unknown as { racquets: { id: string; headSize: string }[] }
  ).racquets.find((r) => r.id === PT630_HEAD.racquet)!;
  expect(pt630.headSize).toBe(`${PT630_HEAD.from} sq in`);
  pt630.headSize = `${PT630_HEAD.to} sq in`;
  // v1.4: the five grip tags that took their label's majority colour (patch I).
  type V0990Grip = { id: string; feelTags: { label: string; variant: string }[] };
  const grips = Object.values(
    (db as unknown as { grips: Record<string, Record<string, V0990Grip[]>> }).grips,
  )
    .flatMap((byType) => Object.values(byType).flat());
  for (const c of GRIP_TAG_CHANGES) {
    const tag = grips.find((g) => g.id === c.gripId)!.feelTags.find((t) => t.label === c.label)!;
    expect(tag.variant).toBe(c.from);
    tag.variant = c.to;
  }
  // v1.8: "racket" in four grip texts.
  for (const e of RACKET_GRIP_EDITS) {
    const g = grips.find((x) => x.id === e.gripId) as unknown as Record<string, string>;
    expect(g[e.field]!.split(e.from)).toHaveLength(2);
    g[e.field] = g[e.field]!.replace(e.from, () => e.to);
  }
  // v1.19: the three rackets' 246 pairing notes and 21 gut notes, each replaced whole
  // (scripts/revise-notes.ts), after the earlier edits to some of them.
  type V0990Item = { id: string; perRacquet: Record<string, { note: string }> };
  const items = [
    ...(db as unknown as { strings: V0990Item[] }).strings,
    ...(db as unknown as { hybrids: V0990Item[] }).hybrids,
  ];
  const revised = Object.entries(REVISED_NOTES.pairings);
  expect(revised).toHaveLength(246);
  for (const [key, to] of revised) {
    const [id, racquet] = key.split('|') as [string, string];
    const holder = items.find((x) => x.id === id)!.perRacquet[racquet]!;
    expect(holder.note).not.toBe(to);
    holder.note = to;
  }
  const gutNotes = Object.values(
    (db as unknown as { gutHybrids: Record<string, { id: string; notes: string }[]> }).gutHybrids,
  ).flat();
  const revisedGut = Object.entries(REVISED_NOTES.gut);
  expect(revisedGut).toHaveLength(21);
  for (const [id, to] of revisedGut) {
    const g = gutNotes.find((x) => x.id === id)!;
    expect(g.notes).not.toBe(to);
    g.notes = to;
  }
  // v1.20: 46 fields of 28 grips, each replaced whole (scripts/revise-grips.ts), after v1.8's
  // "racket" in two of them.
  let gripFields = 0;
  for (const [id, fields] of Object.entries(REVISED_GRIPS.grips)) {
    const g = grips.find((x) => x.id === id) as unknown as Record<string, string>;
    for (const [field, { from, to }] of Object.entries(fields)) {
      expect(g[field]).toBe(from);
      g[field] = to;
      gripFields++;
    }
  }
  expect(gripFields).toBe(46);
  // v1.20 also: the two gut string cards' descriptions.
  const gutStrings = (db as unknown as { gutStrings: { id: string; description: string }[] })
    .gutStrings;
  const revisedGutStrings = Object.entries(REVISED_GRIPS.gutStrings);
  expect(revisedGutStrings).toHaveLength(2);
  for (const [id, { from, to }] of revisedGutStrings) {
    const g = gutStrings.find((x) => x.id === id)!;
    expect(g.description).toBe(from);
    g.description = to;
  }
  // v1.21: 24 feel texts of 19 strings and 3 hybrids, each replaced whole (scripts/revise-feel.ts),
  // after v1.2's stiffness words in two of them (Poly Tour Strike, Poly Tour Drive).
  type V0990Feel = { id: string; feelSummary: string; feelExpand: string };
  let feelFields = 0;
  for (const kind of ['strings', 'hybrids'] as const) {
    const rows = (db as unknown as Record<typeof kind, V0990Feel[]>)[kind];
    for (const [id, fields] of Object.entries(REVISED_FEEL[kind])) {
      const row = rows.find((x) => x.id === id)!;
      for (const [field, { from, to }] of Object.entries(fields)) {
        const f = field as 'feelSummary' | 'feelExpand';
        expect(row[f]).toBe(from);
        row[f] = to;
        feelFields++;
      }
    }
  }
  expect(feelFields).toBe(24);
  // v1.22: praise and price words out of the notes (scripts/revise-note-words.ts), each note
  // replaced whole after v1.19's text. The three original rackets' 33 pairing notes and 5 gut
  // notes; the seven newer rackets' are set aside with them.
  let wordNotes = 0;
  for (const racquet of ['regna', 'percept', 'headpt630']) {
    for (const [id, { from, to }] of Object.entries(REVISED_NOTE_WORDS.pairings[racquet]!)) {
      const holder = items.find((x) => x.id === id)!.perRacquet[racquet]!;
      expect(holder.note).toBe(from);
      holder.note = to;
      wordNotes++;
    }
  }
  for (const g of gutNotes) {
    const change = REVISED_NOTE_WORDS.gut[g.id];
    if (!change) continue;
    expect(g.notes).toBe(change.from);
    g.notes = change.to;
    wordNotes++;
  }
  expect(wordNotes).toBe(38);
  // v1.23: Pro Tour Leather's spec line, "Premium calf leather", without its praise word.
  type V0990Specs = { id: string; specs: string[] };
  const leather = (grips as unknown as V0990Specs[]).find((g) => g.id === 'tourna-pro-tour-leather')!;
  expect(leather.specs.indexOf('Premium calf leather')).toBe(2);
  leather.specs[2] = 'Calf leather';
  // v1.25: the Percept's 82 pairing notes and 7 gut notes for its neutral feel
  // (scripts/revise-percept-notes.ts), each replaced whole after v1.22's text.
  let perceptNotes = 0;
  for (const [id, { from, to }] of Object.entries(REVISED_PERCEPT_NOTES.pairings)) {
    const holder = items.find((x) => x.id === id)!.perRacquet['percept']!;
    expect(holder.note).toBe(from);
    holder.note = to;
    perceptNotes++;
  }
  for (const [id, { from, to }] of Object.entries(REVISED_PERCEPT_NOTES.gut)) {
    const g = gutNotes.find((x) => x.id === id)!;
    expect(g.notes).toBe(from);
    g.notes = to;
    perceptNotes++;
  }
  expect(perceptNotes).toBe(89);
  return db;
};

describe('data/ against legacy v0.990', () => {
  test('converted back to the v0.990 shape, it equals the embedded blob with the declared moves', () => {
    expect(toV0990(withoutAdded(assembleDb()))).toStrictEqual(expected());
  });

  test('and serialises to the same length (no character lost or added)', () => {
    expect(JSON.stringify(toV0990(withoutAdded(assembleDb()))).length).toBe(JSON.stringify(expected()).length);
  });

  test('assembleDb returns independent copies', () => {
    const a = assembleDb();
    a.strings[0]!.name = 'changed';
    expect(assembleDb().strings[0]!.name).toBe('O-Toro Tour');
  });
});

describe('content/copy.json against legacy v0.990', () => {
  // v1.3 changed one sentence in every footer; the rest must still be v0.990's, verbatim.
  const db = assembleDb();
  const footers = Object.entries(copy.brandFooters).flatMap(([brand, f]) => {
    const name = db.brandsStrings[brand]!.name;
    return [f.default, ...Object.values(f.byRacquet ?? {})].map((text) => {
      expect(text).toContain(NEW_BAR_SENTENCE(name));
      return text.replace(NEW_BAR_SENTENCE(name), () => OLD_BAR_SENTENCE(name));
    });
  });
  const cards = Object.values(copy.hybridCards).flatMap((c) => [c.heading, c.intro]);
  const legendText = [...copy.legends.strings, ...copy.legends.grips].flatMap((l) => [
    l.swatch,
    l.label,
  ]);

  // v1.20 replaced the three About boxes whole and v1.8 changed "racquet" to "racket" in one;
  // both undone here, in that order, and the rest is v0.990's.
  expect(Object.keys(REVISED_GRIPS.about)).toHaveLength(3);
  const about = Object.entries(copy.gripAbout).map(([brand, text]) => {
    const revised = REVISED_GRIPS.about[brand];
    if (revised) expect(text).toBe(revised.to);
    return RACKET_ABOUT_EDITS.filter((e) => e.brand === brand).reduce(
      (t, e) => {
        expect(t.split(e.to)).toHaveLength(2);
        return t.replace(e.to, () => e.from);
      },
      revised ? revised.from : text,
    );
  });

  test.each([...footers, ...cards, ...about, ...legendText])(
    'appears verbatim in the legacy source: %s',
    (text) => {
      expect(legacyHtml.includes(text)).toBe(true);
    },
  );

  test('gut intro matches the concatenated literals in the tennis-gut script', () => {
    const literals = legacyHtml
      .match(/'<div class="gut-intro-blurb">'([\s\S]*?)\+\s*'<\/div>'/)![1]!
      .match(/'((?:[^'\\]|\\.)*)'/g)!
      .map((s) => s.slice(1, -1))
      .join('');
    // v1.20 rewrote it (scripts/revise-grips.ts); the text it replaced is v0.990's.
    expect(copy.gutIntro).toBe(REVISED_GRIPS.gutIntro.to);
    expect(REVISED_GRIPS.gutIntro.from).toBe(literals);
  });
});
