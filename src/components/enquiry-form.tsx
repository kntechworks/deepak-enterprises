"use client";

import { useState } from "react";
import { useCatalog } from "@/lib/catalog";
import { btnGold, fieldClass, labelClass, whatsappHref } from "@/lib/format";
import { submitEnquiry } from "@/lib/mutations";

export function EnquiryForm({
  product,
}: {
  product?: { id: string; name: string };
}) {
  const { configured, settings } = useCatalog();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(product ? `I want to ask about ${product.name}.` : "");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "whatsapp">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: { preventDefault: () => void }) {
    event.preventDefault();
    setError("");
    const digits = phone.replace(/\D/g, "");
    if (name.trim().length < 2) {
      setError("Add your name.");
      return;
    }
    if (digits.length < 10) {
      setError("Add a phone number the shop can call.");
      return;
    }
    if (message.trim().length < 4) {
      setError("Write a short message.");
      return;
    }
    if (company) {
      setStatus("sent");
      return;
    }

    const text = `${message.trim()}\n\n${name.trim()} · ${phone.trim()}${product ? `\nProduct: ${product.name}` : ""}`;
    if (!configured) {
      window.open(whatsappHref(settings.whatsapp, text), "_blank", "noopener,noreferrer");
      setStatus("whatsapp");
      return;
    }

    setStatus("sending");
    try {
      await submitEnquiry({
        name,
        phone,
        message,
        productId: product?.id ?? "",
        productName: product?.name ?? "",
      });
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Could not send that. WhatsApp the shop instead.");
    }
  }

  if (status === "sent" || status === "whatsapp") {
    return (
      <div className="border border-line bg-card p-6">
        <p className="font-display text-4xl text-ink">{status === "sent" ? "Message sent." : "WhatsApp is open."}</p>
        <p className="mt-3 text-sm leading-6 text-muted">
          {status === "sent"
            ? "The shop can read this in the admin panel. For a faster reply, WhatsApp is still the better path."
            : "Your note is ready in WhatsApp. Send it from there so the shop receives it."}
        </p>
        <a
          href={whatsappHref(settings.whatsapp, message || "Hello Deepak Enterprises")}
          target="_blank"
          rel="noreferrer"
          className={`${btnGold} mt-6`}
        >
          Open WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void onSubmit(event);
      }}
      className="border border-line bg-card p-6"
    >
      <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">Ask the shop</p>
      <h2 className="mt-2 text-4xl text-ink">{product ? `Ask about ${product.name}` : "Send a message"}</h2>
      <p className="mt-3 text-sm leading-6 text-muted">
        Leave a number and the shop can call you back. Prices and stock are confirmed on the phone or in the store.
      </p>
      <label className="mt-6 block">
        <span className={labelClass}>Name</span>
        <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
      </label>
      <label className="mt-4 block">
        <span className={labelClass}>Phone</span>
        <input className={fieldClass} value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" autoComplete="tel" />
      </label>
      <label className="mt-4 block">
        <span className={labelClass}>Message</span>
        <textarea className={`${fieldClass} min-h-32 resize-y`} value={message} onChange={(event) => setMessage(event.target.value)} />
      </label>
      <input
        value={company}
        onChange={(event) => setCompany(event.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />
      {error ? <p className="mt-4 text-sm text-gold-deep">{error}</p> : null}
      <button type="button" onClick={(event) => void onSubmit(event)} className={`${btnGold} mt-6`} disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : configured ? "Send to the shop" : "Continue on WhatsApp"}
      </button>
    </form>
  );
}
