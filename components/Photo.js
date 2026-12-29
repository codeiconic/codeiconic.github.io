import Image from "next/image";

// Fills its framed parent. Local files are resized and served as AVIF/WebP; sheet URLs load as they are.
export default function Photo({ src, alt, sizes }) {
  return src.startsWith("/")
    ? <Image src={src} alt={alt} fill sizes={sizes} quality={65} />
    : <img src={src} alt={alt} loading="lazy" decoding="async" />;
}
