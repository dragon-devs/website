import Link from "next/link";
import MagnetButton from "@/components/custom/MagnetButton";
import { Mark } from "@/components/Mark";
import { Closer } from "@/components/site/Closer";
import { ProjectLink } from "@/components/site/ProjectLink";
import { Portrait } from "@/components/site/Team";
import { FAQS, SERVICES, STEPS, STUDIO } from "@/data/studio";
import { FOUNDER } from "@/data/team";
import { PROJECTS } from "@/data/work";
import { faqSchema, jsonLd } from "@/lib/seo";

export default function Home() {
  const [first, ...rest] = PROJECTS;
  return (
    <main>
      <script {...jsonLd(faqSchema(FAQS))} />

      <section className="wrap grid content-center items-center gap-x-10 pb-16 pt-28 lg:min-h-[min(100svh,54rem)] lg:grid-cols-[1fr_auto]">
        <div className="@container min-w-0">
          <h1 className="title-hero">
            You need software.
            <br />
            We build it.
          </h1>
          <p className="mt-7 max-w-[52ch] text-lg text-muted-foreground md:text-xl">
            {STUDIO}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <MagnetButton label="Start your project" href="/contact" />
            <MagnetButton
              label="See our work"
              href="/case-studies"
              variant="secondary"
            />
          </div>
        </div>
        <Mark className="mark-slash order-first mb-9 size-36 lg:order-none lg:mb-0 lg:size-[clamp(17rem,27vw,25rem)]" />
      </section>

      <section className="wrap pt-12 md:pt-20">
        <h2 className="title-lg">Things we&rsquo;ve built</h2>
        <div className="mt-10">
          <ProjectLink project={first} big />
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {rest.map((project) => (
            <ProjectLink key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="wrap pt-28 md:pt-40">
        <h2 className="title-lg">What we can build for you</h2>
        <ul className="mt-10 border-t border-border">
          {SERVICES.map((service) => (
            <li key={service.slug} className="border-b border-border">
              <Link
                href={`/services#${service.slug}`}
                className="group grid gap-x-10 gap-y-1.5 py-6 md:grid-cols-[5fr_6fr] md:items-baseline"
              >
                <h3 className="text-3xl transition-colors group-hover:text-primary md:text-4xl">
                  {service.name}
                </h3>
                <p className="text-lg text-muted-foreground">{service.line}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-28 md:pt-40">
        <h2 className="title-lg">How it starts</h2>
        <ol className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span aria-hidden="true" className="title-xl block text-primary">
                {i + 1}
              </span>
              <h3 className="mt-3 text-2xl">{step.title}</h3>
              <p className="mt-2 text-lg text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap grid items-center gap-10 pt-28 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16 md:pt-40">
        <Portrait
          person={FOUNDER}
          sizes="(min-width: 768px) 20rem, 100vw"
        />
        <div>
          <h2 className="title-lg">You talk to the people who build it</h2>
          <p className="mt-5 max-w-[54ch] text-lg text-muted-foreground md:text-xl">
            No account managers. {FOUNDER.name} started dragondevs, has shipped
            30+ projects in over 8 years, built Bizstock alone, and still owns
            the architecture and engineering.
          </p>
          <div className="mt-8 w-fit">
            <MagnetButton
              label="About dragondevs"
              href="/about"
              variant="secondary"
            />
          </div>
        </div>
      </section>

      <section className="wrap pt-28 md:pt-40">
        <h2 className="title-lg">Questions people ask</h2>
        <div className="mt-10 border-t border-border">
          {FAQS.map((faq) => (
            <details key={faq.q} className="faq border-b border-border">
              <summary>
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {faq.q}
                </h3>
              </summary>
              <p className="max-w-[66ch] pb-7 text-lg text-muted-foreground">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      <Closer />
    </main>
  );
}
