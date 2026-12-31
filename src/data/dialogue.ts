import type { Progress } from '../state/progressStore';
import { selectRatGreeting } from '../state/progressStore';
import { questStatus } from './quests';

// What the rat SAYS when you talk to it (Commit B — the world gets a voice). A
// progress-aware greeting (reusing the storefront's selectRatGreeting wink) plus a
// nudge toward your next undone objective, the rat as a friendly guide. Pure +
// data so it unit-tests; the surface stays sweet (no dread here).

export type RatDialogue = { greeting: string; nudge: string; tidbit: string };

// A different aside on each visit.
const RAT_TIDBITS: string[] = [
  'He tracked a whole album alone in a bathrobe. I was there. I pay rent, remember.',
  'If he asks, I was here when he moved in.',
  'I requested “Walking Balboa.” No particular reason. I like it.',
  'I can hear him doing the harmonies one at a time. You have no idea how good that sounds once he gets around to doing the other ones.',
  'Please stop moving my refrigerator. It’s the little one with the light in it at the bottom of the big one.',
  'He thinks that song about the shrimp burrito is funny. It is. It was also funny at four this morning.',
  'I did a little percussion on that record. He went back in and took it all out.',
  'You ever get to the end of a really good song and have to sit there in the car a minute? I miss having a car.',
  'There’s a singed sheet of paper backstage past the jukebox. Reads like a spell. Pick it up, see what your hands learn.',
  'Someone left a water-stained card down in the cold file room. “For the dark parts,” it says. Take it before you go deeper.',
];

export const TURTLE_REVIEW = [
  ['Saw you at the Turtle.', 'How’d it sound?'],
  ['Little bassy.', 'Where were you?'],
  ['In the wall.', '…thanks, rat'],
] as const;

export const BOOTLEG = [
  ['God no. I put my bed there.', 'You heard the whole set?'],
  ['Hang on. I’ll rewind it.', 'You bootlegged my show?'],
  ['I recorded my living room. You were in it.', 'Lemme hear.'],
] as const;

export function ratDialogue(p: Progress): RatDialogue {
  const greeting =
    selectRatGreeting(p) ?? 'Oh — hey. Don’t mind the wall, it does that. What can I do you for?';
  // The rat points you at the MAIN path, a lingering bonus objective (the ARG)
  // shouldn't become "the thing to do" once everything else is done.
  const undone = questStatus(p).find((q) => !q.done && !q.quest.bonus)?.quest;
  const nudge = undone
    ? `${undone.label}. ${undone.hint}`
    : 'Nothing left on my list. You can still hang out.';
  // Deterministic by visit count (no Math.random, so it unit-tests) — a different
  // tidbit on each return visit.
  const tidbit = RAT_TIDBITS[Math.max(0, p.visits) % RAT_TIDBITS.length];
  return { greeting, nudge, tidbit };
}
