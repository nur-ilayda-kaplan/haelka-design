import HomePageContent from "@/components/HomePageContent";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { getProducts } from "@/lib/products";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.home.title,
    // No locale-based routing exists (single URL, client-side language
    // toggle only), so crawlers that don't run JS — WhatsApp, Facebook,
    // etc. — always see one static language. TR matches <html lang="tr">.
    description: site.seo.home.description.tr,
    path: "/",
  }),
};

// Product data can change from the /admin panel at any time; a long
// revalidate window is fine because admin writes call revalidatePath("/")
// right away, so this only matters as a fallback cache lifetime.
export const revalidate = 3600;

export default async function HomePage() {
  const products = await getProducts();
  return <HomePageContent products={products} />;
}
