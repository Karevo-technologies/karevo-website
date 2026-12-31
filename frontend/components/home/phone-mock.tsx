"use client";

// Real screenshots of the K-ID app inside an iPhone, in light and dark to
// follow the site's theme. Each screenshot is a whole iPhone screen (393 x 852
// points at 3x): the app itself with sample data, with the iOS status bar,
// Dynamic Island and home bar added. Ada Obi, City Lab and the rest are not
// real.
//
// The app phone shows Home, Records or Consents (`show`). Changing it swipes
// like the app does: the new screen pushes the old one off the side. The QR
// phone can show the front desk scanning the code (`scan`): a light passes
// over it, then it is used up.

import Image from "next/image";
import { cn } from "@/lib/cn";
import { Icon } from "../icons";

export type PhoneScreen = "app" | "qr";
export type AppShot = "home" | "records" | "access";
export type ScanState = "idle" | "scanning" | "done";

// Screenshots are 1179 x 2556 pixels, the same shape as the screen.
const SHOT_WIDTH = 1179;
const SHOT_HEIGHT = 2556;

// Where the QR code sits in the QR screenshot, as a share of the screen.
const QR_BOX = { left: "24.55%", top: "60.80%", width: "50.89%", height: "23.47%" };

const ORDER: AppShot[] = ["home", "records", "access"];

const LABELS: Record<AppShot | "qr", string> = {
  home: "The K-ID app with sample data: Ada Obi's Karevo ID card, quick actions, and City Lab asking to see her records",
  records:
    "The K-ID app's records screen with sample data: lab results, a prescription, a visit summary and a vaccination from three hospitals",
  access: "The K-ID app's consents screen with sample data: who can see Ada's records, and for how long",
  qr: "The K-ID app showing a sample visit QR code, which works once and stops working after five minutes",
};

function Screenshot({
  shot,
  priority,
  eager,
  className,
}: {
  shot: AppShot | "qr";
  priority?: boolean;
  eager?: boolean;
  className?: string;
}) {
  const common = {
    width: SHOT_WIDTH,
    height: SHOT_HEIGHT,
    sizes: "294px",
    draggable: false,
    loading: priority ? undefined : eager ? "eager" : "lazy",
  } as const;
  return (
    <span className={cn("absolute inset-0 block", className)}>
      <Image {...common} alt="" src={`/app-screens/app-${shot}-light.webp`} priority={priority} className="size-full dark:hidden" />
      <Image {...common} alt="" src={`/app-screens/app-${shot}-dark.webp`} className="hidden size-full dark:block" />
    </span>
  );
}

/** The iPhone's outside size in CSS pixels, before any scaling. */
export const PHONE_SIZE = { width: 314, height: 658 } as const;

export function PhoneMock({
  screen = "app",
  show = "home",
  scan = "idle",
  priority,
  className,
}: {
  screen?: PhoneScreen;
  /** App phone: which screen is showing. */
  show?: AppShot;
  /** QR phone: the front desk scanning the code. */
  scan?: ScanState;
  /** Load the first screen straight away: only for a phone on the first screen. */
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={LABELS[screen === "qr" ? "qr" : show]}
      className={cn(
        "relative h-[658px] w-[314px] rounded-[56px] bg-[#1c1a1f] p-[10px] shadow-[0_40px_80px_-20px_rgba(20,6,14,0.55)]",
        className,
      )}
    >
      {/* The metal edge, and the buttons on its sides: the action button and
          volume on the left, the side button on the right. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[56px] shadow-[inset_0_0_0_1.5px_#55515b,inset_0_0_0_3.5px_#0d0c0f]"
      />
      <span aria-hidden="true" className="absolute -left-[3px] top-[112px] h-7 w-[3px] rounded-l-[2px] bg-[#2c2a30]" />
      <span aria-hidden="true" className="absolute -left-[3px] top-[160px] h-[52px] w-[3px] rounded-l-[2px] bg-[#2c2a30]" />
      <span aria-hidden="true" className="absolute -left-[3px] top-[222px] h-[52px] w-[3px] rounded-l-[2px] bg-[#2c2a30]" />
      <span aria-hidden="true" className="absolute -right-[3px] top-[186px] h-[84px] w-[3px] rounded-r-[2px] bg-[#2c2a30]" />

      <div className="relative size-full overflow-hidden rounded-[46px] bg-surface-app">
        {screen === "qr" ? <QrScreen scan={scan} /> : <AppScreens show={show} priority={priority} />}
      </div>
    </div>
  );
}

function AppScreens({ show, priority }: { show: AppShot; priority?: boolean }) {
  const current = ORDER.indexOf(show);
  return (
    <>
      {/* Screens before the current one wait off to the left, the rest off to
          the right, so moving one step pushes the old screen out as the new
          one comes in. The next screen loads early so it is ready to come in. */}
      {ORDER.map((shot, index) => (
        <Screenshot
          key={shot}
          shot={shot}
          priority={priority && index === current}
          eager={index === current + 1}
          className={cn(
            "transition-transform duration-[560ms] ease-kv",
            index === current ? "translate-x-0" : index < current ? "-translate-x-full" : "translate-x-full",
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
