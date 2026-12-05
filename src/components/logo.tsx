import Link from "next/link";
import { cn } from "@/lib/format";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "grid h-11 w-11 shrink-0 place-items-center border text-[11px] font-semibold tracking-[0.16em]",
          light ? "border-gold-soft text-gold-soft" : "border-gold text-gold-deep",
        )}
      >
        DE
      </span>
      <span>
        <span className={cn("block font-display text-[1.65rem] leading-none", light ? "text-paper" : "text-ink")}>
          Deepak Enterprises
        </span>
        <span className={cn("mt-1 block text-[10px] uppercase tracking-[0.18em]", light ? "text-gold-soft" : "text-muted")}>
          Saila Khurd
        </span>
      </span>
    </Link>
  );
}
