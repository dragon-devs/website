import Image from "next/image";
import type { Shot as ShotData } from "@/data/work";

/** A screenshot in the reader's own theme. The hidden one is never downloaded. */
export function Shot({
  shot,
  sizes,
  className = "",
}: {
  shot: ShotData;
  sizes: string;
  className?: string;
}) {
  return (
    <>
      <Image
        src={`${shot.src}-light.png`}
        alt={shot.alt}
        width={shot.w}
        height={shot.h}
        sizes={sizes}
        className={`w-full dark:hidden ${className}`}
      />
      <Image
        src={`${shot.src}-dark.png`}
        alt={shot.alt}
        width={shot.w}
        height={shot.h}
        sizes={sizes}
        className={`hidden w-full dark:block ${className}`}
      />
    </>
  );
}
