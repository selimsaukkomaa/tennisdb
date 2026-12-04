// v1.20: the grip texts, the three grip About boxes and the Natural gut intro held to the rules
// the notes follow (the owner's call, 2026-12-04: "Sweep grips", then "Approve, apply"): no
// praise, popularity or reputation, no players or pros, no market rankings the app can't back,
// no dated words or prices. Construction, thickness, origin, dates, the maker's names for its
// lineup and comparisons the rating bars back stay. One-off, kept for provenance; the round trip
// imports the texts to apply them to v0.990's data.
//
// revise-grips.json holds each changed field whole, with the text it replaces: 46 fields of 28
// grips (summary, feel line, notes), the About boxes of Kimony, Yonex and Tourna, the gut intro,
// and the descriptions of the two gut string cards beneath it (their prices stay, the owner's
// call). Two notes close with a correction line, Forte and Super Grap Pure.
//
// Before writing, it asserts those counts and that every field still reads its `from` text.
//
//   tsx scripts/revise-grips.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

export type GripField = 'feelSummary' | 'feelExpand' | 'notes';

interface Change {
  from: string;
  to: string;
}

/**
 * The revised texts: grip fields by grip id, About boxes by brand, the gut intro, and gut string
 * descriptions by id.
 */
export const REVISED_GRIPS = JSON.parse(readFileSync(join(HERE, 'revise-grips.json'), 'utf8')) as {
  grips: Record<string, Partial<Record<GripField, Change>>>;
  about: Record<string, Change>;
  gutIntro: Change;
  gutStrings: Record<string, Change>;
};

function assert(ok: boolean, message: string): asserts ok {
  if (!ok) throw new Error(`revise-grips: ${message}`);
}

function main(): void {
  const ROOT = join(HERE, '..');
  const gripsFile = join(ROOT, 'data/grips.json');
  const copyFile = join(ROOT, 'content/copy.json');
  const gutFile = join(ROOT, 'data/gutStrings.json');
  const gutStrings = JSON.parse(readFileSync(gutFile, 'utf8')) as {
    id: string;
    description: string;
  }[];
  const grips = JSON.parse(readFileSync(gripsFile, 'utf8')) as Record<
    string,
    Record<string, (Record<GripField, string> & { id: string })[]>
  >;
  const copy = JSON.parse(readFileSync(copyFile, 'utf8')) as {
    gripAbout: Record<string, string>;
    gutIntro: string;
  };

  // ---- the grips: 28, 46 fields, each reading its `from` text, each changed
  const all = Object.values(grips).flatMap((byType) => Object.values(byType).flat());
  const ids = Object.keys(REVISED_GRIPS.grips);
  assert(ids.length === 28, `28 grips (found ${ids.length})`);
  let fields = 0;
  for (const id of ids) {
    const hits = all.filter((g) => g.id === id);
    assert(hits.length === 1, `${id}: one grip (found ${hits.length})`);
    for (const [field, change] of Object.entries(REVISED_GRIPS.grips[id]!)) {
      const g = hits[0]!;
      const f = field as GripField;
      assert(g[f] === change.from, `${id}.${f} reads its old text`);
      assert(change.to !== change.from, `${id}.${f} changes`);
      g[f] = change.to;
      fields++;
    }
  }
  assert(fields === 46, `46 fields (found ${fields})`);

  // ---- the About boxes and the gut intro
  const brands = Object.keys(REVISED_GRIPS.about);
  assert(brands.join() === 'kimony,yonex,tourna', `three About boxes (found ${brands.join()})`);
  for (const b of brands) {
    const change = REVISED_GRIPS.about[b]!;
    assert(copy.gripAbout[b] === change.from, `About ${b} reads its old text`);
    copy.gripAbout[b] = change.to;
  }
  assert(copy.gutIntro === REVISED_GRIPS.gutIntro.from, 'the gut intro reads its old text');
  copy.gutIntro = REVISED_GRIPS.gutIntro.to;

  // ---- the two gut string cards' descriptions
  const gutIds = Object.keys(REVISED_GRIPS.gutStrings);
  assert(gutIds.length === 2 && gutStrings.length === 2, 'two gut strings, both revised');
  for (const id of gutIds) {
    const g = gutStrings.find((x) => x.id === id);
    assert(g !== undefined, `${id}: no such gut string`);
    assert(g.description === REVISED_GRIPS.gutStrings[id]!.from, `${id} reads its old text`);
    g.description = REVISED_GRIPS.gutStrings[id]!.to;
  }

  writeFileSync(gripsFile, `${JSON.stringify(grips, null, 2)}\n`);
  writeFileSync(copyFile, `${JSON.stringify(copy, null, 2)}\n`);
  writeFileSync(gutFile, `${JSON.stringify(gutStrings, null, 2)}\n`);
  console.log(
    'revise-grips: 46 fields of 28 grips, 3 About boxes, the gut intro and 2 gut strings revised',
  );
}

if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') main();
