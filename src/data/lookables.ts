// ───────────────────────────────────────────────────────────────────────────
// src/data/lookables.ts — "lookables": small clickable curios sprinkled through
// the world. Unlike hotspots (which point at a real links.ts destination), a
// lookable goes nowhere — it just tells you a SHORT story. Flavor, not navigation.
//
// One-per-room minimum is a guarantee, enforced by lookables.test.ts: every room
// in ROOMS has at least one. Adding one is a data entry here — never scene code.
// Position is resolved from the room's own dims at render time via an ANCHOR
// preset (see resolveLookablePos), so a new room's curio can't float outside a
// small room or need hand-tuned coordinates.
//
// `kind: 'animalHead'` renders a little mounted head whose EYES TRACK YOU as you
// pass (Luke's ask). Max’s triangle sounds on each strike. The rest are bobbing markers.
// ───────────────────────────────────────────────────────────────────────────

export type LookableKind = 'prop' | 'animalHead' | 'triangle';

/** Where in the room to hang it — resolved against the room's dims so it always
 *  sits a safe inset off a real wall, whatever the room's size. */
export type LookableAnchor =
  | 'back'
  | 'back-left'
  | 'back-right'
  | 'left'
  | 'right'
  | 'front-left'
  | 'front-right'
  | 'center';

export type Lookable = {
  /** Stable, unique id. */
  id: string;
  /** The room this lives in (a ROOMS id). */
  room: string;
  kind?: LookableKind; // default 'prop'
  anchor?: LookableAnchor; // default 'back'
  /** Height override (world units). Default 1.7 for a prop, 2.5 for a head. */
  height?: number;
  /** Dialog title — the thing itself, lowercase-cute ("a mounted buck"). */
  label: string;
  /** Emoji shown on the curio + in the dialog. */
  glyph: string;
  /** The short story. Keep it terse — a line or two. */
  story: string;
  /** Proximity prompt. Default "Press E to look". */
  prompt?: string;
  /** Tint for an animalHead's eyes (default a warm amber). */
  eyeColor?: string;
};

