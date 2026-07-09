import Image from "next/image";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  onSelect: (product: Product) => void;
};

export default function ProductCard({ product, onSelect }: ProductCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="group block w-full text-left focus:outline-none"
    >
      <article className="overflow-hidden rounded-2xl border border-[rgba(92,76,66,0.12)] bg-[rgba(248,245,238,0.7)] shadow-[0_16px_38px_rgba(92,76,66,0.12)] transition-all duration-300 group-hover:shadow-[0_22px_46px_rgba(92,76,66,0.16)] group-focus-visible:ring-2 group-focus-visible:ring-(--haelka-peanut)">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.desktopImage}
            alt={product.alt}
            fill
            loading="lazy"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 31vw"
          />
        </div>
        <div className="p-5">
          <h3 className="font-serif text-xl text-(--haelka-ink) group-hover:opacity-90">
            {product.title}
          </h3>
          <p className="mt-2 text-base text-(--haelka-ink-soft) line-clamp-3 whitespace-pre-line">
            {product.description}
          </p>
        </div>
      </article>
    </button>
  );
}
