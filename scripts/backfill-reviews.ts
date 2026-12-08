// v1.25: each frame profile rests on five hands-on reviews (the owner's call, 2026-12-07:
// "Backfill before v1.25"). Adds 19 review sources to ten profiles and cites each in the traits
// it supports. No trait word, trait line, summary or note changes, and the card shows no
// sources, so nothing visible changes. Where a new review disagrees with a word, the word stays
// and the changelog flags it. One-off, kept for provenance.
//
// The owner's calls with it (2026-12-07): independent one-reviewer channels (Gladiators Tribe,
// TennCom, AC Tennis) count as reviews; the Pro Tour 630 alone may rest on vintage-racket
// channels, one player's review of the old frame each (Tennis Spin, LandauerTV, RacketMan TM).
// No five reviews of the 630 exist, so it reaches four.
//
// Before writing, it asserts that no new source is already listed, that every cited trait
// exists, the counts (19 sources, 74 citations) and each frame's reviews (five; the 630 four).
//
//   tsx scripts/backfill-reviews.ts [racquets.json]
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));

interface Source {
  id: string;
  kind: 'review' | 'players' | 'article';
  publisher: string;
  title: string;
  author?: string;
  date: string;
  url: string;
  covers?: string;
}

interface Profile {
  traits: Record<string, { sources: string[] }>;
  sources: Source[];
}

interface Add {
  source: Source;
  cite: string[];
}

const yt = (id: string): string => `https://www.youtube.com/watch?v=${id}`;
const te = (slug: string): string => `https://tennisexpress.com/blogs/news/${slug}`;
const RR = 'Rackets & Runners';
const TE = 'Tennis Express';
const GT = 'Gladiators Tribe';
const ALL_SIX = ['feel', 'power', 'spin', 'stability', 'comfort', 'control'];

/** The new reviews, by racket id, each with the traits it is cited in. */
export const ADD: Record<string, Add[]> = {
  puredrive2025: [
    {
      source: {
        id: 'rr-2025',
        kind: 'review',
        publisher: RR,
        title: '2025 Babolat Pure Drive review',
        author: 'Luca Berg',
        date: '2025-01-01',
        url: yt('BL1QhInlMK8'),
      },
      cite: ALL_SIX,
    },
  ],
  ezone1002025: [
    {
      source: {
        id: 'rr-2025',
        kind: 'review',
        publisher: RR,
        title: 'Yonex EZONE 100 V8 vs. 2025 Babolat Pure Drive',
        author: 'Luca Berg',
        date: '2025-03-21',
        url: yt('MIVgQdjWrXU'),
      },
      cite: ALL_SIX,
    },
  ],
  prostaff97classic: [
    {
      source: {
        id: 'rr-2023',
        kind: 'review',
        publisher: RR,
        title: 'Wilson Pro Staff 97 V14 review',
        author: 'Luca Berg',
        date: '2023-02-27',
        url: 'https://racketsandrunners.ca/blogs/product-reviews/wilson-pro-staff-97-v14-review',
      },
      cite: ['spin', 'stability', 'comfort', 'control'],
    },
  ],
  blade98v10: [
    {
      source: {
        id: 'rr-2026',
        kind: 'review',
        publisher: RR,
        title: 'Wilson Blade 98 16x19 v10 review',
        author: 'Luca Berg',
        date: '2026-04-15',
        url: yt('yq4T76KZN2o'),
      },
      cite: ['power', 'control'],
    },
  ],
  speedmp2026: [
    {
      source: {
        id: 'gladiators-2026',
        kind: 'review',
        publisher: GT,
        title: 'Head Speed MP 2026 review',
        author: 'Greca',
        date: '2026-01-26',
        url: yt('KxD2oUqpehg'),
      },
      cite: ['feel', 'stability'],
    },
    {
      source: {
        id: 'actennis-2026',
        kind: 'review',
        publisher: 'AC Tennis',
        title: 'HEAD Speed MP 2026 full in-depth review',
        date: '2026-05-06',
        url: yt('x08nqKCt11w'),
      },
      cite: ['launch', 'stability', 'comfort', 'control'],
    },
  ],
  percept: [
    {
      source: {
        id: 'tennisexpress-2023',
        kind: 'review',
        publisher: TE,
        title: 'Yonex Percept 100 and 100D tennis racket review',
        author: 'Alex, Rodrigo',
        date: '2023-09-22',
        url: yt('sjwt625AzJM'),
      },
      cite: ['power', 'spin', 'control'],
    },
    {
      source: {
        id: 'tenncom-2024',
        kind: 'review',
        publisher: 'TennCom',
        title: 'Yonex Percept 100D: a very good racket',
        author: 'Beckett',
        date: '2024-09-19',
        url: yt('FkzgNCpLDDI'),
      },
      cite: ['power', 'control'],
    },
  ],
  pureaero982026: [
    {
      source: {
        id: 'rr-2026',
        kind: 'review',
        publisher: RR,
        title: 'Babolat Pure Aero 98 2026 review',
        author: 'Luca Berg',
        date: '2026-01-23',
        url: yt('vR8qYpTIVys'),
      },
      cite: ['feel', 'power', 'spin', 'comfort'],
    },
    {
      source: {
        id: 'tennisexpress-2026',
        kind: 'review',
        publisher: TE,
        title: 'Babolat Pure Aero 98 2026 tennis racket review',
        author: 'Sam Jones',
        date: '2026-03-01',
        url: te('babolat-pure-aero-98-tennis-racquet-review'),
      },
      cite: ['power', 'spin', 'stability', 'comfort', 'control'],
    },
  ],
  pureaero2026: [
    {
      source: {
        id: 'rr-2026',
        kind: 'review',
        publisher: RR,
        title: 'Babolat Pure Aero 100 2026 review',
        author: 'Luca Berg',
        date: '2026-05-02',
        url: yt('0zi7wWkOhNg'),
      },
      cite: ['power', 'spin', 'stability', 'comfort', 'control'],
    },
    {
      source: {
        id: 'tennisexpress-2026',
        kind: 'review',
        publisher: TE,
        title: 'Babolat Pure Aero 2026 tennis racket review',
        author: 'Sam Jones',
        date: '2026-04-06',
        url: te('babolat-pure-aero-2026-tennis-racquet-review'),
      },
      cite: ['power', 'spin', 'stability', 'comfort', 'control'],
    },
    {
      source: {
        id: 'gladiators-2026',
        kind: 'review',
        publisher: GT,
        title: 'Babolat Pure Aero 2026 review',
        author: 'Greca',
        date: '2026-03-22',
        url: yt('S1EYPM3nmp0'),
      },
      cite: ['power', 'spin', 'stability', 'control'],
    },
  ],
  vcore1002026: [
    {
      source: {
        id: 'tennisexpress-2026',
        kind: 'review',
        publisher: TE,
        title: 'Yonex VCORE 100 tennis racket review',
        author: 'Sam Jones',
        date: '2026-06-10',
        url: te('yonex-vcore-100-tennis-racquet-review'),
      },
      cite: ['power', 'launch', 'spin', 'comfort', 'control'],
    },
    {
      source: {
        id: 'rr-2025',
        kind: 'review',
        publisher: RR,
        title: 'Yonex VCORE V8 first impressions: VCORE 98, 100 and 100D',
        author: 'Luca Berg',
        date: '2025-12-14',
        url: yt('Zpw5miUyMZo'),
      },
      cite: ['power', 'launch', 'spin', 'control'],
    },
    {
      source: {
        id: 'gladiators-2026',
        kind: 'review',
        publisher: GT,
        title: 'Yonex VCORE 100 2026 review',
        author: 'Greca',
        date: '2026-04-14',
        url: yt('j_o-joaz8is'),
      },
      cite: ['power', 'launch', 'spin', 'control'],
    },
  ],
  headpt630: [
    {
      source: {
        id: 'tennisspin-2020',
        kind: 'review',
        publisher: 'Tennis Spin',
        title: 'One of the best rackets of all time: Head Pro Tour 280',
        date: '2020-09-05',
        url: yt('I9heISgFCqg'),
        covers: 'The Pro Tour 280, the same frame under its US name',
      },
      cite: ['power', 'launch', 'stability', 'control'],
    },
    {
      source: {
        id: 'landauertv-2026',
        kind: 'review',
        publisher: 'LandauerTV',
        title: 'Head Pro Tour 630: vintage racket review #20 (in German)',
        date: '2026-08-10',
        url: yt('ccQjfLGnCR8'),
      },
      cite: ['power', 'spin', 'control'],
    },
    {
      source: {
        id: 'racketmantm-2024',
        kind: 'review',
        publisher: 'ラケットマンTM',
        title: 'Racket review No.002: Head Pro Tour 630, the first model (in Japanese)',
        date: '2024-12-28',
        url: yt('f4zkopcJVow'),
      },
      cite: ['spin', 'control'],
    },
  ],
};

