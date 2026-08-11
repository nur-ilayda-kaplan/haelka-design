"use client";

import { deleteProductAction } from "@/app/admin/actions";

export default function DeleteProductButton({
  productId,
}: {
  productId: string;
}) {
  return (
    <form
      action={deleteProductAction.bind(null, productId)}
      onSubmit={(event) => {
        if (!window.confirm("Bu ürünü silmek istediğinize emin misiniz?")) {
          event.preventDefault();
        }
      }}
    >
      <button type="submit" className="text-sm text-red-600 underline">
        Sil
      </button>
    </form>
  );
}
