import type { Messages } from "./types";
import { site } from "@/data/site";

export const tr: Messages = {
  header: {
    logoAlt: `${site.brand.name} logo`,
    navigationLabel: "Ana navigasyon",
    openMenu: "Menüyü aç",
    closeMenu: "Menüyü kapat",
    menuSrOnly: "Ana menü",
    languageLabel: "Dil seçimi",
    nav: {
      ...site.navigation.labels.tr,
    },
    instagram: {
      buttonAriaLabel: "Instagram",
      menuAriaLabel: "Instagram hesapları",
      menuTitle: "Instagram Hesaplarımız",
      accounts: site.social.instagramAccounts.map((account) => ({
        title: account.title,
        description: account.descriptionTr,
        url: account.url,
      })),
    },
  },
  languageSwitcher: {
    tr: "TR",
    en: "EN",
  },
  hero: {
    slogan: site.brand.slogan.tr,
    imageAlt: `${site.brand.name} ana sayfa görseli`,
    slideAriaLabel: "{index}. fotoğrafa geç",
    title: "Her porselen bir hikaye taşır.",
    bodyLines: [
      "Seni hatırlatır, sana eşlik eder.",
      "Kendinle yeniden buluşmana vesile olur.",
    ],
    ctaLabel: site.ui.heroCta.tr,
  },
  home: {
    hakkimda: {
      title: "Hakkımda",
      paragraphs: [
        "Ben Hande",
        "\"Başka bir yol mümkün olmalı.\" diyen bir sesin peşinden, avukatlıktan porselene uzanan bir hikâyenin anlatıcısıyım.",
        "Porselen çamuruyla tanışmam, zamanla güçlü bir tutkuya dönüştü. Ürettikçe yalnızca yeni bir malzemeyi değil, kendimi ifade etmenin bambaşka bir yolunu da keşfettim.",
        "İstanbul ve Antalya arasında, iki şehrin de bana kattıklarıyla üretmeye devam ediyorum. İstanbul'un hareketi, kültürü ve ilham veren çeşitliliğiyle; Antalya'nın doğası, ışığı ve sakinliği çalışmalarımın farklı katmanlarında kendine yer buluyor.",
        "Bugün Antalya Konyaaltı'ndaki atölyemde her parçayı tek tek elde üretiyorum. Bazen bir sembolden, bazen bir cümleden, bazen doğadan ya da hayatın içindeki küçük bir karşılaşmadan ilham alıyorum.",
        "Benim için porselen yalnızca kullanılan bir obje değil; hayatımıza eşlik eden, anıları saklayan ve bazen bize unuttuğumuz bir şeyi yeniden hatırlatan sessiz bir anlatıcı.",
      ],
      imageAlt: `${site.person.founderFirstName} atölyesinde`,
    },
    markaHikayesi: {
      title: "Marka Hikâyesi",
      paragraphs: [
        `${site.brand.name}, “cömert ruh” anlamına gelir; bizi kendimize hatırlatır.`,
        "Her şeyin hızlandığı, anların hızla tüketildiği, kusursuz formların öne çıkarıldığı bir dünyada kusurlu mükemmelliği ilke edinir.",
        "Her parça elde üretilir ve her biri kendine özgüdür. Taşıdığı izler, karakterini oluşturur; hikâyesiyle sahibini bulur.",
        `${site.brand.name}, hayatın içinden geçen anlara sessizce eşlik eder.`,
        "Her parça, kendine ait küçük notlarla size ulaşır; sizi size yansıtır.",
      ],
    },
    urunler: {
      title: "Ürünler",
      paragraphs: ["El yapımı limoges porselen ve stoneware parçalarımız."],
    },
    sizdenGelenler: {
      title: "Sizden Gelenler",
      paragraphs: [
        "Ürünlerimizle buluşan değerli müşterilerimizin bizimle paylaştığı satırlar.",
      ],
      ratingAriaLabelTemplate: "5 üzerinden {rating} yıldız",
      emptyStateTitle: "Yakında Burada",
      emptyStateMessage:
        "Şimdilik burası sessiz, ama yakında sizin hikayelerinizle dolacak. İlk yorumu bırakan siz olabilirsiniz.",
    },
    basinda: {
      title: "Basında",
      intro: `${site.brand.name}'nın tasarım yolculuğunu anlatan seçili röportajlar ve yayınlar.`,
      cards: [
        {
          publicationLabel: "Yayın",
          publication: "MAG Dergi",
          title: `Çatlaklardan Sızan Işık – ${site.brand.name} Design`,
          description: `${site.brand.name} Design'ın kuruluş hikâyesini, tasarım anlayışını ve markanın ilham kaynaklarını anlatan MAG Dergi röportajı.`,
          url: site.media.pressLinks.mag,
          date: "11 Mayıs 2026",
          cta: "Röportajı Oku",
        },
        {
          publicationLabel: "Yayın",
          publication: "Milliyet Pembenar",
          title:
            "Çamurla tanıştı, avukatlığı bıraktı: 40'tan sonra kariyer değiştirdi",
          description: `${site.brand.name} kurucusu ${site.person.founderFullName}'ın avukatlıktan porselen tasarımına uzanan dönüşüm hikâyesini anlatan Milliyet röportajı.`,
          url: site.media.pressLinks.milliyet,
          cta: "Röportajı Oku",
        },
      ],
    },
    iletisim: {
      title: "İletişim",
      address: site.contact.address,
    },
    newsletter: {
      title: "Neden Sır Postası?",
      paragraphs: [
        "Çamurun ateşle dönüşürken onu koruyan, renklendiren ve parıldamasını sağlayan sır, gerçekten de küçük bir sır taşır içinde.",
        "Şişede durduğu gibi durmaz. Isıyla buluşur, değişir, derinleşir; bazen beklediğinden bambaşka bir renkle çıkar karşına. Bu yüzden her fırın açılışı, yeni bir dünyanın kapısını aralamak gibidir.",
        "Belki de en sevdiğim yanı bu: Dönüşümün sonucunu tam olarak bilememek ama yine de sürece güvenmek.",
        "Şimdi Sır için haber uçurma zamanı.",
        `Sır Postası, yalnızca yeni ${site.brand.name} hikâyelerini değil; ayda bir, sizi size hatırlatacak küçük mektupları da getirecek.`,
        "Belki bir cümle. Belki bir hikâye. Belki tam zamanında karşınıza çıkan küçücük bir hatırlatma.",
        `Sen de aramıza katılmak, yeni serilerden ve ${site.brand.name} buluşmalarından ilk sen haberdar olmak istersen aşağıdaki kutucuğa e-posta adresini bırak. Ayda bir, sana seni hatırlatacak Sır Postası sana da ulaşsın.`,
      ],
      emailLabel: "E-posta adresi",
      emailPlaceholder: "ornek@eposta.com",
      emailSuggestionTemplate: "Bunu mu demek istediniz: {suggestion}?",
      emailSuggestionApplyLabel: "Bunu kullan",
      emailSuggestionDismissAriaLabel: "Öneriyi kapat",
      consentTextBeforeLink: "",
      consentLinkText: "KVKK Aydınlatma Metni'ni",
      consentTextAfterLink:
        " okudum, e-posta adresimin bülten göndermek amacıyla işlenmesini kabul ediyorum.",
      submitLabel: "Katıl",
      submitPendingLabel: "Gönderiliyor…",
      successMessage: "Teşekkürler, bültenimize katıldınız.",
      invalidEmailError: "Lütfen geçerli bir email adresi girin.",
      consentRequiredError: "Devam etmek için onay kutusunu işaretlemelisiniz.",
      rateLimitedError:
        "Çok fazla deneme yaptınız, lütfen bir dakika sonra tekrar deneyin.",
      genericError: "Bir şeyler ters gitti, lütfen daha sonra tekrar deneyin.",
    },
  },
  backToTop: {
    ariaLabel: "Yukarı çık",
  },
  productModal: {
    closeAriaLabel: "Kapat",
  },
  footer: {
    copyrightText: site.brand.name,
    legalLinksLabel: "Yasal bağlantılar",
    legalLinks: {
      kvkk: "KVKK Aydınlatma Metni",
      privacy: "Gizlilik Politikası",
      cookies: "Çerez Politikası",
      distanceSales: "Mesafeli Satış Sözleşmesi",
    },
  },
  legalPage: {
    backToHome: "Anasayfaya dön",
  },
};
