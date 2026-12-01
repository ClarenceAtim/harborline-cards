// Merges seller edits (stored in Supabase, pulled into catalog-extras.generated.json at build time)
// onto the catalog that lives in code. Pure functions: safe to import anywhere.

import type { CategorySlug, Product } from "./products";
import { usdToEur } from "./eur-pricing";

export type Extra = {
  slug: string;
  isNew: boolean;
  hidden: boolean;
  name?: string;
  brand?: string;
  category?: string;
  set?: string;
  year?: number;
  boxType?: string;
  description?: string;
  price?: number; // euros for edits saved after the EU transfer; older edits were USD and are converted once below
  stock?: number;
  featured?: boolean;
  image?: string; // full public URL
  updatedAt?: string; // ISO timestamp of the seller's edit (Supabase updated_at / created_at)
};

const KEYS: (keyof Extra)[] = ["slug", "isNew", "hidden", "name", "brand", "category", "set", "year", "boxType", "description", "price", "stock", "featured", "image"];

// Stable string used to tell whether live edits differ from what is published on the site.
export const normalizeExtras = (xs: Extra[]) =>
  JSON.stringify([...xs].sort((a, b) => a.slug.localeCompare(b.slug)).map((x) => KEYS.map((k) => x[k] ?? null)));

const LEGACY_USD_PRICE_CUTOFF = "2026-12-01T00:00:00Z";

function eurPriceFromExtra(x: Extra): number | undefined {
  if (typeof x.price !== "number") return undefined;
  // Seller edits saved before the EU transfer used the old USD admin field.
  // Convert those once; edits saved after the transfer are already EUR.
  return x.updatedAt && x.updatedAt < LEGACY_USD_PRICE_CUTOFF ? usdToEur(x.price) : x.price;
}

function newProduct(x: Extra, n: number): Product {
  const stock = x.stock ?? 0;
  const name = x.name ?? x.slug;
  const brand = x.brand ?? "";
  const set = x.set ?? "";
  const year = x.year ?? new Date().getFullYear();
  const boxType = x.boxType ?? "";
  return {
    id: `x${String(n + 1).padStart(3, "0")}`,
    slug: x.slug,
    name,
    brand,
    category: (x.category ?? "other-tcg") as CategorySlug,
    set,
    year,
    boxType,
    description: x.description || `${name} is a sealed ${boxType.toLowerCase() || "trading-card product"} from ${set || brand || "this release"} (${year}). It is listed for collectors who want factory-sealed product from this set; check the manufacturer's checklist for exact contents and odds before purchasing.`,
    price: eurPriceFromExtra(x) ?? 0,
    currency: "EUR",
    image: x.image ?? "",
    imageStatus: x.image ? "source-photo" : "placeholder",
    gallery: [],
    stock,
    availability: stock > 0 ? "in_stock" : "out_of_stock",
    featured: !!x.featured,
    specifications: { Brand: brand, Set: set, Year: String(year), Format: boxType },
    seoTitle: name,
    seoDescription: `Shop ${name} in Europe, a sealed ${boxType.toLowerCase() || "trading-card product"} from ${set || brand || "this release"} (${year}). Prices in EUR. Europe shipping €50 flat per order, about 3 days, import tax included.`,
    // Seller-added products carry their edit date when the catalog pull provides one;
    // otherwise fall back to the EU catalog date (see CATALOG_LAST_EDITED in lib/products.ts).
    updated: x.updatedAt ? x.updatedAt.slice(0, 10) : "2026-12-01",
    verification: { name: "verified", price: "verified", stock: "verified", image: x.image ? "verified" : "placeholder" },
    source: "Added by the seller",
  };
}

export function applyExtras(base: Product[], extras: Extra[], opts: { keepHidden?: boolean } = {}): Product[] {
  const out: Product[] = base.map((p) => ({ ...p, specifications: { ...p.specifications }, verification: { ...p.verification } }));

  for (const x of extras) {
    if (!x || !x.slug) continue;
    const idx = out.findIndex((p) => p.slug === x.slug);

    if (x.isNew) {
      if (idx !== -1) continue; // name clash with an existing product: ignore the extra
      if (x.hidden && !opts.keepHidden) continue;
      out.push(newProduct(x, out.length));
      continue;
    }

    if (idx === -1) continue;
    if (x.hidden && !opts.keepHidden) {
      out.splice(idx, 1);
      continue;
    }

    const p = out[idx];
    if (x.name) {
      p.name = x.name;
      p.seoTitle = `${x.name} | Harborline Cards`;
    }
    const eurPrice = eurPriceFromExtra(x);
    if (typeof eurPrice === "number") {
      p.price = eurPrice;
      p.currency = "EUR";
      p.usdPrice = undefined;
    }
    if (typeof x.stock === "number") {
      p.stock = x.stock;
      p.availability = x.stock > 0 ? "in_stock" : "out_of_stock";
      p.verification.stock = "verified";
    }
    if (x.description) p.description = x.description;
    if (typeof x.featured === "boolean") p.featured = x.featured;
    if (x.image) {
      p.image = x.image;
      p.imageStatus = "source-photo";
      p.verification.image = "verified";
    }
    if (x.updatedAt) p.updated = x.updatedAt.slice(0, 10);
  }

  return out;
}