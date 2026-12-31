// ───────────────────────────────────────────────────────────────────────────
// src/data/maze.ts — the back-of-house link maze (ADDENDUM #8).
//
// A small web of interlinked, crawlable retro pages: the pizza shop's basement
// corridors as HTML. Every node is a REAL prerendered route (one <h1>, real
// anchors, sitemapped) with genuine lore on it, never a thin doorway page.
// Dead-ends sell (a music or hire link from links.ts); exits drop into the 3D
// world via the sanctioned public deep links (/?world, /?room=ID).
//
// LORE RULE: every `lore` line is quoted VERBATIM from lore.ts or whispers.ts —
// never invented here. maze.test.ts enforces membership, so a reworded "fact"
// fails CI. The `intro` is scene dressing (a corridor, a freezer), not biography.
// ───────────────────────────────────────────────────────────────────────────

import { SHOP_NOTES } from './lore';

export type MazeGif = {
  /** Basename in /gifs (animated + `-static` reduced-motion twin both exist). */
  name: 'construction' | 'flames' | 'dancing-pizza' | 'coins' | 'trophy' | 'globe';
  width: number;
  height: number;
  /** Accessible name; '' when purely decorative. */
  alt: string;
};

export type MazeNode = {
  /** Route slug, the page lives at `/${slug}`. */
  slug: string;
  /** Page h1 + <title> lead. */
  title: string;
  /** Unique meta description for the route. */
  description: string;
  /** Scene-setting line(s), original room dressing in the 1997 register. */
  intro: string;
  /** Verbatim lines from lore.ts LORE / whispers.ts ROOM_WHISPERS (tested). */
  lore: string[];
  /** Onward maze doors, slugs of other nodes. */
  onward: { slug: string; label: string }[];
  /** The sell: links.ts dest ids surfaced on this node. */
  pitch: { destId: string; lead: string }[];
  /** Optional exit into the 3D world (a sanctioned public deep link). */
  exit?: { href: string; label: string };
  gif: MazeGif;
};

export const MAZE_ENTRY_SLUG = 'basement-stairs';

export const MAZE: MazeNode[] = [
  {
    slug: 'basement-stairs',
    title: 'The Basement Stairs',
    description:
      'The self-guided tour of the pizza shop’s basement: a staircase, a bare bulb, and the first two doors. Part of Scoobert Doobert’s Electronic Pizza Storefront.',
    intro:
      'The door marked STAFF ONLY was open, so technically this is a tour. Halfway down the stairs there’s a photo of a kid at a computer. There’s a note on the back.',
    lore: [SHOP_NOTES.grandpa],
    onward: [
      { slug: 'walk-in-freezer', label: 'The cold door (walk-in freezer)' },
      { slug: 'dry-storage', label: 'The dusty door (dry storage)' },
    ],
    pitch: [{ destId: 'listen', lead: 'Music for the walk down.' }],
    gif: { name: 'construction', width: 104, height: 26, alt: '' },
  },
  {
    slug: 'walk-in-freezer',
    title: 'The Walk-In Freezer',
    description:
      'The pizza shop’s walk-in freezer: shrimp burritos, a tuned pan rack, and a note from the kitchen. Part of the basement maze on scoobertdoobert.pizza.',
    intro:
      'Someone has alphabetized the shrimp burritos. There’s a note on the rack of pizza pans.',
    lore: [SHOP_NOTES.pans],
    onward: [
      { slug: 'break-room', label: 'The warm door (break room)' },
      { slug: 'grease-trap', label: 'The hatch in the floor (grease trap)' },
    ],
    pitch: [
      {
        destId: 'reel',
        lead: 'The mixes are at the bottom.',
      },
    ],
    exit: { href: '/?room=kitchen', label: 'Go see the KITCHEN (3D)' },
    gif: { name: 'dancing-pizza', width: 64, height: 64, alt: 'A pixel pizza slice, dancing.' },
  },
  {
    slug: 'dry-storage',
    title: 'Dry Storage',
    description:
      'The pizza shop’s dry storage: flour, canned tomatoes, and shelf after shelf of master tapes. Part of the basement maze on scoobertdoobert.pizza.',
    intro:
      'The tape between the napkins and the cans of tomatoes says JUNE LAKE. You can hear a ukulele and some kids screaming. There’s a note inside the case.',
    lore: [SHOP_NOTES.lake],
    onward: [
      { slug: 'break-room', label: 'The warm door (break room)' },
      { slug: 'service-tunnel', label: 'The long dark (service tunnel)' },
    ],
    pitch: [{ destId: 'catalog', lead: 'Last track on Little Hug.' }],
    exit: {
      href: '/?room=controlroom',
      label: 'Find the June Lake tape by the deck in the CONTROL ROOM (3D)',
    },
    gif: { name: 'coins', width: 64, height: 48, alt: '' },
  },
  {
    slug: 'break-room',
    title: 'The Break Room',
    description:
      'The pizza shop break room, the bathrobe, and the shift schedule. Mixing & production inquiries welcome, beformer@aol.com.',
    intro:
      'The schedule says SCOOBERT for every shift except Sunday morning, when it says DOOBERT. There’s a bathrobe on a hook.',
    lore: [SHOP_NOTES.robe],
    onward: [{ slug: 'basement-stairs', label: 'Back up the stairs' }],
    pitch: [
      {
        destId: 'contact',
        lead: 'Want the guy in the bathrobe to mix your record?',
      },
      { destId: 'reel', lead: 'References available immediately.' },
    ],
    gif: { name: 'trophy', width: 48, height: 56, alt: '' },
  },
  {
    slug: 'grease-trap',
    title: 'The Grease Trap',
    description:
      'The pizza shop’s grease trap: a dead end with excellent acoustics and a question about the cleaning schedule.',
    intro:
      'Somebody’s been listening to “Derrida Makes a Différance” down here. Somebody else has added a verse in the grease.',
    lore: [SHOP_NOTES.grease],
    onward: [{ slug: 'walk-in-freezer', label: 'Climb back up to the freezer' }],
    pitch: [
      { destId: 'reel', lead: 'Good acoustics down here.' },
      { destId: 'contact', lead: 'Need a mix?' },
    ],
    gif: { name: 'flames', width: 120, height: 28, alt: '' },
  },
  {
    slug: 'service-tunnel',
    title: 'The Service Tunnel',
    description:
      'The service tunnel under the pizza shop: it goes further than the building does. The end of the basement maze, and the way into the world.',
    intro:
      'The tunnel goes farther than the building does. At the other end you can smell the ocean. A car radio picks up halfway through a story.',
    lore: [SHOP_NOTES.saxony],
    onward: [{ slug: 'basement-stairs', label: 'Loop back to the stairs' }],
    pitch: [{ destId: 'listen', lead: 'Keep driving.' }],
    exit: {
      href: '/?world',
      label: 'Walk out into THE WORLD (3D)',
    },
    gif: { name: 'globe', width: 48, height: 48, alt: '' },
  },
];

export function mazeNodeBySlug(slug: string): MazeNode | undefined {
  return MAZE.find((n) => n.slug === slug);
}
