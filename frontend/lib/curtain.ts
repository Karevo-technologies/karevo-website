"use client";

// Whether the loading screen has lifted (see components/curtain.tsx). The
// hero waits for it, so people see it rise in rather than finish behind the
// plum screen. After the first page it is always true.

import { useSyncExternalStore } from "react";

declare global {
  interface Window {
    __kvReady?: boolean;
  }
}

function subscribe(callback: () => void) {
  window.addEventListener("kv:ready", callback);
  // If the script never ran (for example it was blocked), don't wait forever.
  const timer = window.setTimeout(() => {
    if (!window.__kvReady) {
      window.__kvReady = true;
      callback();
    }
  }, 900);
  return () => {
    window.removeEventListener("kv:ready", callback);
    window.clearTimeout(timer);
  };
}

export function useCurtainLifted() {
  return useSyncExternalStore(
    subscribe,
    () => window.__kvReady === true,
    () => false,
  );
}
