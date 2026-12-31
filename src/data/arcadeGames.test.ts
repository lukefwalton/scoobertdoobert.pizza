import { describe, it, expect } from 'vitest';
import {
  ARCADE_GAMES,
  arcadeScores,
  rollArcadeGame,
  arcadeGameTitle,
  type ArcadeGameId,
} from './arcadeGames';

describe('arcade game registry', () => {
  it('lists every cabinet with a unique id and a title', () => {
    const ids = ARCADE_GAMES.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length); // no dupes
    for (const g of ARCADE_GAMES) expect(g.title.length).toBeGreaterThan(0);
  });

  it('includes the three new reskins', () => {
    const ids = new Set(ARCADE_GAMES.map((g) => g.id));
    for (const id of ['crusteroids', 'slice-breaker', 'jazz-snake'] as ArcadeGameId[]) {
      expect(ids.has(id), `missing cabinet "${id}"`).toBe(true);
    }
  });

  it('rolls a real registered game every time', () => {
    const ids = new Set(ARCADE_GAMES.map((g) => g.id));
    for (let i = 0; i < 200; i++) expect(ids.has(rollArcadeGame().id)).toBe(true);
  });

  it('arcadeGameTitle resolves a known id and falls back for an unknown one', () => {
    expect(arcadeGameTitle('jazz-snake')).toBe('JAZZ SNAKE');
    expect(arcadeGameTitle('nope' as ArcadeGameId)).toBe('ARCADE');
  });
});

describe('arcade scores', () => {
  it('leaves untried games off the list, including the old default Pizza Run zero', () => {
    expect(arcadeScores({ arcadeHigh: 0, arcadeHighs: {} })).toEqual([]);
  });

  it('shows legacy highs, first zeros, and scoreless toys alongside each other', () => {
    const rows = arcadeScores({
      arcadeHigh: 75,
      arcadeHighs: { crusteroids: 90, 'slice-breaker': 0, chimes: 0, obsolete: 42 },
    });
    expect(rows.map(({ id, score }) => [id, score])).toEqual([
      ['pizza-run', 75],
      ['crusteroids', 90],
      ['slice-breaker', 0],
      ['chimes', null],
    ]);
  });
});
