import Image from "next/image";

type HomeProductCategoryCardProps = {
  title: string;
  imageSrc: string;
};

export default function HomeProductCategoryCard({
  title,
  imageSrc,
}: HomeProductCategoryCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-[rgba(92,76,66,0.12)] bg-[rgba(248,245,238,0.7)] shadow-[0_16px_38px_rgba(92,76,66,0.12)] transition-all duration-300 hover:shadow-[0_22px_46px_rgba(92,76,66,0.16)]">
      <div className="relative aspect-4/5">
        <Image
          src={imageSrc}
          alt={title}
          fill
          loading="lazy"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 92vw, (max-width: 1024px) 46vw, 32vw"
        />
      </div>
      <div className="px-5 py-4">
        <h3 className="text-2xl font-serif text-(--haelka-ink) md:text-[1.9rem]">
          {title}
        </h3>
      </div>
    </article>
  );
}
