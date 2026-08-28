import { notFound } from "next/navigation";
import { updateProductAction } from "@/app/admin/actions";
import AdminProductForm from "@/components/AdminProductForm";
import { getProductById, getProductImages } from "@/lib/products";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  const images = await getProductImages(id);

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="font-serif text-2xl text-(--haelka-ink)">
        Ürünü Düzenle
      </h1>
      <div className="mt-6">
        <AdminProductForm
          action={updateProductAction.bind(null, id)}
          product={product}
          images={images}
          submitLabel="Değişiklikleri kaydet"
        />
      </div>
    </main>
  );
}
