import "server-only";
import { fallbackProducts } from "@/data/products";
import { publishedOrDueFilter, type ContentStatus } from "@/lib/contentStatus";
import { publishDueScheduled } from "@/lib/contentStatus.server";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { AdminProduct, Product, ProductCategoryKey } from "@/types/product";

type ProductImageJoinRow = { image_url: string; sort_order: number };

type ProductRow = {
  id: string;
  slug: string;
  title: string;
  title_en: string | null;
  description: string;
  description_en: string | null;
  category: ProductCategoryKey;
  image_url: string;
  product_images: ProductImageJoinRow[];
};

type AdminProductRow = ProductRow & {
  status: ContentStatus;
  scheduled_at: string | null;
};

// title_en/description_en require supabase/migrations/002_product_i18n.sql
// to have been run — until then this select errors and getProducts() falls
// back to fallbackProducts (see the catch below), so nothing crashes, but
// Supabase-sourced products (if any) temporarily disappear from the public
// site. Run the migration before/alongside deploying this file.
const PRODUCT_COLUMNS =
  "id, slug, title, title_en, description, description_en, category, image_url, product_images(image_url, sort_order)";
const ADMIN_PRODUCT_COLUMNS = `${PRODUCT_COLUMNS}, status, scheduled_at`;

function imagesFromRow(row: ProductRow): string[] {
  if (row.product_images?.length) {
    return [...row.product_images]
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((image) => image.image_url);
  }
  return [row.image_url];
}

function rowToProduct(row: ProductRow): Product {
  const images = imagesFromRow(row);
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    titleEn: row.title_en ?? undefined,
    description: row.description,
    descriptionEn: row.description_en ?? undefined,
    category: row.category,
    desktopImage: images[0],
    mobileImage: images[0],
    images,
    alt: `${row.title} ürünü`,
  };
}

function rowToAdminProduct(row: AdminProductRow): AdminProduct {
  return {
    ...rowToProduct(row),
    status: row.status,
    scheduledAt: row.scheduled_at,
  };
}

export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured) {
    return fallbackProducts;
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .or(publishedOrDueFilter())
    .order("sort_order", { ascending: true })
    .order("sort_order", { ascending: true, referencedTable: "product_images" });

  if (error) {
    console.error("Failed to load products from Supabase:", error.message);
    return fallbackProducts;
  }

  return (data as ProductRow[]).map(rowToProduct);
}

// Admin-only: every product regardless of status, for the /admin/products
// list. Opportunistically flips any due 'scheduled' rows to 'published'
// first so the status badges shown to the admin are never stale.
export async function getAdminProducts(): Promise<AdminProduct[]> {
  if (!isSupabaseConfigured) {
    return fallbackProducts.map((product) => ({
      ...product,
      status: "published" as ContentStatus,
      scheduledAt: null,
    }));
  }

  const supabase = getSupabaseServerClient();
  await publishDueScheduled(supabase, "products");

  const { data, error } = await supabase
    .from("products")
    .select(ADMIN_PRODUCT_COLUMNS)
    .order("sort_order", { ascending: true })
    .order("sort_order", { ascending: true, referencedTable: "product_images" });

  if (error) {
    console.error("Failed to load admin products from Supabase:", error.message);
    return fallbackProducts.map((product) => ({
      ...product,
      status: "published" as ContentStatus,
      scheduledAt: null,
    }));
  }

  return (data as unknown as AdminProductRow[]).map(rowToAdminProduct);
}

// Admin-only: used to prefill the edit form. Unlike getProducts(), this
// ignores status entirely — an admin editing a draft/archived product
// needs to see it regardless of public visibility.
export async function getProductById(id: string): Promise<AdminProduct | null> {
  if (!isSupabaseConfigured) {
    const product = fallbackProducts.find((item) => item.id === id);
    return product ? { ...product, status: "published", scheduledAt: null } : null;
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("products")
    .select(ADMIN_PRODUCT_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return rowToAdminProduct(data as unknown as AdminProductRow);
}

export type ProductImageRow = { id: string; image_url: string; sort_order: number };

// Admin-only: individual image rows with their ids, for the edit page's
// per-image delete/reorder controls (the public Product type only ever
// exposes a flat `images: string[]`).
export async function getProductImages(productId: string): Promise<ProductImageRow[]> {
  if (!isSupabaseConfigured) {
    return [];
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("product_images")
    .select("id, image_url, sort_order")
    .eq("product_id", productId)
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data;
}

export type { Product, AdminProduct };
