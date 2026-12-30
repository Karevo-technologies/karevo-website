"use client";

// Two screens of the patient app, drawn in code so they are sharp at any size
// and follow the site's theme: the home screen, and the visit QR people show
// at a clinic's front desk. Everyone and everything on them is sample data.
//
// The home screen can act out the product once (`live`): a tap approves City
// Lab's request, City Lab's new record arrives as a notification, and it
// slides into Latest records. The QR screen can show the front desk scanning
// it (`scan`), after which the code is used up.

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { useCalm } from "@/lib/calm";
import { cn } from "@/lib/cn";
import { useCurtainLifted } from "@/lib/curtain";
import { Icon, type IconName } from "../icons";
import { StatusTag } from "../status-tag";
import { ART } from "@/lib/art";

export type PhoneScreen = "home" | "qr";
export type ScanState = "idle" | "scanning" | "done";

function Row({ icon, title, note, end }: { icon: IconName; title: ReactNode; note: ReactNode; end: ReactNode }) {
  return (
    <div className="flex min-h-16 items-center gap-2.5 border-b border-line py-2 text-[14px] font-semibold leading-5 last:border-0">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-icon-ground text-plum-900 dark:text-accent">
        <Icon name={icon} className="size-[18px]" />
      </span>
      <div className="min-w-0 flex-1">
        {title}
        <small className="block text-[12px] font-normal leading-4 text-ink-muted">{note}</small>
      </div>
      {end}
    </div>
  );
}

function Quick({ icon, label }: { icon: IconName; label: string }) {
  return (
    <div className="grid justify-items-center gap-2 rounded-md bg-surface-card px-1 pb-2.5 pt-3 text-[12px] font-semibold leading-4">
      <Icon name={icon} className="size-5 text-accent" />
      {label}
    </div>
  );
}

const TABS: Array<{ icon: IconName; label: string }> = [
  { icon: "home", label: "Home" },
  { icon: "file", label: "Records" },
  { icon: "lock", label: "Access" },
  { icon: "user", label: "Profile" },
];

const LABELS: Record<PhoneScreen, string> = {
  home: "The Karevo app: a sample Karevo ID card, a clinic asking for access, and the latest records",
  qr: "The Karevo app showing a visit QR code, which works once and expires after five minutes",
};

export function PhoneMock({
  screen = "home",
  live,
  scan = "idle",
  className,
}: {
  screen?: PhoneScreen;
  /** Home screen: act out an approval and a new record, once, after the page loads. */
  live?: boolean;
  /** QR screen: the front desk scanning the code. */
  scan?: ScanState;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={LABELS[screen]}
      className={cn(
        "relative h-[640px] w-[312px] overflow-hidden rounded-[48px] border-[9px] border-[#14060e] bg-surface-app text-left text-ink shadow-[0_40px_80px_-20px_rgba(20,6,14,0.55)]",
        className,
      )}
    >
      {screen === "qr" ? <QrScreen scan={scan} /> : <HomeScreen live={live} />}
      <TabBar />
    </div>
  );
}

// The home screen's little story, in milliseconds after the hero has risen in.
const STORY: Array<[number, number]> = [
  [1500, 1], // a tap on Review
  [1900, 2], // approved
  [2900, 3], // City Lab's record arrives as a notification
  [3600, 4], // and slides into Latest records
  [5800, 5], // the notification goes away
];

