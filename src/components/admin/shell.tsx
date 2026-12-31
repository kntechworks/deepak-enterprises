"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { ExternalLink, Inbox, LayoutGrid, LogOut, Package, Settings, Store } from "lucide-react";
import { Logo } from "@/components/logo";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/format";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: Store },
  { href: "/admin/categories", label: "Categories", icon: LayoutGrid },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/settings", label: "Shop details", icon: Settings },
];

export function AdminFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/admin") return children;
  return <AdminShell>{children}</AdminShell>;
}

function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { ready, user, configured, signOutShop } = useAuth();

  useEffect(() => {
    if (ready && (!configured || !user)) router.replace("/admin");
  }, [configured, ready, router, user]);

  if (!ready || !user) {
    return <div className="grid min-h-screen place-items-center text-sm text-muted">Checking the shop login…</div>;
  }

  return (
    <div className="min-h-screen bg-ivory md:grid md:grid-cols-[272px_1fr]">
      <aside className="min-w-0 overflow-x-hidden border-b border-line bg-paper md:min-h-screen md:border-b-0 md:border-r">
        <div className="min-w-0 px-4 py-5">
          <Logo compact />
          <p className="mt-3 text-xs uppercase tracking-[0.16em] text-gold-deep">Shop admin</p>
        </div>
        <nav className="flex gap-2 overflow-x-auto px-3 pb-3 md:block md:space-y-1 md:px-3">
          {LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex shrink-0 items-center gap-2 px-3 py-2 text-sm",
                  active ? "bg-gold text-paper" : "text-ink hover:bg-gold-soft/40",
                )}
              >
                <Icon size={16} />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden space-y-2 px-3 py-6 md:block">
          <Link href="/" className="flex items-center gap-2 px-3 py-2 text-sm text-muted hover:text-ink" target="_blank">
            <ExternalLink size={15} />
            View the site
          </Link>
          <button
            type="button"
            onClick={() => signOutShop()}
            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-muted hover:text-ink"
          >
            <LogOut size={15} />
            Sign out
          </button>
          <p className="px-3 pt-4 text-xs leading-5 text-muted">{user.email}</p>
        </div>
      </aside>
      <div>
        <div className="flex items-center justify-between border-b border-line px-4 py-3 md:hidden">
          <Link href="/" className="text-sm text-gold-deep">
            View site
          </Link>
          <button type="button" onClick={() => signOutShop()} className="text-sm text-muted">
            Sign out
          </button>
        </div>
        <div className="px-4 py-6 md:px-8 md:py-8">{children}</div>
      </div>
    </div>
  );
}
