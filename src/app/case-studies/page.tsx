import type { Metadata } from "next";
import { Closer } from "@/components/site/Closer";
import { ProjectLink } from "@/components/site/ProjectLink";
import { PROJECTS } from "@/data/work";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our Work: Apps, Stores & Custom Software",
  description:
    "Software dragondevs has built: an offline business app, an Arabic and English online store, a studio's operations platform and a file transfer app.",
  path: "/case-studies",
});

export default function WorkPage() {
  return (
    <main>
      <header className="wrap pb-10 pt-24 md:pb-12 md:pt-28">
        <h1 className="title-xl">Our work</h1>
        <p className="mt-6 max-w-[50ch] text-lg text-muted-foreground md:text-xl">
          Two for clients, two of our own. Open one to see the problem, what we
          built and where it is now.
        </p>
      </header>
      <div className="wrap grid gap-x-8 gap-y-16 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectLink key={project.slug} project={project} />
        ))}
      </div>
      <Closer />
    </main>
  );
}
