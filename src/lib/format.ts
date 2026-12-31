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

export function isGuideNote(note?: string) {
  if (!note) return true;
  return /indicative|guide|approx/i.test(note);
}

export function priceAmount(price: number | null) {
  return price == null ? "Price on request" : formatInr(price);
}

export function priceCaption(note?: string) {
  if (isGuideNote(note)) return "Guide price in INR";
  return note || "Guide price in INR";
}

export function priceLabel(price: number | null, note?: string) {
  const amount = priceAmount(price);
  if (!note || isGuideNote(note)) return amount;
  return `${note} · ${amount}`;
}

export function displayPhone(display: string, tel: string) {
  const digits = `${tel} ${display}`.replace(/\D/g, "");
  const local =
    digits.length >= 12 && digits.startsWith("91")
      ? digits.slice(-10)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits.length === 10
          ? digits
          : "";
  if (local.length === 10) return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  const trimmed = display.trim();
  return trimmed.startsWith("+") ? trimmed : trimmed;
}

export function streetLine(line: string) {
  return line.replace(/\s+hsp\b/i, "").replace(/\s+/g, " ").trim();
}

export function departmentLabel(department: Department) {
  return department === "furniture" ? "Furniture" : "Electronics";
}

export function fullAddress(settings: Pick<StoreSettings, "addressLine" | "locality" | "region" | "postalCode">) {
  const place = [streetLine(settings.addressLine), settings.locality, settings.region].filter(Boolean).join(", ");
  if (settings.postalCode) return `${place} ${settings.postalCode}, India`;
  return `${place}, India`;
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
  "inline-flex items-center justify-center gap-2 bg-gold px-5 py-3 text-sm font-medium text-paper shadow-[0_12px_24px_-16px_rgba(122,88,34,0.9)] transition hover:bg-gold-deep disabled:cursor-not-allowed disabled:opacity-50";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 border border-gold/50 bg-card/70 px-5 py-3 text-sm font-medium text-gold-deep transition hover:border-gold hover:bg-gold-soft/50";

export const btnPaper =
  "inline-flex items-center justify-center gap-2 bg-paper px-5 py-3 text-sm font-medium text-ink shadow-[0_12px_24px_-18px_rgba(26,21,16,0.7)] transition hover:bg-gold-soft";

export const btnLine =
  "inline-flex items-center justify-center gap-2 border border-paper/45 bg-white/5 px-5 py-3 text-sm font-medium text-paper transition hover:border-paper hover:bg-white/10";

export const fieldClass =
  "w-full border border-line bg-paper px-3 py-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-gold focus:bg-card";

export const labelClass = "mb-1.5 block text-xs uppercase tracking-[0.16em] text-muted";
