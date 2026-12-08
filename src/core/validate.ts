// Data invariants, from v0.990's build_990.py and smoke suite. Pure: they take the assembled
// data (plus the stylesheet text, for tag colours) and return the problems found. Run by the
// Vitest suite, `npm run validate`, and a Vite plugin on every dev start and build.
//
// The schemas (schema.ts) run first and own the shape: fields, types, formats, no unknown
// keys, and the chip token lists (which retired v0.990's feel-tokens and shape-tokens rules,
// the topPick key and "square-textured"). If the shape is wrong only those issues are
// reported; the rules below are content and cross-record checks on well-formed data.
import { FEEL_CHIPS, tokens } from './chips';
import {
  REVIEWS,
  SUMMARY_WORDS,
  TRAITS,
  citedSources,
  isVintage,
  reviewerCount,
  wordCount,
} from './frame';
import { CopySchema, TennisDbSchema } from './schema';
import { feelTokens, stiffnessBand } from './stiffness';
import { GRIP_TAG_COLOURS, STRING_TAG_COLOURS } from './tags';
import type { Copy, Grip, Hybrid, Pairing, StringRec, TennisDb } from './types';
import { GRIP_TYPES } from './types';

export interface Issue {
  rule: string;
  where: string;
  message: string;
}

/** v0.989 neutrality audit: preference, second-person and verdict language in notes. */
export const PREFERENCE_LANGUAGE =
  /\byour\b|\byou\b|\byou're\b|OHBH|one-handed|Selim|\bAvoid\b|\bSkip\b|\bPerfect for\b|\bIdeal for\b|\bdead\b|\bdeadened\b|\bpreference\b/i;

/** v0.990 grip-text audit (build_990.py's pattern, with the smoke suite's broader "connection"). */
export const GRIP_VERDICT_LANGUAGE =
  /\byour?\b|\byou\b|you'll|you've|\bprefer|\bBest for\b|\bBest choice\b|\bideal\b|\bNiche pick\b|gold standard|legendary|\bperfectly\b|\bultimate\b|\bamazing\b|connection|\bconnected\b/i;

/** Grip About boxes (v0.990 smoke suite). */
export const ABOUT_VERDICT_LANGUAGE = /\byour?\b|\bstrong\b|prefer/i;

/**
 * Praise, popularity and reputation, players and pros, dated words and prices: kept out of the
 * notes, the feel and grip texts and the copy since v1.20–v1.22 (the owner's calls), held by the
 * praise-price rule since v1.23. Whole words only; a price is a currency sign before a figure.
 * Left out on purpose: "cost" (a trade-off, "costs precision"), "flagship" and "standard" (the
 * makers' names for their lines), "price" ("control is the price of the power").
 */
