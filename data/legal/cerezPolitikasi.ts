// TASLAK METİN — bu içerik bir hukuk danışmanı tarafından incelenip
// onaylanmadan yayına alınmamalıdır. Sitede kullanılan çerez/teknoloji
// envanteri değişirse (ör. analiz veya reklam çerezi eklenirse) bu metin
// ve gerekli onay mekanizmaları (çerez izin bandı vb.) güncellenmelidir.
import { contact } from "@/data/contact";
import type { LegalDocument } from "@/types/legal";

export const cerezPolitikasi: { tr: LegalDocument; en: LegalDocument } = {
  tr: {
    title: "Çerez Politikası",
    lastUpdatedLabel: "Son güncelleme: 25 Ağustos 2026",
    intro: [
      "Bu politika, Hael'ka web sitesinde kullanılan çerezler ve benzer teknolojiler (yerel depolama gibi) hakkında sizi bilgilendirmek amacıyla hazırlanmıştır.",
    ],
    sections: [
      {
        heading: "Çerez Nedir?",
        paragraphs: [
          "Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınıza kaydedilen küçük metin dosyalarıdır; sitenin belirli süre boyunca sizi hatırlamasını sağlar.",
        ],
      },
      {
        heading: "Sitemizde Kullanılan Çerez ve Benzer Teknolojiler",
        listItems: [
          "Zorunlu oturum çerezi: yalnızca site yönetim paneline (/admin) giriş yapan yetkili kullanıcının oturumunu güvenli şekilde sürdürmek için kullanılır. Bu çerez sıradan ziyaretçilerin tarayıcısında oluşturulmaz.",
          "Dil tercihi (yerel depolama): Türkçe/İngilizce tercihinizi hatırlamak için tarayıcınızın yerel depolama (localStorage) alanı kullanılır; bu bilgi yalnızca cihazınızda tutulur ve sunucularımıza gönderilmez.",
        ],
      },
      {
        heading: "Kullanılmayan Çerez Türleri",
        paragraphs: [
          "Sitemizde şu anda reklam, hedefleme veya üçüncü taraf analiz amaçlı çerezler kullanılmamaktadır. Bu tür çerezler ileride kullanılmaya başlanırsa bu politika güncellenecek ve gerekli çerez onay mekanizmaları eklenecektir.",
        ],
      },
      {
        heading: "Çerezleri Nasıl Yönetebilirsiniz?",
        paragraphs: [
          "Tarayıcı ayarlarınız üzerinden çerezleri görüntüleyebilir, silebilir veya engelleyebilirsiniz. Sitemizde yalnızca yönetici girişine özgü zorunlu bir oturum çerezi bulunduğundan, bu çerezleri engellemeniz sıradan bir ziyaretçi olarak site deneyiminizi etkilemez.",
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
    title: "Cookie Policy",
    lastUpdatedLabel: "Last updated: August 25, 2026",
    intro: [
      "This policy explains the cookies and similar technologies (such as local storage) used on the Hael'ka website.",
    ],
    sections: [
      {
        heading: "What Is a Cookie?",
        paragraphs: [
          "Cookies are small text files stored in your browser when you visit a website, allowing it to remember you for a period of time.",
        ],
      },
      {
        heading: "Cookies and Similar Technologies We Use",
        listItems: [
          "Essential session cookie: used only to securely maintain the session of an authorized user logged into the admin panel (/admin). This cookie is not set in an ordinary visitor's browser.",
          "Language preference (local storage): your browser's local storage is used to remember your Turkish/English preference; this information stays on your device and is never sent to our servers.",
        ],
      },
      {
        heading: "Cookie Types We Do Not Use",
        paragraphs: [
          "We do not currently use advertising, targeting, or third-party analytics cookies. If such cookies are introduced in the future, this policy will be updated and the necessary cookie consent mechanisms will be added.",
        ],
      },
      {
        heading: "Managing Cookies",
        paragraphs: [
          "You can view, delete, or block cookies through your browser settings. Since our site only sets an essential session cookie specific to admin login, blocking cookies will not affect your experience as a regular visitor.",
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
