import "./globals.css";
import type { ReactNode } from "react";
import { Dancing_Script, Josefin_Sans, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing-script",
  display: "swap",
});

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-josefin-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.seo.global.siteUrl),
  ...buildPageMetadata({
    title: site.brand.metaName,
    description: site.description.tr,
    path: "/",
  }),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="tr"
      className={`${dancingScript.variable} ${josefinSans.variable} ${playfairDisplay.variable}`}
    >
      <body
        suppressHydrationWarning
        className="site-texture bg-ivory text-warmGray-800 font-sans antialiased"
      >
        <LanguageProvider>
          <Navbar />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
