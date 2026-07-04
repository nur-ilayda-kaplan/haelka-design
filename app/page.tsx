import HomePageContent from "@/components/HomePageContent";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.home.title,
    description: site.seo.home.description,
    path: "/",
  }),
};

export default function HomePage() {
  return <HomePageContent />;
}
