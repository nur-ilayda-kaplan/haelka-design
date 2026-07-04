import SiteHeader from "@/components/SiteHeader";
import ProductCard from "@/components/ProductCard";
import Content from "@/components/Content";
import { products } from "@/data/products";
import { getMdxBySlug, renderMdxContent } from "@/lib/mdx-server";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.urunler.title,
    description: site.seo.urunler.description,
    path: "/urunler",
  }),
};

export default async function ProductsPage() {
  const source = getMdxBySlug("urunler");
  const introContent = source ? await renderMdxContent(source) : null;

  return (
    <>
      <SiteHeader />
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Intro from MDX */}
        {introContent && <Content>{introContent}</Content>}

        {/* Products Grid */}
        <section className="mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
