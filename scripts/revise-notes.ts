// v1.19: the notes of the three original rackets (Regna 100, Percept 100D, Pro Tour 630)
// revised against their frame profiles, in the five-part order the seven newer rackets follow
// (the owner's call, 2026-12-04: "Approve, all 267"). One-off, kept for provenance; the round
// trip imports the revised notes to apply them to v0.990's data.
//
// The new texts are in revise-notes.json: the 246 pairing notes ("itemId|racquetId") and the
// 21 gut setup notes (by gut pairing id), each replacing the whole note. Corrections the old
// notes carried stay as a closing line, "(Earlier notes ...)".
//
// Before writing, it asserts that the file holds exactly the three rackets' 246 pairings and 21
// gut setups, each matching one record, and that every new note differs from the one it
// replaces. With --sample it prints five notes before and after and writes nothing.
//
//   tsx scripts/revise-notes.ts --sample
//   tsx scripts/revise-notes.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

/** The three rackets whose notes are revised. */
export const REVISED_RACQUETS = ['regna', 'percept', 'headpt630'] as const;

/** The revised notes: pairing notes by "itemId|racquetId", gut setup notes by id. */
export const REVISED_NOTES = JSON.parse(readFileSync(join(HERE, 'revise-notes.json'), 'utf8')) as {
  pairings: Record<string, string>;
  gut: Record<string, string>;
};

/** The five shown to the owner before the full run (approved as the sample, 2026-12-04). */
const SAMPLE = [
  'solinco-tour-bite|regna',
  'toroline-caviar|regna',
  'toroline-wasabi|percept',
  'toroline-k-pop|percept',
  'toroline-o-toro-tour|headpt630',
];

function assert(ok: boolean, message: string): asserts ok {
  if (!ok) throw new Error(`revise-notes: ${message}`);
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
  const ROOT = join(HERE, '..');
  const read = (f: string): unknown => JSON.parse(readFileSync(join(ROOT, f), 'utf8'));
  const pairings = read('data/pairings.json') as Pairing[];
  const gut = read('data/gutHybrids.json') as GutPairing[];
  const three = new Set<string>(REVISED_RACQUETS);

  // ---- the pairings: exactly the three rackets' 246, each once, each changed
  const mine = pairings.filter((p) => three.has(p.racquetId));
  const keys = Object.keys(REVISED_NOTES.pairings);
  assert(mine.length === 246, `246 pairings for the three rackets (found ${mine.length})`);
  assert(keys.length === 246, `246 pairing notes in the file (found ${keys.length})`);
  const byKey = new Map(mine.map((p) => [`${p.itemId}|${p.racquetId}`, p]));
  assert(byKey.size === 246, 'no pairing listed twice');
  for (const k of keys) {
    const p = byKey.get(k);
    assert(p !== undefined, `${k}: no such pairing`);
    assert(p.note !== REVISED_NOTES.pairings[k], `${k}: unchanged`);
  }

  // ---- the gut setups: exactly the three rackets' 21, each changed
  const mineGut = gut.filter((g) => three.has(g.racquetId));
  const gutIds = Object.keys(REVISED_NOTES.gut);
  assert(mineGut.length === 21, `21 gut setups for the three rackets (found ${mineGut.length})`);
  assert(gutIds.length === 21, `21 gut notes in the file (found ${gutIds.length})`);
  const gutById = new Map(mineGut.map((g) => [g.id, g]));
  for (const id of gutIds) {
    const g = gutById.get(id);
    assert(g !== undefined, `${id}: no such gut setup for the three rackets`);
    assert(g.notes !== REVISED_NOTES.gut[id], `${id}: unchanged`);
  }

  if (sample) {
    for (const k of SAMPLE) {
      console.log(`\n${k}\n  now: ${byKey.get(k)!.note}\n  new: ${REVISED_NOTES.pairings[k]}`);
    }
    console.log(`\nrevise-notes --sample: ${SAMPLE.length} of 267 notes shown, nothing written`);
    return;
  }

  for (const k of keys) byKey.get(k)!.note = REVISED_NOTES.pairings[k]!;
  for (const id of gutIds) gutById.get(id)!.notes = REVISED_NOTES.gut[id]!;

  writeFileSync(join(ROOT, 'data/pairings.json'), `${JSON.stringify(pairings, null, 2)}\n`);
  writeFileSync(join(ROOT, 'data/gutHybrids.json'), `${JSON.stringify(gut, null, 2)}\n`);
  console.log('revise-notes: 246 pairing notes and 21 gut notes revised (267)');
}

if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') main();
