import LegalPage from "@/components/legal/LegalPage";
import { cerezPolitikasi } from "@/data/legal/cerezPolitikasi";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.legal.cookies.title,
    description: site.seo.legal.cookies.description,
    path: "/cerez-politikasi",
  }),
  robots: { index: false, follow: false },
};

export default function CerezPolitikasiPage() {
  return <LegalPage tr={cerezPolitikasi.tr} en={cerezPolitikasi.en} />;
}
