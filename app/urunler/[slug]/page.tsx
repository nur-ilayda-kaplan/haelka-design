import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getProductBySlug, products } from "@/data/products";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import Image from "next/image";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) {
    return buildPageMetadata({
      title: `${site.ui.product.notFoundTitleTr} | ${site.brand.name}`,
      description: site.seo.urunler.description,
      path: `/urunler/${params.slug}`,
    });
  }
  return buildPageMetadata({
    title: `${product.title} | ${site.brand.name}`,
    description: product.description,
    path: `/urunler/${params.slug}`,
  });
}

export default function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) return notFound();

  return (
    <>
      <SiteHeader />

      <main className="mx-auto w-full max-w-4xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
            <Image
              src={product.desktopImage}
              alt={product.alt}
              fill
              loading="lazy"
              className="object-cover object-center"
              sizes="(max-width: 768px) 92vw, (max-width: 1280px) 44vw, 560px"
            />
          </div>

          <div>
            <h1 className="font-serif text-4xl tracking-tight text-neutral-900">
              {product.title}
            </h1>

            <div className="mt-4 whitespace-pre-line text-lg text-neutral-700 leading-relaxed">
              {product.description}
            </div>

            <div className="mt-8">
              <Link
                href="/urunler"
                className="inline-flex items-center rounded-xl border border-black/10 bg-white px-4 py-2 text-base font-medium text-neutral-900 shadow-sm hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/30"
              >
                ← {site.ui.product.backToProductsTr}
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
