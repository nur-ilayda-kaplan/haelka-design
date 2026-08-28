"use client";

import Image from "next/image";
import {
  deleteProductImageAction,
  moveProductImageAction,
} from "@/app/admin/actions";
import type { ProductImageRow } from "@/lib/products";

export default function ProductImageManager({
  productId,
  images,
}: {
  productId: string;
  images: ProductImageRow[];
}) {
  if (images.length === 0) {
    return (
      <p className="text-sm text-(--haelka-ink-soft)">
        Bu ürüne henüz görsel eklenmemiş.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {images.map((image, index) => (
        <div
          key={image.id}
          className="overflow-hidden rounded-xl border border-[rgba(92,76,66,0.14)]"
        >
          <div className="relative h-32 w-full bg-(--haelka-white-beige)">
            <Image
              src={image.image_url}
              alt=""
              fill
              sizes="200px"
              className="object-cover"
            />
          </div>
          <div className="flex items-center justify-between gap-1 bg-[rgba(255,255,255,0.92)] px-2 py-1.5 text-xs">
            <form action={moveProductImageAction.bind(null, productId, image.id, "up")}>
              <button
                type="submit"
                disabled={index === 0}
                className="text-(--haelka-ink) disabled:opacity-30"
                aria-label="Yukarı taşı"
                title="Yukarı taşı"
              >
                ↑
              </button>
            </form>
            <form action={moveProductImageAction.bind(null, productId, image.id, "down")}>
              <button
                type="submit"
                disabled={index === images.length - 1}
                className="text-(--haelka-ink) disabled:opacity-30"
                aria-label="Aşağı taşı"
                title="Aşağı taşı"
              >
                ↓
              </button>
            </form>
            <form
              action={deleteProductImageAction.bind(null, productId, image.id)}
              onSubmit={(event) => {
                if (
                  !window.confirm(
                    "Bu görseli silmek istediğinize emin misiniz?",
                  )
                ) {
                  event.preventDefault();
                }
              }}
            >
              <button type="submit" className="text-red-600" aria-label="Sil">
                Sil
              </button>
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
