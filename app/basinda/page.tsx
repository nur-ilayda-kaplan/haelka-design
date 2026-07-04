import SiteHeader from "@/components/SiteHeader";
import Content from "@/components/Content";
import { getMdxBySlug, renderMdxContent } from "@/lib/mdx-server";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.basinda.title,
    description: site.seo.basinda.description,
    path: "/basinda",
  }),
};

export default async function Page() {
  const sourceTemplate = getMdxBySlug("basinda");

  if (!sourceTemplate) {
    notFound();
  }

  const source = sourceTemplate.replaceAll(
    "{{PRESS_MILLIYET_URL}}",
    site.media.pressLinks.milliyet,
  );

  const content = await renderMdxContent(source);

  return (
    <>
      <SiteHeader />
      <Content>{content}</Content>
    </>
  );
}
