import type { Metadata } from "next";
import { Closer } from "@/components/site/Closer";
import { Team } from "@/components/site/Team";
import { PROMISES } from "@/data/studio";
import { TEAM } from "@/data/team";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Us & Founder Salman Khan (skdrh)",
  description:
    "dragondevs is a small software studio in Islamabad, Pakistan, founded by Salman Khan (skdrh). You talk directly to the engineers who build your product.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main>
      <header className="wrap pt-32 md:pt-44">
        <h1 className="title-xl max-w-[13ch]">
          Small team.
          <br />
          We do the work.
        </h1>
        <p className="mt-6 max-w-[56ch] text-lg text-muted-foreground md:text-xl">
          dragondevs is a software studio in Islamabad, Pakistan. We build for
          clients, and we build our own products, like Bizstock. Running our own
          software means we live with our decisions, so we make careful ones for
          you too.
        </p>
      </header>

      <section className="wrap pt-20 md:pt-28">
        <h2 className="sr-only">What you can count on</h2>
        <ul className="grid gap-x-10 gap-y-8 border-t border-border pt-8 md:grid-cols-3">
          {PROMISES.map((promise) => (
            <li key={promise.title}>
              <h3 className="text-2xl">{promise.title}</h3>
              <p className="mt-2 text-lg text-muted-foreground">
                {promise.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pt-28 md:pt-36">
        <h2 className="title-lg mb-10">Who you&rsquo;ll work with</h2>
        <Team people={TEAM} />
      </section>
      <Closer />
    </main>
  );
}
