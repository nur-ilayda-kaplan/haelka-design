import SiteHeader from "@/components/SiteHeader";
import Content from "@/components/Content";
import { getMdxBySlug, renderMdxContent } from "@/lib/mdx-server";
import { notFound } from "next/navigation";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = {
  ...buildPageMetadata({
    title: site.seo.hakkimda.title,
    description: site.seo.hakkimda.description,
    path: "/hakkimda",
  }),
};

export default async function Page() {
  const sourceTemplate = getMdxBySlug("hakkimda");

  if (!sourceTemplate) {
    notFound();
  }

  const source = sourceTemplate
    .replaceAll("{{FOUNDER_FIRST_NAME}}", site.person.founderFirstName)
    .replaceAll("{{CITY_PAIR_TR}}", site.person.cityPair.tr)
    .replaceAll("{{STUDIO_LOCATION_TR}}", site.person.studioLocation.tr);

  const content = await renderMdxContent(source);

  return (
    <>
      <SiteHeader />
      <Content>{content}</Content>
    </>
  );
}
