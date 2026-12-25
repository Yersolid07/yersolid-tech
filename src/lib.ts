import { flushSync } from 'react-dom';

/** Applies a state change so the browser can animate the elements that moved. */
export function withTransition(update: () => void): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || typeof document.startViewTransition !== 'function') {
    update();
    return;
  }
  const transition = document.startViewTransition(() => flushSync(update));
  // A newer transition skips this one; the state change itself has already been applied.
  transition.ready.catch((reason: unknown) => {
    if (!(reason instanceof DOMException)) console.error('View transition failed', reason);
  });
}
