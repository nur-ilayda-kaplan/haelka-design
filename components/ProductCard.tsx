import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/urunler/${product.slug}`}
      className="group block focus:outline-none"
    >
      <article className="bg-cream/50 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow focus-within:ring-2 focus-within:ring-warmGray-500">
        <div className="relative aspect-square">
          <Image
            src={product.desktopImage}
            alt={product.alt}
            fill
            loading="lazy"
            className="object-cover object-center"
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 31vw"
          />
        </div>
        <div className="p-4">
          <h3 className="font-serif text-xl text-warmGray-900 group-hover:opacity-90">
            {product.title}
          </h3>
          <p className="mt-2 text-base text-warmGray-700 line-clamp-3 whitespace-pre-line">
            {product.description}
          </p>
        </div>
      </article>
    </Link>
  );
}
