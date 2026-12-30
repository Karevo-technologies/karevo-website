import Image from "next/image";
import { cn } from "@/lib/cn";

// The logo PNGs are 992x261 (plum) and 942x248 (white). Replace them with
// SVGs when the design team supplies them.

/** The plum logo on light surfaces, the white one in the dark theme. */
export function Logo({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <>
      <Image
        src="/brand/karevo-logo-plum.png"
        alt="Karevo"
        width={992}
        height={261}
        priority={priority}
        className={cn("logo-plum w-auto", className)}
      />
      <Image
        src="/brand/karevo-logo-white.png"
        alt="Karevo"
        width={942}
        height={248}
        priority={priority}
        className={cn("logo-white w-auto", className)}
      />
    </>
  );
}

/** The white logo, for the gradient, plum and the footer. */
export function LogoWhite({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src="/brand/karevo-logo-white.png"
      alt="Karevo"
      width={942}
      height={248}
      priority={priority}
      className={cn("block w-auto", className)}
    />
  );
}
