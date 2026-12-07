import Image, { type StaticImageData } from "next/image";

interface Props {
  src: StaticImageData;
  alt: string;
  sizes: string;
  /** Only the first photo below the fold is worth fetching eagerly. */
  priority?: boolean;
  /** Tailwind aspect utility. Sources are 3:2, so anything else crops. */
  ratio?: string;
  className?: string;
}

export default function Photo({
  src,
  alt,
  sizes,
  priority = false,
  ratio = "aspect-[3/2]",
  className = "",
}: Props) {
  return (
    <a
      href={src.src}
      data-view-photo
      data-width={src.width}
      data-height={src.height}
      aria-haspopup="dialog"
      aria-label={`Зголеми фотографија. ${alt}`}
      className={`photo-frame block cursor-zoom-in ${ratio} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        quality={82}
        priority={priority}
        fill
        className="object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute right-2 bottom-2 grid size-7 place-items-center rounded-full bg-navy-deep/85 text-lg leading-none text-white"
      >
        +
      </span>
    </a>
  );
}