/** Reviews each frame has afterwards, where not five. */
const REVIEWS: Record<string, number> = { headpt630: 4 };

function assert(ok: boolean, message: string): asserts ok {
  if (!ok) throw new Error(`backfill-reviews: ${message}`);
}

function main(): void {
  const file = process.argv[2] ?? join(HERE, '..', 'data/racquets.json');
  const racquets = JSON.parse(readFileSync(file, 'utf8')) as { id: string; profile: Profile }[];
  let sources = 0;
  let cites = 0;
  for (const [id, adds] of Object.entries(ADD)) {
    const hits = racquets.filter((r) => r.id === id);
    assert(hits.length === 1, `one racket ${id}`);
    const p = hits[0]!.profile;
    for (const { source, cite } of adds) {
      assert(!p.sources.some((s) => s.id === source.id), `${id}: ${source.id} not yet listed`);
      // after the last review, before the players' reports and articles
      p.sources.splice(p.sources.map((s) => s.kind).lastIndexOf('review') + 1, 0, source);
      sources++;
      for (const t of cite) {
        assert(t in p.traits, `${id}: a trait ${t}`);
        p.traits[t]!.sources.push(source.id);
        cites++;
      }
    }
    const reviews = p.sources.filter((s) => s.kind === 'review').length;
    assert(reviews === (REVIEWS[id] ?? 5), `${id}: ${REVIEWS[id] ?? 5} reviews (found ${reviews})`);
  }
  assert(sources === 19, `19 sources (found ${sources})`);
  assert(cites === 74, `74 citations (found ${cites})`);
  writeFileSync(file, `${JSON.stringify(racquets, null, 2)}\n`);
  console.log('backfill-reviews: 19 review sources and 74 citations added to ten profiles');
}

if (process.argv[1] && relative(process.argv[1], fileURLToPath(import.meta.url)) === '') main();
