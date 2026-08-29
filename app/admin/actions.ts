"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, requireAdminSession } from "@/lib/adminSession";
import { logActivity } from "@/lib/auditLog";
import type { ContentStatus } from "@/lib/contentStatus";
import { CONTENT_STATUS_LABELS_TR } from "@/lib/contentStatus";
import { getSupabaseServerClient, PRODUCT_IMAGES_BUCKET } from "@/lib/supabase";
import type { ProductCategoryKey } from "@/types/product";

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
  await logActivity({ action: "logout", entityType: "auth", summary: "Çıkış yapıldı" });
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
  const status = (String(formData.get("status") ?? "published") ||
    "published") as ContentStatus;
  const scheduledAtRaw = String(formData.get("scheduledAt") ?? "").trim();

  return {
    title: String(formData.get("title") ?? "").trim(),
    titleEn: String(formData.get("titleEn") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim(),
    descriptionEn: String(formData.get("descriptionEn") ?? "").trim() || null,
    category: (String(formData.get("category") ?? "collection") ||
      "collection") as ProductCategoryKey,
    status,
    scheduledAtRaw,
    imageFiles: formData
      .getAll("images")
      .filter((file): file is File => file instanceof File && file.size > 0),
  };
}

export async function createProductAction(
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdminSession();

  const {
    title,
    titleEn,
    description,
    descriptionEn,
    category,
    status,
    scheduledAtRaw,
    imageFiles,
  } = readProductFields(formData);

  if (!title || !description) {
    return { error: "Başlık ve açıklama zorunludur." };
  }
  if (imageFiles.length === 0) {
    return { error: "En az bir görsel seçmelisiniz." };
  }
  if (status === "scheduled" && !scheduledAtRaw) {
    return { error: "Planlanan tarih/saat gereklidir." };
  }

  let imageUrls: string[];
  try {
    imageUrls = await Promise.all(imageFiles.map(uploadProductImage));
  } catch (error) {
    return { error: (error as Error).message };
  }

  const scheduledAt = scheduledAtRaw ? new Date(scheduledAtRaw).toISOString() : null;
  const nowIso = new Date().toISOString();

  const supabase = getSupabaseServerClient();
  const { data: inserted, error } = await supabase
    .from("products")
    .insert({
      slug: slugify(title),
      title,
      title_en: titleEn,
      description,
      description_en: descriptionEn,
      category,
      image_url: imageUrls[0],
      sort_order: Date.now(),
      status,
      scheduled_at: scheduledAt,
      published_at: status === "published" ? nowIso : null,
    })
    .select("id")
    .single();

  if (error || !inserted) {
    return { error: `Kaydedilemedi: ${error?.message ?? "bilinmeyen hata"}` };
  }

  const imageRows = imageUrls.map((image_url, index) => ({
    product_id: inserted.id,
    image_url,
    sort_order: index,
  }));
  const { error: imagesError } = await supabase
    .from("product_images")
    .insert(imageRows);

  if (imagesError) {
    return { error: `Görseller kaydedilemedi: ${imagesError.message}` };
  }

  await logActivity({
    action: "create",
    entityType: "products",
    entityId: inserted.id,
    summary: `Ürün eklendi: ${title}`,
  });

  revalidatePath("/");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProductAction(
  id: string,
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  await requireAdminSession();

  const {
    title,
    titleEn,
    description,
    descriptionEn,
    category,
    status,
    scheduledAtRaw,
    imageFiles,
  } = readProductFields(formData);

  if (!title || !description) {
    return { error: "Başlık ve açıklama zorunludur." };
  }
  if (status === "scheduled" && !scheduledAtRaw) {
    return { error: "Planlanan tarih/saat gereklidir." };
  }

  const supabase = getSupabaseServerClient();
  const { data: existing } = await supabase
    .from("products")
    .select("status, published_at")
    .eq("id", id)
    .maybeSingle();

  const scheduledAt = scheduledAtRaw ? new Date(scheduledAtRaw).toISOString() : null;
  const nowIso = new Date().toISOString();
  const publishedAt =
    status === "published" ? existing?.published_at ?? nowIso : existing?.published_at ?? null;

  const updates: {
    title: string;
    title_en: string | null;
    description: string;
    description_en: string | null;
    category: ProductCategoryKey;
    status: ContentStatus;
    scheduled_at: string | null;
    published_at: string | null;
    updated_at: string;
    image_url?: string;
  } = {
    title,
    title_en: titleEn,
    description,
    description_en: descriptionEn,
    category,
    status,
    scheduled_at: scheduledAt,
    published_at: publishedAt,
    updated_at: nowIso,
  };

  if (imageFiles.length > 0) {
    let newImageUrls: string[];
    try {
      newImageUrls = await Promise.all(imageFiles.map(uploadProductImage));
    } catch (error) {
      return { error: (error as Error).message };
    }

    const { data: maxRow } = await supabase
      .from("product_images")
      .select("sort_order")
      .eq("product_id", id)
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle();

    const startOrder = (maxRow?.sort_order ?? -1) + 1;
    const newRows = newImageUrls.map((image_url, index) => ({
      product_id: id,
      image_url,
      sort_order: startOrder + index,
    }));

    const { error: imagesError } = await supabase
      .from("product_images")
      .insert(newRows);
    if (imagesError) {
      return { error: `Görseller kaydedilemedi: ${imagesError.message}` };
    }

    updates.image_url = newImageUrls[0];
  }

  const { error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id);

  if (error) {
    return { error: `Güncellenemedi: ${error.message}` };
  }

  const statusChanged = existing && existing.status !== status;
  await logActivity({
    action: statusChanged ? "status_change" : "update",
    entityType: "products",
    entityId: id,
    summary: statusChanged
      ? `Ürün güncellendi: ${title} (durum: ${CONTENT_STATUS_LABELS_TR[existing!.status as ContentStatus]} → ${CONTENT_STATUS_LABELS_TR[status]})`
      : `Ürün güncellendi: ${title}`,
  });

  revalidatePath("/");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProductStatusAction(
  productId: string,
  formData: FormData,
) {
  await requireAdminSession();

  const status = String(formData.get("status") ?? "") as ContentStatus;
  const supabase = getSupabaseServerClient();
  const { data: existing } = await supabase
    .from("products")
    .select("title, status, published_at")
    .eq("id", productId)
    .maybeSingle();

  const nowIso = new Date().toISOString();
  const updates: { status: ContentStatus; updated_at: string; published_at?: string; scheduled_at?: null } = {
    status,
    updated_at: nowIso,
  };
  if (status === "published" && !existing?.published_at) {
    updates.published_at = nowIso;
  }
  updates.scheduled_at = null;

  const { error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", productId);

  if (error) {
    throw new Error(`Durum güncellenemedi: ${error.message}`);
  }

  await logActivity({
    action: "status_change",
    entityType: "products",
    entityId: productId,
    summary: `Ürün durumu değiştirildi: ${existing?.title ?? productId} (${
      existing ? CONTENT_STATUS_LABELS_TR[existing.status as ContentStatus] : "?"
    } → ${CONTENT_STATUS_LABELS_TR[status]})`,
  });

  revalidatePath("/");
  revalidatePath("/admin/products");
}

export async function deleteProductAction(id: string) {
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const { data: existing } = await supabase
    .from("products")
    .select("title")
    .eq("id", id)
    .maybeSingle();

  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    throw new Error(`Ürün silinemedi: ${error.message}`);
  }

  await logActivity({
    action: "delete",
    entityType: "products",
    entityId: id,
    summary: `Ürün silindi: ${existing?.title ?? id}`,
  });

  revalidatePath("/");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function deleteProductImageAction(productId: string, imageId: string) {
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const { error } = await supabase.from("product_images").delete().eq("id", imageId);

  if (error) {
    throw new Error(`Görsel silinemedi: ${error.message}`);
  }

  await logActivity({
    action: "update",
    entityType: "products",
    entityId: productId,
    summary: "Ürün görseli silindi",
  });

  revalidatePath("/");
  revalidatePath(`/admin/products/${productId}/edit`);
}

export async function moveProductImageAction(
  productId: string,
  imageId: string,
  direction: "up" | "down",
) {
  await requireAdminSession();

  const supabase = getSupabaseServerClient();
  const { data: images, error } = await supabase
    .from("product_images")
    .select("id, sort_order")
    .eq("product_id", productId)
    .order("sort_order", { ascending: true });

  if (error || !images) {
    throw new Error("Görseller okunamadı.");
  }

  const index = images.findIndex((image) => image.id === imageId);
  const swapIndex = direction === "up" ? index - 1 : index + 1;

  if (index === -1 || swapIndex < 0 || swapIndex >= images.length) {
    return;
  }

  const current = images[index];
  const swap = images[swapIndex];

  await supabase
    .from("product_images")
    .update({ sort_order: swap.sort_order })
    .eq("id", current.id);
  await supabase
    .from("product_images")
    .update({ sort_order: current.sort_order })
    .eq("id", swap.id);

  revalidatePath("/");
  revalidatePath(`/admin/products/${productId}/edit`);
}
