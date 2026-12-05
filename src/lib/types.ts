export type Department = "furniture" | "electronics";

export type Category = {
  id: string;
  name: string;
  slug: string;
  department: Department;
  description: string;
  image: string;
  order: number;
  published: boolean;
};

export type Spec = {
  label: string;
  value: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  brand: string;
  summary: string;
  description: string;
  price: number | null;
  priceNote: string;
  images: string[];
  specs: Spec[];
  featured: boolean;
  published: boolean;
  inStock: boolean;
  order: number;
  createdAt: number;
  updatedAt: number;
};

export type StoreSettings = {
  heroEyebrow: string;
  heroTitle: string;
  heroAccent: string;
  heroLede: string;
  aboutTitle: string;
  aboutBody: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsapp: string;
  addressLine: string;
  locality: string;
  region: string;
  postalCode: string;
  hours: string;
  mapQuery: string;
  catalogLive: boolean;
};

export type EnquiryStatus = "new" | "contacted" | "closed";

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  message: string;
  productId: string;
  productName: string;
  status: EnquiryStatus;
  createdAt: number;
};

export type ShopUser = {
  uid: string;
  email: string | null;
};
