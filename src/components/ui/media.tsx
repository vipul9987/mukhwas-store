import Image from "next/image";

export function Media({ src, alt, color = "var(--green-tint)", kind = "product" }: {
  src?: string; alt: string; color?: string; kind?: "product" | "category";
}) {
  return <div className={`media media--${kind}`} style={{ backgroundColor: color }}>
    {src ? <Image src={src} alt={alt} fill unoptimized={/^https?:\/\//.test(src)} sizes="(max-width: 740px) 50vw, (max-width: 1199px) 33vw, 25vw" />
      : <span className="pack-art" aria-hidden="true"><span /><i /></span>}
  </div>;
}
