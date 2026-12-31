"use client";

import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { MessageCircle, Phone } from "lucide-react";
import { Pagination, usePagination } from "@/components/admin/pagination";
import { useCatalog } from "@/lib/catalog";
import { db, firebaseConfigured } from "@/lib/firebase";
import { btnGhost, whatsappHref } from "@/lib/format";
import { deleteEnquiry, setEnquiryStatus } from "@/lib/mutations";
import type { Enquiry, EnquiryStatus } from "@/lib/types";

export function EnquiryList() {
  const { configured, settings } = useCatalog();
  const [rows, setRows] = useState<Enquiry[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const pager = usePagination(rows, 10);

  useEffect(() => {
    if (!firebaseConfigured()) return;
    const store = db();
    if (!store) return;
    return onSnapshot(
      query(collection(store, "enquiries"), orderBy("createdAt", "desc")),
      (snap) => {
        setRows(
          snap.docs.map((row) => {
            const data = row.data();
            const status: EnquiryStatus = data.status === "contacted" || data.status === "closed" ? data.status : "new";
            return {
              id: row.id,
              name: typeof data.name === "string" ? data.name : "",
              phone: typeof data.phone === "string" ? data.phone : "",
              message: typeof data.message === "string" ? data.message : "",
              productId: typeof data.productId === "string" ? data.productId : "",
              productName: typeof data.productName === "string" ? data.productName : "",
              status,
              createdAt: typeof data.createdAt === "number" ? data.createdAt : 0,
            };
          }),
        );
        setReady(true);
      },
      (err) => {
        setError(err.message);
        setReady(true);
      },
    );
  }, []);

  async function update(id: string, status: EnquiryStatus) {
    try {
      await setEnquiryStatus(id, status);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update that message.");
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this message?")) return;
    try {
      await deleteEnquiry(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete that message.");
    }
  }

  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">Inbox</p>
      <h1 className="mt-2 text-5xl">Enquiries</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        Messages from the contact form land here. WhatsApp chats stay in WhatsApp. The shop number on the site is {settings.phoneDisplay}.
      </p>
      {!configured ? <p className="mt-4 text-sm text-gold-deep">Connect Firebase to collect form messages.</p> : null}
      {error ? <p className="mt-4 text-sm text-gold-deep">{error}</p> : null}
      <div className="mt-8 space-y-3">
        {pager.rows.map((enquiry) => (
          <article key={enquiry.id} className="border border-line bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-3xl">{enquiry.name}</h2>
                <p className="mt-1 text-sm text-muted">
                  {enquiry.phone}
                  {enquiry.productName ? ` · ${enquiry.productName}` : ""}
                </p>
              </div>
              <span className="border border-gold/40 px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-gold-deep">{enquiry.status}</span>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-sm leading-6">{enquiry.message}</p>
            <p className="mt-3 text-xs text-muted">{enquiry.createdAt ? new Date(enquiry.createdAt).toLocaleString("en-IN") : ""}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`tel:${enquiry.phone}`} className={btnGhost}>
                <Phone size={14} />
                Call
              </a>
              <a
                href={whatsappHref(enquiry.phone, `Hello ${enquiry.name}, this is Deepak Enterprises regarding your message.`)}
                className={btnGhost}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={14} />
                WhatsApp
              </a>
              {enquiry.status !== "contacted" ? (
                <button type="button" className={btnGhost} onClick={() => update(enquiry.id, "contacted")}>
                  Mark contacted
                </button>
              ) : null}
              {enquiry.status !== "closed" ? (
                <button type="button" className={btnGhost} onClick={() => update(enquiry.id, "closed")}>
                  Close
                </button>
              ) : null}
              {enquiry.status !== "new" ? (
                <button type="button" className={btnGhost} onClick={() => update(enquiry.id, "new")}>
                  Mark new
                </button>
              ) : null}
              <button type="button" className={btnGhost} onClick={() => remove(enquiry.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
        {configured && ready && !rows.length && !error ? (
          <p className="border border-dashed border-line bg-card px-6 py-12 text-sm text-muted">
            No messages yet. When someone uses the form on the site, it shows up here.
          </p>
        ) : null}
      </div>
      <Pagination {...pager} onPage={pager.setPage} label="messages" />
    </div>
  );
}
