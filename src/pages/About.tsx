import { Head } from 'vite-react-ssg';
import '../styles/about.css';
import { destById } from '../data/links';
import { personNode } from '../data/identity';
import { ExternalLink as Ext } from '../components/ExternalLink';

// ───────────────────────────────────────────────────────────────────────────
// /about — "Our Secret Recipe." The plain, credible page: the thing a search
// engine (and a curious human) sees when they want the story told straight, in
// contrast to the goblin-mode storefront. Clean, readable, semantic, crawlable.
//
// ENTITY GRAPH: the project, the podcast and the audiobook reuse the canonical
// @ids that already live on the lukefwalton.com hub — #scoobert,
// #lovemusicmore-podcast, #apology-audiobook — so a crawler resolves them to the
// hub's nodes instead of forking a second set of .pizza-homed entities.
// Scoobert Doobert is Luke F. Walton's primary music project (founder/member
// #person; label #beformer). Love Music More is a separate show Luke hosts,
// co-owned with Beformer and produced by Beformer, not a Scoobert sub-project.
// lukefwalton.com stays a subtle backlink only (a plain link + the JSON-LD
// founder/member edges to #person; no rel-me attribute, because the project is
// not a profile of the person), never a nav destination here. Collaborator links below point at each artist's
// own external home (verified via the hub's collaborators data), never at the hub.
// ───────────────────────────────────────────────────────────────────────────

