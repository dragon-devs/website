import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import {
  CALL_URL,
  CONTACT_EMAIL,
  pageMeta,
  WHATSAPP_LABEL,
  WHATSAPP_URL,
} from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact: Get a Plan and a Price",
  description:
    "Tell dragondevs what you need built. You'll get a reply within one business day, then a written plan and price. Email, WhatsApp or book a free call.",
  path: "/contact",
});

const WAYS = [
  { label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: "WhatsApp", value: WHATSAPP_LABEL, href: WHATSAPP_URL },
  { label: "Free 30-minute call", value: "Pick a time", href: CALL_URL },
];

export default function ContactPage() {
  return (
    <main className="wrap grid gap-x-16 gap-y-14 pb-28 pt-24 md:pt-28 lg:grid-cols-[5fr_6fr]">
      <div>
        <h1 className="title-xl max-w-[12ch]">Tell us what you need.</h1>
        <p className="mt-6 max-w-[40ch] text-lg text-muted-foreground md:text-xl">
          Plain words are fine. We reply within one business day, and if
          we&rsquo;re not the right people for it, we&rsquo;ll say so.
        </p>
        <dl className="mt-10 space-y-5">
          {WAYS.map((way) => (
            <div key={way.label}>
              <dt className="text-muted-foreground">{way.label}</dt>
              <dd>
                <a
                  href={way.href}
                  className="text-xl font-medium underline underline-offset-4 hover:text-primary"
                >
                  {way.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <ContactForm />
    </main>
  );
}
