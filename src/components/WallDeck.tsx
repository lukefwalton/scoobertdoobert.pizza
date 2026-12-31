import { useEffect, useRef, useState } from 'react';
import { arrange, dub, type Band } from '../audio/wallTape';
import { playTape } from '../audio/wallPlayer';
import { useReducedMotion } from '../lib/lowPower';
import { keepTake, PADS, readTake, savedTake, takeCode, type WallTake } from '../lib/wallTake';
import { useAudioStore } from '../state/audioStore';
import { useProgressStore } from '../state/progressStore';
import '../styles/wall.css';

function download(take: WallTake, band: Band) {
  const url = URL.createObjectURL(new Blob([dub(take, band)], { type: 'audio/wav' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Live-in-the-Wall-' + takeCode(take) + '.wav';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function initialTape(fromLink: boolean): WallTake {
  const shared = fromLink ? readTake(location.hash.slice(1)) : null;
  if (shared) return shared;
  const triangle = useProgressStore.getState().secretsFound.includes('max-triangle');
  const old = savedTake();
  return {
    beats: old?.beats ?? 8,
    hits: old?.hits ?? 0,
    wall: old?.wall ?? true,
    triangle: triangle || !!old?.triangle,
  };
}

export default function WallDeck({ fromLink = false }: { fromLink?: boolean }) {
  const [take, setTake] = useState(() => initialTape(fromLink));
  const [bands, setBands] = useState<Partial<Record<7 | 8, Band>>>({});
  const band = bands[take.beats];
  const [tick, setTick] = useState(-1);
  const [error, setError] = useState(false);
  const [kept, setKept] = useState(() => savedTake());
  const [answer, setAnswer] = useState(false);
  const [noSave, setNoSave] = useState(false);
  const [copy, setCopy] = useState<'copied' | 'manual' | null>(null);
  const eighth = useRef(0);
  const deck = useRef<ReturnType<typeof playTape>>(null);
  const muted = useAudioStore((s) => s.muted);
  const reduced = useReducedMotion();
  const playing = tick >= 0;
  const head = tick % (2 * take.beats);
  const code = takeCode(take);
  const saved = kept && takeCode(kept) === code;
  const href = location.origin + '/wall#' + code;

  useEffect(() => {
    const fallback = () => setBands({ 8: arrange(8), 7: arrange(7) });
    let worker: Worker;
    try {
      worker = new Worker(new URL('../audio/wallBand.worker.ts', import.meta.url), {
        type: 'module',
      });
    } catch {
      fallback();
      return;
    }
    worker.onmessage = ({ data }: MessageEvent<{ beats: 7 | 8; band: Band }>) => {
      setBands((prev) => ({ ...prev, [data.beats]: data.band }));
      if (data.beats === 7) worker.terminate();
    };
    worker.onerror = (e) => {
      e.preventDefault();
      worker.terminate();
      fallback();
    };
    return () => worker.terminate();
  }, []);
  useEffect(() => () => deck.current?.stop(), []);
  // Following another dub while already on /wall changes only the fragment.
  // Stop the previous transport and leave the local take alone until Save.
  useEffect(() => {
    if (!fromLink) return;
    const load = () => {
      deck.current?.stop();
      deck.current = null;
      eighth.current = 0;
      setTick(-1);
      setTake(initialTape(true));
      setKept(savedTake());
      setAnswer(false);
      setCopy(null);
    };
    window.addEventListener('hashchange', load);
    return () => window.removeEventListener('hashchange', load);
  }, [fromLink]);
  useEffect(() => {
    if (!playing || reduced) return;
    let frame: number;
    const poll = () => {
      if (!deck.current) return;
      setTick(deck.current.tick());
      frame = requestAnimationFrame(poll);
    };
    frame = requestAnimationFrame(poll);
    return () => cancelAnimationFrame(frame);
  }, [playing, reduced]);

  function transport() {
    if (!band) return;
    if (deck.current) {
      deck.current.stop();
      deck.current = null;
      setTick(-1);
      return;
    }
    if (muted) useAudioStore.getState().setMuted(false);
    deck.current = playTape(band, take);
    setError(!deck.current);
    if (deck.current) setTick(0);
  }
  function change(next: WallTake) {
    if (next.hits !== take.hits) deck.current?.edit(next.hits);
    if (next.wall !== take.wall) deck.current?.side(next.wall);
    setCopy(null);
    setTake(next);
  }
  function meter() {
    const beats = take.beats === 8 ? 7 : 8;
    if (beats === 7) eighth.current = take.hits & 128;
    const next: WallTake = {
      ...take,
      beats,
      hits: beats === 7 ? take.hits & 127 : take.hits | eighth.current,
    };
    const backing = bands[beats];
    if (!backing) return;
    if (deck.current) {
      deck.current.stop();
      deck.current = playTape(backing, next);
      setTick(deck.current ? 0 : -1);
    }
    setTake(next);
    setCopy(null);
  }
  function save() {
    if (!keepTake(take)) {
      setNoSave(true);
      return;
    }
    setNoSave(false);
    setKept(take);
    useProgressStore.getState().findSecret('turtle-duet');
    if (fromLink && location.hash)
      history.replaceState(history.state, '', location.pathname + location.search);
  }
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(href);
      setCopy('copied');
    } catch {
      setCopy('manual');
    }
  }
  return (
    <div className="wall-unit">
      <section className="wall-deck" aria-label="Live in the Wall">
        <div className="wall-shell" aria-hidden="true">
          <div className="wall-sticker">
            LIVE IN THE WALL <b>{take.hits ? '№ ' + code : 'A'}</b>
          </div>
          <div className="wall-tape" data-rolling={playing}>
            <i />
            <span>{take.beats === 7 ? '7/8' : '4/4'} · 96</span>
            <i />
          </div>
        </div>
        <div className="wall-transport">
          <button type="button" onClick={transport} disabled={!band}>
            {!band ? 'Loading…' : playing ? '■ Stop' : muted ? 'Unmute & play' : '▶ Play'}
          </button>
          <button
            type="button"
            aria-pressed={!take.wall}
            onClick={() => change({ ...take, wall: false })}
          >
            In the room
          </button>
          <button
            type="button"
            aria-pressed={take.wall}
            onClick={() => change({ ...take, wall: true })}
          >
            In the wall
          </button>
        </div>
        <div className="wall-invite">Tap in your knocks. I’ll play ’em back.</div>
        <div
          className="wall-pads"
          role="group"
          aria-label="Your knocks"
          style={{ gridTemplateColumns: 'repeat(' + take.beats + ', 1fr)' }}
        >
          {PADS.slice(0, take.beats).map((n) => {
            const bit = 1 << (n - 1);
            return (
              <button
                key={n}
                type="button"
                aria-label={'Knock ' + n}
                aria-pressed={!!(take.hits & bit)}
                data-head={!reduced && head % take.beats === n - 1}
                onClick={() => change({ ...take, hits: take.hits ^ bit })}
              >
                {n}
              </button>
            );
          })}
        </div>
        <div className="wall-meter" aria-hidden="true">
          <span data-on={!reduced && playing && head < take.beats}>◀ YOU</span>
          <span>{take.triangle ? '△ + TRIANGLE' : 'STEREO'}</span>
          <span data-on={!reduced && head >= take.beats}>RAT ▶</span>
        </div>
        <div className="wall-buttons">
          <button type="button" onClick={save} disabled={!take.hits || !!saved}>
            {saved ? '✓ Saved' : kept ? 'Replace take' : 'Save take'}
          </button>
          <button type="button" onClick={copyLink} disabled={!take.hits}>
            {copy === 'copied' ? 'Copied!' : 'Copy link'}
          </button>
          <button
            type="button"
            onClick={() => band && download(take, band)}
            disabled={!take.hits || !band}
          >
            ↓ WAV
          </button>
        </div>
        {copy === 'manual' && (
          <input
            aria-label="Tape link"
            readOnly
            value={href}
            onFocus={(e) => e.currentTarget.select()}
          />
        )}
        {error && (
          <p role="alert">The deck won’t play in this browser. You can still take the WAV.</p>
        )}
        {noSave && <p role="alert">Can’t save in this browser. Copy the link to keep your take.</p>}
      </section>
      <div className="wall-note">
        I figured he was banging on the wall to get me to shut up. So, being an asshole, I tried it
        in{' '}
        <button type="button" disabled={!bands[7]} aria-pressed={take.beats === 7} onClick={meter}>
          seven
        </button>
        .
        {take.beats === 7 && (
          <>
            {' '}
            He got it the second time.{' '}
            <button type="button" onClick={meter}>
              Back to 4/4
            </button>
          </>
        )}
      </div>
      {saved && (
        <div className="wall-insert" aria-live="polite">
          <p>
            Filed under <b>You &amp; the Rat</b>. Try the mic at{' '}
            {fromLink ? <a href="/?room=turtle">the Jumping Turtle</a> : 'the Jumping Turtle'}.
          </p>
          {answer ? (
            <>
              <p>
                <i>“Did you tape the show where nobody came?”</i>
              </p>
              <p>“I’ve been meaning to talk to you about ‘nobody.’”</p>
            </>
          ) : (
            <button type="button" onClick={() => setAnswer(true)}>
              Did you tape the show where nobody came?
            </button>
          )}
        </div>
      )}
    </div>
  );
}
