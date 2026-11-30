import Image, { type StaticImageData } from "next/image";

type ProductScreenProps = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  preload?: boolean;
  caption?: string;
  className?: string;
};

export function ProductScreen({
  src,
  alt,
  sizes,
  preload,
  caption,
  className,
}: ProductScreenProps) {
  return (
    <figure className={`product-screen${className ? ` ${className}` : ""}`}>
      <div className="product-screen__frame">
        <div className="product-screen__bar" aria-hidden="true"><i /><i /><i /></div>
        <Image src={src} alt={alt} sizes={sizes} preload={preload} />
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
