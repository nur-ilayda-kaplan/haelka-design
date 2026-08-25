// TASLAK METİN — bu içerik bir hukuk danışmanı tarafından incelenip
// onaylanmadan yayına alınmamalıdır. Köşeli parantez içindeki alanlar
// (ör. [Ticari unvan]) gerçek işletme bilgileriyle doldurulmalıdır.
import { contact } from "@/data/contact";
import type { LegalDocument } from "@/types/legal";

export const kvkkAydinlatmaMetni: { tr: LegalDocument; en: LegalDocument } = {
  tr: {
    title: "KVKK Aydınlatma Metni",
    lastUpdatedLabel: "Son güncelleme: 25 Ağustos 2026",
    intro: [
      "6698 sayılı Kişisel Verilerin Korunması Kanunu (\"KVKK\") uyarınca, veri sorumlusu sıfatıyla Hael'ka olarak kişisel verilerinizin işlenmesine ilişkin sizi bilgilendirmek isteriz.",
    ],
    sections: [
      {
        heading: "Veri Sorumlusu",
        paragraphs: [
          "Kişisel verileriniz, veri sorumlusu sıfatıyla Hael'ka (Hande Kaplan) tarafından aşağıda açıklanan kapsamda işlenmektedir.",
          `İletişim: ${contact.email}, ${contact.address}. [Ticari unvan ve varsa vergi dairesi/numarası bilgisi eklenecektir.]`,
        ],
      },
      {
        heading: "İşlenen Kişisel Veri Kategorileri",
        listItems: [
          "Kimlik bilgileri: ad, soyad (bülten kaydı, iletişim talepleri veya sipariş süreçlerinde paylaşmanız hâlinde)",
          "İletişim bilgileri: e-posta adresi, paylaşmanız hâlinde telefon numarası",
          "İşlem güvenliği bilgileri: IP adresi, tarayıcı bilgisi gibi teknik log verileri",
          "Pazarlama bilgileri: bülten aboneliği tercihiniz",
        ],
      },
      {
        heading: "Kişisel Verilerin İşlenme Amaçları",
        listItems: [
          "Bülten aboneliğinizin oluşturulması ve tarafınıza elektronik ileti gönderilmesi",
          "İletişim talepleriniz ve sorularınızın yanıtlanması",
          "Hael'ka'nın kendi web sitesi üzerinden satış yapması hâlinde sipariş süreçlerinin yürütülmesi",
          "Yasal yükümlülüklerin yerine getirilmesi",
          "Web sitesinin güvenliğinin sağlanması ve kötüye kullanımın önlenmesi",
        ],
      },
      {
        heading: "Kişisel Verilerin Toplanma Yöntemi ve Hukuki Sebebi",
        paragraphs: [
          "Kişisel verileriniz, web sitemizdeki formları doldurmanız (örneğin bülten kayıt formu) yoluyla elektronik ortamda toplanmaktadır.",
          "Kişisel verileriniz; bülten aboneliği gibi pazarlama amaçlı işlemler için KVKK m.5'te yer alan \"açık rızanın bulunması\" hukuki sebebine; web sitesi güvenliği gibi işlemler için ise \"ilgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla veri sorumlusunun meşru menfaati\" hukuki sebebine dayanılarak işlenmektedir.",
        ],
      },
      {
        heading: "Kişisel Verilerin Aktarılması",
        paragraphs: [
          "Bülten gönderim süreçlerinde e-posta adresiniz, hizmet aldığımız e-posta pazarlama platformu Brevo ile paylaşılmaktadır.",
          "Web sitemizin ve ürün verilerinin barındırılması için Supabase altyapısı kullanılmaktadır.",
          "Anılan hizmet sağlayıcılar yurt dışında sunucu bulundurabildiğinden, kişisel verileriniz KVKK m.9 kapsamında yurt dışına aktarılabilmektedir; bu aktarım ilgili hizmet sağlayıcıların sunduğu güvenlik önlemleri çerçevesinde gerçekleştirilir.",
          "Kişisel verileriniz, yasal yükümlülüklerimiz kapsamında yetkili kamu kurum ve kuruluşlarıyla paylaşılabilir.",
        ],
      },
      {
        heading: "Kişisel Verilerin Saklama Süresi",
        paragraphs: [
          "Kişisel verileriniz, işlenme amacının gerektirdiği süre boyunca ve ilgili mevzuatta öngörülen zamanaşımı süreleri saklı kalmak kaydıyla saklanır.",
          "Bülten aboneliğine ilişkin e-posta adresiniz, abonelikten çıkma talebinde bulunmanıza veya rızanızı geri çekmenize kadar saklanır.",
        ],
      },
      {
        heading: "Kişisel Veri Sahibinin Hakları",
        paragraphs: ["KVKK m.11 uyarınca aşağıdaki haklara sahipsiniz:"],
        listItems: [
          "Kişisel verilerinizin işlenip işlenmediğini öğrenme",
          "Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme",
          "Kişisel verilerinizin işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
          "Yurt içinde veya yurt dışında kişisel verilerinizin aktarıldığı üçüncü kişileri bilme",
          "Kişisel verilerinizin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme",
          "İlgili mevzuatta öngörülen şartlar çerçevesinde kişisel verilerinizin silinmesini veya yok edilmesini isteme",
          "Düzeltme, silme ve yok etme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme",
          "İşlenen verilerin münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme",
          "Kişisel verilerinizin kanuna aykırı işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme",
        ],
      },
      {
        heading: "Başvuru Yöntemi",
        paragraphs: [
          `Yukarıdaki haklarınıza ilişkin taleplerinizi ${contact.email} adresine e-posta göndererek Hael'ka'ya iletebilirsiniz. [Yazılı başvuru için posta adresi eklenecektir.]`,
          "Talebiniz, niteliğine göre en kısa sürede ve en geç 30 (otuz) gün içinde ücretsiz olarak sonuçlandırılır.",
        ],
      },
    ],
  },
  en: {
    title: "KVKK Disclosure Notice",
    lastUpdatedLabel: "Last updated: August 25, 2026",
    intro: [
      "Under Turkish Law No. 6698 on the Protection of Personal Data (\"KVKK\"), Hael'ka, acting as data controller, would like to inform you about the processing of your personal data.",
    ],
    sections: [
      {
        heading: "Data Controller",
        paragraphs: [
          "Your personal data is processed by Hael'ka (Hande Kaplan) as the data controller, within the scope described below.",
          `Contact: ${contact.email}, ${contact.address}. [Registered business name and tax office/number to be added.]`,
        ],
      },
      {
        heading: "Categories of Personal Data Processed",
        listItems: [
          "Identity data: first and last name (where shared through newsletter sign-up, contact requests, or orders)",
          "Contact data: email address, and phone number if shared",
          "Transaction security data: technical log data such as IP address and browser information",
          "Marketing data: your newsletter subscription preference",
        ],
      },
      {
        heading: "Purposes of Processing",
        listItems: [
          "Creating your newsletter subscription and sending you electronic messages",
          "Responding to your contact requests and questions",
          "Fulfilling orders, should Hael'ka begin selling directly through its own website",
          "Complying with legal obligations",
          "Maintaining the security of the website and preventing misuse",
        ],
      },
      {
        heading: "Collection Method and Legal Basis",
        paragraphs: [
          "Your personal data is collected electronically through forms on our website (for example, the newsletter sign-up form).",
          "For marketing activities such as the newsletter, your data is processed based on your explicit consent (KVKK Art. 5); for activities such as website security, it is processed on the basis of our legitimate interest, provided this does not harm your fundamental rights and freedoms.",
        ],
      },
      {
        heading: "Transfer of Personal Data",
        paragraphs: [
          "For newsletter delivery, your email address is shared with our email marketing provider, Brevo.",
          "Our website and product data are hosted using the Supabase infrastructure.",
          "As these providers may host servers abroad, your personal data may be transferred outside Turkey under KVKK Art. 9; such transfers rely on the security measures offered by the relevant providers.",
          "Your personal data may be shared with competent public authorities where required by law.",
        ],
      },
      {
        heading: "Retention Period",
        paragraphs: [
          "Your personal data is retained for as long as required by the purpose of processing, subject to statutory limitation periods.",
          "The email address linked to your newsletter subscription is retained until you unsubscribe or withdraw your consent.",
        ],
      },
      {
        heading: "Your Rights as a Data Subject",
        paragraphs: ["Under KVKK Art. 11, you have the right to:"],
        listItems: [
          "Learn whether your personal data is being processed",
          "Request information if it has been processed",
          "Learn the purpose of processing and whether it is used in accordance with that purpose",
          "Know the third parties, domestic or foreign, to whom your data is transferred",
          "Request correction of incomplete or inaccurate data",
          "Request deletion or destruction of your data within the conditions set by applicable law",
          "Request that correction or deletion be notified to third parties to whom your data was transferred",
          "Object to a result that is to your detriment arising from analysis of your data exclusively through automated systems",
          "Request compensation for damages arising from unlawful processing of your data",
        ],
      },
      {
        heading: "How to Apply",
        paragraphs: [
          `You may submit requests regarding the rights above to Hael'ka by emailing ${contact.email}. [A postal address for written applications will be added.]`,
          "Your request will be resolved free of charge as soon as possible, and within 30 days at the latest.",
        ],
      },
    ],
  },
};
