// The eight buttons ARE the catalogue number. A dub travels in a URL fragment.
// Unlike progress, a take can be recorded over, so keep it out of the max-merge.
export type WallTake = { hits: number; wall: boolean; triangle: boolean; beats: 7 | 8 };
export const PADS = [1, 2, 3, 4, 5, 6, 7, 8];
const KEY = 'sdp_wall_v1';

export function takeCode(take: WallTake): string {
  return (
    (take.beats === 7 ? '7-' : '') +
    PADS.slice(0, take.beats)
      .filter((n) => take.hits & (1 << (n - 1)))
      .join('') +
    (take.wall ? 'W' : 'R') +
    (take.triangle ? 'T' : '')
  );
}

export function readTake(code: string | null): WallTake | null {
  const beats: 7 | 8 = code?.startsWith('7-') ? 7 : 8;
  const match = code?.slice(beats === 7 ? 2 : 0).match(/^([1-8]{1,8})([WR])(T?)$/);
  if (!match) return null;
  const hits = [...match[1]].reduce((bits, digit) => bits | (1 << (Number(digit) - 1)), 0);
  const take: WallTake = { beats, hits, wall: match[2] === 'W', triangle: !!match[3] };
  return takeCode(take) === code ? take : null;
}

export function savedTake(): WallTake | null {
  try {
    return readTake(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

export function keepTake(take: WallTake): boolean {
  if (!take.hits) return false;
  try {
    localStorage.setItem(KEY, takeCode(take));
    return true;
  } catch {
    return false;
  }
}
