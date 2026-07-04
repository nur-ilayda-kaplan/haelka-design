import type { Metadata } from "next";
import { site } from "@/data/site";

type BuildPageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

const seoDefaults = {
  siteUrl: site.seo.global.siteUrl,
  keywords: site.seo.global.keywords,
  openGraphImage: site.seo.global.openGraphImage,
  twitterCard: site.seo.global.twitterCard,
  twitterSite: site.seo.global.twitterSite,
  favicon: site.seo.global.favicon,
  siteName: site.brand.metaName,
} as const;

function buildCanonical(path: string) {
  return `${seoDefaults.siteUrl}${path}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: BuildPageMetadataInput): Metadata {
  const canonical = buildCanonical(path);

  return {
    title,
    description,
    keywords: seoDefaults.keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonical,
      siteName: seoDefaults.siteName,
      images: [
        {
          url: seoDefaults.openGraphImage,
          alt: seoDefaults.siteName,
        },
      ],
    },
    twitter: {
      card: seoDefaults.twitterCard,
      site: seoDefaults.twitterSite,
      title,
      description,
      images: [seoDefaults.openGraphImage],
    },
    icons: {
      icon: seoDefaults.favicon,
    },
  };
}
