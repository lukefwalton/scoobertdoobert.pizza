import { audio } from './engine';
import { knocks, triangle, RATE, TICK, type Band, type Stereo } from './wallTape';
import type { WallTake } from '../lib/wallTake';

function stem(
  ctx: AudioContext,
  out: AudioNode,
  stereo: Stereo,
  at: number,
  repeat: boolean,
  level = 1,
  offset = 0,
  loopStart = 0,
) {
  const source = ctx.createBufferSource();
  const buffer = ctx.createBuffer(2, stereo[0].length, RATE);
  stereo.forEach((track, i) => buffer.getChannelData(i).set(track));
  source.buffer = buffer;
  source.loop = repeat;
  source.loopStart = loopStart;
  source.loopEnd = buffer.duration;
  const gain = ctx.createGain();
  gain.gain.value = level;
  source.connect(gain).connect(out);
  source.onended = () => {
    source.disconnect();
    gain.disconnect();
  };
  source.start(at, offset);
  const mix = (value: number) => gain.gain.setTargetAtTime(value, ctx.currentTime, 0.012);
  return {
    mix,
    stop() {
      mix(0);
      source.stop(ctx.currentTime + 0.06);
    },
  };
}

// A single pass underneath the ghost chord the next time you step up to the mic.
export function encore(take: WallTake) {
  if (audio.muted) return;
  const output = audio.tapeOutput();
  if (!output) return;
  return stem(
    output.ctx,
    output.out,
    knocks(take),
    output.ctx.currentTime + 0.35,
    false,
    0.65,
    2 * take.beats * TICK,
  );
}

// One clock for both sides of the plaster, both players and the transport.
// Slip edits onto the running tape rather than restarting on every pad press.
export function playTape(band: Band, take: WallTake) {
  const output = audio.tapeOutput();
  if (!output) return null;
  const { ctx, out } = output;
  const at = ctx.currentTime + 0.05;
  const room = stem(ctx, out, band.room, at, true, take.wall ? 0 : 1);
  const wall = stem(ctx, out, band.wall, at, true, take.wall ? 1 : 0);
  const bell = take.triangle ? stem(ctx, out, triangle(take.beats), at, true) : null;
  // The first pair includes a late entrance in seven. Loop the second pair.
  const pair = 2 * take.beats * TICK;
  let hands = stem(ctx, out, knocks(take), at, true, 1, 0, pair);
  audio.suppressMusic(true, 80);
  return {
    side(inside: boolean) {
      room.mix(inside ? 0 : 1);
      wall.mix(inside ? 1 : 0);
    },
    edit(hits: number) {
      const next = knocks({ ...take, hits });
      const start = Math.max(at, ctx.currentTime + 0.01);
      hands.stop();
      const elapsed = start - at;
      hands = stem(
        ctx,
        out,
        next,
        start,
        true,
        1,
        elapsed < pair ? elapsed : pair + (elapsed % pair),
        pair,
      );
    },
    tick: () => Math.floor(Math.max(0, ctx.currentTime - at) / TICK) % (4 * take.beats),
    stop() {
      room.stop();
      wall.stop();
      hands.stop();
      bell?.stop();
      audio.suppressMusic(false);
    },
  };
}
