import Image from "next/image";
import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";
import DeleteProductButton from "@/app/admin/DeleteProductButton";
import { productCategories } from "@/data/products";
import { getProducts } from "@/lib/products";

export default async function AdminDashboardPage() {
  const products = await getProducts();

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-(--haelka-ink)">
          Ürün Yönetimi
        </h1>
        <form action={logoutAction}>
          <button
            type="submit"
            className="text-sm text-(--haelka-ink-soft) underline"
          >
            Çıkış yap
          </button>
        </form>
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
            className="flex items-center gap-4 rounded-xl border border-[rgba(92,76,66,0.14)] p-4"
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
            <div className="flex-1">
              <p className="font-serif text-lg text-(--haelka-ink)">
                {product.title}
              </p>
              <p className="text-xs uppercase tracking-wide text-(--haelka-ink-soft)">
                {productCategories[product.category].title.tr}
              </p>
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
