"use client";

import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { useCatalog } from "@/lib/catalog";
import { displayPhone, fullAddress, mapsEmbed, mapsHref, whatsappHref } from "@/lib/format";

export function StorePanel() {
  const { settings } = useCatalog();
  const address = fullAddress(settings);
  const phone = displayPhone(settings.phoneDisplay, settings.phoneTel);
  return (
    <div className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <article className="bg-card p-6 shadow-[0_18px_40px_-30px_rgba(26,21,16,0.5)] ring-1 ring-line">
          <MapPin size={18} className="text-gold" />
          <h2 className="mt-3 text-3xl">Address</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{address}</p>
          <a href={mapsHref(settings.mapQuery)} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-gold-deep">
            Open in Google Maps
          </a>
        </article>
        <article className="bg-card p-6 shadow-[0_18px_40px_-30px_rgba(26,21,16,0.5)] ring-1 ring-line">
          <Phone size={18} className="text-gold" />
          <h2 className="mt-3 text-3xl">Phone</h2>
          <a href={`tel:${settings.phoneTel}`} className="mt-2 block text-sm text-ink">
            {phone}
          </a>
          <a
            href={whatsappHref(settings.whatsapp, "Hello Deepak Enterprises, I would like to ask about a product.")}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm text-gold-deep"
          >
            <MessageCircle size={15} />
            WhatsApp the shop
          </a>
        </article>
        <article className="bg-card p-6 shadow-[0_18px_40px_-30px_rgba(26,21,16,0.5)] ring-1 ring-line sm:col-span-2">
          <Clock size={18} className="text-gold" />
          <h2 className="mt-3 text-3xl">Hours</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{settings.hours}</p>
        </article>
      </div>
      <iframe
        title="Map to Deepak Enterprises"
        src={mapsEmbed(settings.mapQuery)}
        className="h-72 w-full bg-card shadow-[0_18px_40px_-30px_rgba(26,21,16,0.5)] ring-1 ring-line"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
