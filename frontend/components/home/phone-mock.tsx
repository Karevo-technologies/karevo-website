"use client";

// Real screenshots of the Karevo patient app inside a phone frame, in light and
// dark to follow the site's theme. They were taken from the app itself with
// sample data: Ada Obi, City Lab and the rest are not real.
//
// The home phone can move through Home, Records and Consents on its own
// (`live`), like someone swiping through the app. The QR phone can show the
// front desk scanning the code (`scan`): a light passes over it, then it is
// used up.

import Image from "next/image";
import { useEffect, useState } from "react";
import { useCalm } from "@/lib/calm";
import { cn } from "@/lib/cn";
import { useCurtainLifted } from "@/lib/curtain";
import { Icon } from "../icons";

export type PhoneScreen = "home" | "qr";
export type ScanState = "idle" | "scanning" | "done";

type Shot = "home" | "records" | "access" | "qr";

// Screenshots are 375 x 793 points at 3x, the same shape as the frame's screen.
const SHOT_WIDTH = 1125;
const SHOT_HEIGHT = 2379;

// Where the QR code sits in the QR screenshot, as a share of the screen.
const QR_BOX = { left: "23.33%", top: "57.88%", width: "53.33%", height: "25.22%" };

const LABELS: Record<PhoneScreen, string> = {
  home: "The Karevo app with sample data: a Karevo ID card, quick actions, and a clinic asking for access, then the records and consents screens",
  qr: "The Karevo app showing a sample visit QR code, which works once and expires after five minutes",
};

const SWIPE: Shot[] = ["home", "records", "access"];
const SWIPE_EVERY = 3800;

function Screenshot({ shot, priority, className }: { shot: Shot; priority?: boolean; className?: string }) {
  const common = { width: SHOT_WIDTH, height: SHOT_HEIGHT, sizes: "294px", draggable: false } as const;
  return (
    <span className={cn("absolute inset-0 block", className)}>
      <Image {...common} alt="" src={`/app-screens/app-${shot}-light.webp`} priority={priority} className="size-full dark:hidden" />
      <Image {...common} alt="" src={`/app-screens/app-${shot}-dark.webp`} className="hidden size-full dark:block" />
    </span>
  );
}

export function PhoneMock({
  screen = "home",
  live,
  scan = "idle",
  className,
}: {
  screen?: PhoneScreen;
  /** Home phone: move through Home, Records and Consents on its own. */
  live?: boolean;
  /** QR phone: the front desk scanning the code. */
  scan?: ScanState;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={LABELS[screen]}
      className={cn(
        "relative h-[640px] w-[312px] overflow-hidden rounded-[48px] border-[9px] border-[#14060e] bg-surface-app shadow-[0_40px_80px_-20px_rgba(20,6,14,0.55)]",
        className,
      )}
    >
      {screen === "qr" ? <QrScreen scan={scan} /> : <HomeScreens live={live} />}
    </div>
  );
}

function HomeScreens({ live }: { live?: boolean }) {
  const calm = useCalm();
  const lifted = useCurtainLifted();
  // How many swipes so far.
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!live || calm || !lifted) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") setStep((value) => value + 1);
    }, SWIPE_EVERY);
    return () => window.clearInterval(timer);
  }, [live, calm, lifted]);

  const moving = live && !calm && step > 0;
  const shown = moving ? step % SWIPE.length : 0;
  // The screen that was just showing; it is pushed out to the left.
  const leaving = moving ? (step - 1) % SWIPE.length : -1;

  return (
    <>
      {/* Like swiping in the app: the next screen pushes the last one off to the
          left. The rest wait off to the right, moved there without animating. */}
      {SWIPE.map((shot, index) => (
        <Screenshot
          key={shot}
          shot={shot}
          priority={index === 0}
          className={cn(
            index === shown
              ? "translate-x-0 transition-transform duration-[560ms] ease-kv"
              : index === leaving
                ? "-translate-x-full transition-transform duration-[560ms] ease-kv"
                : "translate-x-full",
          )}
        />
      ))}
    </>
  );
}

function QrScreen({ scan }: { scan: ScanState }) {
  const used = scan === "done";
  return (
    <>
      <Screenshot shot="qr" />
      <div
        aria-hidden="true"
        className={cn("kv-qr absolute overflow-hidden", scan === "scanning" && "is-scanning", used && "is-used")}
        style={QR_BOX}
      >
        <span className="kv-qr-code absolute inset-0 bg-white" />
        <span className="kv-scanline" />
        <span className="kv-qr-done absolute inset-0 grid place-items-center">
          <span className="grid size-16 place-items-center rounded-full bg-success text-white shadow-float">
            <Icon name="check" className="size-8" />
          </span>
        </span>
      </div>
    </>
  );
}
