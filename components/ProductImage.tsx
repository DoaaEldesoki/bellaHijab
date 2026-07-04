import Image from "next/image";

export default function ProductImage({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  if (src.startsWith("/") || src.startsWith("http")) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt="" fill className="object-cover" />
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-br ${src} relative overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeOpacity="0.35"
        strokeWidth="0.8"
        className="absolute inset-0 m-auto w-16 h-16"
      >
        <path d="M8 9c1-2 3-2 4 0s3 2 4 0" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    </div>
  );
}
