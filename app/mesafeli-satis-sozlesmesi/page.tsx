import LegalPage from "@/components/legal/LegalPage";
import { mesafeliSatisSozlesmesi } from "@/data/legal/mesafeliSatisSozlesmesi";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.legal.distanceSales.title,
    description: site.seo.legal.distanceSales.description,
    path: "/mesafeli-satis-sozlesmesi",
  }),
  robots: { index: false, follow: false },
};

export default function MesafeliSatisSozlesmesiPage() {
  return (
    <LegalPage
      tr={mesafeliSatisSozlesmesi.tr}
      en={mesafeliSatisSozlesmesi.en}
    />
  );
}
