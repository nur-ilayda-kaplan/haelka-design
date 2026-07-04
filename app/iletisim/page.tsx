import SiteHeader from "@/components/SiteHeader";
import Content from "@/components/Content";
import { getMdxBySlug, renderMdxContent } from "@/lib/mdx-server";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.iletisim.title,
    description: site.seo.iletisim.description,
    path: "/iletisim",
  }),
};

export default async function Page() {
  const sourceTemplate = getMdxBySlug("iletisim");

  if (!sourceTemplate) {
    notFound();
  }

  const source = sourceTemplate
    .replaceAll("{{CONTACT_EMAIL}}", site.contact.email)
    .replaceAll("{{INSTAGRAM_HANDLE}}", site.contact.instagramHandle);

  const content = await renderMdxContent(source);

  return (
    <>
      <SiteHeader />
      <Content>{content}</Content>
    </>
  );
}
