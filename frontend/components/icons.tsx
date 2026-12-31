// Interface icons from Hugeicons' free stroke-rounded set, drawn with the
// design system's 2px stroke. Decorative by default; pass a title when an
// icon stands alone, and it becomes the icon's accessible name.

import {
  AlertCircleIcon,
  ArrowDown01Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  ArrowUpRight01Icon,
  BubbleChatIcon,
  Call02Icon,
  Cancel01Icon,
  Clock01Icon,
  ComputerIcon,
  File01Icon,
  Folder01Icon,
  Home01Icon,
  Hospital01Icon,
  InformationCircleIcon,
  Location01Icon,
  Medicine02Icon,
  Menu09Icon,
  Moon02Icon,
  QrCodeIcon,
  RepeatIcon,
  Share08Icon,
  Shield01Icon,
  SquareLock02Icon,
  Sun03Icon,
  Tick02Icon,
  UserIcon,
  ViewOffSlashIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon, type HugeiconsIconProps } from "@hugeicons/react";

const ICONS = {
  arrowRight: ArrowRight02Icon,
  arrowUpRight: ArrowUpRight01Icon,
  chevronRight: ArrowRight01Icon,
  chevronDown: ArrowDown01Icon,
  check: Tick02Icon,
  x: Cancel01Icon,
  menu: Menu09Icon,
  lock: SquareLock02Icon,
  clock: Clock01Icon,
  info: InformationCircleIcon,
  alert: AlertCircleIcon,
  share: Share08Icon,
  qr: QrCodeIcon,
  file: File01Icon,
  home: Home01Icon,
  user: UserIcon,
  pill: Medicine02Icon,
  shield: Shield01Icon,
  eyeOff: ViewOffSlashIcon,
  folder: Folder01Icon,
  repeat: RepeatIcon,
  building: Hospital01Icon,
  phone: Call02Icon,
  mapPin: Location01Icon,
  message: BubbleChatIcon,
  sun: Sun03Icon,
  moon: Moon02Icon,
  monitor: ComputerIcon,
} as const;

export type IconName = keyof typeof ICONS;

type IconProps = Omit<HugeiconsIconProps, "icon"> & { name: IconName; title?: string };

export function Icon({ name, title, ...rest }: IconProps) {
  return (
    <HugeiconsIcon
      icon={ICONS[name]}
      strokeWidth={2}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      role={title ? "img" : undefined}
      focusable="false"
      {...rest}
    />
  );
}
