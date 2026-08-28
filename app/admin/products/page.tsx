import Image from "next/image";
import Link from "next/link";
import DeleteProductButton from "@/app/admin/DeleteProductButton";
import AdminStatusBadge from "@/components/AdminStatusBadge";
import ProductStatusSelect from "@/components/ProductStatusSelect";
import { productCategories } from "@/data/products";
import { getAdminProducts } from "@/lib/products";

export default async function AdminProductsPage() {
  const products = await getAdminProducts();

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-(--haelka-ink)">
          Ürün Yönetimi
        </h1>
        <Link
          href="/admin"
          className="text-sm text-(--haelka-ink-soft) underline"
        >
          ← Panele dön
        </Link>
      </div>

      <Link
        href="/admin/products/new"
        className="mt-6 inline-flex items-center rounded-full bg-(--haelka-peanut) px-5 py-2.5 text-sm font-semibold text-white transition-opacity duration-300 hover:opacity-90"
      >
        + Yeni Ürün / Seri Ekle
      </Link>

      <ul className="mt-8 flex flex-col gap-4">
        {products.map((product) => (
          <li
            key={product.id}
            className="flex flex-wrap items-center gap-4 rounded-xl border border-[rgba(92,76,66,0.14)] p-4"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
              <Image
                src={product.desktopImage}
                alt={product.alt}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="min-w-40 flex-1">
              <p className="font-serif text-lg text-(--haelka-ink)">
                {product.title}
              </p>
              <p className="text-xs uppercase tracking-wide text-(--haelka-ink-soft)">
                {productCategories[product.category].title.tr}
              </p>
            </div>
            <div className="flex flex-col items-start gap-1.5">
              <AdminStatusBadge status={product.status} />
              {product.status === "scheduled" && product.scheduledAt ? (
                <span className="text-xs text-(--haelka-ink-soft)">
                  {new Date(product.scheduledAt).toLocaleString("tr-TR")}
                </span>
              ) : null}
              <ProductStatusSelect productId={product.id} status={product.status} />
            </div>
            <Link
              href={`/admin/products/${product.id}/edit`}
              className="text-sm text-(--haelka-peanut) underline"
            >
              Düzenle
            </Link>
            <DeleteProductButton productId={product.id} />
          </li>
        ))}

        {products.length === 0 ? (
          <p className="text-sm text-(--haelka-ink-soft)">
            Henüz ürün eklenmemiş.
          </p>
        ) : null}
      </ul>
    </main>
  );
}
