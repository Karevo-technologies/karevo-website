// A small tag that states the condition of a record or request. It always
// carries an icon and a word, because colour alone is not enough.

import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./icons";

export type TagVariant = "success" | "warning" | "danger" | "info";

const VARIANTS: Record<TagVariant, string> = {
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  info: "bg-info-soft text-info",
};

export function StatusTag({
  variant,
  icon,
  label,
  small,
  className,
}: {
  variant: TagVariant;
  icon: IconName;
  label: string;
  small?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full font-semibold",
        small ? "h-6 gap-1 px-2 text-[12px] leading-4" : "h-7 gap-1.5 px-3 text-[13px] leading-[18px]",
        VARIANTS[variant],
        className,
      )}
    >
      <Icon name={icon} className={small ? "size-3" : "size-3.5"} />
      {label}
    </span>
  );
}
