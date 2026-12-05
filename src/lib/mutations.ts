import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  writeBatch,
  type Firestore,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { bucket, friendlyFirebaseError, requireDb } from "@/lib/firebase";
import { STARTER_CATEGORIES, STARTER_PRODUCTS } from "@/lib/seed";
import type { Category, Enquiry, EnquiryStatus, Product, StoreSettings } from "@/lib/types";

async function starterAlreadyLive(store: Firestore) {
  const snap = await getDoc(doc(store, "settings", "store"));
  return snap.exists() && snap.data().catalogLive === true;
}

async function writeStarterDocs(store: Firestore) {
  const batch = writeBatch(store);
  const now = Date.now();
  for (const category of STARTER_CATEGORIES) {
    batch.set(doc(store, "categories", category.id), category);
  }
  for (const product of STARTER_PRODUCTS) {
    batch.set(doc(store, "products", product.id), { ...product, updatedAt: now });
  }
  await batch.commit();
}

async function markCatalogLive(store: Firestore) {
  await setDoc(doc(store, "settings", "store"), { catalogLive: true, updatedAt: Date.now() }, { merge: true });
}

async function prepareCatalog() {
  const store = requireDb();
  if (!(await starterAlreadyLive(store))) {
    const existing = await getDocs(collection(store, "products"));
    if (existing.empty) await writeStarterDocs(store);
  }
  return store;
}

export async function importStarterCatalog() {
  try {
    const store = requireDb();
    await writeStarterDocs(store);
    await markCatalogLive(store);
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}

export async function saveCategory(category: Category) {
  try {
    const store = await prepareCatalog();
    const batch = writeBatch(store);
    batch.set(doc(store, "categories", category.id), category);
    batch.set(doc(store, "settings", "store"), { catalogLive: true, updatedAt: Date.now() }, { merge: true });
    await batch.commit();
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}

export async function deleteCategory(id: string) {
  try {
    const store = await prepareCatalog();
    await deleteDoc(doc(store, "categories", id));
    await markCatalogLive(store);
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}

export async function saveProduct(product: Product) {
  try {
    const store = await prepareCatalog();
    const batch = writeBatch(store);
    batch.set(doc(store, "products", product.id), product);
    batch.set(doc(store, "settings", "store"), { catalogLive: true, updatedAt: Date.now() }, { merge: true });
    await batch.commit();
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}

export async function deleteProduct(id: string) {
  try {
    const store = await prepareCatalog();
    await deleteDoc(doc(store, "products", id));
    await markCatalogLive(store);
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}

export async function saveSettings(settings: StoreSettings) {
  try {
    const store = requireDb();
    const details: Partial<StoreSettings> = { ...settings };
    delete details.catalogLive;
    await setDoc(doc(store, "settings", "store"), { ...details, updatedAt: Date.now() }, { merge: true });
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}

export async function uploadCatalogImage(file: File, folder: string) {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Use an image under 5 MB.");
  const storage = bucket();
  if (!storage) {
    throw new Error("Add NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET to upload images, or paste an image link.");
  }
  try {
    const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "").slice(-80) || "image";
    const storageRef = ref(storage, `${folder}/${Date.now()}-${safe}`);
    await uploadBytes(storageRef, file, { contentType: file.type });
    return await getDownloadURL(storageRef);
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}

export async function submitEnquiry(input: Omit<Enquiry, "id" | "status" | "createdAt">) {
  try {
    const store = requireDb();
    const enquiry = doc(collection(store, "enquiries"));
    await setDoc(enquiry, {
      name: input.name.trim().slice(0, 80),
      phone: input.phone.trim().slice(0, 20),
      message: input.message.trim().slice(0, 1000),
      productId: input.productId || "",
      productName: input.productName || "",
      status: "new",
      createdAt: Date.now(),
    });
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}

export async function setEnquiryStatus(id: string, status: EnquiryStatus) {
  try {
    const store = requireDb();
    await setDoc(doc(store, "enquiries", id), { status }, { merge: true });
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}

export async function deleteEnquiry(id: string) {
  try {
    const store = requireDb();
    await deleteDoc(doc(store, "enquiries", id));
  } catch (error) {
    throw new Error(friendlyFirebaseError(error));
  }
}
