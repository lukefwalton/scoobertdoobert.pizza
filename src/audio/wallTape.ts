// Live in the Wall. 96 bpm, seven or eight eighth notes to a bar, four bars to the loop.
// Print the same stems to the deck and to a stereo PCM dub. No samples or mic.
import type { WallTake } from '../lib/wallTake';

export type Stereo = [Float32Array, Float32Array];
export const RATE = 24000;
const STEP = 7500;
export const TICK = STEP / RATE;
const turn = 2 * Math.PI;
const sine = Math.sin;
const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);
const blank = (steps: number): Stereo => [
  new Float32Array(STEP * steps),
  new Float32Array(STEP * steps),
];

// A note can ring across the splice. Pan -1 is hard left.
function print(
  tape: Stereo,
  step: number,
  seconds: number,
  volume: number,
  pan: number,
  voice: (t: number) => number,
) {
  const start = Math.round(STEP * step);
  const frames = Math.round(seconds * RATE);
  const left = volume * Math.sqrt(1 - pan);
  const right = volume * Math.sqrt(1 + pan);
  for (let i = 0; i < frames; i++) {
    const at = (start + i) % tape[0].length;
    const s = voice(i / RATE) * Math.min(1, i / 36, (frames - i) / 200);
    tape[0][at] += s * left;
    tape[1][at] += s * right;
  }
}

function keys(
  tape: Stereo,
  step: number,
  notes: number[],
  length: number,
  volume: number,
  pan: number,
) {
  notes.forEach((midi, i) => {
    const w = turn * hz(midi);
    print(tape, step + i * 0.026, length, volume, pan, (t) => {
      const p = w * t + 0.04 * sine(turn * 4.5 * t);
      return (
        Math.exp(-3 * t) *
        (sine(p + 1.2 * Math.exp(-15 * t) * sine(2.002 * p)) + 0.23 * sine(p * 1.004))
      );
    });
  });
}

// Am9, D9, Fmaj9, E7. The band is on one side of the plaster, the knocks
// are right up against it. Only filter the band.
export type Band = { room: Stereo; wall: Stereo };
export function arrange(beats: 7 | 8): Band {
  const tape = blank(4 * beats);
  const chords = [
    [55, 60, 64, 71],
    [54, 60, 64, 69],
    [57, 60, 64, 67],
    [56, 62, 64, 71],
  ];
  const bass = [
    [33, 40, 45, 43],
    [38, 45, 50, 40],
    [41, 48, 45, 39],
    [40, 47, 52, 32],
  ];
  let seed = 1101;
  const noise = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2147483648 - 1;
  chords.forEach((chord, bar) => {
    const b = beats * bar;
    keys(tape, b + 0.04, chord, 0.85, 0.042, -0.32);
    keys(tape, b + 3.06, chord, 0.14, 0.035, -0.32);
    keys(tape, b + 4.61, chord.slice(1), 0.55, 0.033, -0.32);
    [0, 3.02, 4.54, beats - 0.96].forEach((beat, i) => {
      const w = turn * hz(bass[bar][i]);
      print(tape, b + beat, [0.77, 0.31, 0.52, 0.21][i], 0.158, 0, (t) => {
        const p = w * t + 0.17 * (1 - Math.exp(-60 * t));
        return (
          Math.exp(-2.8 * t) *
          (sine(p) + 0.5 * sine(2 * p) + 0.21 * sine(3 * p) + 0.12 * sine(4 * p))
        );
      });
    });
    for (const beat of [0, 3, 4.52]) {
      print(
        tape,
        b + beat,
        0.29,
        0.21,
        0,
        (t) => Math.exp(-14 * t) * sine(turn * 51 * t + 8 * (1 - Math.exp(-50 * t))),
      );
    }
    for (const beat of [2.05, 6.05]) {
      print(
        tape,
        b + beat,
        0.19,
        0.128,
        0.09,
        (t) => Math.exp(-24 * t) * (sine(1200 * t) * 0.73 + noise()),
      );
    }
    for (let i = 0; i < beats; i++) {
      let prev = 0;
      const loose = i === beats - 1 && bar % 2 === 0;
      print(tape, b + i + (i % 2 ? 0.05 : 0), 0.15, i % 2 ? 0.052 : 0.027, 0.35, (t) => {
        const n = noise();
        const high = n - prev;
        prev = n;
        return high * Math.exp(-(loose ? 21 : 69) * t);
      });
    }
  });
  // A small answer in the gaps. Leave the turnaround open for the rat.
  for (const [beat, note, length] of [
    [1.55, 76, 0.25],
    [2.57, 79, 0.22],
    [3.1, 81, 0.65],
    [6.57, 76, 0.22],
    [7.08, 74, 0.7],
    [11.1, 72, 0.22],
    [11.59, 71, 0.24],
    [12.56, 69, 0.56],
    [17.55, 76, 0.24],
    [18.58, 79, 0.23],
    [19.1, 81, 0.5],
    [21.06, 84, 0.43],
    [22.06, 83, 0.28],
    [23.07, 79, 0.4],
    [24.08, 80, 0.85],
  ]) {
    // In seven, bring the pickups forward and drop the passing note.
    if (beats === 7 && beat === 22.06) continue;
    const pickup = beat % 8 >= 6.5 && beats === 7 ? 1 : 0;
    const at = beat - Math.floor(beat / 8) * (8 - beats) - pickup;
    keys(tape, at, [note], length, 0.072, 0.43);
    keys(tape, at + 1.51, [note], length, 0.018, -0.65);
  }
  // An early reflection off the back of the pub.
  for (const channel of tape) {
    const dry = channel.slice();
    for (let i = 0; i < dry.length; i++) {
      channel[i] +=
        0.103 * dry[(i + dry.length - 1345) % dry.length] +
        0.051 * dry[(i + dry.length - 2160) % dry.length];
    }
  }
  const wall: Stereo = [tape[0].slice(), tape[1].slice()];
  for (const track of wall) {
    let low = 0;
    let plaster = 0;
    // Pre-roll the filter over the tail for a continuous join.
    for (let i = -500; i < track.length; i++) {
      low += 0.092 * (track[i < 0 ? track.length + i : i] - low);
      plaster += 0.12 * (low - plaster);
      if (i >= 0) track[i] = 1.38 * plaster;
    }
  }
  return { room: tape, wall };
}

