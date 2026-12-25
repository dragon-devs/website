import MagnetButton from "@/components/custom/MagnetButton";
import { CALL_URL } from "@/lib/seo";

/** How every page ends. */
export function Closer() {
  return (
    <section id="contact" className="wrap pb-24 pt-28 md:pb-32 md:pt-40">
      <h2 className="title-xl max-w-[12ch]">Tell us what you need.</h2>
      <p className="mt-5 max-w-[46ch] text-lg text-muted-foreground md:text-xl">
        You&rsquo;ll hear back within one business day, from someone who can
        build it.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <MagnetButton label="Start your project" href="/contact" />
        <MagnetButton
          label="Book a free call"
          href={CALL_URL}
          external
          variant="secondary"
        />
      </div>
    </section>
  );
}
