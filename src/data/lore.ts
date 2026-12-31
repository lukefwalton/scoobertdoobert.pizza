// The terminal and basement share these scraps. The notes about the pans and
// grease trap belong to the staff. The stories come from Luke’s essays and records.
export const SHOP_NOTES = {
  grandpa: 'I built my first website in HTML with my grandpa when I was about nine years old.',
  pans: 'Whoever washed the pans put them back in the wrong key.',
  lake: 'I was going to redo “A Little Hug” at home. I’d written a song about how everybody could use a little company and my first inclination was to get rid of all these people.',
  robe: 'I recorded $WAMI$ in a bathrobe. Louis Cole played on a few parts. I can’t speak to what he was wearing.',
  grease: 'If we do not matter much, if at all, why is it always my turn to clean this?',
  saxony:
    'I was listening to Charlie Parker. The guy in the next car waved me down. His dog’s name was Charlie Parker. He and Charlie Parker headed for the coast. Charlie Parker and I continued south on Saxony.',
};

export const LORE: string[] = [
  SHOP_NOTES.grandpa,
  'I got into Japan during the pandemic on a soy sauce importer visa.',
  SHOP_NOTES.robe,
  'I was so embarrassed that I couldn’t use chopsticks that I used to go to the Panda Express at USC and practice by myself.',
  'I played the Jumping Turtle in San Marcos in high school.',
  'My first night in Japan was my birthday. I ended up playing over twenty songs with a bunch of people in Kanda. Four hours.',
  'I interned at Surfdog Records. I put Brian Setzer CDs in envelopes.',
  'Max and I talked every week during the pandemic. At one point he’d talked to me more than he’d talked to his parents. He still didn’t know my name.',
  'At the end of my wedding we had a jam session. Max Horwich flew out from New York and played triangle.',
  'I barely beat a guy dressed as Pikachu in the Bando Masakado Half Marathon.',
  'The morning before the Bando Masakado Half Marathon I visited the shrine to Masakado’s severed head. At the finish line they gave us a head of lettuce.',
  'On “A Little Hug” you can hear people playing in June Lake. I was sitting on a boulder in the water with a ukulele.',
  SHOP_NOTES.lake,
  SHOP_NOTES.pans,
  'I mixed the music for the end credits of a Japanese movie on headphones in my apartment. I got to hear it in a packed theater in Japan. Everybody stayed for the credits.',
  'The Getty matched me with a guy in a Degas.',
  '“1101” is thirteen in binary. It’s also the name of a song. Try reading the lyrics seven digits at a time.',
  SHOP_NOTES.grease,
  'For Finding $D I’d start a song and have it written, recorded, mixed and mastered by the end of the day.',
  'My YouTube handle is @ScoobertDoobertBurrito.',
  SHOP_NOTES.saxony,
  'The lettuce they gave me for running the Bando Masakado Half Marathon? I ate it with my friends in Brother Sun Sister Moon that night as a salad.',
  'Some friends from China complimented me on how high up I held my chopsticks. Thank you, Panda Express.',
];

export const loreAt = (i: number): string => LORE[((i % LORE.length) + LORE.length) % LORE.length];