export function knocks({ hits, beats }: WallTake): Stereo {
  const tape = blank(4 * beats);
  let seed = 4;
  function wood(t: number, f: number) {
    seed = (Math.imul(seed, 16807) + 1) | 0;
    const attack = Math.exp(-160 * t) * (seed / 2147483648);
    const p = turn * f * t;
    return (
      1.2 * attack +
      Math.exp(-40 * t) * (sine(p) + 0.52 * sine(2.24 * p) + 0.32 * sine(4.19 * p)) +
      0.28 * Math.exp(-21 * t) * sine(0.59 * p)
    );
  }
  // An empty bar is the rat's invitation. Once you play, he copies you.
  for (const bar of [0, 2])
    for (let i = 0; i < beats; i++) {
      const bit = 1 << i;
      if (hits & bit)
        print(tape, bar * beats + i, 0.18, i % 2 ? 0.19 : 0.238, -0.68, (t) =>
          wood(t, 184 + (i % 3) * 5),
        );
      // He counts eight on his first entrance. The next time he gets it.
      const late = beats === 7 && bar === 0 ? 1 : 0;
      if ((hits || 0b01001001) & bit)
        print(
          tape,
          (bar + 1) * beats + late + i + (i % 2 ? 0.055 : 0.017),
          0.14,
          i % 2 ? 0.17 : 0.204,
          0.72,
          (t) => wood(t, 317 - (i % 3) * 9),
        );
    }
  return tape;
}

export function triangle(beats: 7 | 8): Stereo {
  const tape = blank(4 * beats);
  print(
    tape,
    4 * beats - 4,
    1.17,
    0.065,
    -0.08,
    (t) =>
      Math.exp(-4 * t) *
      (sine(turn * 1549 * t) + 0.44 * sine(turn * 3971 * t) + 0.22 * sine(turn * 6230 * t)),
  );
  return tape;
}

// Two choruses, then leave the machine running for one more exchange.
export function dub(take: WallTake, band: Band): ArrayBuffer {
  const bandStem = take.wall ? band.wall : band.room;
  const hands = knocks(take);
  const bell = take.triangle ? triangle(take.beats) : null;
  const frames = 10 * take.beats * STEP;
  const file = new ArrayBuffer(44 + frames * 4);
  const view = new DataView(file);
  const label = (offset: number, s: string) =>
    [...s].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)));
  const u32 = (offset: number, n: number) => view.setUint32(offset, n, true);
  const u16 = (offset: number, n: number) => view.setUint16(offset, n, true);
  label(0, 'RIFF');
  u32(4, file.byteLength - 8);
  label(8, 'WAVEfmt ');
  u32(16, 16);
  u16(20, 1);
  u16(22, 2);
  u32(24, RATE);
  u32(28, 4 * RATE);
  u16(32, 4);
  u16(34, 16);
  label(36, 'data');
  u32(40, frames * 4);
  const pair = 2 * take.beats * STEP;
  for (let i = 0; i < frames; i++) {
    const j = i % bandStem[0].length;
    const fade = Math.min(1, i / 100, Math.max(0, (8 * take.beats * STEP - i) / 1800));
    const reply = i < 2 * pair ? j : pair + (j % pair);
    for (let ch = 0; ch < 2; ch++) {
      const s = fade * (bandStem[ch][j] + (bell?.[ch][j] ?? 0)) + hands[ch][reply];
      view.setInt16(44 + 4 * i + 2 * ch, Math.round(32767 * Math.max(-1, Math.min(1, s))), true);
    }
  }
  return file;
}
