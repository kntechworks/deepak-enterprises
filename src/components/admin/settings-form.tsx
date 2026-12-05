"use client";

import { FormEvent, useEffect, useState } from "react";
import { useCatalog } from "@/lib/catalog";
import { btnGold, fieldClass, labelClass } from "@/lib/format";
import { saveSettings } from "@/lib/mutations";
import type { StoreSettings } from "@/lib/types";

export function SettingsForm() {
  const { settings, configured, firebaseReady } = useCatalog();
  const [draft, setDraft] = useState<StoreSettings>(settings);
  const [armed, setArmed] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (armed) return;
    if (!configured || firebaseReady) {
      setDraft(settings);
      setArmed(true);
    }
  }, [armed, configured, firebaseReady, settings]);

  function update<K extends keyof StoreSettings>(key: K, value: StoreSettings[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setMessage("");
    try {
      await saveSettings(draft);
      setMessage("Shop details saved.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save shop details.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">Public site</p>
      <h1 className="mt-2 text-5xl">Shop details</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        These words and the phone number show on the public site. Hours stay as a reminder to call until you type the real opening times.
      </p>
      {!configured ? <p className="mt-3 text-sm text-gold-deep">Add Firebase keys before saving.</p> : null}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Field label="Eyebrow" value={draft.heroEyebrow} onChange={(value) => update("heroEyebrow", value)} />
        <Field label="Hours" value={draft.hours} onChange={(value) => update("hours", value)} />
        <Field label="Hero title" value={draft.heroTitle} onChange={(value) => update("heroTitle", value)} />
        <Field label="Hero accent" value={draft.heroAccent} onChange={(value) => update("heroAccent", value)} />
        <label className="md:col-span-2">
          <span className={labelClass}>Hero text</span>
          <textarea className={`${fieldClass} min-h-28`} value={draft.heroLede} onChange={(event) => update("heroLede", event.target.value)} />
        </label>
        <Field label="About title" value={draft.aboutTitle} onChange={(value) => update("aboutTitle", value)} />
        <Field label="Phone, as shown" value={draft.phoneDisplay} onChange={(value) => update("phoneDisplay", value)} />
        <label className="md:col-span-2">
          <span className={labelClass}>About text</span>
          <textarea className={`${fieldClass} min-h-40`} value={draft.aboutBody} onChange={(event) => update("aboutBody", event.target.value)} />
        </label>
        <Field label="Phone link" value={draft.phoneTel} onChange={(value) => update("phoneTel", value)} />
        <Field label="WhatsApp number" value={draft.whatsapp} onChange={(value) => update("whatsapp", value)} />
        <Field label="Address line" value={draft.addressLine} onChange={(value) => update("addressLine", value)} />
        <Field label="Town" value={draft.locality} onChange={(value) => update("locality", value)} />
        <Field label="State" value={draft.region} onChange={(value) => update("region", value)} />
        <Field label="PIN code" value={draft.postalCode} onChange={(value) => update("postalCode", value)} />
        <label className="md:col-span-2">
          <span className={labelClass}>Map search</span>
          <input className={fieldClass} value={draft.mapQuery} onChange={(event) => update("mapQuery", event.target.value)} />
        </label>
      </div>
      {message ? <p className="mt-4 text-sm">{message}</p> : null}
      <button type="submit" className={`${btnGold} mt-6`} disabled={pending || !configured}>
        {pending ? "Saving…" : "Save shop details"}
      </button>
    </form>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label>
      <span className={labelClass}>{label}</span>
      <input className={fieldClass} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
