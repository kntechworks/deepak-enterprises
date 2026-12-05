"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { useCatalog } from "@/lib/catalog";
import { fullAddress, whatsappHref } from "@/lib/format";
import { NAV } from "@/lib/nav";

export function SiteFooter() {
  const { settings, publishedCategories } = useCatalog();
  const address = fullAddress(settings);
  const furniture = publishedCategories.filter((category) => category.department === "furniture");
  const electronics = publishedCategories.filter((category) => category.department === "electronics");

  return (
    <footer className="border-t border-line bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-6 text-paper/75">
            Furniture and electronics on Main Market, Saila Khurd. Walk in, or call before you come if you need a particular piece.
          </p>
        </div>
        <div className="md:col-span-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-soft">Browse</p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/80 hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products?department=furniture" className="text-paper/80 hover:text-paper">
                Furniture
              </Link>
            </li>
            <li>
              <Link href="/products?department=electronics" className="text-paper/80 hover:text-paper">
                Electronics
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-soft">Visit</p>
          <p className="mt-4 text-sm leading-6 text-paper/80">{address}</p>
          <p className="mt-3 text-sm text-paper/70">{settings.hours}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`tel:${settings.phoneTel}`} className="inline-flex items-center gap-2 border border-gold-soft/40 px-4 py-2 text-sm text-gold-soft">
              <Phone size={15} />
              {settings.phoneDisplay}
            </a>
            <a
              href={whatsappHref(settings.whatsapp, "Hello Deepak Enterprises, I would like to ask about a product.")}
              className="inline-flex items-center gap-2 border border-gold-soft/40 px-4 py-2 text-sm text-gold-soft"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
          </div>
          {furniture.length + electronics.length > 0 ? (
            <p className="mt-6 text-xs leading-5 text-paper/50">
              {furniture.length} furniture categories · {electronics.length} electronics categories
            </p>
          ) : null}
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-4 text-xs text-paper/50">
          © {new Date().getFullYear()} Deepak Enterprises. Furniture and electronics, Saila Khurd.
        </p>
      </div>
    </footer>
  );
}

export function MobileBar() {
  const { settings } = useCatalog();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-paper/95 backdrop-blur md:hidden">
      <a href={`tel:${settings.phoneTel}`} className="flex items-center justify-center gap-2 py-3 text-sm text-ink">
        <Phone size={16} />
        Call
      </a>
      <a
        href={whatsappHref(settings.whatsapp, "Hello Deepak Enterprises, I would like to ask about a product.")}
        className="flex items-center justify-center gap-2 border-l border-line bg-gold py-3 text-sm text-paper"
        target="_blank"
        rel="noreferrer"
      >
        <MessageCircle size={16} />
        WhatsApp
      </a>
    </div>
  );
}
