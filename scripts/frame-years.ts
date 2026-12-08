// v1.26: each frame profile's `released` year, which decides when a frame counts as vintage
// (the owner's call, 2026-12-08: a blanket exception to the five-review rule for frames released
// ten or more years ago; validate.ts: profile-reviews). The year is the frame's model year, or
// for a new design on an older frame, that frame's year (the Regna 100's 2019 V2 frame, the Pro
// Staff 97 Classic's 2023 v14 frame). Each comes from the profile's own text, its edition or,
// for the Pro Tour 630 ("From about 1994 to 2000"), its construction, and the script asserts
// that. One-off, kept for provenance.
//
//   tsx scripts/frame-years.ts
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

export const FRAME_YEARS: Record<string, number> = {
  regna: 2019,
  percept: 2023,
  headpt630: 1994,
  puredrive2025: 2025,
  ezone1002025: 2025,
  pureaero2026: 2026,
  prostaff97classic: 2023,
  blade98v10: 2026,
  speedmp2026: 2026,
  clash100v3: 2025,
  vcore1002026: 2026,
  pureaero982026: 2026,
};

function assert(ok: boolean, message: string): asserts ok {
  if (!ok) throw new Error(`frame-years: ${message}`);
}

function main(): void {
  const file = join(HERE, '../data/racquets.json');
  const racquets = JSON.parse(readFileSync(file, 'utf8')) as {
    id: string;
    profile: Record<string, unknown> & { edition: string; construction: { text: string }[] };
  }[];
  assert(racquets.length === 12, `12 rackets (found ${racquets.length})`);
  assert(Object.keys(FRAME_YEARS).length === 12, '12 years');
  for (const r of racquets) {
    const year = FRAME_YEARS[r.id];
    assert(year !== undefined, `${r.id}: a year`);
    const p = r.profile;
    assert(!('released' in p), `${r.id}: no year yet`);
    assert(
      [p.edition, ...p.construction.map((c) => c.text)].some((t) => t.includes(String(year))),
      `${r.id}: ${year} in its edition or construction`,
    );
    // `released` goes right after `edition`.
    const entries = Object.entries(p);
    const at = entries.findIndex(([k]) => k === 'edition') + 1;
    entries.splice(at, 0, ['released', year]);
    r.profile = Object.fromEntries(entries) as typeof p;
  }
  writeFileSync(file, `${JSON.stringify(racquets, null, 2)}\n`);
  console.log('frame-years: 12 profiles dated');
}

if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') main();
