import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";

export function firebaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY &&
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
      process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  );
}

let app: FirebaseApp | null | undefined;

export function firebaseApp() {
  if (app !== undefined) return app;
  if (!firebaseConfigured()) {
    app = null;
    return app;
  }
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? "";
  const existing = getApps()[0];
  app =
    existing ??
    initializeApp({
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || `${projectId}.firebaseapp.com`,
      projectId,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    });
  return app;
}

export function db(): Firestore | null {
  const current = firebaseApp();
  return current ? getFirestore(current) : null;
}

export function auth(): Auth | null {
  const current = firebaseApp();
  return current ? getAuth(current) : null;
}

export function bucket(): FirebaseStorage | null {
  const current = firebaseApp();
  if (!current || !process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET) return null;
  return getStorage(current);
}

export function requireDb() {
  const store = db();
  if (!store) throw new Error("Add the Firebase web config in .env.local before saving.");
  return store;
}

export function friendlyFirebaseError(error: unknown) {
  const code =
    typeof error === "object" && error && "code" in error ? String((error as { code: string }).code) : "";
  if (code.includes("permission-denied")) {
    return "Firebase refused that. Publish the Firestore rules, then sign in with the shop account.";
  }
  if (code.includes("unauthenticated")) return "Sign in again, then retry.";
  if (code.includes("storage/unauthorized") || code.includes("storage/unauthenticated")) {
    return "Storage blocked the upload. Publish the storage rules, or paste an image link instead.";
  }
  if (code.includes("storage/canceled")) return "The upload was cancelled.";
  if (code.includes("invalid-email")) return "That email does not look right.";
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) {
    return "That email or password does not match the shop login.";
  }
  if (code.includes("operation-not-allowed")) {
    return "Email and password sign-in is off. Enable it in Firebase Authentication, then create the shop user.";
  }
  if (code.includes("too-many-requests")) return "Too many attempts. Wait a moment and try again.";
  if (code.includes("network-request-failed")) return "The network blocked Firebase. Check the connection and try again.";
  if (error instanceof Error && error.message) return error.message;
  return "Firebase could not complete that.";
}
