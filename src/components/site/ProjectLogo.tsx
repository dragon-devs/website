import Image from "next/image";
import type { Project } from "@/data/work";

/** The product's own logo: before its name on phones, across from it on wider screens. */
export function ProjectLogo({ project }: { project: Project }) {
  const { src, light, w, h } = project.logo;
  const wide = w > h;
  const look = `h-auto shrink-0 md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 ${
    wide ? "w-24 md:w-60 lg:w-72" : "w-14 md:w-40 lg:w-48"
  }`;
  const common = {
    alt: `${project.name} logo`,
    width: w,
    height: h,
    unoptimized: src.endsWith(".svg"),
  };
  if (!light) return <Image {...common} src={src} className={look} />;
  return (
    <>
      <Image {...common} src={light} className={`${look} dark:hidden`} />
      <Image {...common} src={src} className={`${look} hidden dark:block`} />
    </>
  );
}
