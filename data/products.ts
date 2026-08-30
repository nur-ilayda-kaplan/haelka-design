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
    titleEn: "Demeter Collection",
    category: "collection",
    description:
      "Yunan mitolojisinde Demeter; toprağın, bereketin ve hasadın tanrıçasıdır.\n" +
      "Bu serideki noktalar, toprağa bırakılan bereket tohumlarını simgeliyor. Her biri bir niyeti, bir hayali, cesaretle atılan küçük bir adımı temsil ediyor.\n" +
      "Toprağa bırakılan her tohum gibi, hayat da bize sabrı öğretir. Her şeyin kendi zamanı vardır. Bazı tohumlar hemen filizlenir, bazıları ise sessizce kök salar. Ama sevgiyle ve özenle beslenen hiçbir emek karşılıksız kalmaz.\n" +
      "Demeter Serisi; hayatınızdaki bereketi fark etmenizi, yeni tohumlar ekmekten vazgeçmemenizi ve belki de uzun zamandır içinizde sessizce büyüyen güzellikleri gün ışığına çıkarmanızı hatırlatmak için tasarlandı.",
    descriptionEn:
      "In Greek mythology, Demeter is the goddess of the earth, abundance, and the harvest.\n" +
      "The dots in this collection symbolize the seeds of abundance planted in the soil — each one an intention, a dream, a small step taken with courage.\n" +
      "Like every seed entrusted to the earth, life teaches us patience too. Everything has its own time. Some seeds sprout right away, others take root quietly, in silence. But no effort nurtured with love and care ever goes unrewarded.\n" +
      "The Demeter Collection is designed to remind you to notice the abundance in your life, to keep planting new seeds, and to bring into the light the beauty that may have been quietly growing within you for a long time.",
    desktopImage:
      "/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.43.jpeg",
    mobileImage:
      "/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.43.jpeg",
    images: [
      "/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.43.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.43 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.43 (2).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.44.jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.44 (1).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.44 (2).jpeg",
      "/images/hero/demeter/WhatsApp Image 2026-08-29 at 09.49.44 (3).jpeg",
    ],
    alt: "Demeter Serisi ürünü",
    altEn: "Demeter Collection product",
  },
  {
    id: "belen-hanim",
    slug: "belen-hanim",
    title: "Belen Hanım Serisi",
    titleEn: "Belen Hanım Collection",
    category: "collection",
    description:
      "Türk mitolojisinde Pelen Ana olarak da anılan Belen Hanım, yolların, geçitlerin ve yolculukların koruyucusu olarak anlatılır.\n" +
      "Bu serideki çizgiler, yola çıkmayı simgeliyor.\n" +
      "Bazen daha ilk adımı atmadan vazgeçeriz hayallerimizden. Bazen de cesaret edemediğimiz için, bir yolun bize neler getirebileceğini hiç öğrenemeyiz.\n" +
      'İşte tam o anda fısıldar Belen Hanım: "Cesaretle çık yola."\n' +
      "Belki de en güzel yolculuklar; nereye varacağını bildiklerin değil, ilk adımı cesaretle attıklarındır.",
    descriptionEn:
      "In Turkish mythology, Belen Hanım — also known as Pelen Ana — is told as the guardian of roads, mountain passes, and journeys.\n" +
      "The lines in this collection symbolize setting out on the road.\n" +
      "Sometimes we give up on our dreams before even taking the first step. Sometimes, because we can't find the courage, we never learn what a road might have brought us.\n" +
      'That is exactly the moment Belen Hanım whispers: "Set out with courage."\n' +
      "Perhaps the most beautiful journeys aren't the ones whose destination you know, but the ones whose first step you dared to take.",
    desktopImage:
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.53.jpeg",
    mobileImage:
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.53.jpeg",
    images: [
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.53.jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.55.jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.55 (1).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.55 (2).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.55 (3).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.55 (4).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.55 (5).jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.56.jpeg",
      "/images/hero/belenhanım/WhatsApp Image 2026-08-29 at 09.48.56 (1).jpeg",
    ],
    alt: "Belen Hanım Serisi ürünü",
    altEn: "Belen Hanım Collection product",
  },
  {
    id: "cakra",
    slug: "cakra",
    title: "Çakra Serisi",
    titleEn: "Chakra Collection",
    category: "collection",
    description:
      "Yüzyıllardır çakralar, bedenimizdeki enerji merkezleri olarak anlatılır. Her biri farklı bir rengi, farklı bir duyguyu ve yaşamın başka bir alanını temsil eder.\n" +
      "Bu seri, bu kadim bilgiden ilham aldı.\n" +
      "Her renk, kendimizle kurduğumuz bağın başka bir yönünü hatırlatıyor. Güvenmeyi, hissetmeyi, üretmeyi, sevmeyi, kendimizi ifade etmeyi ve sezgilerimize güvenmeyi…\n" +
      "Belki de hayat, tam ihtiyacımız olanı bize bazen bir insanla, bazen bir cümleyle, bazen de bir renkle hatırlatıyordur.\n" +
      "Hangi renk sana göz kırpıyorsa, belki de hikâyen tam da oradan başlıyordur.",
    descriptionEn:
      "For centuries, chakras have been described as the energy centers within our bodies. Each one represents a different color, a different emotion, another area of life.\n" +
      "This collection draws its inspiration from that ancient knowledge.\n" +
      "Each color reminds us of another dimension of the bond we hold with ourselves — trusting, feeling, creating, loving, expressing ourselves, and trusting our intuition…\n" +
      "Perhaps life reminds us of exactly what we need, sometimes through a person, sometimes through a sentence, and sometimes through a color.\n" +
      "Whichever color catches your eye, maybe that's exactly where your story begins.",
    desktopImage:
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.15.jpeg",
    mobileImage:
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.15.jpeg",
    images: [
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.15.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.07.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.08.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.09.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.10.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.11.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.12.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.13.jpeg",
      "/images/hero/çakra/WhatsApp Image 2026-08-29 at 09.48.14.jpeg",
    ],
    alt: "Çakra Serisi ürünü",
    altEn: "Chakra Collection product",
  },
  {
    id: "artemis",
    slug: "artemis",
    title: "Artemis Serisi",
    titleEn: "Artemis Collection",
    category: "collection",
    description:
      "Doğaya baktığımızda insanlığı da anlarız aslında. Hayvanlar da bu hikâyenin en eski sembollerinden biri. Cesareti, dönüşümü, yeniden başlamayı, akışa güvenmeyi ve daha nice şeyi hatırlatırlar bize.\n" +
      "Adını doğanın, yaban hayatının ve hayvanların koruyucusu Artemis'ten alan bu seride her hayvan, taşıdığı sembolik anlamdan ve doğadaki kendine özgü hâlinden ilhamla porselene dönüştü.\n" +
      "Belki karşımıza çıktığı anda, tam da o gün duymaya ihtiyacımız olan şeyi sessizce hatırlatsın diye.",
    descriptionEn:
      "When we look at nature, we come to understand humanity too. Animals are among the oldest symbols in this story. They remind us of courage, transformation, starting anew, trusting the flow, and so much more.\n" +
      "Named after Artemis, guardian of nature, wildlife, and animals, in this collection every animal was shaped into porcelain, inspired by the symbolic meaning it carries and its own distinct presence in nature.\n" +
      "Perhaps, the moment it crosses your path, it quietly reminds you of exactly what you needed to hear that day.",
    desktopImage:
      "/images/hero/artemis/WhatsApp Image 2026-08-30 at 09.20.50 (1).jpeg",
    mobileImage:
      "/images/hero/artemis/WhatsApp Image 2026-08-30 at 09.20.50 (1).jpeg",
    images: [
      "/images/hero/artemis/WhatsApp Image 2026-08-30 at 09.20.50 (1).jpeg",

      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.30.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.31.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.31 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.31 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.31 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.31 (4).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.31 (5).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.31 (6).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.31 (7).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.32.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.32 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.32 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.32 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.32 (4).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.32 (5).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.32 (6).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.33.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.33 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.33 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 10.30.33 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 11.48.24.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 11.48.24 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 11.48.24 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 11.48.24 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 11.48.24 (4).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 11.48.24 (5).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 11.48.25.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-29 at 11.48.25 (1).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-30 at 09.20.50.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-30 at 09.20.50 (2).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-30 at 09.20.50 (3).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-30 at 09.20.50 (4).jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-30 at 09.20.51.jpeg",
      "/images/hero/artemis/WhatsApp Image 2026-08-30 at 09.20.51 (1).jpeg",
    ],
    alt: "Artemis Serisi ürünü",
    altEn: "Artemis Collection product",
  },
  {
    id: "gaia",
    slug: "gaia",
    title: "Gaia Serisi",
    titleEn: "Gaia Collection",
    category: "collection",
    description:
      "Doğaya baktığımızda kendimizden bir şeyler buluruz aslında.\n" +
      "Toprağın tonlarında, bir çiçeğin açışında, yaprakların biçiminde, denizin mavisinde… Doğanın renkleri ve şekilleri, yüzyıllardır bize ilham veren en eski hikâyelerden biri.\n" +
      "Adını, Yunan mitolojisinde yeryüzünün ve doğanın kendisi olarak kabul edilen Gaia'dan alan bu seri; doğanın renklerinden, bitkilerinden ve onun içinde karşılaştığımız küçük figürlerden ilhamla porselene dönüştü.\n" +
      "Bazen bir çiçek, bazen bir yaprak, bazen yalnızca bir renk…\n" +
      "Doğadan küçük bir parça, bize ait bir hikâyeye dönüşsün diye.",
    descriptionEn:
      "When we look at nature, we actually find pieces of ourselves in it.\n" +
      "In the tones of the earth, the opening of a flower, the shape of a leaf, the blue of the sea… The colors and forms of nature are among the oldest stories that have inspired us for centuries.\n" +
      "Named after Gaia — who in Greek mythology is regarded as the earth and nature itself — this collection was shaped into porcelain, inspired by nature's colors, its plants, and the small figures we come across within it.\n" +
      "Sometimes a flower, sometimes a leaf, sometimes just a color…\n" +
      "So that a small piece of nature might become a story that belongs to us.",
    desktopImage:
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.54.jpeg",
    mobileImage: "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.54.jpeg",
    images: [
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.54.jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.54 (1).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.54 (2).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.54 (3).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.55.jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.55 (1).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.55 (2).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.55 (3).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.55 (4).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.55 (5).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.55 (6).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.55 (7).jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.56.jpeg",
      "/images/hero/gaia/WhatsApp Image 2026-08-30 at 11.04.56 (1).jpeg",
    ],
    alt: "Gaia Serisi ürünü",
    altEn: "Gaia Collection product",
  },
];
