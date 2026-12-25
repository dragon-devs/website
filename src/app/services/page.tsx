import type { Metadata } from "next";
import Link from "next/link";
import MagnetButton from "@/components/custom/MagnetButton";
import { Closer } from "@/components/site/Closer";
import { SERVICES } from "@/data/studio";
import { jsonLd, pageMeta, servicesSchema } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Web, Mobile & Custom Software Development Services",
  description:
    "Websites, web apps, mobile apps, custom software, MVPs and AI features. Designed, built and looked after by a small team in Islamabad, Pakistan.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main>
      <script {...jsonLd(servicesSchema(SERVICES))} />
      <header className="wrap pb-12 pt-24 md:pb-16 md:pt-28">
        <h1 className="title-xl max-w-[14ch]">
          Software, from first sketch to long after launch
        </h1>
        <p className="mt-6 max-w-[50ch] text-lg text-muted-foreground md:text-xl">
          Hire us for one piece or the whole thing. You get a written plan and a
          price before anything starts.
        </p>
      </header>

      <div className="wrap">
        {SERVICES.map((service) => (
          <section
            key={service.slug}
            id={service.slug}
            className="grid scroll-mt-8 gap-x-12 gap-y-6 border-t border-border py-12 md:grid-cols-[5fr_6fr] md:py-16"
          >
            <h2 className="title-md">{service.name}</h2>
            <div>
              <p className="max-w-[48ch] text-xl md:text-2xl md:leading-snug">
                {service.line}
              </p>
              <ul className="mt-6 grid gap-x-8 gap-y-2 text-lg text-muted-foreground sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <MagnetButton
                  label="Ask about this"
                  srSuffix={`: ${service.name}`}
                  href={`/contact?type=${service.slug}`}
                  size="sm"
                  variant="secondary"
                />
                {service.proof && (
                  <Link
                    href={`/case-studies/${service.proof.slug}`}
                    className="underline underline-offset-4 hover:text-primary"
                  >
                    {service.proof.text}
                  </Link>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
      <Closer />
    </main>
  );
}
