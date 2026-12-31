"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/logo";
import { useAuth } from "@/lib/auth";
import { btnGold, fieldClass, labelClass } from "@/lib/format";

const STEPS = [
  "Create a Firebase project and add a Web app.",
  "Copy the web config into .env.local using .env.example as the list of keys.",
  "In Authentication, turn on Email/Password and add one shop user.",
  "Create a Firestore database and a Storage bucket.",
  "Paste firestore.rules and storage.rules into the Firebase console, or deploy them with the Firebase CLI.",
  "Restart the dev server, sign in here, then publish the starter catalog from the dashboard.",
];

export function LoginPanel() {
  const { configured, ready, user, signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (ready && configured && user) router.replace("/admin/dashboard");
  }, [configured, ready, router, user]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      await signIn(email, password);
      router.replace("/admin/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
      setPending(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-5 py-16">
      <Logo compact />
      <h1 className="mt-8 text-5xl">Shop login</h1>
      <p className="mt-3 text-sm leading-6 text-muted">
        This is the private panel for Deepak Enterprises. The public site does not link here.
      </p>
      <form onSubmit={onSubmit} className="mt-8 border border-line bg-card p-6">
        <label className="block">
          <span className={labelClass}>Email</span>
          <input className={fieldClass} type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" disabled={!configured} />
        </label>
        <label className="mt-4 block">
          <span className={labelClass}>Password</span>
          <input className={fieldClass} type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" disabled={!configured} />
        </label>
        {error ? <p className="mt-4 text-sm text-gold-deep">{error}</p> : null}
        <button type="submit" className={`${btnGold} mt-6 w-full`} disabled={!configured || pending}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
      {!configured ? (
        <section className="mt-6 border border-gold/40 bg-card p-6">
          <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">Firebase is not connected</p>
          <p className="mt-3 text-sm leading-6 text-muted">
            The public catalog still works from the built-in starter set. Saving categories, products, shop details, and enquiries needs Firebase.
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6 text-ink/80">
            {STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      ) : (
        <p className="mt-6 text-sm leading-6 text-muted">
          Create the shop user in Firebase Authentication. Only accounts you add there can sign in. There is no public registration.
        </p>
      )}
    </div>
  );
}
