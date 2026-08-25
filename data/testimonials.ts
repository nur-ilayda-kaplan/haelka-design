import type { Testimonial } from "@/types/testimonial";

// Müşteri yorumları burada tutulur. Yeni bir yorum eklemek için diziye yeni
// bir obje ekle, kaldırmak için ilgili objeyi sil — başka hiçbir dosyayı
// değiştirmen gerekmez.
//
// - name: müşterinin adı, sadece ilk ismi ya da baş harfi (gizlilik tercihine göre)
// - rating: isteğe bağlı, 1-5 arası bir tam sayı
// - productName: isteğe bağlı, yorumun hangi seri için yapıldığı
export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Elif Y.",
    rating: 5,
    productName: "Demeter Serisi",
    text: "Elime aldığım en özel parçalardan biri. Fotoğraflarda gördüğümden çok daha etkileyici, her detayında emek hissediliyor.",
  },
  {
    id: "2",
    name: "Merve K.",
    rating: 5,
    productName: "Belen Hanım Serisi",
    text: "Hem hediye hem kendime aldım, ikisi de büyük beğeni topladı. Kargo ve paketleme de gayet özenliydi.",
  },
  {
    id: "3",
    name: "Aylin T.",
    rating: 4,
    productName: "Çakra Serisi",
    text: "Rengi ve dokusu tam anlattığı gibi; evimin en sevdiğim köşesinde duruyor. Bir dahaki koleksiyonu sabırsızlıkla bekliyorum.",
  },
  {
    id: "4",
    name: "S.D.",
    rating: 5,
    productName: "Artemis Serisi",
    text: "Sipariş sürecinden teslimata kadar her adımda ilgiliydiler. Ürünün arkasındaki hikayeyi bilmek parçayı daha da değerli kılıyor.",
  },
  {
    id: "5",
    name: "Buse A.",
    rating: 5,
    text: "Hael'ka'yı bir arkadaş önerisiyle keşfettim, şimdi ben de herkese öneriyorum. El işçiliği gerçekten fark yaratıyor.",
  },
];
