"use client";

import Image from "next/image";
import { useActionState } from "react";
import type { ProductFormState } from "@/app/admin/actions";
import type { Product } from "@/types/product";

type AdminProductFormProps = {
  action: (
    prevState: ProductFormState,
    formData: FormData,
  ) => Promise<ProductFormState>;
  product?: Product;
  submitLabel: string;
};

const INPUT_CLASS =
  "rounded-lg border border-[rgba(92,76,66,0.2)] bg-(--haelka-white-beige) px-3 py-2 text-(--haelka-ink) focus:outline-none focus-visible:ring-2 focus-visible:ring-(--haelka-peanut)";

export default function AdminProductForm({
  action,
  product,
  submitLabel,
}: AdminProductFormProps) {
  const [state, formAction, isPending] = useActionState(action, undefined);

  return (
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

      {product ? (
        <div className="relative h-40 w-40 overflow-hidden rounded-xl border border-[rgba(92,76,66,0.14)]">
          <Image
            src={product.desktopImage}
            alt={product.alt}
            fill
            sizes="160px"
            className="object-cover"
          />
        </div>
      ) : null}

      <label className="flex flex-col gap-1.5 text-sm text-(--haelka-ink)">
        {product
          ? "Yeni görsel (değiştirmek istemiyorsanız boş bırakın)"
          : "Görsel"}
        <input
          type="file"
          name="image"
          accept="image/*"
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
  );
}
