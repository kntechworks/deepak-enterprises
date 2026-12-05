"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { collection, doc, onSnapshot, type DocumentData } from "firebase/firestore";
import { db, firebaseConfigured } from "@/lib/firebase";
import { DEFAULT_SETTINGS, STARTER_CATEGORIES, STARTER_PRODUCTS } from "@/lib/seed";
import type { Category, Department, Product, Spec, StoreSettings } from "@/lib/types";

type LiveCatalog = {
  categories: Category[];
  products: Product[];
  settings: Partial<StoreSettings> | null;
  ready: boolean;
};

type CatalogValue = {
  configured: boolean;
  firebaseReady: boolean;
  source: "starter" | "firebase";
  settings: StoreSettings;
  categories: Category[];
  products: Product[];
  publishedCategories: Category[];
  publishedProducts: Product[];
  firebaseError: string | null;
};

const CatalogContext = createContext<CatalogValue | null>(null);

function text(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function asCategory(id: string, data: DocumentData): Category | null {
  if (typeof data.name !== "string" || typeof data.slug !== "string") return null;
  const department: Department = data.department === "electronics" ? "electronics" : "furniture";
  return {
    id,
    name: data.name,
    slug: data.slug,
    department,
    description: text(data.description),
    image: text(data.image),
    order: typeof data.order === "number" ? data.order : 0,
    published: data.published !== false,
  };
}

function asSpecs(value: unknown): Spec[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    if (typeof row.label !== "string" || typeof row.value !== "string") return [];
    return [{ label: row.label, value: row.value }];
  });
}

function asProduct(id: string, data: DocumentData): Product | null {
  if (typeof data.name !== "string" || typeof data.slug !== "string" || typeof data.categoryId !== "string") return null;
  const images = Array.isArray(data.images) ? data.images.filter((item): item is string => typeof item === "string") : [];
  return {
    id,
    name: data.name,
    slug: data.slug,
    categoryId: data.categoryId,
    brand: text(data.brand),
    summary: text(data.summary),
    description: text(data.description),
    price: typeof data.price === "number" ? data.price : null,
    priceNote: text(data.priceNote),
    images,
    specs: asSpecs(data.specs),
    featured: data.featured === true,
    published: data.published !== false,
    inStock: data.inStock !== false,
    order: typeof data.order === "number" ? data.order : 0,
    createdAt: typeof data.createdAt === "number" ? data.createdAt : 0,
    updatedAt: typeof data.updatedAt === "number" ? data.updatedAt : 0,
  };
}

function asSettings(data: DocumentData | undefined): Partial<StoreSettings> | null {
  if (!data) return null;
  const next: Partial<StoreSettings> = {};
  const keys = [
    "heroEyebrow",
    "heroTitle",
    "heroAccent",
    "heroLede",
    "aboutTitle",
    "aboutBody",
    "phoneDisplay",
    "phoneTel",
    "whatsapp",
    "addressLine",
    "locality",
    "region",
    "postalCode",
    "hours",
    "mapQuery",
  ] as const;
  for (const key of keys) {
    if (typeof data[key] === "string") next[key] = data[key];
  }
  if (typeof data.catalogLive === "boolean") next.catalogLive = data.catalogLive;
  return next;
}

function byOrder<T extends { order: number; name: string }>(rows: T[]) {
  return rows.slice().sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export function CatalogProvider({ children }: { children: React.ReactNode }) {
  const [live, setLive] = useState<LiveCatalog | null>(null);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);
  const configured = firebaseConfigured();

  useEffect(() => {
    if (!configured) return;
    const store = db();
    if (!store) return;

    const state: LiveCatalog = { categories: [], products: [], settings: null, ready: false };
    let categoriesReady = false;
    let productsReady = false;
    let settingsReady = false;
    let cancelled = false;

    const publish = () => {
      if (cancelled || !categoriesReady || !productsReady || !settingsReady) return;
      setLive({ ...state, categories: state.categories.slice(), products: state.products.slice(), ready: true });
    };

    const unsubs = [
      onSnapshot(
        collection(store, "categories"),
        (snap) => {
          state.categories = snap.docs.flatMap((row) => {
            const category = asCategory(row.id, row.data());
            return category ? [category] : [];
          });
          categoriesReady = true;
          publish();
        },
        (error) => setFirebaseError(error.message),
      ),
      onSnapshot(
        collection(store, "products"),
        (snap) => {
          state.products = snap.docs.flatMap((row) => {
            const product = asProduct(row.id, row.data());
            return product ? [product] : [];
          });
          productsReady = true;
          publish();
        },
        (error) => setFirebaseError(error.message),
      ),
      onSnapshot(
        doc(store, "settings", "store"),
        (snap) => {
          state.settings = snap.exists() ? asSettings(snap.data()) : null;
          settingsReady = true;
          publish();
        },
        (error) => setFirebaseError(error.message),
      ),
    ];

    return () => {
      cancelled = true;
      unsubs.forEach((stop) => stop());
    };
  }, [configured]);

  const value = useMemo<CatalogValue>(() => {
    const settings: StoreSettings = { ...DEFAULT_SETTINGS, ...live?.settings };
    const useLive = Boolean(live?.ready && settings.catalogLive);
    const categories = byOrder(useLive && live ? live.categories : STARTER_CATEGORIES);
    const products = byOrder(useLive && live ? live.products : STARTER_PRODUCTS);
    const publishedCategories = categories.filter((category) => category.published);
    const open = new Set(publishedCategories.map((category) => category.id));
    const publishedProducts = products.filter((product) => product.published && open.has(product.categoryId));
    return {
      configured,
      firebaseReady: !configured || Boolean(live?.ready),
      source: useLive ? "firebase" : "starter",
      settings,
      categories,
      products,
      publishedCategories,
      publishedProducts,
      firebaseError,
    };
  }, [configured, firebaseError, live]);

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error("useCatalog must be used inside CatalogProvider");
  return value;
}
