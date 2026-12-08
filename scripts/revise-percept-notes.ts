// v1.25: the Percept 100D's notes for its new feel word. Five reviews read its feel as neutral,
// firm and solid but damped by the shaft's film, where two had read it crisp (the owner's
// picks, 2026-12-07: "Change to neutral", then a sample of five, "Approve, write all 89").
// Every note's "the firm, crisp 66 RA frame" becomes "the firm but damped 66 RA frame". 18 notes
// change one clause more: seven "crisp feedback" become "clear feedback", three lose the
// frame's "crisp" contact or feel, seven say "quiet" where "damped" would come twice in a
// sentence, and the Hyper-G's damping adds to "the frame's own", no longer the shaft's alone.
// One-off, kept for provenance; the round trip imports the notes to apply them to v0.990's data.
//
// revise-percept-notes.json holds each changed note whole, with the text it replaces: 82
// pairing notes (by itemId) and 7 gut setup notes (by id).
//
// Before writing, it asserts those counts, that every note still reads its `from` text and that
// no Percept note says "crisp" afterwards.
//
//   tsx scripts/revise-percept-notes.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

interface Change {
  from: string;
  to: string;
}

/** The revised Percept notes: pairing notes by itemId; gut setup notes by id. */
export const REVISED_PERCEPT_NOTES = JSON.parse(
  readFileSync(join(HERE, 'revise-percept-notes.json'), 'utf8'),
) as {
  pairings: Record<string, Change>;
  gut: Record<string, Change>;
};

function assert(ok: boolean, message: string): asserts ok {
  if (!ok) throw new Error(`revise-percept-notes: ${message}`);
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
  const gut = JSON.parse(readFileSync(gutFile, 'utf8')) as {
    id: string;
    racquetId: string;
    notes: string;
  }[];

  const changes = Object.entries(REVISED_PERCEPT_NOTES.pairings);
  assert(changes.length === 82, `82 pairing notes (found ${changes.length})`);
  for (const [itemId, { from, to }] of changes) {
    const hits = pairings.filter((p) => p.racquetId === 'percept' && p.itemId === itemId);
    assert(hits.length === 1, `${itemId}: one pairing (found ${hits.length})`);
    assert(hits[0]!.note === from, `${itemId} reads its old note`);
    assert(to !== from, `${itemId} changes`);
    hits[0]!.note = to;
  }

  const gutChanges = Object.entries(REVISED_PERCEPT_NOTES.gut);
  assert(gutChanges.length === 7, `7 gut notes (found ${gutChanges.length})`);
  for (const [id, { from, to }] of gutChanges) {
    const hits = gut.filter((g) => g.id === id && g.racquetId === 'percept');
    assert(hits.length === 1, `${id}: one gut setup (found ${hits.length})`);
    assert(hits[0]!.notes === from, `${id} reads its old note`);
    assert(to !== from, `${id} changes`);
    hits[0]!.notes = to;
  }

  const notes = [
    ...pairings.filter((p) => p.racquetId === 'percept').map((p) => p.note),
    ...gut.filter((g) => g.racquetId === 'percept').map((g) => g.notes),
  ];
  assert(notes.length === 89, `89 Percept notes (found ${notes.length})`);
  assert(
    notes.every((n) => !/crisp/i.test(n)),
    'no Percept note says crisp',
  );

  writeFileSync(pairingsFile, `${JSON.stringify(pairings, null, 2)}\n`);
  writeFileSync(gutFile, `${JSON.stringify(gut, null, 2)}\n`);
  console.log('revise-percept-notes: 82 pairing notes and 7 gut notes revised');
}

if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') main();
