"use client";

// Light, dark, or follow the device. Everyone starts on light; dark (or the
// device setting) only applies once someone picks it. The choice is kept in
// this browser (localStorage "karevo-theme", the key the old site used) and
// applied as data-theme on <html>. THEME_SCRIPT runs before the page paints,
// so there is no flash of the wrong theme.

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./icons";

type Pref = "system" | "light" | "dark";
const KEY = "karevo-theme";

export const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem("${KEY}");var d=s==="dark"||(s==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.setAttribute("data-theme",d?"dark":"light")}catch(e){}})();`;

const listeners = new Set<() => void>();

function readPref(): Pref {
  try {
    const value = localStorage.getItem(KEY);
    return value === "system" || value === "dark" ? value : "light";
  } catch {
    return "light";
  }
}

function apply(pref: Pref) {
  const dark =
    pref === "dark" || (pref === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
}

function choose(pref: Pref) {
  try {
    if (pref === "light") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, pref);
  } catch {
    // Storage blocked: the choice lasts for this page only.
  }
  apply(pref);
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onDeviceChange = () => {
    if (readPref() === "system") apply("system");
  };
  media.addEventListener("change", onDeviceChange);
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    media.removeEventListener("change", onDeviceChange);
    window.removeEventListener("storage", notify);
  };
}

const OPTIONS: Array<{ pref: Pref; icon: IconName; label: string }> = [
  { pref: "system", icon: "monitor", label: "Use device setting" },
  { pref: "light", icon: "sun", label: "Light" },
  { pref: "dark", icon: "moon", label: "Dark" },
];

export function ThemeSwitch() {
  const pref = useSyncExternalStore(subscribe, readPref, () => "light" as Pref);
  return (
    <div role="group" aria-label="Theme" className="inline-flex rounded-full bg-plum-800 p-[3px]">
      {OPTIONS.map((option) => {
        const on = option.pref === pref;
        return (
          <button
            key={option.pref}
            type="button"
            aria-label={option.label}
            aria-pressed={on}
            title={option.label}
            onClick={() => choose(option.pref)}
            className={cn(
              "grid size-8 place-items-center rounded-full transition-colors duration-[120ms]",
              on ? "bg-white text-plum-900" : "text-on-hero-muted hover:text-white",
            )}
          >
            <Icon name={option.icon} className="size-4" />
          </button>
        );
      })}
    </div>
  );
}
