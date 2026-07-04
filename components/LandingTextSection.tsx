import type { ReactNode } from "react";

type LandingTextSectionProps = {
  id: string;
  backgroundClassName: string;
  sectionClassName: string;
  headingClassName: string;
  bodyClassName: string;
  title: string;
  paragraphs: string[];
  children?: ReactNode;
};

export default function LandingTextSection({
  id,
  backgroundClassName,
  sectionClassName,
  headingClassName,
  bodyClassName,
  title,
  paragraphs,
  children,
}: LandingTextSectionProps) {
  return (
    <section id={id} className={`${backgroundClassName} ${sectionClassName}`}>
      <div className="mx-auto w-full max-w-4xl px-4">
        <h2 className={headingClassName}>{title}</h2>
        <div className={bodyClassName}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {children}
        </div>
      </div>
    </section>
  );
}
