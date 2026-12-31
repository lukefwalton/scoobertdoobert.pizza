import { useSceneStore } from '../state/sceneStore';
import { rewardDance } from './danceAlong';
import { enterDoor } from './doorTravel';
import { launchArcadeGame, launchRandomArcade } from './arcade';
import { fireInteractable } from './interactables';
import { audio } from '../audio/engine';
import { lookableById } from '../data/lookables';
import { useProgressStore } from '../state/progressStore';
import { announce } from '../state/toastStore';
import { restoreAtBench } from './restoration';

// The world's context verb, shared by the keyboard handler (WorldHud) and the
// on-screen touch button (TouchControls) so the two never drift. It reads the
// live scene store and dispatches the nearest interaction — the exact logic that
// used to live inline in the E keydown branch. (Collectibles have no verb: you
// walk over them, or click them.)

type SceneState = ReturnType<typeof useSceneStore.getState>;

// A modal/pause/transition owns input — no world verb should fire underneath it.
// (The keyboard path already returns early on transitioning/divingTo; touch has
// no such pre-guard, so it's folded in here to keep both callers safe.)
function inputOwnedByModal(st: SceneState): boolean {
  return !!(
    st.paused ||
    st.openHotspot ||
    st.openLookable ||
    st.tvVideo ||
    st.arcadeGame ||
    st.levelOverlay ||
    st.openNpc ||
    st.transitioning ||
    st.divingTo
  );
}

/** What the context button / E does: enter a near door, switch on a near TV,
 *  play a near cabinet, open a near hotspot/NPC, or dance with a near entity —
 *  in that priority order. No-op when a modal owns input or nothing's near. */
export function interactNearby(): void {
  const st = useSceneStore.getState();
  if (inputOwnedByModal(st)) return;
  // A door takes priority over a hotspot if you're somehow near both.
  if (st.nearDoor) {
    enterDoor({
      to: st.nearDoor.to,
      spawn: st.nearDoor.spawn,
      albumSlug: st.nearDoor.albumSlug,
      opensLevel: st.nearDoor.opensLevel,
    });
  } else if (st.nearInteractable) {
    // The escape-room bell/switch — ranks just under a door so ringing it answers
    // the same "Press E" the world teaches (keyboard-reachable, not click-only).
    fireInteractable(st.nearInteractable);
  } else if (st.nearTv) {
    st.openTv(st.nearTv);
  } else if (st.nearRestoreBench) {
    // The control room's reel-to-reel: restore the playing track (or hear the
    // deck's reason). Repeatable, so it's a near* verb — never an Interactable.
    void restoreAtBench();
  } else if (st.nearArcade) {
    // A dedicated cabinet launches ITS game; the mystery cabinet (null) rolls.
    if (st.nearArcadeGame) launchArcadeGame(st.nearArcadeGame);
    else launchRandomArcade();
  } else if (st.nearHotspot) {
    st.openHotspotDialog(st.nearHotspot);
  } else if (st.nearNpc) {
    st.openNpcDialog(st.nearNpc.id);
  } else if (st.nearEntity) {
    // Dance along with a dancing wanderer: the payoff is immediate (a boop, its
    // flourish, +1 luck the first time) — no minigame in between.
    rewardDance(st.nearEntity.id, st.nearEntity.label);
  } else if (st.nearLookable) {
    // Lowest priority: a flavor curio only opens if nothing else is in reach.
    activateCurio(st.nearLookable);
  }
}

// The count drives the swing on each strike. Only the credit survives a reload.
export let triangleStrikes = 0;

export function activateCurio(id: string): void {
  const st = useSceneStore.getState();
  if (inputOwnedByModal(st) || st.pendingRoom) return;
  const curio = lookableById(id);
  if (curio?.kind !== 'triangle') return st.openLookableDialog(id);
  audio.unlock();
  audio.playChime(1549, -0.08, 0.095, 1.9);
  audio.playChime(3971, 0.08, 0.055, 1.2);
  triangleStrikes++;
  const p = useProgressStore.getState();
  if (!p.secretsFound.includes(id)) {
    p.findSecret(id);
    announce(curio.story, 'crit-good');
  }
}
