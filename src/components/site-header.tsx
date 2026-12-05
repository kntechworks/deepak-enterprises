"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { useCatalog } from "@/lib/catalog";
import { btnGold, cn } from "@/lib/format";
import { NAV, navActive } from "@/lib/nav";

export function SiteHeader() {
  const { settings } = useCatalog();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-ivory/90 backdrop-blur-md">
      <div className="hidden border-b border-line/70 text-xs text-muted md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2">
          <p>
            {settings.addressLine}, {settings.locality} · {settings.postalCode}
          </p>
          <p>{settings.hours}</p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm tracking-wide",
                navActive(pathname, item.href) ? "text-gold-deep" : "text-ink/80 hover:text-ink",
              )}
              aria-current={navActive(pathname, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a href={`tel:${settings.phoneTel}`} className={cn(btnGold, "hidden shrink-0 lg:inline-flex")}>
          <Phone size={16} />
          {settings.phoneDisplay}
        </a>
        <button
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center border border-line lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
      {open ? (
        <nav className="border-t border-line bg-paper px-5 py-4 lg:hidden">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="block py-3 font-display text-4xl text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
