import fs from "fs";
import path from "path";
import { MDXRemote } from "next-mdx-remote/rsc";
import { createElement, type ReactNode } from "react";

/**
 * Reads an MDX file from /content directory
 */
export function getMdxBySlug(slug: string): string | null {
  try {
    const filePath = path.join(process.cwd(), "content", `${slug}.mdx`);
    const source = fs.readFileSync(filePath, "utf-8");
    return source;
  } catch (error) {
    console.error(`MDX file not found for slug: ${slug}`, error);
    return null;
  }
}

/**
 * Renders MDX content as JSX (server-side)
 */
export async function renderMdxContent(source: string): Promise<ReactNode> {
  if (!source) {
    return createElement("div", null, "İçerik bulunamadı.");
  }

  try {
    return createElement(MDXRemote, { source });
  } catch (error) {
    console.error("MDX rendering error:", error);
    return createElement("div", null, "İçerik yüklenirken hata oluştu.");
  }
}
