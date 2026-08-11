"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE } from "@/lib/adminSession";
import { getSupabaseServerClient, PRODUCT_IMAGES_BUCKET } from "@/lib/supabase";
import type { ProductCategoryKey } from "@/types/product";

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  redirect("/admin/login");
}

export type ProductFormState = { error: string } | undefined;

function slugify(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return `${base || "urun"}-${Date.now().toString(36)}`;
}

async function uploadProductImage(file: File): Promise<string> {
  const supabase = getSupabaseServerClient();
  const extension = file.name.split(".").pop() || "jpg";
  const path = `${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from(PRODUCT_IMAGES_BUCKET)
    .upload(path, file, { contentType: file.type, upsert: false });

  if (error) {
    throw new Error(`Görsel yüklenemedi: ${error.message}`);
  }

  const { data } = supabase.storage
    .from(PRODUCT_IMAGES_BUCKET)
    .getPublicUrl(path);

  return data.publicUrl;
}

function readProductFields(formData: FormData) {
  return {
    title: String(formData.get("title") ?? "").trim(),
    description: String(formData.get("description") ?? "").trim(),
    category: (String(formData.get("category") ?? "collection") ||
      "collection") as ProductCategoryKey,
    imageFile: formData.get("image") as File | null,
  };
}

export async function createProductAction(
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  const { title, description, category, imageFile } =
    readProductFields(formData);

  if (!title || !description) {
    return { error: "Başlık ve açıklama zorunludur." };
  }
  if (!imageFile || imageFile.size === 0) {
    return { error: "Bir görsel seçmelisiniz." };
  }

  let imageUrl: string;
  try {
    imageUrl = await uploadProductImage(imageFile);
  } catch (error) {
    return { error: (error as Error).message };
  }

  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("products").insert({
    slug: slugify(title),
    title,
    description,
    category,
    image_url: imageUrl,
    sort_order: Date.now(),
  });

  if (error) {
    return { error: `Kaydedilemedi: ${error.message}` };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateProductAction(
  id: string,
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  const { title, description, category, imageFile } =
    readProductFields(formData);

  if (!title || !description) {
    return { error: "Başlık ve açıklama zorunludur." };
  }

  const updates: {
    title: string;
    description: string;
    category: ProductCategoryKey;
    updated_at: string;
    image_url?: string;
  } = {
    title,
    description,
    category,
    updated_at: new Date().toISOString(),
  };

  if (imageFile && imageFile.size > 0) {
    try {
      updates.image_url = await uploadProductImage(imageFile);
    } catch (error) {
      return { error: (error as Error).message };
    }
  }

  const supabase = getSupabaseServerClient();
  const { error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id);

  if (error) {
    return { error: `Güncellenemedi: ${error.message}` };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function deleteProductAction(id: string) {
  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    throw new Error(`Ürün silinemedi: ${error.message}`);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}
