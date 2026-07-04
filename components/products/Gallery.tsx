import Image from "next/image";

type GalleryImage = {
  src: string;
  alt: string;
};

type GalleryProps = {
  images: GalleryImage[];
  className?: string;
};

export default function Gallery({ images, className = "" }: GalleryProps) {
  return (
    <div className={className}>
      {images.map((image) => (
        <div
          key={image.src}
          className="relative aspect-square overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading="lazy"
            className="object-cover object-center"
            sizes="(max-width: 768px) 92vw, (max-width: 1280px) 44vw, 560px"
          />
        </div>
      ))}
    </div>
  );
}
