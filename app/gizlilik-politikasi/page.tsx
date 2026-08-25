import LegalPage from "@/components/legal/LegalPage";
import { gizlilikPolitikasi } from "@/data/legal/gizlilikPolitikasi";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.legal.privacy.title,
    description: site.seo.legal.privacy.description,
    path: "/gizlilik-politikasi",
  }),
  robots: { index: false, follow: false },
};

export default function GizlilikPolitikasiPage() {
  return <LegalPage tr={gizlilikPolitikasi.tr} en={gizlilikPolitikasi.en} />;
}