function HomeScreen({ live }: { live?: boolean }) {
  const calm = useCalm();
  const lifted = useCurtainLifted();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!live || calm || !lifted) return;
    const timers = STORY.map(([at, next]) => window.setTimeout(() => setStep(next), at));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [live, calm, lifted]);

  const approved = step >= 2;

  return (
    <div className="grid gap-3.5 px-4 pb-[76px] pt-5 text-[14px] leading-5">
      {/* The notification, dropping in from the top of the screen. */}
      <div
        className={cn(
          "kv-toast absolute inset-x-2.5 top-2.5 z-20 flex items-center gap-2.5 rounded-[22px] bg-surface-card p-3 shadow-float ring-1 ring-line",
          step >= 3 && step < 5 && "is-in",
        )}
      >
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-action text-on-action">
          <Icon name="file" className="size-[18px]" />
        </span>
        <div className="min-w-0 text-[13px] font-semibold leading-[18px]">
          City Lab added a record
          <small className="block text-[12px] font-normal leading-4 text-ink-muted">Malaria test, just now</small>
        </div>
      </div>

      <div className="flex items-center justify-between font-display text-[18px] font-bold leading-6">
        <div>
          <small className="block font-sans text-[12px] font-normal leading-4 text-ink-muted">Good morning</small>
          Ada
        </div>
        <span className="grid size-9 place-items-center rounded-full bg-tint-rose font-display text-[13px] font-bold">
          AO
        </span>
      </div>

      <div className="relative grid min-h-[148px] gap-[26px] overflow-hidden rounded-lg bg-gradient-to-b from-plum-900 to-wine-700 p-4 text-white">
        <Image {...ART["pebble-coral"]} alt="" className="kv-float absolute -right-5 -top-[18px] w-[104px]" />
        <Image
          src="/brand/karevo-logo-white.png"
          alt=""
          width={942}
          height={248}
          className="relative h-[22px] w-auto"
        />
        <div className="relative">
          <b className="block font-display text-[17px] font-bold leading-[22px]">Ada Obi</b>
          <span className="text-[12px] leading-4 text-on-hero-muted">Karevo ID: 4821 0937</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <Quick icon="qr" label="Visit QR" />
        <Quick icon="share" label="Share" />
        <Quick icon="lock" label="Access" />
      </div>

      <h3 className="font-display text-[16px] font-bold leading-[22px]">Waiting for you</h3>
      <div className="rounded-md bg-surface-card px-3.5">
        <Row
          icon="lock"
          title={
            <span key={approved ? "yes" : "ask"} className={cn("block", step > 0 && "kv-swap")}>
              {approved ? "City Lab can see" : "City Lab wants access"}
            </span>
          }
          note="Blood tests only, 24 hours"
          end={
            <span className="relative">
              {approved ? (
                <span key="ok" className="kv-swap block">
                  <StatusTag small variant="success" icon="check" label="Approved" />
                </span>
              ) : (
                <StatusTag small variant="warning" icon="clock" label="Review" />
              )}
              {step === 1 ? <span className="kv-tap" aria-hidden="true" /> : null}
            </span>
          }
        />
      </div>

      <h3 className="flex items-baseline justify-between font-display text-[16px] font-bold leading-[22px]">
        Latest records
        <span className="font-sans text-[13px] font-semibold leading-[18px] text-accent">See all</span>
      </h3>
      {/* Two rows show. The new one waits above them and slides in, pushing the others down. */}
      <div className="h-32 overflow-hidden rounded-md bg-surface-card px-3.5">
        <div className={cn("kv-records", step >= 4 && "is-new")}>
          <Row
            icon="file"
            title="Malaria test"
            note="City Lab, just now"
            end={<StatusTag small variant="success" icon="check" label="New" />}
          />
          <Row
            icon="file"
            title="Full blood count"
            note="Sample Clinic, 12 Nov"
            end={<Icon name="chevronRight" className="size-4 text-ink-muted" />}
          />
          <Row
            icon="file"
            title="Visit summary"
            note="Sample Clinic, 12 Nov"
            end={<Icon name="chevronRight" className="size-4 text-ink-muted" />}
          />
        </div>
      </div>
    </div>
  );
}

// A QR-style pattern: three corner squares and fixed sample modules. It is
// artwork, not a real code, so scanning it does nothing.
const QR_SIZE = 25;
const QR_CELLS = (() => {
  let seed = 4821;
  const next = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x > QR_SIZE - 9 && y < 8) || (x < 8 && y > QR_SIZE - 9);
  const cells: Array<[number, number]> = [];
  for (let y = 0; y < QR_SIZE; y++) {
    for (let x = 0; x < QR_SIZE; x++) {
      if (!inFinder(x, y) && next() > 0.52) cells.push([x, y]);
    }
  }
  return cells;
})();

