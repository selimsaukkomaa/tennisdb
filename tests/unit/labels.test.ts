// The racquet menu's order (src/core/labels.ts, since v1.10): brands A–Z, models A–Z. And the
// tension labels every view prints (src/core/pairings.ts): a split names its sides since v1.15.
import { describe, expect, test } from 'vitest';
import { assembleDb } from '../../src/core/db';
import { racquetGroups } from '../../src/core/labels';
import { tensionLabel } from '../../src/core/pairings';
import type { Racquet } from '../../src/core/types';

const frame = (id: string, brand: string, model: string): Racquet => ({
  id,
  brand,
  model,
  headSizeSqIn: 100,
  pattern: { mains: 16, crosses: 19 },
  ra: 65,
});

const names = (racquets: readonly Racquet[]): [string, string[]][] =>
  racquetGroups(racquets).map((g) => [g.brand, g.racquets.map((r) => r.model)]);

describe('racquetGroups', () => {
  test("the data's twenty: Babolat, Head, Prince, Wilson, then Yonex", () => {
    expect(names(assembleDb().racquets)).toEqual([
      ['Babolat', ['Pure Aero 98 2026', 'Pure Aero 2026', 'Pure Drive 2025']],
      [
        'Head',
        [
          'Boom MP 2026',
          'Gravity Tour 2025',
          'Pro Tour 630',
          'Radical MP 2025',
          'Speed MP 2026',
          'Ti.Radical MP',
        ],
      ],
      ['Prince', ['Tour 98 2026']],
      [
        'Wilson',
        ['Blade 98 v10', 'Blade 100 v10', 'Clash 100 v3', 'Pro Staff 97 Classic', 'Ultra 100 v5'],
      ],
      ['Yonex', ['EZONE 98 2025', 'EZONE 100 2025', 'Percept 100D', 'Regna 100', 'VCORE 100 2026']],
    ]);
  });

  test('brands and models A–Z, numbers in numeric order, whatever the data order', () => {
    const racquets = [
      frame('a', 'Yonex', 'Regna 100'),
      frame('b', 'Wilson', 'Pro Staff 97'),
      frame('c', 'Babolat', 'Pure Drive'),
      frame('d', 'Wilson', 'Blade 98'),
      frame('e', 'Yonex', 'EZONE 100'),
      frame('f', 'Babolat', 'Pure Aero'),
      frame('g', 'Wilson', 'Clash 100'),
      frame('h', 'Head', 'Speed MP'),
      frame('i', 'Head', 'Pro Tour 630'),
      frame('j', 'Yonex', 'Percept 100D'),
      frame('k', 'Wilson', 'Blade 104'),
    ];
    expect(names(racquets)).toEqual([
      ['Babolat', ['Pure Aero', 'Pure Drive']],
      ['Head', ['Pro Tour 630', 'Speed MP']],
      ['Wilson', ['Blade 98', 'Blade 104', 'Clash 100', 'Pro Staff 97']],
      ['Yonex', ['EZONE 100', 'Percept 100D', 'Regna 100']],
    ]);
    // The data itself is left in its order: the first racquet is still the start racquet.
    expect(racquets[0]!.id).toBe('a');
  });
});

describe('tensionLabel', () => {
  test('each kind, a split with its sides named, mains first (v1.15)', () => {
    expect(tensionLabel({ kind: 'range', minKg: 22, maxKg: 24 })).toBe('22–24');
    expect(tensionLabel({ kind: 'max', maxKg: 25 })).toBe('max 25');
    expect(tensionLabel({ kind: 'prestretch', kg: 25, prestretchPct: 5 })).toBe('25 (5% PS)');
    expect(tensionLabel({ kind: 'split', mainsKg: 23, crossesKg: 24 })).toBe(
      'Mains 23 / Crosses 24',
    );
  });
});
