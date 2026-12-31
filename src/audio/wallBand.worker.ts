import { arrange } from './wallTape';

// Render the band off the game thread. Only the editable knocks change live.
for (const beats of [8, 7] as const) {
  const band = arrange(beats);
  self.postMessage(
    { beats, band },
    { transfer: [...band.room, ...band.wall].map((t) => t.buffer) },
  );
}
