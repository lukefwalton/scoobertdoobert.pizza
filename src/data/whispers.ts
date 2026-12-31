// The first time through, the HUD supplies “You notice …”.
// Keep it short enough to read while walking.
import { SHOP_NOTES } from './lore';

export const ROOM_WHISPERS: Record<string, string> = {
  // ── the music wing ──
  jukebox:
    'a clipping from Munich. “Don’t Worry” made it to number one on egoFM. Somebody circled the umlaut in München.',
  practice:
    'a bathrobe slung over an amp. He tracked the whole 2018 LP $WAMI$ alone in one, minus a few drum-and-bass moments played by Louis Cole.',
  kitchen: `a note on the pan rack. “${SHOP_NOTES.pans}”`,
  // ── the basement sessions (the studio wing, warm, where it's all made) ──
  liveroom: 'a pair of headphones with one ear tucked behind the head of the mic stand.',
  controlroom:
    'a Post-it on the reel-to-reel. “If you find a tape that says JUNE LAKE, play it all the way to the end.”',
  tapevault:
    'a box marked FINDING $D. Each song went from a blank page to a finished master in a day.',
  listening: 'an empty frame with directions to the song that goes in it.',
  lounge: 'the rat fast asleep in the good armchair. His feet are going a mile a minute.',
  // ── the deep / wrong rooms (still sweet things to notice) ──
  classified: 'a folder marked DERRIDA MAKES A DIFFÉRANCE. Somebody’s filed it under E.',
  dicepit:
    'a koan scratched into the felt: does a dog have Buddha-nature? “Mu.” He just says, “I am the dog lol.” Moo.',
  gallery:
    'a museum tag fallen behind a statue. The Getty once filed Scoobert under “doppelgängers”, flagged as a lookalike for a figure in a Degas.',
  theremin: 'you can play this thing without touching it.',
  void: 'the sun coming up on the other side of a very small planet.',
  waitingroom: 'the person who was sitting across from you left their book open, face down.',
  // ── the Japan wing ──
  shrine:
    'a Bando Masakado Half Marathon bib. The day before the race, Scoobert visited the shrine to Masakado’s severed head. At the finish they gave him a head of lettuce.',
  'metro-tunnel': 'けど今できない scratched into the paint. “But I can’t right now.”',
  frutiger:
    'a customs form. Occupation, soy sauce importer. That really is how Scoobert got into Japan during the pandemic.',
  grove: 'a stick half-sunk in the water, looking bent at the surface.',
  grassrooms: 'somebody’s mowed www into the grass. 草',
  // ── the digital-nostalgia branch ──
  memorylane: 'a cereal box with a CD-ROM taped to it. You already have this one.',
  internet:
    'a tag on the string. “Max and I met on the internet. He played triangle at my wedding. Anyway, here’s a triangle.”',
  // ── the sweet SoCal surface ──
  boardwalk: 'two sets of initials in the rail. One set is carved a lot deeper.',
  california:
    'a postcard from California. On the back, in very small print, an admission that the guy in the song has never caught a wave.',
  zoo: 'the capybaras got a hot spring before you did.',
  oceanview: 'a half-buried Walkman still warm.',
  balboa: 'you’re walking in time with the music.',
  garden: 'a frog by the gate. 蛙 and 帰る are both pronounced kaeru. A frog. To go home.',
  tubes: 'it smells exactly the way you remember.',
  grotto: 'your echo comes back a half second late. At 120 bpm you’ve got yourself a duet.',
  bamboo:
    'the knocker fills, tips, and cracks against its stone, 鹿威し, the deer-scarer. The lion on the gate outside insists, loudly, that it’s called a shishi-odoshi after him. 獅子.',
  turtle:
    'a set list still taped to the monitor. The Jumping Turtle, San Marcos. Scoobert played here in high school.',
  mainstreet: 'one light on upstairs. Somebody else is up.',
  diner: 'the deer on the wall has kind eyes, which is worse.',
  bar: 'a flyer curling behind the bar. BEFORMER RECORDS • LABEL NIGHT • PLEASE BRING YOUR OWN ¼″ CABLE.',
  mainstreetday: 'the light’s off upstairs.',
  galleria: 'the clouds overhead haven’t moved since you came in.',
  moonlight: 'a moth doing its best to dance with a lightbulb.',
  bestday: 'you knew this one before you got here.',
  tidepools: 'a little patch of sky between two rocks. A crab walks across it.',
  northpark: 'a drummer wanted ad. Somebody tore off every phone number but one.',
};

/** The whisper for a room id, or undefined if that room has nothing to notice. */
export function whisperFor(roomId: string): string | undefined {
  return ROOM_WHISPERS[roomId];
}