export const LOOKABLES: Lookable[] = [
  // ── the shop + descent core ──────────────────────────────────────────────
  {
    id: 'shop-look',
    room: 'shop',
    anchor: 'back-left',
    label: 'the specials board',
    glyph: '🍕',
    story: "Today's special: whatever's already open. It's been today's special since 1997.",
  },
  {
    id: 'kitchen-look',
    room: 'kitchen',
    anchor: 'right',
    label: 'a dented stockpot',
    glyph: '🍲',
    story: 'B flat.',
  },
  {
    id: 'hallway-look',
    room: 'hallway',
    anchor: 'right',
    label: 'a crooked frame',
    glyph: '🖼️',
    story:
      'A photo of the shop, empty. You lean in. It becomes a photo of this hallway. You lean back.',
  },
  {
    id: 'classified-look',
    room: 'classified',
    anchor: 'back',
    label: 'a mislabeled drawer',
    glyph: '🗄️',
    story:
      'The tab reads YOU. Inside is the little metal thing that used to be on the end of your shoelace.',
  },
  {
    id: 'jukebox-look',
    room: 'jukebox',
    anchor: 'right',
    label: 'a scratched 45',
    glyph: '💿',
    story: "The B-side is forty seconds of someone laughing. It's a good laugh.",
  },
  {
    id: 'memorylane-look',
    room: 'memorylane',
    anchor: 'left',
    label: 'a dead monitor',
    glyph: '🖥️',
    story: "It boots for a second when you're not looking. You've decided not to look.",
  },
  {
    id: 'max-triangle',
    room: 'internet',
    kind: 'triangle',
    label: 'Max’s triangle',
    glyph: '△',
    story: 'Website triangle by you. Check the credits upstairs.',
    prompt: 'Press E to play the triangle',
  },
  {
    id: 'internet-look',
    room: 'internet',
    anchor: 'back-right',
    label: 'a guestbook terminal',
    glyph: '📟',
    story:
      'Max Horwich helped me build a website before he knew my name or what I looked like. He flew from New York to San Diego and played triangle at my wedding.',
  },
  // ── the studio wing ───────────────────────────────────────────────────────
  {
    id: 'practice-look',
    room: 'practice',
    anchor: 'back-right',
    label: 'a taped-up snare',
    glyph: '🥁',
    story: "The setlist on the wall is all songs you haven't written yet. Good ones, apparently.",
  },
  {
    id: 'liveroom-look',
    room: 'liveroom',
    anchor: 'left',
    label: 'a mic left hot',
    glyph: '🎙️',
    story: 'From the other side of the glass, very clearly, “Can he hear us?”',
  },
  {
    id: 'controlroom-look',
    room: 'controlroom',
    anchor: 'right',
    label: 'a fader stuck at 7',
    glyph: '🎚️',
    story: 'Someone gaffer-taped it there. The tape says DO NOT. That is the whole note.',
  },
  {
    id: 'tapevault-look',
    room: 'tapevault',
    anchor: 'back',
    label: 'an unlabeled reel',
    glyph: '📼',
    story: 'Thirty feet of tape and then somebody takes a breath.',
  },
  {
    id: 'listening-look',
    room: 'listening',
    anchor: 'back',
    label: 'the visitor’s book',
    glyph: '📖',
    story:
      '“Looking for the song my dad had on a CD in his truck. It went da da dada da.” Below it, in different ink, “Track 4.”',
  },
  {
    id: 'lounge-look',
    room: 'lounge',
    kind: 'animalHead',
    anchor: 'back',
    label: 'a mounted buck',
    glyph: '🦌',
    story: 'The plaque calls him a very good listener. His eyes agree. His eyes keep agreeing.',
  },
  // ── the liminal descent ───────────────────────────────────────────────────
  {
    id: 'poolrooms-look',
    room: 'poolrooms',
    anchor: 'right',
    label: 'a NO LIFEGUARD sign',
    glyph: '🚱',
    story: "There's no water either. The sign seems mainly worried about the lifeguard.",
  },
  {
    id: 'gallery-look',
    room: 'gallery',
    anchor: 'back',
    label: 'an untitled painting',
    glyph: '🖼️',
    story: 'It’s a painting of you looking at it. The paint is still wet.',
  },
  {
    id: 'daydream-look',
    room: 'daydream',
    anchor: 'center',
    height: 1.4,
    label: 'a very soft cloud',
    glyph: '☁️',
    story: 'There’s a cool side.',
  },
  {
    id: 'dicepit-look',
    room: 'dicepit',
    anchor: 'back-left',
    label: 'a loaded die',
    glyph: '🎲',
    story:
      'It only rolls twenties. The thing in the corner insists it is fair. You agree. You have to.',
  },
  {
    id: 'mobius-look',
    room: 'mobius',
    anchor: 'right',
    label: 'the same door',
    glyph: '🚪',
    story: "You've passed it four times. It's been four different sides of one door.",
  },
  {
    id: 'liminal-look',
    room: 'liminal',
    anchor: 'back',
    height: 2.2,
    label: 'a humming light',
    glyph: '💡',
    story: 'It buzzes in a key. Hum back and it brightens a little. Go on.',
  },
  {
    id: 'deeppool-look',
    room: 'deeppool',
    anchor: 'back',
    label: 'a ladder to nowhere',
    glyph: '🪜',
    story: 'It descends into the deep end. There is no deep end. There is only more down.',
  },
  {
    id: 'waitingroom-look',
    room: 'waitingroom',
    anchor: 'front-right',
    height: 1.3,
    label: 'the take-a-number spool',
    glyph: '🎫',
    story: 'You pull A-899. The board says NOW SERVING 404.',
  },
  {
    id: 'grassrooms-look',
    room: 'grassrooms',
    anchor: 'right',
    height: 1.2,
    label: 'a patch of astroturf',
    glyph: '🌱',
    story: 'Between the plastic blades, one very determined blade of grass.',
  },
  {
    id: 'theremin-look',
    room: 'theremin',
    anchor: 'left',
    label: 'a lonely aerial',
    glyph: '📡',
    story: 'Wave near it. It sings your name wrong, then right, then pretends it didn’t.',
  },
  {
    id: 'void-look',
    room: 'void',
    anchor: 'center',
    height: 2.0,
    label: 'a planet close enough to touch',
    glyph: '🪐',
    story: 'Down there, on the night side, a little string of headlights comes around a bend.',
  },
  // ── the shrine / grass thread ─────────────────────────────────────────────
  {
    id: 'shrine-look',
    room: 'shrine',
    anchor: 'back-right',
    label: 'an offering box',
    glyph: '⛩️',
    story: "Two claps and a wish. It's full of other people's luck. Take a little.",
  },
  {
    id: 'metro-tunnel-look',
    room: 'metro-tunnel',
    anchor: 'left',
    height: 2.2,
    label: 'a service phone',
    glyph: '📞',
    story:
      'You can hear a guy on the platform trying to describe where he is to somebody. You can hear the other guy, too.',
  },
  {
    id: 'terminus-look',
    room: 'terminus',
    anchor: 'back',
    label: 'a punched ticket',
    glyph: '🎫',
    story: "It's a ticket back up, already punched. You don't remember the ride down either.",
  },
  {
    id: 'grassfield-look',
    room: 'grassfield',
    anchor: 'left',
    height: 1.3,
    label: 'a bent stalk',
    glyph: '🌾',
    story: 'Something big walked through here recently. It was humming. It seemed happy.',
  },
  {
    id: 'grove-look',
    room: 'grove',
    anchor: 'back-left',
    label: 'a wind chime',
    glyph: '🎐',
    story: 'It only chimes when you leave. You keep turning to catch it. It is very patient.',
  },
  {
    id: 'frutiger-look',
    room: 'frutiger',
    anchor: 'center',
    height: 1.6,
    label: 'a floating bubble',
    glyph: '🫧',
    story: "There's a tiny beach inside it, and a tinier you, waving. Wave back.",
  },
  // ── the surface: boardwalk / parks / beaches ──────────────────────────────
  {
    id: 'boardwalk-look',
    room: 'boardwalk',
    anchor: 'left',
    label: 'a token machine',
    glyph: '🎡',
    story:
      'Takes real quarters, gives fake gold. Nobody has ever once questioned the exchange rate.',
  },
  {
    id: 'balboa-look',
    room: 'balboa',
    anchor: 'right',
    label: 'a coin-op telescope',
    glyph: '🔭',
    story: 'Somebody’s got it trained on a burrito on a bench.',
  },
  {
    id: 'garden-look',
    room: 'garden',
    anchor: 'left',
    height: 1.2,
    label: 'a plant tag',
    glyph: '🌺',
    story: 'Common name: Best Friend. Water twice weekly. Talk to it more often than that.',
  },
  {
    id: 'grotto-look',
    room: 'grotto',
    kind: 'animalHead',
    anchor: 'back',
    height: 1.9,
    eyeColor: '#8fd0e6',
    label: 'a stone koi',
    glyph: '🐟',
    story: 'Somebody put a penny in its mouth.',
  },
  {
    id: 'bamboo-look',
    room: 'bamboo',
    kind: 'animalHead',
    anchor: 'back-right',
    height: 2.0,
    eyeColor: '#e8d48a',
    label: 'the moon-gate lion',
    glyph: '🦁',
    story: 'Stone, older than the gate. Pat its head for luck. Its eyes follow the luck home.',
  },
  {
    id: 'tubes-look',
    room: 'tubes',
    anchor: 'right',
    height: 1.1,
    label: 'a lost sock',
    glyph: '🧦',
    story: 'Yours.',
  },
  {
    id: 'turtle-look',
    room: 'turtle',
    kind: 'animalHead',
    anchor: 'back',
    height: 2.6,
    eyeColor: '#a7d98a',
    label: 'the venue mascot',
    glyph: '🐢',
    story:
      'A taxidermy turtle over the dead stage. The sign said ALL AGES. His eyes have seen every one.',
  },
  {
    id: 'mainstreet-look',
    room: 'mainstreet',
    anchor: 'left',
    height: 2.2,
    label: 'the caution light',
    glyph: '🚦',
    story: 'You wait for it to turn green. It only has the one bulb.',
  },
  {
    id: 'diner-look',
    room: 'diner',
    kind: 'animalHead',
    anchor: 'back-right',
    height: 2.3,
    eyeColor: '#bfe3ef',
    label: 'a singing bass',
    glyph: '🐠',
    story: 'The motor’s shot. If you open and close his mouth for him he’ll do the whole song.',
  },
  {
    id: 'bar-look',
    room: 'bar',
    anchor: 'back',
    height: 1.5,
    label: 'a book left on the bar',
    glyph: '📖',
    story: 'RAY TRACING. Someone’s tucked a cocktail napkin in the chapter on mirrors.',
  },
  {
    id: 'mainstreetday-look',
    room: 'mainstreetday',
    anchor: 'right',
    height: 2.2,
    label: 'a shop awning',
    glyph: '🏪',
    story:
      'OPEN, it says, in the hard noon. The door’s been locked since the night side. Same street, wrong light.',
  },
  {
    id: 'galleria-directory',
    room: 'galleria',
    anchor: 'front-right',
    height: 1.6,
    label: 'the mall directory',
    glyph: '🗺️',
    story:
      'YOU ARE HERE, says the arrow, pointing at the fountain. You are not in the fountain. Every store on the board is OPEN and none of its doors exist.',
  },
  {
    id: 'galleria-sky',
    room: 'galleria',
    anchor: 'back-left',
    height: 2.6,
    label: 'the sky',
    glyph: '☁️',
    story:
      'Golden hour, going on thirty years now. Look hard and there’s a seam in it, up past the second-floor windows, where one evening was bolted to the next.',
  },
  {
    id: 'oceanview-look',
    room: 'oceanview',
    anchor: 'back',
    label: 'a window seat',
    glyph: '🪟',
    story: 'Two dolphins. No, three.',
  },
  {
    id: 'moonlight-look',
    room: 'moonlight',
    anchor: 'right',
    height: 0.9,
    label: 'a beach towel',
    glyph: '🏖️',
    story:
      "Still holds someone's shape, and the sand's still warm. The tide keeps a polite distance.",
  },
  {
    id: 'bestday-look',
    room: 'bestday',
    anchor: 'left',
    label: 'a disposable camera',
    glyph: '📷',
    story: 'One shot left. Everybody get in.',
  },
  {
    id: 'california-look',
    room: 'california',
    anchor: 'right',
    height: 1.3,
    label: 'a mile marker',
    glyph: '🛣️',
    story: 'It just says SOON. Every marker says SOON. You are getting closer to SOON.',
  },
  {
    id: 'tidepools-look',
    room: 'tidepools',
    anchor: 'front-left',
    height: 0.7,
    label: 'a curious crab',
    glyph: '🦀',
    story: 'He’s got a piece of your sandwich. He’s trying to take it home sideways.',
  },
  {
    id: 'zoo-look',
    room: 'zoo',
    kind: 'animalHead',
    anchor: 'back',
    height: 2.4,
    eyeColor: '#f0c04a',
    label: 'the trophy wall',
    story:
      'Heads in a row, every one of them, every glass eye pointed at you. They were pointed elsewhere a second ago.',
    glyph: '🦁',
  },
  {
    id: 'northpark-look',
    room: 'northpark',
    anchor: 'left',
    height: 1.8,
    label: 'a stapled flyer',
    glyph: '🎸',
    story:
      'A show tonight, the ink says. Tonight was a long time ago. The band was, briefly, everything.',
  },
];