export const PRAISE_PRICE_LANGUAGE =
  /(?<![\w-])(?:exceptional(?:ly)?|excellent|outstanding|superior|superb|impressive|remarkable|premium|benchmark|legendary|iconic|famous|renowned|reputation|popular(?:ity)?|best-selling|favou?rites?|world-class|world's|unmatched|unrivall?ed|unbeatable|incredible|amazing|gold standard|top-tier|high-end|elite|reliable|best|finest|greatest|standout|beloved|staple|go-to|most copied|recently|newest|latest|anniversary|budget|inexpensive|cheap(?:er|est)?|affordable|economical|low-cost|lower-cost|pricey|expensive|bargain|priced|pricing|pros|professionals?|ATP|WTA|NCAA|Federer|Djokovic|Nadal|Alcaraz|Sinner|Wawrinka|Tiafoe|Shapovalov|Murray|Sampras|Agassi)(?![\w-])|[€$£]\s?\d/i;

/** Every string in the data or copy, with its path. */
function* textsOf(v: unknown, path: PropertyKey[] = []): Generator<[PropertyKey[], string]> {
  if (typeof v === 'string') yield [path, v];
  else if (v && typeof v === 'object')
    for (const [k, x] of Object.entries(v))
      yield* textsOf(x, [...path, Array.isArray(v) ? Number(k) : k]);
}

/** A tag or a character entity, which plain text never holds. A bare "&" is text. */
export const MARKUP = /<[a-zA-Z/!]|&(#\d+|#x[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/;

const MIN_NOTE_CHARS = 40;

export function allGrips(db: TennisDb): (Grip & { brand: string })[] {
  return Object.entries(db.grips).flatMap(([brand, byType]) =>
    GRIP_TYPES.flatMap((t) => (byType[t] ?? []).map((g) => ({ ...g, brand }))),
  );
}

/** Notes that state a fact the grip bars must back up; checked whenever the text is present. */
interface BarClaim {
  grip: string;
  text: string;
  holds: (db: TennisDb) => boolean;
}

const tack = (g: Grip): number => g.tackiness ?? 0;
const absorb = (g: Grip): number => g.absorption ?? 0;

export const BAR_CLAIMS: readonly BarClaim[] = [
  {
    grip: 'Mega Tac',
    text: "Tourna's highest-tack grip",
    holds: (db) => {
      const tourna = allGrips(db).filter((g) => g.brand === 'tourna');
      return tourna.every((g) => tack(g) <= tack(tourna.find((x) => x.name === 'Mega Tac')!));
    },
  },
  {
    grip: 'Mega Tac',
    text: 'the tackiness data puts Kimony Hi-Soft EX and Yonex Super Grap JP higher',
    holds: (db) => {
      const by = (n: string): Grip | undefined => allGrips(db).find((g) => g.name === n);
      const mega = tack(by('Mega Tac')!);
      // The note's "Yonex Super Grap JP" is the record named "Wet Super Grap (JP)".
      return tack(by('Hi-Soft EX')!) > mega && tack(by('Wet Super Grap (JP)')!) > mega;
    },
  },
  {
    grip: 'Tourna Grip Original',
    text: 'the highest absorption rating in the database',
    holds: (db) => {
      const grips = allGrips(db);
      const original = grips.find((g) => g.name === 'Tourna Grip Original')!;
      return grips.every((g) => absorb(g) <= absorb(original));
    },
  },
];

/**
 * Where a schema issue is, with array indexes replaced by the record's id, or by
 * "item/racquet" for a pairing.
 */
function describePath(root: unknown, path: readonly PropertyKey[]): string {
  let node = root;
  return path
    .map((key) => {
      node = (node as Record<PropertyKey, unknown> | undefined)?.[key];
      const rec = node as { id?: unknown; itemId?: unknown; racquetId?: unknown } | undefined;
      if (typeof key !== 'number') return String(key);
      if (typeof rec?.id === 'string') return rec.id;
      if (typeof rec?.itemId === 'string') return `${rec.itemId}/${String(rec.racquetId)}`;
      return String(key);
    })
    .join('.');
}

/** The data and copy against their schemas; empty when both are well-formed. */
export function schemaIssues(db: unknown, copy: unknown): Issue[] {
  return (
    [
      ['data', db, TennisDbSchema.safeParse(db)],
      ['copy', copy, CopySchema.safeParse(copy)],
    ] as const
  ).flatMap(([name, input, result]) =>
    (result.error?.issues ?? []).map((i) => ({
      rule: 'schema',
      where: `${name}: ${describePath(input, i.path)}`,
      message: i.message,
    })),
  );
}

/**
 * The content and cross-record rules. `year` is the year the data is checked in: it decides
 * which frames are vintage (profile-reviews).
 */
export function validateData(
  db: TennisDb,
  copy: Copy,
  css: string,
  year = new Date().getUTCFullYear(),
): Issue[] {
  const shape = schemaIssues(db, copy);
  if (shape.length) return shape;
  const issues: Issue[] = [];
  const fail = (rule: string, where: string, message: string): void => {
    issues.push({ rule, where, message });
  };
  const duplicates = (ids: string[]): string[] => ids.filter((id, i) => ids.indexOf(id) !== i);
  const racquetIds = db.racquets.map((r) => r.id);
  const rows: (StringRec | Hybrid)[] = [...db.strings, ...db.hybrids];
  const grips = allGrips(db);
  const gutPairings = db.gutHybrids;
  // Each string's and hybrid's pairings, by racquet (normally exactly one per racquet).
  const pairingsOf = new Map<string, Pairing[]>();
  for (const p of db.pairings) {
    const k = `${p.itemId}/${p.racquetId}`;
    pairingsOf.set(k, [...(pairingsOf.get(k) ?? []), p]);
  }

  // ---- neutrality
  for (const p of db.pairings) {
    if (PREFERENCE_LANGUAGE.test(p.note))
      fail('neutral-text', `${p.itemId}/${p.racquetId}`, 'preference or verdict language in note');
  }
  for (const r of rows) {
    if (PREFERENCE_LANGUAGE.test(r.feelSummary))
      fail('neutral-text', `${r.id}/summary`, 'preference or verdict language');
    if (PREFERENCE_LANGUAGE.test(r.feelExpand))
      fail('neutral-text', `${r.id}/expand`, 'preference or verdict language');
  }
  for (const p of gutPairings) {
    if (PREFERENCE_LANGUAGE.test(p.notes))
      fail('neutral-text', p.id, 'preference or verdict language in note');
  }
  for (const g of grips) {
    if (GRIP_VERDICT_LANGUAGE.test([g.notes, g.feelSummary, g.feelExpand].join(' '))) {
      fail('neutral-grip-text', g.id, 'second-person or verdict language');
    }
  }
  for (const [brand, about] of Object.entries(copy.gripAbout)) {
    if (ABOUT_VERDICT_LANGUAGE.test(about.replace(/<[^>]+>/g, ''))) {
      fail('neutral-grip-text', `about/${brand}`, 'verdict language in About box');
    }
  }
  for (const r of db.racquets) {
    const p = r.profile;
    if (!p) continue;
    const texts: [string, string][] = [
      ['edition', p.edition],
      ['summary', p.summary],
      ...p.construction.map((c): [string, string] => [`construction/${c.name}`, c.text]),
      ...TRAITS.flatMap((t): [string, string][] => {
        const trait = p.traits[t];
        return trait ? [[t, trait.basis]] : [];
      }),
    ];
    for (const [part, text] of texts) {
      if (PREFERENCE_LANGUAGE.test(text))
        fail('neutral-text', `${r.id}/profile/${part}`, 'preference or verdict language');
    }
  }

  // ---- frame profiles (since v1.12; frame.ts): one per racket, every claim tied to its
  // sources, every trait backed by a review or players' reports, a summary of about 50 words,
  // and since v1.26 five reviewers, or one for a vintage frame
  for (const r of db.racquets) {
    const p = r.profile;
    if (!p) {
      fail('profile-present', r.id, 'no frame profile');
      continue;
    }
    const kinds = new Map(p.sources.map((s) => [s.id, s.kind]));
    for (const id of duplicates(p.sources.map((s) => s.id)))
      fail('profile-sources', `${r.id}/${id}`, 'duplicate source id');
    const cited = citedSources(p);
    for (const id of new Set(cited)) {
      if (!kinds.has(id))
        fail('profile-sources', `${r.id}/${id}`, 'cites a source the profile does not list');
    }
    for (const s of p.sources) {
      if (!cited.includes(s.id))
        fail('profile-sources', `${r.id}/${s.id}`, 'source listed but never cited');
    }
    const { sources: specSources, ...figures } = p.specs;
    if (Object.values(figures).some((v) => v !== null) && specSources.length === 0)
      fail('profile-sources', `${r.id}/specs`, 'specs without a source');
    for (const t of TRAITS) {
      const trait = p.traits[t];
      if (
        trait &&
        !trait.sources.some((id) => kinds.get(id) === 'review' || kinds.get(id) === 'players')
      )
        fail(
          'profile-evidence',
          `${r.id}/${t}`,
          "a trait needs a review or players' reports, not articles alone",
        );
    }
    const vintage = isVintage(p, year);
    const need = vintage ? REVIEWS.vintageMin : REVIEWS.min;
    const reviewers = reviewerCount(p);
    if (reviewers < need)
      fail(
        'profile-reviews',
        r.id,
        `${reviewers} hands-on reviewers, not ${need}${vintage ? ' (vintage)' : ''}`,
      );
    const words = wordCount(p.summary);
    if (words < SUMMARY_WORDS.min || words > SUMMARY_WORDS.max)
      fail(
        'profile-summary',
        r.id,
        `summary is ${words} words, not ${SUMMARY_WORDS.min}–${SUMMARY_WORDS.max}`,
      );
  }

  // ---- plain text: since v1.0 nothing in data/ is HTML (the copy in content/ still is)
  const plainText = (v: unknown, path: PropertyKey[]): void => {
    if (typeof v === 'string') {
      if (MARKUP.test(v)) fail('plain-text', describePath(db, path), 'a tag or an entity in text');
    } else if (v && typeof v === 'object') {
      for (const [k, x] of Object.entries(v))
        plainText(x, [...path, Array.isArray(v) ? Number(k) : k]);
    }
  };
  plainText(db, []);

  // ---- notes present for every racquet
  for (const r of rows) {
    for (const rid of racquetIds) {
      const note = pairingsOf.get(`${r.id}/${rid}`)?.[0]?.note ?? '';
      if (note.trim().length < MIN_NOTE_CHARS)
        fail('notes-present', `${r.id}/${rid}`, 'note missing or shorter than 40 characters');
    }
  }
  for (const p of gutPairings) {
    if ((p.notes ?? '').trim().length < MIN_NOTE_CHARS)
      fail('notes-present', p.id, 'gut pairing note missing or short');
  }

  // ---- feel chips
  // Firm and Soft come from the band (stiffness.ts: feelTokens), so they always agree with it;
  // v0.990's firm-xor-soft and firm-soft-band rules hold by construction since v1.1.
  for (const r of rows) {
    const feel = tokens(feelTokens(r));
    const crispTag = r.feelTags.includes('Crisp') || /crisp/i.test(r.feelSummary);
    if (feel.includes('crisp') !== crispTag)
      fail('crisp-tag', r.id, 'Crisp chip and Crisp tag/summary disagree');
  }
  // ---- stiffness figures
  for (const s of db.strings) {
    const figure = s.stiffness.figure;
    if (!figure) continue;
    const k = figure.kgPerMm;
    if (typeof k !== 'number' && k.min >= k.max)
      fail('stiffness-range', s.id, `range ${k.min}–${k.max} runs backwards`);
    if ((figure.source === 'legacy') !== (figure.retrieved === null))
      fail(
        'stiffness-provenance',
        s.id,
        'a legacy figure has no retrieval date; any other source needs one',
      );
    if ((figure.source === 'Racketpedia') !== (figure.pages !== undefined))
      fail(
        'stiffness-provenance',
        s.id,
        'a Racketpedia figure names its pages; no other figure has any',
      );
  }
  for (const chip of FEEL_CHIPS) {
    if (!db.strings.some((s) => tokens(feelTokens(s)).includes(chip.value))) {
      fail('feel-chip-coverage', chip.value, 'feel chip matches no single string');
    }
  }

  // ---- grips: every type matches its chip, nothing untagged
  for (const g of grips) {
    const feel = tokens(g.gripFeelAttr);
    if (!g.gripFeelAttr) fail('grip-tags', g.id, 'untagged grip');
    if (g.gripType === 'dry' && !feel.includes('dry'))
      fail('grip-tags', g.id, 'dry grip does not match the Dry chip');
    if (g.gripType === 'wet' && !feel.includes('tacky'))
      fail('grip-tags', g.id, 'wet grip does not match the Tacky chip');
    if (
      g.gripType === 'replacement' &&
      (g.material ?? g.name).includes('eather') &&
      !feel.includes('leather')
    ) {
      fail('grip-tags', g.id, 'leather replacement grip does not match the Leather chip');
    }
  }

  // ---- tag colours: tags.ts gives each label one colour (the schema allows only its labels,
  // which retired v0.990's tag-variant rule in v1.4); every colour needs its CSS rule
  const variants = new Set([
    ...Object.values(STRING_TAG_COLOURS),
    ...Object.values(GRIP_TAG_COLOURS),
  ]);
  for (const v of variants) {
    if (!new RegExp(String.raw`\.tag-${v}\s*\{`).test(css))
      fail('tag-css', v, `no CSS rule for .tag-${v}`);
  }
  // Every grip brand gets a coloured header while a grip filter spans all brands.
  for (const brand of Object.keys(db.grips)) {
    if (!new RegExp(String.raw`\.gfilter-header-${brand}\s*\{`).test(css))
      fail('grip-header-css', brand, `no CSS rule for .gfilter-header-${brand}`);
  }

  // ---- claims in notes that rest on bar values
  for (const claim of BAR_CLAIMS) {
    const g = grips.find((x) => x.name === claim.grip);
    if (!g) {
      fail('bar-claims', claim.grip, 'grip named by a claim is missing');
      continue;
    }
    const text = [g.notes, g.feelSummary, g.feelExpand].join(' ');
    if (text.includes(claim.text) && !claim.holds(db)) {
      fail('bar-claims', g.id, `"${claim.text}" is not backed by the bars`);
    }
  }

  // ---- integrity
  for (const id of duplicates([...rows.map((r) => r.id), ...grips.map((g) => g.id)]))
    fail('ids-unique', id, 'duplicate id');
  for (const id of duplicates([...gutPairings.map((p) => p.id), ...db.gutStrings.map((g) => g.id)]))
    fail('ids-unique', id, 'duplicate id');
  for (const id of duplicates(racquetIds)) fail('ids-unique', id, 'duplicate racquet id');
  for (const r of rows) {
    if (!db.brandsStrings[r.brand]) fail('brand-refs', r.id, `unknown brand "${r.brand}"`);
    for (const rid of racquetIds) {
      const count = pairingsOf.get(`${r.id}/${rid}`)?.length ?? 0;
      if (count !== 1)
        fail('pairings-complete', `${r.id}/${rid}`, `${count} pairings, expected exactly one`);
    }
  }
  const itemKinds = new Map<string, string>([
    ...db.strings.map((s) => [s.id, 'string'] as const),
    ...db.hybrids.map((h) => [h.id, 'hybrid'] as const),
  ]);
  for (const p of db.pairings) {
    const where = `${p.itemId}/${p.racquetId}`;
    if (itemKinds.get(p.itemId) !== p.itemKind)
      fail('pairing-refs', where, `no ${p.itemKind} with id "${p.itemId}"`);
    if (!racquetIds.includes(p.racquetId)) fail('pairing-refs', where, 'unknown racquet');
    if (p.tension.kind === 'range' && p.tension.minKg > p.tension.maxKg)
      fail('tension-range', where, `range ${p.tension.minKg}–${p.tension.maxKg} runs backwards`);
  }
  for (const p of gutPairings) {
    if (!racquetIds.includes(p.racquetId))
      fail('gut-racquets', p.id, `gut pairing for an unknown racquet "${p.racquetId}"`);
  }
  const stringIds = new Set([...db.strings, ...db.hybrids].map((s) => s.id));
  const gutIds = new Set(db.gutStrings.map((g) => g.id));
  const singleStringIds = new Set(db.strings.map((s) => s.id));
  for (const h of db.hybrids) {
    for (const side of [h.mains, h.crosses]) {
      if (side.stringId !== null && !singleStringIds.has(side.stringId))
        fail('hybrid-string-refs', h.id, `unknown stringId "${side.stringId}"`);
      else if (side.stringId !== null) {
        // Since v1.2 a side's label names its string's band ("Hexagonal · Very Firm").
        const linked = db.strings.find((s) => s.id === side.stringId)!;
        const band = stiffnessBand(linked.stiffness);
        if (side.shapeFeelLabel.split(' · ')[1] !== band)
          fail('hybrid-side-band', h.id, `"${side.shapeFeelLabel}": ${linked.name} is ${band}`);
      }
    }
  }
  for (const p of gutPairings) {
    for (const side of [p.mains, p.crosses]) {
      const ok = side.stringId.startsWith('gut-')
        ? gutIds.has(side.stringId)
        : stringIds.has(side.stringId);
      if (!ok) fail('gut-string-refs', p.id, `unknown stringId "${side.stringId}"`);
    }
  }
  for (const [brand, footer] of Object.entries(copy.brandFooters)) {
    if (!db.brandsStrings[brand])
      fail('copy-refs', `footer/${brand}`, 'footer for an unknown brand');
    for (const rid of Object.keys(footer.byRacquet ?? {})) {
      if (!racquetIds.includes(rid))
        fail('copy-refs', `footer/${brand}/${rid}`, 'override for an unknown racquet');
    }
  }
  for (const brand of Object.keys(copy.hybridCards)) {
    if (!db.brandsStrings[brand])
      fail('copy-refs', `hybrid-card/${brand}`, 'card for an unknown brand');
  }
  for (const brand of Object.keys(copy.gripAbout)) {
    if (!db.grips[brand])
      fail('copy-refs', `about/${brand}`, 'About box for an unknown grip brand');
  }

  // ---- "racket", never "racquet", in anything a reader sees (since v1.8). Keys are code
  // (racquetId, byRacquet) and keep the old spelling, and so do the frame sources' web
  // addresses (since v1.12, the owner's call): a source shows its title as the link text, never
  // the address.
  const shown: [PropertyKey[], string, string][] = [
    ...[...textsOf(db)].map(([p, t]): [PropertyKey[], string, string] => [
      p,
      t,
      describePath(db, p),
    ]),
    ...[...textsOf(copy)].map(([p, t]): [PropertyKey[], string, string] => [
      p,
      t,
      ['copy', ...p].join('.'),
    ]),
  ];
  for (const [path, text, where] of shown) {
    if (/racquet/i.test(text) && path.at(-1) !== 'url')
      fail('racket', where, '"racquet" in text; the app says "racket"');
  }

  // ---- no praise, popularity, players, dated words or prices in anything a reader sees (since
  // v1.23). The gut cards' price field stays (the owner's call, v1.20); the frame sources'
  // titles and addresses are the sources' own words and are never shown.
  for (const [path, text, where] of shown) {
    if (path.at(-1) === 'url' || path.at(-1) === 'priceNote' || path.includes('sources')) continue;
    const m = PRAISE_PRICE_LANGUAGE.exec(text);
    if (m) fail('praise-price', where, `"${m[0]}": no praise, players, dates or prices in text`);
  }

  // ---- retired in v0.989 (a topPick key or "square-textured" now fails the schemas)
  if (/[Cc]onnected/.test(JSON.stringify(db)))
    fail('retired', 'data', '"Connected" vocabulary present');

  return issues;
}
