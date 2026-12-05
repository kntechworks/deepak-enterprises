import type { Department, StoreSettings } from "@/lib/types";

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function formatInr(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function priceLabel(price: number | null, note?: string) {
  const amount = price == null ? "Ask for the price" : formatInr(price);
  return note ? `${note} · ${amount}` : amount;
}

export function departmentLabel(department: Department) {
  return department === "furniture" ? "Furniture" : "Electronics";
}

export function fullAddress(settings: Pick<StoreSettings, "addressLine" | "locality" | "region" | "postalCode">) {
  return [settings.addressLine, settings.locality, `${settings.region} ${settings.postalCode}`.trim()]
    .filter(Boolean)
    .join(", ");
}

export function toWhatsAppNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}

export function whatsappHref(phone: string, text: string) {
  return `https://wa.me/${toWhatsAppNumber(phone)}?text=${encodeURIComponent(text)}`;
}

export function mapsHref(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function mapsEmbed(query: string) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
}

export const btnGold =
  "inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 text-sm font-medium text-paper transition hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-50";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 border border-gold/50 bg-transparent px-5 py-3 text-sm font-medium text-gold-deep transition hover:border-gold hover:bg-gold-soft/50";

export const fieldClass =
  "w-full border border-line bg-paper px-3 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-gold";

export const labelClass = "mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted";
