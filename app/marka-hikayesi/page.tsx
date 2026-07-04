import SiteHeader from "@/components/SiteHeader";
import Content from "@/components/Content";
import { getMdxBySlug, renderMdxContent } from "@/lib/mdx-server";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.markaHikayesi.title,
    description: site.seo.markaHikayesi.description,
    path: "/marka-hikayesi",
  }),
};

export default async function Page() {
  const sourceTemplate = getMdxBySlug("marka-hikayesi");

  if (!sourceTemplate) {
    notFound();
  }

  const source = sourceTemplate.replaceAll(
    "{{BRAND_META_NAME}}",
    site.brand.metaName,
  );

  const content = await renderMdxContent(source);

  return (
    <>
      <SiteHeader />
      <Content>{content}</Content>
    </>
  );
}
