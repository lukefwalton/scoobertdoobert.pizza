import { useEffect, useRef } from 'react';
import type { ArcadeGameId } from '../data/arcadeGames';
import { useProgressStore } from '../state/progressStore';

// Keep game-over scoring in each cabinet. Also bank a first attempt and the
// score shown when someone closes a cabinet or leaves its standalone page.
// Don't write localStorage every frame as Pizza Run counts up.
export function useArcadeAttempt(id: ArcadeGameId, started: boolean, score: number) {
  const latest = useRef(score);
  useEffect(() => {
    latest.current = score;
  }, [score]);

  useEffect(() => {
    if (!started) return;
    const save = () => useProgressStore.getState().recordArcadeHigh(id, latest.current);
    save();
    window.addEventListener('pagehide', save);
    return () => {
      window.removeEventListener('pagehide', save);
      save();
    };
  }, [id, started]);
}
