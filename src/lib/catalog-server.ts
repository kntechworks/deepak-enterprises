import { DEFAULT_SETTINGS, STARTER_CATEGORIES, STARTER_PRODUCTS } from "@/lib/seed";
import type { Category, Department, Product, Spec, StoreSettings } from "@/lib/types";

type CatalogSnapshot = {
  settings: StoreSettings;
  categories: Category[];
  products: Product[];
};

function text(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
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

function decodeValue(value: unknown): unknown {
  if (!value || typeof value !== "object") return undefined;
  const row = value as Record<string, unknown>;
  if ("stringValue" in row) return row.stringValue;
  if ("booleanValue" in row) return row.booleanValue;
  if ("integerValue" in row) return Number(row.integerValue);
  if ("doubleValue" in row) return Number(row.doubleValue);
  if ("nullValue" in row) return null;
  if ("arrayValue" in row) {
    const values = (row.arrayValue as { values?: unknown[] } | undefined)?.values ?? [];
    return values.map(decodeValue);
  }
  if ("mapValue" in row) {
    const fields = (row.mapValue as { fields?: Record<string, unknown> } | undefined)?.fields ?? {};
    return decodeFields(fields);
  }
  return undefined;
}

function decodeFields(fields: Record<string, unknown> | undefined) {
  const out: Record<string, unknown> = {};
  if (!fields) return out;
  for (const [key, value] of Object.entries(fields)) out[key] = decodeValue(value);
  return out;
}

function asCategory(id: string, data: Record<string, unknown>): Category | null {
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

function asProduct(id: string, data: Record<string, unknown>): Product | null {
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

function byOrder<T extends { order: number; name: string }>(rows: T[]) {
  return rows.slice().sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

async function listCollection(name: string) {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) return [];
  const docs: { id: string; data: Record<string, unknown> }[] = [];
  let pageToken = "";
  for (let page = 0; page < 10; page += 1) {
    const url = new URL(`https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/${name}`);
    url.searchParams.set("pageSize", "300");
    if (pageToken) url.searchParams.set("pageToken", pageToken);
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) throw new Error(`Could not read ${name}`);
    const body = (await response.json()) as {
      documents?: { name?: string; fields?: Record<string, unknown> }[];
      nextPageToken?: string;
    };
    for (const doc of body.documents ?? []) {
      const id = doc.name?.split("/").pop();
      if (!id) continue;
      docs.push({ id, data: decodeFields(doc.fields) });
    }
    pageToken = body.nextPageToken ?? "";
    if (!pageToken) break;
  }
  return docs;
}

async function readSettings() {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) return null;
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/settings/store`;
  const response = await fetch(url, { next: { revalidate: 3600 } });
  if (!response.ok) return null;
  const body = (await response.json()) as { fields?: Record<string, unknown> };
  return decodeFields(body.fields);
}

function starterCatalog(): CatalogSnapshot {
  return {
    settings: DEFAULT_SETTINGS,
    categories: STARTER_CATEGORIES,
    products: STARTER_PRODUCTS,
  };
}

export async function loadCatalog(): Promise<CatalogSnapshot> {
  const starter = starterCatalog();
  try {
    const [settingsDoc, categoryDocs, productDocs] = await Promise.all([
      readSettings(),
      listCollection("categories"),
      listCollection("products"),
    ]);
    const live = settingsDoc?.catalogLive === true;
    if (!live || !categoryDocs.length || !productDocs.length) return starter;
    const categories = byOrder(categoryDocs.flatMap((row) => asCategory(row.id, row.data) ?? []));
    const products = byOrder(productDocs.flatMap((row) => asProduct(row.id, row.data) ?? []));
    if (!categories.length || !products.length) return starter;
    const settings: StoreSettings = { ...DEFAULT_SETTINGS, catalogLive: true };
    if (settingsDoc) {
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
        if (typeof settingsDoc[key] === "string") settings[key] = settingsDoc[key];
      }
    }
    return { settings, categories, products };
  } catch {
    return starter;
  }
}

export async function publishedCatalog() {
  const catalog = await loadCatalog();
  const categories = catalog.categories.filter((category) => category.published);
  const products = catalog.products.filter((product) => {
    if (!product.published) return false;
    return categories.some((category) => category.id === product.categoryId);
  });
  return { ...catalog, categories, products };
}

export async function findPublishedProduct(slug: string) {
  const catalog = await publishedCatalog();
  const product = catalog.products.find((item) => item.slug === slug) ?? null;
  const category = product ? catalog.categories.find((item) => item.id === product.categoryId) ?? null : null;
  return { product, category, settings: catalog.settings };
}

export async function findPublishedCategory(slug: string) {
  const catalog = await publishedCatalog();
  const category = catalog.categories.find((item) => item.slug === slug) ?? null;
  const products = category ? catalog.products.filter((item) => item.categoryId === category.id) : [];
  return { category, products, settings: catalog.settings };
}
