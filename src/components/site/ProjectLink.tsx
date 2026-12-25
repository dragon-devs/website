import Link from "next/link";
import { Shot } from "@/components/site/Shot";
import type { Project } from "@/data/work";

/** One project: the screenshot, the name and a single line. All of it is the link. */
export function ProjectLink({
  project,
  big = false,
}: {
  project: Project;
  big?: boolean;
}) {
  return (
    <Link
      href={`/case-studies/${project.slug}`}
      className="project group block"
    >
      <div className="cut bg-foreground/10 p-px">
        <Shot
          shot={project.shots[0]}
          sizes={
            big
              ? "(min-width: 1024px) 72rem, 100vw"
              : "(min-width: 768px) 34rem, 100vw"
          }
          className={`cut object-cover object-top ${big ? "aspect-[16/10] md:aspect-[2/1]" : "aspect-[16/10]"}`}
        />
      </div>
      <h3
        className={`mt-5 transition-colors group-hover:text-primary ${big ? "text-4xl md:text-5xl" : "text-3xl"}`}
      >
        {project.name}
      </h3>
      <p className="mt-1.5 max-w-[44ch] text-lg text-muted-foreground">
        {project.line}
      </p>
    </Link>
  );
}
