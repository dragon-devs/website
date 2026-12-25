import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MagnetButton from "@/components/custom/MagnetButton";
import { Closer } from "@/components/site/Closer";
import { ProjectLogo } from "@/components/site/ProjectLogo";
import { Shot } from "@/components/site/Shot";
import { PROJECTS } from "@/data/work";
import { jsonLd, pageMeta, projectSchema } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Only these addresses exist. Anything else is a real 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  const cover = project.shots[0];
  return pageMeta({
    ...project.seo,
    path: `/case-studies/${slug}`,
    image: {
      url: `${cover.src}-dark.png`,
      width: cover.w,
      height: cover.h,
      alt: cover.alt,
    },
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const [cover, ...shots] = project.shots;

  const facts = [
    ["What", project.what],
    ["For", project.kind === "Client work" ? "A client" : "Ourselves"],
    ["Year", project.year],
    ["Status", project.status],
    ["Built with", project.stack.join(", ")],
  ];

  return (
    <main>
      <script {...jsonLd(projectSchema(project))} />
      <header className="wrap pt-24 md:pt-28">
        <div className="md:relative">
          <div className="flex items-center gap-4">
            <ProjectLogo project={project} />
            <h1 className="title-xl">{project.name}</h1>
          </div>
          <p className="mt-4 max-w-[34ch] text-balance text-2xl text-muted-foreground md:text-3xl md:leading-snug">
            {project.line}
          </p>
        </div>
        <div className="cut mt-12 bg-foreground/10 p-px">
          <Shot
            shot={cover}
            sizes="(min-width: 1024px) 72rem, 100vw"
            className="cut"
          />
        </div>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
          <dl className="flex min-w-0 flex-wrap gap-x-10 gap-y-5">
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          {project.link && (
            <div className="w-fit shrink-0">
              <MagnetButton
                label={`Visit ${project.link.label}`}
                href={project.link.href}
                external
              />
            </div>
          )}
        </div>
      </header>

      <div className="wrap space-y-16 pt-20 md:space-y-20 md:pt-28">
        <Part title="The problem">
          <p>{project.problem}</p>
        </Part>
        <Part title="What we built">
          <p>{project.built}</p>
          <ul className="mt-7 space-y-2.5">
            {project.points.map((point) => (
              <li key={point} className="slash-item">
                {point}
              </li>
            ))}
          </ul>
        </Part>
        <div className="grid gap-8 md:grid-cols-2">
          {shots.map((shot) => (
            <div key={shot.src} className="self-start bg-foreground/10 p-px">
              <Shot shot={shot} sizes="(min-width: 768px) 36rem, 100vw" />
            </div>
          ))}
        </div>
        {project.phones && (
          <div className="mx-auto grid max-w-4xl grid-cols-3 gap-3 md:gap-8">
            {project.phones.map((shot) => (
              <div key={shot.src} className="bg-foreground/10 p-px">
                <Shot shot={shot} sizes="(min-width: 768px) 18rem, 33vw" />
              </div>
            ))}
          </div>
        )}
        <Part title="Where it is now">
          <p>{project.result}</p>
        </Part>
        <p className="border-t border-border pt-8 text-lg">
          Next project:{" "}
          <Link
            href={`/case-studies/${next.slug}`}
            className="font-medium underline underline-offset-4 hover:text-primary"
          >
            {next.name}
          </Link>
        </p>
      </div>
      <Closer />
    </main>
  );
}

function Part({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-x-12 gap-y-4 md:grid-cols-[4fr_7fr]">
      <h2 className="title-md">{title}</h2>
      <div className="max-w-[60ch] text-lg md:text-xl md:leading-relaxed">
        {children}
      </div>
    </section>
  );
}
