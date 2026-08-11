import "server-only";
import { fallbackProducts } from "@/data/products";
import { getSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase";
import type { Product, ProductCategoryKey } from "@/types/product";

type ProductRow = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ProductCategoryKey;
  image_url: string;
};

const PRODUCT_COLUMNS = "id, slug, title, description, category, image_url";

function rowToProduct(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    category: row.category,
    desktopImage: row.image_url,
    mobileImage: row.image_url,
    images: [row.image_url],
    alt: `${row.title} ürünü`,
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
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Failed to load products from Supabase:", error.message);
    return fallbackProducts;
  }

  return (data as ProductRow[]).map(rowToProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!isSupabaseConfigured) {
    return fallbackProducts.find((product) => product.id === id) ?? null;
  }

  const supabase = getSupabaseServerClient();
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return rowToProduct(data as ProductRow);
}

export type { Product };