function Finder({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={7} height={7} rx={1.6} className="fill-plum-950" />
      <rect x={x + 1} y={y + 1} width={5} height={5} rx={1.1} fill="#fff" />
      <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.8} className="fill-plum-950" />
    </g>
  );
}

/** Counts down from 5:00, as the real visit QR does, then starts again. */
function Countdown() {
  const [left, setLeft] = useState(299);
  useEffect(() => {
    const timer = window.setInterval(() => setLeft((value) => (value <= 0 ? 299 : value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const minutes = Math.floor(left / 60);
  const seconds = String(left % 60).padStart(2, "0");
  return (
    <span className="tabular-nums">
      {minutes}:{seconds}
    </span>
  );
}

function QrScreen({ scan }: { scan: ScanState }) {
  const used = scan === "done";
  return (
    <div className="grid gap-4 px-4 pb-[76px] pt-5 text-[14px] leading-5">
      <div className="flex items-center gap-2 font-display text-[18px] font-bold leading-6">
        <Icon name="chevronRight" className="size-5 rotate-180 text-ink-muted" />
        Visit QR
      </div>
      <div className="grid justify-items-center gap-3 rounded-lg bg-surface-card px-4 pb-5 pt-6">
        <div className={cn("kv-qr relative overflow-hidden rounded-md", scan === "scanning" && "is-scanning", used && "is-used")}>
          <svg viewBox={`-1 -1 ${QR_SIZE + 2} ${QR_SIZE + 2}`} className="kv-qr-code size-[188px] bg-white p-2.5">
            {QR_CELLS.map(([x, y]) => (
              <rect key={`${x}-${y}`} x={x + 0.08} y={y + 0.08} width={0.84} height={0.84} rx={0.25} className="fill-plum-950" />
            ))}
            <Finder x={0} y={0} />
            <Finder x={QR_SIZE - 7} y={0} />
            <Finder x={0} y={QR_SIZE - 7} />
          </svg>
          <span className="kv-scanline" aria-hidden="true" />
          <span className="kv-qr-done absolute inset-0 grid place-items-center" aria-hidden="true">
            <span className="grid size-16 place-items-center rounded-full bg-success text-white shadow-float">
              <Icon name="check" className="size-8" />
            </span>
          </span>
        </div>
        <div className="text-center">
          <b className="block font-display text-[16px] leading-[22px]">Ada Obi</b>
          <span className="text-[12px] leading-4 text-ink-muted">Karevo ID: 4821 0937</span>
        </div>
        {used ? (
          <span className="kv-swap inline-flex items-center gap-1.5 rounded-full bg-success-soft px-3 py-1 text-[12px] font-semibold leading-4 text-success">
            <Icon name="check" className="size-3.5" />
            Scanned, now used up
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-soft px-3 py-1 text-[12px] font-semibold leading-4 text-warning">
            <Icon name="clock" className="size-3.5" />
            Expires in <Countdown />
          </span>
        )}
      </div>
      <p className="text-center text-[13px] leading-[18px] text-ink-muted">
        Show this at the front desk. It works once.
      </p>
      <div className="rounded-md bg-surface-card px-3.5">
        <Row
          icon="building"
          title="The clinic gets 2 hours"
          note="To see your records for this visit"
          end={<Icon name="lock" className="size-4 text-ink-muted" />}
        />
      </div>
    </div>
  );
}

function TabBar() {
  return (
    <div className="absolute inset-x-0 bottom-0 grid grid-cols-4 border-t border-line bg-surface-card px-1.5 pb-3.5 pt-2">
      {TABS.map((tab, index) => (
        <span
          key={tab.label}
          className={
            index === 0
              ? "grid justify-items-center gap-[3px] text-[11px] font-semibold leading-[14px] text-accent"
              : "grid justify-items-center gap-[3px] text-[11px] font-medium leading-[14px] text-ink-muted"
          }
        >
          <Icon name={tab.icon} className="size-5" />
          {tab.label}
        </span>
      ))}
    </div>
  );
}
