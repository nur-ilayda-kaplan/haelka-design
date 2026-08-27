import type { Testimonial } from "@/types/testimonial";

// Müşteri yorumları burada tutulur. Yeni bir yorum eklemek için diziye yeni
// bir obje ekle, kaldırmak için ilgili objeyi sil — başka hiçbir dosyayı
// değiştirmen gerekmez. Dizi boşken "Sizden Gelenler" bölümü, ilgili
// component'teki empty-state mesajını gösterir.
//
// - name: müşterinin adı, sadece ilk ismi ya da baş harfi (gizlilik tercihine göre)
// - date: isteğe bağlı, yorumun bırakıldığı tarih (ör. "Mayıs 2026")
// - rating: isteğe bağlı, 1-5 arası bir tam sayı
// - productName: isteğe bağlı, yorumun hangi seri için yapıldığı
export const testimonials: Testimonial[] = [];
