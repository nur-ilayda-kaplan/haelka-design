import LegalPage from "@/components/legal/LegalPage";
import { kvkkAydinlatmaMetni } from "@/data/legal/kvkkAydinlatmaMetni";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.legal.kvkk.title,
    description: site.seo.legal.kvkk.description,
    path: "/kvkk-aydinlatma-metni",
  }),
  // Taslak metin hukuk danışmanı onayından geçene kadar arama motorlarında
  // indekslenmesin. Onay sonrası bu satır kaldırılabilir.
  robots: { index: false, follow: false },
};

export default function KvkkAydinlatmaMetniPage() {
  return (
    <LegalPage tr={kvkkAydinlatmaMetni.tr} en={kvkkAydinlatmaMetni.en} />
  );
}
