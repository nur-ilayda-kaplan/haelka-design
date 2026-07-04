import type { ReactNode } from "react";

export default function Content({ children }: { children: ReactNode }) {
  return (
    <article className="prose prose-lg max-w-none mx-auto px-4 py-8">
      {children}
    </article>
  );
}
