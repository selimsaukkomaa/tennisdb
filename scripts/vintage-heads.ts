// v1.29: the two vintage Heads at 95 sq in, their strung area, instead of the 98 Head listed
// (the owner's call, 2026-12-09). Head's old labels ran about 3 sq in over the area inside the
// hoop; in 2018 Head relabelled the Prestige MP, from the Pro Tour 630's PT57 mould, from 98 to
// 95. One-off, kept for provenance; the round trip imports PT630_HEAD to apply the Pro Tour 630's
// correction to v0.990's data.
//
// - The Pro Tour 630: `headSizeSqIn` 98 to 95, a data correction (v0.990 had "98 sq in"). None
//   of its notes or profile texts gives the size.
// - The Ti.Radical MP, new in v1.29: `headSizeSqIn` 98 to 95, "65 RA 98" to "65 RA 95" in its
//   89 notes (82 pairings, 7 gut setups), and "A 98" to "A 95" in its profile summary.
//
// Before writing, it asserts that both rackets stand at 98, that "65 RA 98" occurs once in each
// of the Ti.Radical's 89 notes and nowhere else, and afterwards that none is left in data/ or
// content/. With --sample it prints five notes and the summary, before and after, and writes
// nothing.
//
//   tsx scripts/vintage-heads.ts --sample
//   tsx scripts/vintage-heads.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { textValues } from './racket-spelling';

export const PT630_HEAD = { racquet: 'headpt630', from: 98, to: 95 } as const;
export const TIRADICAL_HEAD = { racquet: 'tiradicalmp', from: 98, to: 95 } as const;

const NOTE_FROM = '65 RA 98';
const NOTE_TO = '65 RA 95';
const SUMMARY_FROM = 'A 98 on a dense 18×20';
const SUMMARY_TO = 'A 95 on a dense 18×20';

/** The five shown to the owner first: v1.29's sample items. */
const SAMPLE = [
  'solinco-tour-bite',
  'toroline-snapper',
  'toroline-truffle-x',
  'toroline-k-pop',
  'gh-tiradicalmp-1',
];

function assert(ok: boolean, message: string): asserts ok {
  if (!ok) throw new Error(`vintage-heads: ${message}`);
}

function once(text: string, from: string, to: string, where: string): string {
  const n = text.split(from).length - 1;
  assert(n === 1, `${where}: "${from}" occurs ${n} times`);
  return text.replace(from, () => to);
}

interface Racquet {
  id: string;
  headSizeSqIn: number;
  profile: { summary: string };
}
interface Pairing {
  itemId: string;
  racquetId: string;
  note: string;
}
interface GutPairing {
  id: string;
  racquetId: string;
  notes: string;
}

function main(): void {
  const sample = process.argv.includes('--sample');
  const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
  const read = (f: string): unknown => JSON.parse(readFileSync(join(ROOT, f), 'utf8'));
  const racquets = read('data/racquets.json') as Racquet[];
  const pairings = read('data/pairings.json') as Pairing[];
  const gut = read('data/gutHybrids.json') as GutPairing[];

  // ---- the rackets
  const racket = (id: string): Racquet => {
    const found = racquets.filter((r) => r.id === id);
    assert(found.length === 1, `one ${id} in racquets.json`);
    return found[0]!;
  };
  const pt630 = racket(PT630_HEAD.racquet);
  const ti = racket(TIRADICAL_HEAD.racquet);
  assert(pt630.headSizeSqIn === PT630_HEAD.from, `the Pro Tour 630 at ${PT630_HEAD.from} sq in`);
  assert(
    ti.headSizeSqIn === TIRADICAL_HEAD.from,
    `the Ti.Radical MP at ${TIRADICAL_HEAD.from} sq in`,
  );

  // ---- the notes: every Ti.Radical note cites the size once, and no other note does
  const tiPairings = pairings.filter((p) => p.racquetId === ti.id);
  const tiGut = gut.filter((g) => g.racquetId === ti.id);
  assert(tiPairings.length === 82 && tiGut.length === 7, '82 pairings and 7 gut setups');
  const citing = [
    ...pairings.filter((p) => p.note.includes(NOTE_FROM)).map((p) => p.racquetId),
    ...gut.filter((g) => g.notes.includes(NOTE_FROM)).map((g) => g.racquetId),
  ];
  assert(citing.length === 89, `89 notes cite "${NOTE_FROM}" (got ${citing.length})`);
  assert(
    citing.every((id) => id === ti.id),
    `"${NOTE_FROM}" only in Ti.Radical notes`,
  );

  const notes = new Map<string, { get: () => string; set: (t: string) => void }>([
    ...tiPairings.map(
      (p) => [p.itemId, { get: () => p.note, set: (t: string) => (p.note = t) }] as const,
    ),
    ...tiGut.map((g) => [g.id, { get: () => g.notes, set: (t: string) => (g.notes = t) }] as const),
  ]);

  if (sample) {
    for (const id of SAMPLE) {
      const n = notes.get(id)!;
      console.log(`\n${id}\n  now: ${n.get()}\n  new: ${once(n.get(), NOTE_FROM, NOTE_TO, id)}`);
    }
    const s = ti.profile.summary;
    console.log(`\nsummary\n  now: ${s}\n  new: ${once(s, SUMMARY_FROM, SUMMARY_TO, 'summary')}`);
    console.log(`\nvintage-heads --sample: ${SAMPLE.length} of 89 notes shown, nothing written`);
    return;
  }

  pt630.headSizeSqIn = PT630_HEAD.to;
  ti.headSizeSqIn = TIRADICAL_HEAD.to;
  for (const [id, n] of notes) n.set(once(n.get(), NOTE_FROM, NOTE_TO, id));
  ti.profile.summary = once(ti.profile.summary, SUMMARY_FROM, SUMMARY_TO, 'summary');

  // ---- none left anywhere a reader can see
  const files = [
    'data/brandsStrings.json',
    'data/grips.json',
    'data/gutStrings.json',
    'data/hybrids.json',
    'data/meta.json',
    'data/strings.json',
    'content/copy.json',
  ];
  const left = [
    ...textValues(racquets, 'racquets'),
    ...textValues(pairings, 'pairings'),
    ...textValues(gut, 'gutHybrids'),
    ...files.flatMap((f) => textValues(read(f), f)),
  ].filter(([, t]) => t.includes(NOTE_FROM) || t.includes(SUMMARY_FROM));
  assert(left.length === 0, `98 left in ${left.map(([p]) => p).join(', ')}`);

  writeFileSync(join(ROOT, 'data/racquets.json'), `${JSON.stringify(racquets, null, 2)}\n`);
  writeFileSync(join(ROOT, 'data/pairings.json'), `${JSON.stringify(pairings, null, 2)}\n`);
  writeFileSync(join(ROOT, 'data/gutHybrids.json'), `${JSON.stringify(gut, null, 2)}\n`);
  console.log('vintage-heads: both rackets at 95 sq in, 89 notes and the summary changed');
}

if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') main();
