"use client";

import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { useCatalog } from "@/lib/catalog";
import { fullAddress, mapsEmbed, mapsHref, whatsappHref } from "@/lib/format";

export function StorePanel() {
  const { settings } = useCatalog();
  const address = fullAddress(settings);
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <article className="border border-line bg-card p-5">
          <MapPin size={18} className="text-gold" />
          <h2 className="mt-3 text-3xl">Address</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{address}</p>
          <a href={mapsHref(settings.mapQuery)} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-gold-deep">
            Open in Google Maps
          </a>
        </article>
        <article className="border border-line bg-card p-5">
          <Phone size={18} className="text-gold" />
          <h2 className="mt-3 text-3xl">Phone</h2>
          <a href={`tel:${settings.phoneTel}`} className="mt-2 block text-sm text-ink">
            {settings.phoneDisplay}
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
        <article className="border border-line bg-card p-5 sm:col-span-2">
          <Clock size={18} className="text-gold" />
          <h2 className="mt-3 text-3xl">Hours</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{settings.hours}</p>
        </article>
      </div>
      <iframe
        title="Map to Deepak Enterprises"
        src={mapsEmbed(settings.mapQuery)}
        className="h-72 w-full border border-line bg-card"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
