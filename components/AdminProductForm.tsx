"use client";

import { useActionState } from "react";
import { useState } from "react";
import type { ProductFormState } from "@/app/admin/actions";
import { CONTENT_STATUS_LABELS_TR, type ContentStatus } from "@/lib/contentStatus";
import type { ProductImageRow } from "@/lib/products";
import type { AdminProduct } from "@/types/product";
import ProductImageManager from "@/components/ProductImageManager";

type AdminProductFormProps = {
  action: (
    prevState: ProductFormState,
    formData: FormData,
  ) => Promise<ProductFormState>;
  product?: AdminProduct;
  images?: ProductImageRow[];
  submitLabel: string;
};

const INPUT_CLASS =
  "rounded-lg border border-[rgba(92,76,66,0.2)] bg-(--haelka-white-beige) px-3 py-2 text-(--haelka-ink) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)";

const STATUS_OPTIONS: ContentStatus[] = [
  "draft",
  "published",
  "scheduled",
  "archived",
  "inactive",
];

// datetime-local inputs expect "YYYY-MM-DDTHH:mm" — trim the seconds/
// timezone off an ISO string for the defaultValue.
function toDateTimeLocalValue(iso: string | null | undefined): string {
  if (!iso) return "";
  return iso.slice(0, 16);
}

export default function AdminProductForm({
  action,
  product,
  images,
  submitLabel,
}: AdminProductFormProps) {
  const [state, formAction, isPending] = useActionState(action, undefined);
  const [status, setStatus] = useState<ContentStatus>(product?.status ?? "published");

  return (
    <div className="flex flex-col gap-8">
      {product && images ? (
        <div>
          <h2 className="text-sm font-semibold text-(--haelka-ink)">
            Mevcut görseller
          </h2>
          <div className="mt-3">
            <ProductImageManager productId={product.id} images={images} />
          </div>
        </div>
      ) : null}

      <form action={formAction} className="flex flex-col gap-5">
        <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
          Başlık
          <input
            type="text"
            name="title"
            required
            defaultValue={product?.title}
            className={INPUT_CLASS}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
          Başlık (EN) — boş bırakılırsa İngilizce görünümde Türkçe başlık kullanılır
          <input
            type="text"
            name="titleEn"
            defaultValue={product?.titleEn}
            className={INPUT_CLASS}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
          Kategori
          <select
            name="category"
            defaultValue={product?.category ?? "collection"}
            className={INPUT_CLASS}
          >
            <option value="collection">Koleksiyon</option>
            <option value="featured">Öne Çıkan</option>
          </select>
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
          Hikaye / açıklama metni
          <textarea
            name="description"
            required
            rows={10}
            defaultValue={product?.description}
            className={`${INPUT_CLASS} resize-y`}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
          Hikaye / açıklama metni (EN) — boş bırakılırsa İngilizce görünümde Türkçe metin kullanılır
          <textarea
            name="descriptionEn"
            rows={10}
            defaultValue={product?.descriptionEn}
            className={`${INPUT_CLASS} resize-y`}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
          Durum
          <select
            name="status"
            value={status}
            onChange={(event) => setStatus(event.target.value as ContentStatus)}
            className={INPUT_CLASS}
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {CONTENT_STATUS_LABELS_TR[option]}
              </option>
            ))}
          </select>
        </label>

        {status === "scheduled" ? (
          <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
            Planlanan tarih/saat
            <input
              type="datetime-local"
              name="scheduledAt"
              required
              defaultValue={toDateTimeLocalValue(product?.scheduledAt)}
              className={INPUT_CLASS}
            />
          </label>
        ) : null}

        <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
          {product ? "Ek görsel ekle (opsiyonel)" : "Görseller"}
          <input
            type="file"
            name="images"
            accept="image/*"
            multiple
            required={!product}
            className={INPUT_CLASS}
          />
        </label>

        {state?.error ? (
          <p className="text-sm text-red-600">{state.error}</p>
        ) : null}

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center rounded-full bg-(--haelka-peanut) px-5 py-2.5 text-sm font-semibold text-white transition-opacity duration-300 hover:opacity-90 disabled:opacity-60"
        >
          {isPending ? "Kaydediliyor…" : submitLabel}
        </button>
      </form>
    </div>
  );
}
