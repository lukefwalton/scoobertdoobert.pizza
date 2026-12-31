import { describe, expect, it } from 'vitest';
import { readTake, takeCode, type WallTake } from '../lib/wallTake';
import { arrange, dub, knocks, RATE, TICK } from './wallTape';

const take: WallTake = { beats: 8, hits: 1, wall: false, triangle: false };
const step = TICK * RATE;
const energy = (samples: Float32Array, start: number, length = 1) =>
  samples.subarray(start * step, (start + length) * step).reduce((sum, n) => sum + n * n, 0);

describe('Live in the Wall', () => {
  it('keeps just the pads, meter, side and triangle in the link', () => {
    for (const beats of [7, 8] as const)
      for (let hits = 1; hits < 1 << beats; hits++)
        for (const wall of [false, true])
          for (const triangle of [false, true]) {
            const part = { beats, hits, wall, triangle };
            expect(readTake(takeCode(part))).toEqual(part);
          }
  });
  it('ignores bad links, duplicate hits and an eighth pad in seven', () => {
    for (const code of [
      null,
      '',
      'W',
      '11W',
      '41R',
      '7-18R',
      '1R1',
      '1RTT',
      '19R',
      '2W\n',
      '7-9RT',
    ])
      expect(readTake(code)).toBeNull();
  });
  it('answers in the other ear and gets seven on his second try', () => {
    const [l, r] = knocks(take);
    expect(energy(l, 0)).toBeGreaterThan(energy(r, 0));
    expect(energy(r, 8)).toBeGreaterThan(energy(l, 8));
    const [, rat] = knocks({ ...take, beats: 7 });
    expect(energy(rat, 7)).toBe(0);
    expect(energy(rat, 8)).toBeGreaterThan(0);
    expect(energy(rat, 21)).toBeGreaterThan(0);
    expect(energy(rat, 22)).toBe(0);
  });
  for (const beats of [7, 8] as const) {
    it('prints the same part in ' + beats + ' plus an unaccompanied last exchange', () => {
      const band = arrange(beats);
      const part = { ...take, hits: 5, beats, wall: true, triangle: true };
      const tape = dub(part, band);
      const view = new DataView(tape);
      const size = 10 * beats * step * 4;
      expect(tape.byteLength).toBe(44 + size);
      expect(view.getUint32(40, true)).toBe(size);
      expect(view.getUint32(24, true)).toBe(RATE);
      expect(view.getUint16(22, true)).toBe(2);
      expect(energy(band.room[0], 0, beats)).not.toBe(energy(band.wall[0], 0, beats));
      const hands = knocks(part);
      for (const i of [0, 1, 2, beats, beats + 1, beats + 2]) {
        for (const ch of [0, 1]) {
          const n = i * step + 720;
          expect(view.getInt16(44 + 4 * (8 * beats * step + n) + ch * 2, true)).toBe(
            Math.round(32767 * hands[ch][2 * beats * step + n]),
          );
        }
      }
    });
  }
});
