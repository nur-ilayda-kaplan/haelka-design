"use client";

import { MDXRemote, type MDXRemoteSerializeResult } from "next-mdx-remote";

export { getMdxBySlug, renderMdxContent } from "@/lib/mdx-server";

export function MDXRender({
  mdxSource,
}: {
  mdxSource: MDXRemoteSerializeResult;
}) {
  return <MDXRemote {...mdxSource} />;
}
