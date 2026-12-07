// v1.22: praise and price words taken out of the pairing and gut notes, the rules v1.20 set for
// grip texts and v1.21 for feel texts (the owner's calls, 2026-12-07: a sweep after v1.21, a
// sample of six, "Approve, all 111", then 11 more notes a wider sweep found, "Add them, 122").
// Only the flagged phrase changes: "exceptional" and "excellent tension hold" become "high
// tension hold", "premium", "budget" and Pro 16's "and inexpensive" go, Big Hitter Blue Rough's
// "less refined than that of (the) premium shaped strings" becomes "harsher than that of most
// shaped strings" (its comfort 45; 32 of the 36 shaped strings rate higher), and two Pro Tour
// 630 gut notes lose "a lower-cost gut than VS Touch" and "an economical gut setup". One-off,
// kept for provenance; the round trip imports the notes to apply them to v0.990's data.
//
// revise-note-words.json holds each changed note whole, with the text it replaces: 110 pairing
// notes (11 per racket, by racquetId and itemId) and 12 gut setup notes (by id).
//
// Before writing, it asserts those counts and that every note still reads its `from` text.
//
//   tsx scripts/revise-note-words.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

interface Change {
  from: string;
  to: string;
}

/** The revised notes: pairing notes by racquetId, then itemId; gut setup notes by id. */
export const REVISED_NOTE_WORDS = JSON.parse(
  readFileSync(join(HERE, 'revise-note-words.json'), 'utf8'),
) as {
  pairings: Record<string, Record<string, Change>>;
  gut: Record<string, Change>;
};

function assert(ok: boolean, message: string): asserts ok {
  if (!ok) throw new Error(`revise-note-words: ${message}`);
}

function main(): void {
  const ROOT = join(HERE, '..');
  const pairingsFile = join(ROOT, 'data/pairings.json');
  const gutFile = join(ROOT, 'data/gutHybrids.json');
  const pairings = JSON.parse(readFileSync(pairingsFile, 'utf8')) as {
    racquetId: string;
    itemId: string;
    note: string;
  }[];
  const gut = JSON.parse(readFileSync(gutFile, 'utf8')) as { id: string; notes: string }[];

  const racquets = Object.entries(REVISED_NOTE_WORDS.pairings);
  assert(racquets.length === 10, `10 rackets (found ${racquets.length})`);
  let notes = 0;
  for (const [racquetId, items] of racquets) {
    assert(Object.keys(items).length === 11, `${racquetId}: 11 notes`);
    for (const [itemId, { from, to }] of Object.entries(items)) {
      const hits = pairings.filter((p) => p.racquetId === racquetId && p.itemId === itemId);
      assert(hits.length === 1, `${itemId}|${racquetId}: one pairing (found ${hits.length})`);
      assert(hits[0]!.note === from, `${itemId}|${racquetId} reads its old note`);
      assert(to !== from, `${itemId}|${racquetId} changes`);
      hits[0]!.note = to;
      notes++;
    }
  }
  assert(notes === 110, `110 pairing notes (found ${notes})`);

  const gutChanges = Object.entries(REVISED_NOTE_WORDS.gut);
  assert(gutChanges.length === 12, `12 gut notes (found ${gutChanges.length})`);
  for (const [id, { from, to }] of gutChanges) {
    const hits = gut.filter((g) => g.id === id);
    assert(hits.length === 1, `${id}: one gut setup (found ${hits.length})`);
    assert(hits[0]!.notes === from, `${id} reads its old note`);
    assert(to !== from, `${id} changes`);
    hits[0]!.notes = to;
  }

  writeFileSync(pairingsFile, `${JSON.stringify(pairings, null, 2)}\n`);
  writeFileSync(gutFile, `${JSON.stringify(gut, null, 2)}\n`);
  console.log('revise-note-words: 110 pairing notes and 12 gut notes revised');
}

if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') main();
