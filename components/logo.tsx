import Image from "next/image";
import type { CSSProperties } from "react";

/** Brand mark using the uploaded logo artwork in public/images/Logo/logo1.png. */
export function Logo({
  className = "",
  size = 40,
}: {
  className?: string;
  size?: number;
}) {
  const style: CSSProperties = { width: size, height: size };
  const imageWidth = Math.round(size * 1.78);

  return (
    <span
      role="img"
      aria-label="AR logo"
      style={style}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white shadow-sm ${className}`}
    >
      <Image
        src="/images/Logo/logo1.png"
        alt=""
        width={imageWidth}
        height={size}
        quality={100}
        loading="eager"
        className="object-contain"
      />
    </span>
  );
}