const BY_ID = new Map(LOOKABLES.map((l) => [l.id, l]));

/** Every lookable in a given room (usually one). */
export function lookablesForRoom(roomId: string): Lookable[] {
  return LOOKABLES.filter((l) => l.room === roomId);
}

export function lookableById(id: string): Lookable | undefined {
  return BY_ID.get(id);
}

/** Resolve an anchor preset to a room-local [x, y, z], a safe inset off the wall,
 *  using the room's own dims so it fits any size. `height` overrides y. */
export function resolveLookablePos(
  l: Lookable,
  dims: { halfW: number; halfD: number },
): [number, number, number] {
  // Hang the triangle just off the aisle. Keep the sign at the far end visible.
  if (l.kind === 'triangle') return [-0.42, 1.66, 1.6];
  const inset = 0.85;
  const x = dims.halfW - inset;
  const z = dims.halfD - inset;
  const midX = dims.halfW * 0.5;
  const y = l.height ?? (l.kind === 'animalHead' ? 2.5 : 1.7);
  switch (l.anchor ?? 'back') {
    case 'back':
      return [0, y, -z];
    case 'back-left':
      return [-midX, y, -z];
    case 'back-right':
      return [midX, y, -z];
    case 'left':
      return [-x, y, 0];
    case 'right':
      return [x, y, 0];
    case 'front-left':
      return [-midX, y, z];
    case 'front-right':
      return [midX, y, z];
    case 'center':
      return [0, y, 0];
  }
}
