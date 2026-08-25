// TASLAK METİN — bu içerik bir hukuk danışmanı tarafından incelenip
// onaylanmadan yayına alınmamalıdır.
import { contact } from "@/data/contact";
import type { LegalDocument } from "@/types/legal";

export const gizlilikPolitikasi: { tr: LegalDocument; en: LegalDocument } = {
  tr: {
    title: "Gizlilik Politikası",
    lastUpdatedLabel: "Son güncelleme: 25 Ağustos 2026",
    intro: [
      "Hael'ka olarak, web sitemizi ziyaret eden ve hizmetlerimizden faydalanan herkesin gizliliğine önem veriyoruz. Bu Gizlilik Politikası, kişisel verilerinizin işlenmesine dair genel yaklaşımımızı açıklar. Verilerinizin işlenmesine dair detaylı bilgiye KVKK Aydınlatma Metni'nden ulaşabilirsiniz.",
    ],
    sections: [
      {
        heading: "Topladığımız Bilgiler",
        listItems: [
          "Bülten kayıt formu üzerinden paylaştığınız e-posta adresi",
          "İletişime geçmeniz hâlinde paylaştığınız ad, e-posta ve mesaj içeriği gibi bilgiler",
          "Web sitesi kullanımına ilişkin teknik veriler (IP adresi, tarayıcı türü, ziyaret log kayıtları)",
          "Dil tercihiniz (Türkçe/İngilizce), yalnızca tarayıcınızın yerel depolama alanında saklanır",
        ],
      },
      {
        heading: "Bilgilerin Kullanım Amaçları",
        listItems: [
          "Talep ettiğiniz hizmetlerin (ör. bülten aboneliği) sunulması",
          "İletişim taleplerinizin ve sorularınızın yanıtlanması",
          "Web sitesinin performansının ve güvenliğinin izlenmesi",
          "Yasal yükümlülüklerin yerine getirilmesi",
        ],
      },
      {
        heading: "Bilgi Güvenliği",
        paragraphs: [
          "Kişisel verilerinizin güvenliğini sağlamak için makul teknik ve idari tedbirler alıyoruz. Ancak internet üzerinden yapılan hiçbir veri aktarımının veya elektronik depolamanın %100 güvenli olduğu garanti edilemez.",
        ],
      },
      {
        heading: "Üçüncü Taraf Hizmet Sağlayıcılar",
        paragraphs: [
          "Web sitemizin ve ürün verilerinin barındırılması için Supabase, bülten gönderim süreçleri için ise Brevo hizmetlerinden faydalanıyoruz. Bu hizmet sağlayıcılar, kendi gizlilik politikaları ve güvenlik uygulamaları çerçevesinde veri işlemektedir.",
          "Kişisel verileriniz, yukarıda belirtilenler dışında, yasal zorunluluklar haricinde üçüncü kişilerle paylaşılmaz veya satılmaz.",
        ],
      },
      {
        heading: "Çocukların Gizliliği",
        paragraphs: [
          "Web sitemiz 18 yaşından küçük bireylere yönelik değildir; bu kişilerden bilerek kişisel veri toplamıyoruz.",
        ],
      },
      {
        heading: "Politika Değişiklikleri",
        paragraphs: [
          "Bu Gizlilik Politikası zaman zaman güncellenebilir. Güncel sürüm her zaman bu sayfada yayınlanır; önemli değişiklikler ayrıca duyurulabilir.",
        ],
      },
      {
        heading: "İletişim",
        paragraphs: [
          `Bu politikayla ilgili sorularınız için ${contact.email} adresinden bizimle iletişime geçebilirsiniz.`,
        ],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    lastUpdatedLabel: "Last updated: August 25, 2026",
    intro: [
      "At Hael'ka, we care about the privacy of everyone who visits our website and uses our services. This Privacy Policy explains our general approach to processing your personal data. For details on how your data is processed, please see our KVKK Disclosure Notice.",
    ],
    sections: [
      {
        heading: "Information We Collect",
        listItems: [
          "The email address you share through the newsletter sign-up form",
          "Information such as your name, email, and message content when you contact us",
          "Technical data related to your use of the website (IP address, browser type, visit logs)",
          "Your language preference (Turkish/English), stored only in your browser's local storage",
        ],
      },
      {
        heading: "How We Use This Information",
        listItems: [
          "To provide services you request (e.g. the newsletter)",
          "To respond to your inquiries and requests",
          "To monitor the performance and security of the website",
          "To comply with legal obligations",
        ],
      },
      {
        heading: "Data Security",
        paragraphs: [
          "We take reasonable technical and administrative measures to protect your personal data. However, no method of transmission over the internet or electronic storage can be guaranteed to be 100% secure.",
        ],
      },
      {
        heading: "Third-Party Service Providers",
        paragraphs: [
          "We use Supabase to host our website and product data, and Brevo to deliver our newsletter. These providers process data under their own privacy policies and security practices.",
          "Other than as described above, we do not share or sell your personal data to third parties except where required by law.",
        ],
      },
      {
        heading: "Children's Privacy",
        paragraphs: [
          "Our website is not directed at individuals under 18, and we do not knowingly collect personal data from them.",
        ],
      },
      {
        heading: "Changes to This Policy",
        paragraphs: [
          "This Privacy Policy may be updated from time to time. The current version is always published on this page; significant changes may also be announced separately.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `If you have questions about this policy, you can reach us at ${contact.email}.`,
        ],
      },
    ],
  },
};
