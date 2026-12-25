/**
 * Single source of truth for dragondevs SEO constants and structured data.
 *
 * Every value here is verifiable from the site itself (footer social links,
 * WhatsApp contact). Nothing is invented — if a field cannot be sourced, it is
 * left out rather than guessed, because wrong structured data is worse than
 * absent structured data.
 */

import type { Metadata } from "next";
import { SERVICES, type Service, STUDIO } from "@/data/studio";
import { FOUNDER, type Person, TEAM } from "@/data/team";
import { PROJECTS, type Project } from "@/data/work";

export const SITE_URL = "https://dragondevs.co";

export const SITE_NAME = "dragondevs";

/** Real, in-use profiles — taken from components/Footer.tsx. */
export const SOCIAL_LINKS = {
  github: "https://github.com/dragon-devs",
  linkedin: "https://www.linkedin.com/company/dragondevs/",
  x: "https://x.com/dragondevs_",
} as const;

/** Primary click-to-chat contact, shared with the bizstock product line. */
export const WHATSAPP_E164 = "+923466955928";
export const WHATSAPP_LABEL = "+92 346 6955928";
export const WHATSAPP_URL = "https://wa.me/923466955928";

/** Free 30-minute call. */
export const CALL_URL = "https://calendly.com/dragondevs/30min";

/** Public enquiry inbox, as advertised on the contact page. */
export const CONTACT_EMAIL = "info@dragondevs.co";

/** One person, as search engines read them. */
const personSchema = (person: Person) => ({
  "@type": "Person",
  ...(person.id ? { "@id": person.id } : {}),
  name: person.name,
  ...(person.alias ? { alternateName: person.alias } : {}),
  jobTitle: person.role,
  image: `${SITE_URL}${person.photo.src}`,
  sameAs: person.links.map((link) => link.href),
});

/**
 * Organization schema.
 *
 * NOTE: deliberately NOT `LocalBusiness`. LocalBusiness requires a full street
 * address (street, locality, postal code) and Google treats a fabricated or
 * incomplete one as spam. Only the locality and country are confirmed, so those
 * are all that ship here — supply a verified street address and this can be
 * upgraded.
 */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "Dragon Devs",
  url: SITE_URL,
  logo: `${SITE_URL}/svg-transparent-black.svg`,
  description: STUDIO,
  email: CONTACT_EMAIL,
  telephone: WHATSAPP_E164,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  areaServed: "Worldwide",
  knowsAbout: SERVICES.map((service) => service.name),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Software development services",
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.line,
      },
    })),
  },
  sameAs: [SOCIAL_LINKS.github, SOCIAL_LINKS.linkedin, SOCIAL_LINKS.x],
  founder: personSchema(FOUNDER),
  employee: TEAM.map((person) =>
    person === FOUNDER ? { "@id": FOUNDER.id } : personSchema(person),
  ),
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: WHATSAPP_E164,
      email: CONTACT_EMAIL,
      availableLanguage: ["en", "ur"],
    },
  ],
} as const;

/**
 * Builds a WebSite schema. Kept separate from Organization so each can be
 * emitted independently.
 */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
} as const;

/** Props for a structured data <script>. A plain tag, so it is in the HTML before any JavaScript runs. */
export const jsonLd = (data: object) => ({
  type: "application/ld+json",
  dangerouslySetInnerHTML: {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  },
});

const ORGANIZATION = { "@id": `${SITE_URL}/#organization` };

export const faqSchema = (faqs: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

export const servicesSchema = (services: Service[]) => ({
  "@context": "https://schema.org",
  "@graph": services.map((service) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/services#${service.slug}`,
    name: service.name,
    serviceType: service.name,
    description: `${service.line} Includes: ${service.includes.join(", ")}.`,
    provider: ORGANIZATION,
    areaServed: "Worldwide",
  })),
});

export const projectSchema = (project: Project) => {
  const url = `${SITE_URL}/case-studies/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: project.seo.title,
        description: project.seo.description,
        image: project.shots.map((shot) => `${SITE_URL}${shot.src}-dark.png`),
        author: ORGANIZATION,
        publisher: ORGANIZATION,
        mainEntityOfPage: url,
        about: {
          "@type": "CreativeWork",
          name: project.name,
          description: project.line,
          creator: ORGANIZATION,
          ...(project.link ? { url: project.link.href } : {}),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `${SITE_URL}/case-studies`,
          },
          { "@type": "ListItem", position: 3, name: project.name, item: url },
        ],
      },
    ],
  };
};

/** Title, description, canonical and share cards for one page. */
export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  // A page that sets its own share card loses the site-wide image, so name it here.
  const images = { images: [image ?? "/opengraph-image.png"] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      ...images,
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      creator: "@dragondevs_",
      ...images,
    },
  };
}

/** The site as plain Markdown, for AI assistants. */
export function llmsText(
  faqs: { q: string; a: string }[],
  steps: { title: string; body: string }[],
) {
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${STUDIO}`,
    "",
    "Clients talk directly to the engineers who build their product. Every project starts with a free 30-minute call, then a written plan and price the client keeps either way.",
    "",
    "## Services",
    ...SERVICES.map(
      (s) =>
        `- [${s.name}](${SITE_URL}/services#${s.slug}): ${s.line} Includes ${s.includes.join(", ")}.`,
    ),
    "",
    "## Work",
    ...PROJECTS.map(
      (p) =>
        `- [${p.name}](${SITE_URL}/case-studies/${p.slug}) (${p.kind}, ${p.what}, ${p.year}, ${p.status}): ${p.line} ${p.result} Built with ${p.stack.join(", ")}.${p.link ? ` ${p.link.href}` : ""}`,
    ),
    "",
    "## How a project starts",
    ...steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`),
    "",
    "## Questions",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    "## Team",
    ...TEAM.map(
      (person) =>
        `- ${person.name}${person.alias ? ` (${person.alias})` : ""}, ${person.role}. ${person.bio} ${person.links[0]?.href ?? ""}`,
    ),
    "",
    "## Contact",
    `- Form: ${SITE_URL}/contact`,
    `- Email: ${CONTACT_EMAIL}`,
    `- WhatsApp: ${WHATSAPP_LABEL} (${WHATSAPP_URL})`,
    `- Free 30-minute call: ${CALL_URL}`,
    "- Location: Islamabad, Pakistan. Works with clients in any country.",
    "- Languages: English, Urdu",
    "",
  ].join("\n");
}
