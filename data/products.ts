import type { Product } from "@/types/product";

export const productCategories = {
  featured: {
    key: "featured",
    title: { tr: "Öne Çıkan", en: "Featured" },
  },
  collection: {
    key: "collection",
    title: { tr: "Koleksiyon", en: "Collection" },
  },
} as const;

export const productCategoryOrder = ["featured", "collection"] as const;

// Used only when Supabase isn't configured yet (e.g. right after this
// project is cloned, before /admin's data store is set up) so the public
// products section still renders instead of coming up empty.
export const fallbackProducts: Product[] = [
  {
    id: "demeter",
    slug: "demeter",
    title: "Demeter Serisi",
    category: "collection",
    description:
      "Yunan mitolojisinde Demeter; toprağın, bereketin ve hasadın tanrıçasıdır.\n" +
      "Bu serideki noktalar, toprağa bırakılan bereket tohumlarını simgeliyor. Her biri bir niyeti, bir hayali, cesaretle atılan küçük bir adımı temsil ediyor.\n" +
      "Toprağa bırakılan her tohum gibi, hayat da bize sabrı öğretir. Her şeyin kendi zamanı vardır. Bazı tohumlar hemen filizlenir, bazıları ise sessizce kök salar. Ama sevgiyle ve özenle beslenen hiçbir emek karşılıksız kalmaz.\n" +
      "Demeter Serisi; hayatınızdaki bereketi fark etmenizi, yeni tohumlar ekmekten vazgeçmemenizi ve belki de uzun zamandır içinizde sessizce büyüyen güzellikleri gün ışığına çıkarmanızı hatırlatmak için tasarlandı.",
    desktopImage:
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.48 (1).jpeg",
    mobileImage:
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.48 (1).jpeg",
    images: [
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.48.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.48 (1).jpeg",

      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.49 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.49.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.52 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.52.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.53 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.53.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.54.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.55 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.55.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.56.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.57 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.57.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.58 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.58 (2).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.58 (3).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.58 (4).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.58.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.59 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.59 (2).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.59 (3).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.59 (4).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.59 (5).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.51.59.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.52.00 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-07-20 at 22.52.00.jpeg",
    ],
    alt: "Demeter Serisi ürünü",
  },
  {
    id: "belen-hanim",
    slug: "belen-hanim",
    title: "Belen Hanım Serisi",
    category: "collection",
    description:
      "Türk mitolojisinde Pelen Ana olarak da anılan Belen Hanım, yolların, geçitlerin ve yolculukların koruyucusu olarak anlatılır.\n" +
      "Bu serideki çizgiler, yola çıkmayı simgeliyor.\n" +
      "Bazen daha ilk adımı atmadan vazgeçeriz hayallerimizden. Bazen de cesaret edemediğimiz için, bir yolun bize neler getirebileceğini hiç öğrenemeyiz.\n" +
      'İşte tam o anda fısıldar Belen Hanım: "Cesaretle çık yola."\n' +
      "Belki de en güzel yolculuklar; nereye varacağını bildiklerin değil, ilk adımı cesaretle attıklarındır.",
    desktopImage:
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.57.50 (1).jpeg",
    mobileImage:
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.57.50 (1).jpeg",
    images: [
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.57.50 (3).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.57.50 (1).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.57.50 (2).jpeg",

      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.57.50.jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.06 (1).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.06 (2).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.06.jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.07 (1).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.07 (2).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.07.jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.08 (1).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.08.jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.09 (1).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.09 (2).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.09 (3).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.09 (4).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.09 (5).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.09 (6).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.09.jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.10 (1).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.10 (2).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-07-20 at 22.58.10.jpeg",
    ],
    alt: "Belen Hanım Serisi ürünü",
  },
  {
    id: "cakra",
    slug: "cakra",
    title: "Çakra Serisi",
    category: "collection",
    description:
      "Yüzyıllardır çakralar, bedenimizdeki enerji merkezleri olarak anlatılır. Her biri farklı bir rengi, farklı bir duyguyu ve yaşamın başka bir alanını temsil eder.\n" +
      "Bu seri, bu kadim bilgiden ilham aldı.\n" +
      "Her renk, kendimizle kurduğumuz bağın başka bir yönünü hatırlatıyor. Güvenmeyi, hissetmeyi, üretmeyi, sevmeyi, kendimizi ifade etmeyi ve sezgilerimize güvenmeyi…\n" +
      "Belki de hayat, tam ihtiyacımız olanı bize bazen bir insanla, bazen bir cümleyle, bazen de bir renkle hatırlatıyordur.\n" +
      "Hangi renk sana göz kırpıyorsa, belki de hikâyen tam da oradan başlıyordur.",
    desktopImage:
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.15.jpeg",
    mobileImage:
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.15.jpeg",
    images: [
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.15.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.17.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.19.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.20.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.28 (1).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.28 (2).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.28 (3).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.28 (4).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.28 (5).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.28.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.29 (1).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.29 (2).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.29 (3).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.29 (4).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.29 (5).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.29.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.30 (1).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.30 (2).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.30 (3).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.30 (4).jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.30.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-07-21 at 15.59.31.jpeg",
    ],
    alt: "Çakra Serisi ürünü",
  },
  {
    id: "artemis",
    slug: "artemis",
    title: "Artemis Serisi",
    category: "collection",
    description:
      "Doğaya baktığımızda insanlığı da anlarız aslında. Hayvanlar da bu hikâyenin en eski sembollerinden biri. Cesareti, dönüşümü, yeniden başlamayı, akışa güvenmeyi ve daha nice şeyi hatırlatırlar bize.\n" +
      "Adını doğanın, yaban hayatının ve hayvanların koruyucusu Artemis'ten alan bu seride her hayvan, taşıdığı sembolik anlamdan ve doğadaki kendine özgü hâlinden ilhamla porselene dönüştü.\n" +
      "Belki karşımıza çıktığı anda, tam da o gün duymaya ihtiyacımız olan şeyi sessizce hatırlatsın diye.",
    desktopImage:
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.11.jpeg",
    mobileImage:
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.11.jpeg",
    images: [
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.19 (4).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.11.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.12 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.12 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.12 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.12.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.13 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.13.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.14 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.14 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.14.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.15 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.15.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.16 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.16 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.16 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.16.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.17 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.17 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.17 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.17 (4).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.17 (5).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.17.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.18 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.18 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.18 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.18 (4).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.18 (5).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.18.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.19 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.19 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.19 (3).jpeg",

      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.19.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.20 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.20 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.20 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.20 (4).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.20.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.21 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.21 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.21 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.21 (4).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.21 (5).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-07-24 at 17.34.21.jpeg",
    ],
    alt: "Artemis Serisi ürünü",
  },
];