export default function About() {
  const listen =
    destById('listen')?.href ?? 'https://open.spotify.com/artist/5zKkCi9E4L8p6aRiCSJVTn';
  const catalog = destById('catalog')?.href ?? 'https://scoobertdoobert.bandcamp.com/';
  const lmm = destById('podcast')?.href ?? 'https://lovemusicmorepodcast.com/';

  // Plato audiobook + library catalog — real destinations, inlined here (one-off
  // mentions, not part of the storefront menu / hotspots in links.ts).
  const audiobookSpotify = 'https://open.spotify.com/show/0sSgSiGIWfaTibSoTD8RgG';
  const audiobookApple = 'https://books.apple.com/us/audiobook/apology-by-plato/id1710940329';
  const audiobookTuneIn =
    'https://tunein.com/radio/Stream-Platos-Dialogues-as-Read-by-Scoobert-Doobert-a115253/';
  const ajaxLibrary =
    'https://discover.ajaxlibrary.ca/Author/Home?author=%22Doobert%2C%20Scoobert%22';

  // Verified collaborator / placement homes (harvested from the lukefwalton.com
  // hub's collaborators data). External destinations only, never a hub nav link.
  const ext = {
    chai: 'https://www.subpop.com/artists/chai',
    winkTogether: 'https://www.subpop.com/releases/chai/wink_together',
    okame: 'https://manakana.bitfan.id/',
    komagome: 'https://www.komagomefc.com/',
    bed: 'https://bed2052.com/',
    germanRadio: 'https://www.egofm.de/',
    tamtam: 'https://www.youtube.com/channel/UCoMxi0h7K5WQIVRyxh2TZXg',
    otomachi:
      'https://www.songkick.com/festivals/3687082-zaotomati-the-otomachi/id/42121412--the-otomachi-festival-2024',
    three: 'https://www.toos.co.jp/3/',
    otomachiFlyer: 'https://www.instagram.com/p/C-vnLOVSPq-/',
    threeFlyer: 'https://www.instagram.com/p/DBIowJ9SM2s/',
    kerriMedders: 'https://en.wikipedia.org/wiki/Kerri_Medders',
    ninaFrancis: 'https://ninafrancismusic.com/',
    louRoy: 'https://www.singlouroy.com/',
    jamieDrake: 'https://www.jamiedrakemusic.com/',
    limonLimon: 'https://limonlimonmusic.bandcamp.com/',
    victorMarc: 'https://victormarc.com/',
    joshShpak: 'https://joshoo.com/',
    grizzardGraphics: 'https://lukebrogoitti.myportfolio.com/scoobert-doobert',
  };

  // The FAQ (ADDENDUM #8: AEO): one array drives BOTH the visible section and
  // the FAQPage JSON-LD, so the structured answers can never drift from the page
  // (Google requires the marked-up Q&As to be visible content). Facts only —
  // everything here is stated elsewhere on this page or in links.ts.
  const faq: { q: string; a: string }[] = [
    {
      q: 'Who is Scoobert Doobert?',
      a: "Scoobert Doobert is Luke F. Walton's primary music project. He makes indie pop, funk and lofi in San Diego, California. Luke owns the masters. Beformer is the label, sometimes alongside indiemono.",
    },
    {
      q: 'Does Luke F. Walton mix or produce records for other artists?',
      a: 'Yes. Luke mixes and produces records for other artists, including CHAI. His work has appeared on NHK and Fuji TV.',
    },
    {
      q: 'How do I hire Luke F. Walton for mixing or production?',
      a: 'Email beformer@aol.com with the subject "Mixing / production inquiry". That address reaches him directly.',
    },
    {
      q: 'What is The Reel?',
      a: 'It’s a Spotify playlist of Luke’s productions and collaborations. Scroll to the bottom for mixes.',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://www.scoobertdoobert.pizza/about#page',
        name: 'About Scoobert Doobert',
        url: 'https://www.scoobertdoobert.pizza/about',
        inLanguage: 'en',
        isPartOf: { '@id': 'https://www.scoobertdoobert.pizza/#website' },
        about: { '@id': 'https://lukefwalton.com/#scoobert' },
        mainEntity: { '@id': 'https://lukefwalton.com/#scoobert' },
      },
      // Stub of the project node. lukefwalton.com declares the full #scoobert
      // node (service IDs, genre, stats); this page only needs the edges that
      // bridge the page to the person: founder and member -> #person.
      {
        '@type': 'MusicGroup',
        '@id': 'https://lukefwalton.com/#scoobert',
        name: 'Scoobert Doobert',
        url: 'https://www.scoobertdoobert.pizza/',
        description:
          "Scoobert Doobert is Luke F. Walton's primary music project. Indie pop and chill pop from San Diego. Luke owns the project and its masters; Beformer is the label, and some releases are co-signed Beformer x indiemono.",
        disambiguatingDescription:
          'The primary music project of Luke F. Walton, not a separate person. Not Luke Walton the NBA player and coach.',
        recordLabel: [
          { '@id': 'https://lukefwalton.com/#beformer' },
          { '@id': 'https://lukefwalton.com/#indiemono' },
        ],
        founder: { '@id': 'https://lukefwalton.com/#person' },
        member: { '@id': 'https://lukefwalton.com/#person' },
      },
      {
        '@type': 'PodcastSeries',
        '@id': 'https://lukefwalton.com/#lovemusicmore-podcast',
        name: 'Love Music More',
        alternateName: ['Love Music More with Scoobert Doobert', 'Music Appreciation 101'],
        description:
          'A podcast on the craft, philosophy, and history of music, with guests from every genre and every role backstage to the stage. Love Music More is hosted by Luke F. Walton, co-owned by Luke F. Walton and Beformer, and produced by Beformer. Ranked in the top 10% of music podcasts. New episodes Tuesdays.',
        url: 'https://lovemusicmorepodcast.com/',
        webFeed: 'https://anchor.fm/s/58fb6244/podcast/rss',
        author: { '@id': 'https://lukefwalton.com/#person' },
        copyrightHolder: [
          { '@id': 'https://lukefwalton.com/#person' },
          { '@id': 'https://lukefwalton.com/#beformer' },
        ],
        productionCompany: { '@id': 'https://lukefwalton.com/#beformer' },
        sameAs: [
          'https://open.spotify.com/show/60DA9vSxpalAojp3Zp2T8h',
          'https://podcasts.apple.com/us/podcast/love-music-more-with-scoobert-doobert/id1567355195',
          'https://www.youtube.com/playlist?list=PLyFhmc3NqYe5rwvctk4OOb7emnuGVDFc-',
        ],
        // The archive on the hub, not an identity: sameAs stays the show's own listings.
        archivedAt: 'https://lukefwalton.com/love-music-more/',
      },
      {
        '@type': 'Audiobook',
        '@id': 'https://lukefwalton.com/#apology-audiobook',
        name: 'Apology by Plato',
        isPartOf: {
          '@type': 'CreativeWorkSeries',
          name: 'Plato’s Dialogues, as Read by Scoobert Doobert',
          // Series-level listings (the whole reading series), not this one work.
          sameAs: [
            'https://open.spotify.com/show/0sSgSiGIWfaTibSoTD8RgG',
            'https://tunein.com/radio/Stream-Platos-Dialogues-as-Read-by-Scoobert-Doobert-a115253/',
          ],
        },
        author: { '@type': 'Person', name: 'Plato' },
        readBy: { '@id': 'https://lukefwalton.com/#person' },
        publisher: { '@id': 'https://lukefwalton.com/#beformer' },
        inLanguage: 'en',
        sameAs: ['https://books.apple.com/us/audiobook/apology-by-plato/id1710940329'],
      },
      {
        '@type': 'MusicEvent',
        '@id': 'https://www.scoobertdoobert.pizza/#event-otomachi-2024',
        name: 'The Otomachi Festival 2024',
        startDate: '2024-10-14',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'Place',
          name: 'Renzō-ji (蓮蔵寺)',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Zaō',
            addressRegion: 'Miyagi',
            addressCountry: 'JP',
          },
        },
        performer: { '@id': 'https://lukefwalton.com/#scoobert' },
      },
      {
        '@type': 'MusicEvent',
        '@id': 'https://www.scoobertdoobert.pizza/#event-three-2024',
        name: 'Scoobert Doobert at Shimokitazawa THREE (LOSS × beformer)',
        startDate: '2024-10-18',
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: {
          '@type': 'MusicVenue',
          name: 'Shimokitazawa THREE',
          sameAs: 'https://www.toos.co.jp/3/',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Setagaya',
            addressRegion: 'Tokyo',
            addressCountry: 'JP',
          },
        },
        organizer: { '@id': 'https://lukefwalton.com/#beformer' },
        performer: { '@id': 'https://lukefwalton.com/#scoobert' },
      },
      personNode('en'),
      {
        '@type': 'FAQPage',
        '@id': 'https://www.scoobertdoobert.pizza/about#faq',
        mainEntity: faq.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  };

  return (
    <main className="about">
      <Head>
        <title>About Scoobert Doobert</title>
        <link rel="canonical" href="https://www.scoobertdoobert.pizza/about" />
        <link rel="alternate" hrefLang="en" href="https://www.scoobertdoobert.pizza/about" />
        <link rel="alternate" hrefLang="ja" href="https://www.scoobertdoobert.pizza/about/jp" />
        <link rel="alternate" hrefLang="x-default" href="https://www.scoobertdoobert.pizza/about" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:locale:alternate" content="ja_JP" />
        <meta
          name="description"
          content="Scoobert Doobert is Luke F. Walton's primary music project: self-produced San Diego indie pop, chill pop, funk, and lofi. Luke mixes and produces for hire (beformer@aol.com). CHAI production across Sub Pop and Sony Music Japan, and the MÖBIUS cycle."
        />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.scoobertdoobert.pizza/about" />
        <meta property="og:title" content="About Scoobert Doobert" />
        <meta
          property="og:description"
          content="Self-produced San Diego indie pop, chill pop, funk, and lofi. CHAI production across Sub Pop and Sony Music Japan, the MÖBIUS cycle, the Love Music More podcast, and a Plato audiobook."
        />
        <meta
          property="og:image"
          content="https://www.scoobertdoobert.pizza/press/scoobert-og-card.jpg"
        />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>

      <article className="about__article">
        <p className="about__eyebrow">Our Secret Recipe</p>
        <h1>About Scoobert Doobert</h1>

        <p className="about__langswitch">
          <a href="/about/jp" hrefLang="ja" lang="ja">
            日本語版 »
          </a>
        </p>

        <figure className="about__portrait">
          <img
            src="/press/scoobert-og.jpg"
            alt="Luke F. Walton of Scoobert Doobert, googly eyes stuck across his face, one hand raised toward the camera."
            width="320"
            height="320"
          />
        </figure>

        <p className="about__lede">
          <strong>Scoobert Doobert</strong> is a lofi hifi wifi music project from{' '}
          <strong>San Diego, California</strong>.{' '}
          <a href="https://lukefwalton.com/">Luke F. Walton</a> writes, plays, produces, records and
          mixes most of it himself, which is both the problem and the point.
        </p>

        <h2>The music</h2>
        <p>
          Before Scoobert Doobert, Luke spent years as a working musician, touring as a guitarist
          and vocalist with The Doobie Brothers and opening for Gregg Allman while playing with Lara
          Johnston.
        </p>
        <p>
          <em>I’m an Idiot</em> landed on Spotify’s New Music Friday and helped connect Scoobert
          with the Japanese band <Ext href={ext.chai}>CHAI</Ext>. That became{' '}
          <em>Miracle (Scoobert Doobert Remix)</em> on Sub Pop’s{' '}
          <Ext href={ext.winkTogether}>
            <em>WINK TOGETHER</em>
          </Ext>
          , followed by more production and songwriting with CHAI, including <em>WHOLE</em>, the
          theme for the NHK drama 恋せぬふたり, and <em>MY DREAM</em>, from the film さかなの子.
        </p>
        <p>
          Luke got into Japan on a soy sauce importer visa. He got to sit in a packed movie theater
          and hear the music he’d mixed ON HEADPHONES in his tiny apartment come up over those
          enormous speakers. Everybody stayed for the credits.
        </p>
        <p>
          Scoobert has also worked with <Ext href={ext.okame}>OKAME</Ext>,{' '}
          <Ext href={ext.komagome}>KOMAGOME</Ext>, and the Tokyo band <Ext href={ext.bed}>bed</Ext>,
          whose Fuji TV drama theme he co-produced. In October 2024 he played{' '}
          <Ext href={ext.otomachi}>The Otomachi Festival</Ext> at a mountain temple in Zaō, Miyagi (
          <Ext href={ext.otomachiFlyer}>Oct 14</Ext>), then an all-night LOSS × beformer party at{' '}
          <Ext href={ext.three}>Shimokitazawa THREE</Ext> in Tokyo (
          <Ext href={ext.threeFlyer}>Oct 18</Ext>).
        </p>
        <figure className="about__portrait">
          <img
            src="/press/scoobert-tokyo-2024.jpg"
            alt="Scoobert Doobert in Tokyo, October 2024."
            width="1000"
            height="666"
            loading="lazy"
          />
          <figcaption>Tokyo, October 2024</figcaption>
        </figure>
        <p>
          Scoobert Doobert albums include <em>Big Hug</em> (a San Diego Music Award nominee),{' '}
          <em>KŌAN</em>, <em>Moonlight Beach</em>, <em>MÖB</em>, and <em>I</em>. <em>MÖB</em> and{' '}
          <em>I</em> are the first two records in the four-part MÖBIUS cycle. There are close to 300
          registered compositions in the{' '}
          <a href={catalog} target="_blank" rel="noopener noreferrer">
            catalog
          </a>
          . The covers and graphics are by <Ext href={ext.grizzardGraphics}>Grizzard Graphics</Ext>.
        </p>
        <p>
          The records have made it onto <Ext href={ext.germanRadio}>German radio</Ext>. Other people
          you’ll hear on the records and collaborations include <Ext href={ext.tamtam}>Tamtam</Ext>,{' '}
          <Ext href={ext.kerriMedders}>Kerri Medders</Ext>,{' '}
          <Ext href={ext.ninaFrancis}>Nina Francis</Ext>, <Ext href={ext.louRoy}>Lou Roy</Ext>,{' '}
          <Ext href={ext.jamieDrake}>Jamie Drake</Ext>, <Ext href={ext.limonLimon}>Limón Limón</Ext>
          , <Ext href={ext.victorMarc}>Victor Marc</Ext>, and{' '}
          <Ext href={ext.joshShpak}>Josh Shpak</Ext>. The best way in is simply to{' '}
          <a href={listen} target="_blank" rel="noopener noreferrer">
            listen
          </a>
          .
        </p>
        <p>
          The kitchen takes outside orders. Scoobert is a{' '}
          <b>mixing engineer &amp; producer for hire</b>. He mixes, produces, and plays on all of
          his own records, and he will do the same for yours. Here’s{' '}
          <a
            href={
              destById('reel')?.href ?? 'https://open.spotify.com/playlist/7pmgoZlkf6exw4BAJTQs7Q'
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            The Reel
          </a>{' '}
          (scroll down for the mixes). Write to{' '}
          <a
            href={destById('contact')?.href ?? 'mailto:beformer@aol.com'}
            target="_blank"
            rel="noopener noreferrer"
          >
            beformer@aol.com
          </a>
          .
        </p>

        <h2>Love Music More</h2>
        <p>
          Luke also hosts{' '}
          <a href={lmm} target="_blank" rel="noopener noreferrer">
            <em>Love Music More</em>
          </a>
          , a podcast and newsletter about making music. Guests include the engineers and producers
          behind Adele, Beyoncé, Metallica, Janet Jackson, “Weird Al” Yankovic, Lana Del Rey and St.
          Vincent. New episodes Tuesdays at{' '}
          <a href={lmm} target="_blank" rel="noopener noreferrer">
            lovemusicmorepodcast.com
          </a>
          . The newsletter is on{' '}
          <a href="https://lovemusicmore.substack.com/" target="_blank" rel="noopener noreferrer">
            Substack
          </a>
          . Love Music More is hosted by Luke F. Walton, co-owned by Luke F. Walton and Beformer,
          and produced by Beformer.
        </p>

        <h2>Plato, out loud</h2>
        <p>
          You can hear the <em>Apology</em> from{' '}
          <em>Plato’s Dialogues, as Read by Scoobert Doobert</em> on{' '}
          <a href={audiobookSpotify} target="_blank" rel="noopener noreferrer">
            Spotify
          </a>
          ,{' '}
          <a href={audiobookApple} target="_blank" rel="noopener noreferrer">
            Apple Books
          </a>
          , and{' '}
          <a href={audiobookTuneIn} target="_blank" rel="noopener noreferrer">
            TuneIn
          </a>{' '}
          and, improbably,{' '}
          <a href={ajaxLibrary} target="_blank" rel="noopener noreferrer">
            cataloged by a Canadian public library
          </a>
          , which means somewhere a librarian has filed the burrito under “author.”
        </p>

        <h2>A note from Scoobert about the webmaster</h2>
        <p>
          Max and I built this website together. We talked every week during the pandemic. At one
          point he told me he’d talked to me more than he’d talked to his parents and he still
          didn’t know my real name or what I looked like.
        </p>
        <p>
          <a href="https://maxhorwich.com/">Max Horwich</a> flew out from New York to San Diego for
          my wedding. We had a jam session at the end of the night. He played triangle.
        </p>
        <p>
          <a href="/?room=internet">Anyway, here’s a triangle.</a>
        </p>

        <h2>Frequently asked questions</h2>
        <section className="about__faq" aria-label="Frequently asked questions">
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </section>

        <hr />

        <nav className="about__links" aria-label="Where to go next">
          <a href={listen} target="_blank" rel="noopener noreferrer">
            Listen »
          </a>
          <a href={catalog} target="_blank" rel="noopener noreferrer">
            Full catalog »
          </a>
          <a href={lmm} target="_blank" rel="noopener noreferrer">
            Love Music More »
          </a>
          <a href={audiobookSpotify} target="_blank" rel="noopener noreferrer">
            Plato’s Apology »
          </a>
          <a href="/links">All the links »</a>
          <a href="/">« Back to the storefront</a>
        </nav>
      </article>
    </main>
  );
}
