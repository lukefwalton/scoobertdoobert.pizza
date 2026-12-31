import { Head } from 'vite-react-ssg';
import '../styles/catalog.css';
import { JUKEBOX_TRACKS } from '../data/jukebox';
import { SONG_META } from '../data/songMeta';
import { albumBySlug } from '../data/albums';
import { catalogGraph } from '../data/discography';
import { hasLyrics } from '../data/lyrics';
import { useMounted } from '../lib/useMounted';
import { useProgressStore } from '../state/progressStore';
import { isSongDiscovered, isSongRestored } from '../data/restoration';

// /catalog — the liner-notes shelf: every song on file, as a real crawlable
// document (the 2026 backend under the 1996 skin). Title, year, the record it
// lives on (with its cover), and the one-line meaning — all read from the same
// songMeta/albums data the in-world Listening Room placards use, plus a
// MusicRecording JSON-LD @graph so the catalog is machine-readable too.
//
// Progressive enhancement contract (the /leaderboard precedent): the document
// is FULLY STATIC — every track, always (discovery is a game-world concept, not
// a crawl gate). One mounted-gated column layers your OWN copy's state on top:
// ✓ found in the world, ★ playing hi-fi. Prerender and hydration can't diverge.

const ORIGIN = 'https://www.scoobertdoobert.pizza';

// The per-row "your copy" chip (JS-only; reads the durable progress spine).
function YourCopy({ slug }: { slug: string }) {
  const discovered = useProgressStore((s) => isSongDiscovered(s, slug));
  const restored = useProgressStore((s) => isSongRestored(s, slug));
  if (restored) return <span className="catalog-chip catalog-chip--hifi">★ HI-FI</span>;
  if (discovered) return <span className="catalog-chip">✓ found</span>;
  return <span className="catalog-chip catalog-chip--dim">not yet found</span>;
}

export default function Catalog() {
  const mounted = useMounted();
  const jsonLd = catalogGraph();
  return (
    <main className="catalog-page">
      <Head>
        <title>The Song Catalog · Scoobert Doobert</title>
        <link rel="canonical" href={`${ORIGIN}/catalog`} />
        <meta
          name="description"
          content="Songs from the jukebox at Scoobert Doobert’s pizza shop, with liner notes and links to the full tracks."
        />
        <meta name="robots" content="index,follow" />
        <meta property="og:url" content={`${ORIGIN}/catalog`} />
        <meta property="og:title" content="The Song Catalog · Scoobert Doobert" />
        <meta
          property="og:description"
          content="Songs from the jukebox at Scoobert Doobert’s pizza shop, with liner notes and links to the full tracks."
        />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>

      <h1>The Song Catalog</h1>
      <p>
        The <a href="/?room=jukebox">jukebox downstairs</a> has {JUKEBOX_TRACKS.length} songs and
        eats tapes. Here are the liner notes. Click a title for the whole song.
      </p>
      <p>
        Got a chewed-up tape? Try the reel-to-reel in the{' '}
        <a href="/?room=controlroom">control room</a>. · <a href="/text">Full menu</a>
      </p>
      <p>
        <a href="/">&laquo; Back to the Electronic Pizza Storefront</a>
      </p>

      <hr />

      <ol className="catalog-list">
        {JUKEBOX_TRACKS.map(({ slug }) => {
          const meta = SONG_META[slug];
          const album = meta?.album ? albumBySlug(meta.album) : undefined;
          return (
            <li key={slug} className="catalog-row" id={`song-${slug}`}>
              {album ? (
                <img
                  src={album.art}
                  alt={`${album.title} album cover`}
                  width={96}
                  height={96}
                  loading="lazy"
                  className="catalog-cover"
                />
              ) : (
                <span className="catalog-cover catalog-cover--none" aria-hidden="true">
                  ♪
                </span>
              )}
              <div>
                <h2>
                  <a href={meta.listenUrl}>{meta.title}</a>
                </h2>
                <p className="catalog-facts">
                  {meta?.year ?? '—'}
                  {album ? (
                    <> · from “{album.title}”</>
                  ) : slug === 'best-day-ever' ? (
                    <> · single</>
                  ) : null}
                  {hasLyrics(slug)
                    ? ' · has words'
                    : slug === 'dancing-in-the-moonlight'
                      ? ' · cover'
                      : ' · instrumental'}
                  {mounted && (
                    <>
                      {' · '}
                      <YourCopy slug={slug} />
                    </>
                  )}
                </p>
                {meta?.meaning && <p className="catalog-meaning">{meta.meaning}</p>}
              </div>
            </li>
          );
        })}
      </ol>

      <hr />
      <p>Words &amp; music &copy; Luke F. Walton (Scoobert Doobert). All rights reserved.</p>
    </main>
  );
}
