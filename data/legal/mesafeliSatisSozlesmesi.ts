// TASLAK ŞABLON — Hael'ka'nın kendi sitesi üzerinden gerçek bir online
// satış/sepet akışı kurulmadıkça bu metin yayına ALINMAMALIDIR. Köşeli
// parantez içindeki tüm alanlar gerçek satış sürecine göre doldurulmalı ve
// bir hukuk danışmanı tarafından onaylanmalıdır — özellikle "Cayma Hakkı"
// bölümündeki, kişiye/siparişe özel el yapımı ürünlere ilişkin istisna.
import { contact } from "@/data/contact";
import type { LegalDocument } from "@/types/legal";

export const mesafeliSatisSozlesmesi: {
  tr: LegalDocument;
  en: LegalDocument;
} = {
  tr: {
    title: "Mesafeli Satış Sözleşmesi ve Ön Bilgilendirme Formu",
    lastUpdatedLabel: "Son güncelleme: 25 Ağustos 2026",
    notice:
      "Hael'ka'nın kendi web sitesi üzerinden şu anda doğrudan online satış yapılmamaktadır; ürünler bu sitede tanıtım amaçlı listelenmekte olup Hael'ka ürünleri şu an için Etsy üzerinden satın alınabilmektedir. Bu metin, ileride kendi sitesi üzerinden satış başlatılması ihtimaline hazırlanmış bir taslak şablondur ve gerçek satış süreci netleşip bir hukuk danışmanınca onaylanmadan yayına alınmamalıdır.",
    sections: [
      {
        heading: "Taraflar",
        paragraphs: [
          `SATICI: [Ticari unvan] — ${contact.address} — ${contact.email} — [Vergi Dairesi / Vergi Numarası]`,
          "ALICI: Sipariş sırasında bilgileri alınan gerçek/tüzel kişi ([Ad Soyad], [Adres], [E-posta], [Telefon]).",
        ],
      },
      {
        heading: "Sözleşmenin Konusu",
        paragraphs: [
          "İşbu Ön Bilgilendirme Formu ve Mesafeli Satış Sözleşmesi, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği hükümleri uyarınca, Satıcı'ya ait internet sitesi üzerinden elektronik ortamda sipariş verilen ürün(ler)in satışı ve teslimine ilişkin tarafların hak ve yükümlülüklerini düzenler.",
        ],
      },
      {
        heading: "Ürün, Ödeme ve Teslimat Bilgileri",
        listItems: [
          "Ürünün adı, temel özellikleri ve adedi: [sipariş anında ürün sayfasında/sepette listelenir]",
          "Satış bedeli (vergiler dâhil): [sipariş anında listelenir]",
          "Ödeme şekli: [belirlenecek — kredi kartı, havale/EFT vb.]",
          "Teslimat şekli ve adresi: [belirlenecek — kargo firması ve tahmini teslim süresi]",
          "Varsa teslimat/kargo masrafı ve bunu kimin karşılayacağı: [belirlenecek]",
        ],
      },
      {
        heading: "Cayma Hakkı",
        paragraphs: [
          "Alıcı; ürünün kendisine veya gösterdiği adresteki kişi/kuruluşa tesliminden itibaren 14 (on dört) gün içinde, herhangi bir gerekçe göstermeksizin ve cezai şart ödemeksizin sözleşmeden cayma hakkına sahiptir.",
          "Ancak Hael'ka ürünlerinin önemli bir kısmı elde üretilen, siparişe/kişiye özel karakter taşıyan tek parçalar olabileceğinden, Mesafeli Sözleşmeler Yönetmeliği m.15/1-(a) kapsamındaki \"tüketicinin istekleri veya kişisel ihtiyaçları doğrultusunda hazırlanan mallara\" ilişkin cayma hakkı istisnasının hangi ürünler için uygulanacağı, ürün bazında ve bir hukuk danışmanı görüşüyle netleştirilmelidir.",
          "Cayma hakkının kullanılabildiği ürünlerde iade süreci: [iade adresi, kargo ücretinin kime ait olduğu ve iade bedelinin ne zaman/nasıl ödeneceği belirlenecek].",
        ],
      },
      {
        heading: "Temerrüt ve Hukuki Sonuçları",
        paragraphs: [
          "Alıcının ödeme aracının yetkisiz kişilerce hukuka aykırı kullanılması nedeniyle temerrüde düşülmesi hâlinde, ilgili mevzuat çerçevesinde işlem yapılır. [Bu bölüm, gerçek ödeme altyapısı belirlendiğinde bir hukuk danışmanıyla birlikte tamamlanmalıdır.]",
        ],
      },
      {
        heading: "Yetkili Mahkeme",
        paragraphs: [
          "İşbu sözleşmeden doğan uyuşmazlıklarda, ilgili yıl için Ticaret Bakanlığı'nca ilan edilen parasal sınırlar dâhilinde Alıcı'nın veya Satıcı'nın yerleşim yerindeki Tüketici Hakem Heyetleri, bu sınırı aşan uyuşmazlıklarda ise Tüketici Mahkemeleri yetkilidir.",
        ],
      },
      {
        heading: "Yürürlük",
        paragraphs: [
          "İşbu Ön Bilgilendirme Formu ve Mesafeli Satış Sözleşmesi, Alıcı tarafından elektronik ortamda onaylandığı anda yürürlüğe girer ve tarafları bağlar.",
        ],
      },
    ],
  },
  en: {
    title: "Distance Sales Agreement & Pre-Information Form",
    lastUpdatedLabel: "Last updated: August 25, 2026",
    notice:
      "Hael'ka's own website does not currently support direct online purchases; products are listed here for presentation only, and Hael'ka pieces can currently be purchased through Etsy. This text is a draft template prepared in case direct sales are introduced through this website in the future, and must not be published until the actual sales process is finalized and reviewed by legal counsel.",
    sections: [
      {
        heading: "Parties",
        paragraphs: [
          `SELLER: [Registered business name] — ${contact.address} — ${contact.email} — [Tax office / tax number]`,
          "BUYER: The individual or entity whose details are collected at checkout ([Full name], [Address], [Email], [Phone]).",
        ],
      },
      {
        heading: "Subject of the Agreement",
        paragraphs: [
          "This Pre-Information Form and Distance Sales Agreement, prepared under Turkish Law No. 6502 on the Protection of Consumers and the Distance Contracts Regulation, governs the rights and obligations of the parties regarding the sale and delivery of product(s) ordered electronically through the Seller's website.",
        ],
      },
      {
        heading: "Product, Payment, and Delivery Information",
        listItems: [
          "Product name, key characteristics, and quantity: [listed on the product page/cart at checkout]",
          "Sale price (taxes included): [listed at checkout]",
          "Payment method: [to be defined — credit card, bank transfer, etc.]",
          "Delivery method and address: [to be defined — courier and estimated delivery time]",
          "Delivery/shipping cost and who bears it, if any: [to be defined]",
        ],
      },
      {
        heading: "Right of Withdrawal",
        paragraphs: [
          "The Buyer has the right to withdraw from the contract within 14 days of delivery, without giving any reason and without paying any penalty.",
          "However, as a significant part of Hael'ka's pieces may be handmade, one-of-a-kind items made to order, whether the exemption under Art. 15/1(a) of the Distance Contracts Regulation for \"goods prepared according to the consumer's requests or personal needs\" applies must be clarified on a product-by-product basis, with legal counsel.",
          "Return process for products where withdrawal applies: [return address, who bears the shipping cost, and when/how the refund is issued — to be defined].",
        ],
      },
      {
        heading: "Default and Its Legal Consequences",
        paragraphs: [
          "If the Buyer defaults due to unauthorized, unlawful use of their payment method, action will be taken in accordance with applicable law. [This section must be completed with legal counsel once the actual payment infrastructure is chosen.]",
        ],
      },
      {
        heading: "Competent Court",
        paragraphs: [
          "Disputes arising from this agreement are subject to the Consumer Arbitration Committees of the Buyer's or Seller's place of residence, within the monetary limits announced annually by the Ministry of Trade, and to the Consumer Courts for disputes exceeding that limit.",
        ],
      },
      {
        heading: "Effective Date",
        paragraphs: [
          "This Pre-Information Form and Distance Sales Agreement takes effect and binds the parties once approved electronically by the Buyer.",
        ],
      },
    ],
  },
};
