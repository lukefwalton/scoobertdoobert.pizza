import { lazy, Suspense } from 'react';
import { Head } from 'vite-react-ssg';
import { useMounted } from '../lib/useMounted';
import '../styles/wall.css';

const WallDeck = lazy(() => import('../components/WallDeck'));

// A photocopied show flyer, with the rat's recorder tucked inside.
export default function Wall() {
  const mounted = useMounted();
  return (
    <main className="wall-page">
      <Head>
        <title>Live in the Wall · You &amp; the Rat · Scoobert Doobert</title>
        <link rel="canonical" href="https://www.scoobertdoobert.pizza/wall" />
        <meta
          name="description"
          content="A bootleg from inside the wall of the Jumping Turtle in San Marcos. Knock out a part, play it with the rat and take the tape home."
        />
        <meta property="og:title" content="Live in the Wall · You & the Rat" />
        <meta property="og:url" content="https://www.scoobertdoobert.pizza/wall" />
        <meta name="theme-color" content="#1a1916" />
      </Head>
      <article className="wall-bill">
        <header>
          <div className="wall-door">
            <b>THE JUMPING TURTLE</b>
            <span>SAN MARCOS, CA</span>
          </div>
          <h1>LIVE IN THE WALL</h1>
          <div className="wall-date">
            <span>ALL AGES</span> ★ <b>YOU &amp; THE RAT</b> ★ <span>NO COVER</span>
          </div>
        </header>
        <div className="wall-quote">
          <p>“You bootlegged my show?”</p>
          <p>“I recorded my living room. You were in it.”</p>
        </div>
        {mounted ? (
          <Suspense fallback={<p>Rewinding…</p>}>
            <WallDeck fromLink />
          </Suspense>
        ) : (
          <div>
            <p>
              I figured he was banging on the wall to get me to shut up. So, being an asshole, I
              tried it in seven.
            </p>
            <p>He got it the second time.</p>
            <p>
              <i>The cassette deck needs JavaScript. You can also try this with an actual wall.</i>
            </p>
          </div>
        )}
        <footer>
          <a href="/?room=turtle">Stage door</a>
          <a href="/?room=hallway">Find the rat</a>
          <a href="/">Scoobert Doobert</a>
        </footer>
      </article>
    </main>
  );
}
