import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

const MODULES: { href: string; label: string; description: string; active: boolean }[] = [
  {
    href: "/admin/products",
    label: "Ürünler",
    description: "Seri/ürün ekleme, düzenleme, çoklu görsel, durum ve planlama.",
    active: true,
  },
  {
    href: "/admin/activity-log",
    label: "Etkinlik Geçmişi",
    description: "Kim, ne zaman, ne yaptı — kayıt geçmişi.",
    active: false,
  },
  {
    href: "/admin/pages",
    label: "Sayfalar",
    description: "Hakkımda, Marka Hikayesi, İletişim gibi bölümlerin metin/görselleri.",
    active: false,
  },
  {
    href: "/admin/sliders",
    label: "Sliderlar",
    description: "Hero slideshow görselleri ve metinleri.",
    active: false,
  },
  {
    href: "/admin/testimonials",
    label: "Sizden Gelenler",
    description: "Müşteri yorumlarının eklenmesi ve onaylanması.",
    active: false,
  },
  {
    href: "/admin/menus",
    label: "Menüler",
    description: "Header/footer navigasyon linkleri.",
    active: false,
  },
  {
    href: "/admin/seo",
    label: "SEO",
    description: "Sayfa başına meta title/description/OG görseli.",
    active: false,
  },
  {
    href: "/admin/settings",
    label: "Genel Ayarlar",
    description: "Site adı, logo, iletişim ve sosyal medya bilgileri.",
    active: false,
  },
];

export default function AdminDashboardPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-2xl text-(--haelka-ink)">
          Yönetim Paneli
        </h1>
        <form action={logoutAction}>
          <button
            type="submit"
            className="text-sm text-(--haelka-ink-soft) underline"
          >
            Çıkış yap
          </button>
        </form>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {MODULES.map((module) =>
          module.active ? (
            <Link
              key={module.href}
              href={module.href}
              className="rounded-xl border border-[rgba(92,76,66,0.14)] p-4 transition-colors duration-300 hover:bg-[rgba(201,178,162,0.12)]"
            >
              <p className="font-serif text-lg text-(--haelka-ink)">{module.label}</p>
              <p className="mt-1 text-sm text-(--haelka-ink-soft)">{module.description}</p>
            </Link>
          ) : (
            <div
              key={module.href}
              className="rounded-xl border border-dashed border-[rgba(92,76,66,0.18)] p-4 opacity-60"
            >
              <p className="font-serif text-lg text-(--haelka-ink)">{module.label}</p>
              <p className="mt-1 text-sm text-(--haelka-ink-soft)">{module.description}</p>
              <p className="mt-2 text-xs uppercase tracking-wide text-(--haelka-ink-soft)">
                Yakında
              </p>
            </div>
          ),
        )}
      </div>
    </main>
  );
}
