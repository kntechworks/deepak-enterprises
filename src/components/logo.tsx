import Link from "next/link";
import { cn } from "@/lib/format";

export function Logo({
  className,
  light = false,
  compact = false,
}: {
  className?: string;
  light?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("flex min-w-0 max-w-full items-center", compact ? "gap-2" : "gap-3", className)}
      aria-label="Deepak Enterprises home"
    >
      {/* The shop's own logo, cut from the signboard photo. A plain image keeps the transparent edges sharp. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-mark.png"
        alt=""
        width={360}
        height={341}
        className={cn("w-auto shrink-0 drop-shadow-sm", compact ? "h-10" : "h-12 sm:h-[3.35rem]")}
      />
      <span className="min-w-0">
        <span
          className={cn(
            "block font-display leading-none tracking-normal",
            compact ? "text-[1.15rem]" : "whitespace-nowrap text-[1.3rem] sm:text-[1.65rem]",
            light ? "text-paper" : "text-ink",
          )}
        >
          Deepak Enterprises
        </span>
        <span className={cn("mt-1 block text-[10px] uppercase tracking-[0.18em]", light ? "text-gold-soft" : "text-muted")}>
          Furniture & Electronics
        </span>
      </span>
    </Link>
  );
}
