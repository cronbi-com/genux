import { useSyncExternalStore } from 'react';
// Without animationend, a dismissed overlay can remain visible in reduced motion.
const motionQuery = '(prefers-reduced-motion: reduce)';
function observeMotion(notify: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener('change', notify);
  return () => media.removeEventListener('change', notify);
}
function motionReduced() {
  return window.matchMedia(motionQuery).matches;
}
function serverMotionReduced() {
  return false;
}

export function useReducedMotion() {
  return useSyncExternalStore(observeMotion, motionReduced, serverMotionReduced);
}
