import { createProductAction } from "@/app/admin/actions";
import AdminProductForm from "@/components/AdminProductForm";

export default function NewProductPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="font-serif text-2xl text-(--haelka-ink)">
        Yeni Ürün / Seri Ekle
      </h1>
      <div className="mt-6">
        <AdminProductForm action={createProductAction} submitLabel="Ürünü kaydet" />
      </div>
    </main>
  );
}
