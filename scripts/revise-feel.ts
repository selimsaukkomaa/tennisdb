// v1.21: the string and hybrid feel texts (summary and feel line) held to the rules v1.20 set for
// grip texts (the owner's call, 2026-12-07: a sample of five, then "Approve, apply"): no praise,
// popularity or reputation, no players or pros, no rankings the app can't back, no dated words
// or prices. Who a string is aimed at, and comparisons the app's data backs, stay. One-off, kept
// for provenance; the round trip imports the texts to apply them to v0.990's data.
//
// revise-feel.json holds each changed field whole, with the text it replaces: 24 fields of 19
// strings and 3 hybrids.
//
// Before writing, it asserts those counts and that every field still reads its `from` text.
//
//   tsx scripts/revise-feel.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

export type FeelField = 'feelSummary' | 'feelExpand';

interface Change {
  from: string;
  to: string;
}

type Revised = Record<string, Partial<Record<FeelField, Change>>>;

/** The revised feel texts, by string id and by hybrid id. */
export const REVISED_FEEL = JSON.parse(readFileSync(join(HERE, 'revise-feel.json'), 'utf8')) as {
  strings: Revised;
  hybrids: Revised;
};

function assert(ok: boolean, message: string): asserts ok {
  if (!ok) throw new Error(`revise-feel: ${message}`);
}

/** Applies one collection's changes in place; returns how many fields changed. */
function apply(rows: (Record<FeelField, string> & { id: string })[], revised: Revised): number {
  let fields = 0;
  for (const [id, changes] of Object.entries(revised)) {
    const hits = rows.filter((r) => r.id === id);
    assert(hits.length === 1, `${id}: one record (found ${hits.length})`);
    for (const [field, change] of Object.entries(changes)) {
      const f = field as FeelField;
      assert(hits[0]![f] === change.from, `${id}.${f} reads its old text`);
      assert(change.to !== change.from, `${id}.${f} changes`);
      hits[0]![f] = change.to;
      fields++;
    }
  }
  return fields;
}

function main(): void {
  const ROOT = join(HERE, '..');
  const stringsFile = join(ROOT, 'data/strings.json');
  const hybridsFile = join(ROOT, 'data/hybrids.json');
  type Row = Record<FeelField, string> & { id: string };
  const strings = JSON.parse(readFileSync(stringsFile, 'utf8')) as Row[];
  const hybrids = JSON.parse(readFileSync(hybridsFile, 'utf8')) as Row[];

  const nStrings = Object.keys(REVISED_FEEL.strings).length;
  const nHybrids = Object.keys(REVISED_FEEL.hybrids).length;
  assert(nStrings === 19, `19 strings (found ${nStrings})`);
  assert(nHybrids === 3, `3 hybrids (found ${nHybrids})`);
  const fields = apply(strings, REVISED_FEEL.strings) + apply(hybrids, REVISED_FEEL.hybrids);
  assert(fields === 24, `24 fields (found ${fields})`);

  writeFileSync(stringsFile, `${JSON.stringify(strings, null, 2)}\n`);
  writeFileSync(hybridsFile, `${JSON.stringify(hybrids, null, 2)}\n`);
  console.log('revise-feel: 24 fields of 19 strings and 3 hybrids revised');
}

if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') main();
