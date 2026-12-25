/**
 * The people at dragondevs, in the order they are shown on /about.
 *
 * To add someone, put their photo in /public and copy an entry. Any photo
 * shape works: it is shown as a square, cropped from the bottom or the sides.
 * The page, the structured data and /llms.txt all follow from this list.
 */

export interface Person {
  name: string;
  /** The name they go by online, if they have one. */
  alias?: string;
  role: string;
  bio: string;
  photo: { src: string; alt: string };
  links: { label: string; href: string }[];
  /** Their @id in structured data, when their own site already has one. */
  id?: string;
}

export const FOUNDER: Person = {
  // skdrh.com describes the same person under this @id and names dragondevs as
  // the employer, so search engines can join the two.
  id: "https://skdrh.com/#person",
  name: "Salman Khan",
  alias: "skdrh",
  role: "Founder & Principal Engineer",
  bio: "Over 8 years of building software and 30+ projects shipped from start to finish. Built Bizstock alone. Still owns the architecture and engineering. Loves Rust, Python and TypeScript, and takes great software apart for fun to learn how it works.",
  photo: {
    src: "/salman-khan-skdrh-portrait.jpg",
    alt: "Illustrated portrait of Salman Khan (skdrh), founder of dragondevs, seated in front of the dragondevs logo",
  },
  links: [
    { label: "skdrh.com", href: "https://skdrh.com" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/skdrh/" },
    { label: "GitHub", href: "https://github.com/skdrh" },
    { label: "X", href: "https://x.com/skdrh_" },
  ],
};

export const TEAM: Person[] = [FOUNDER];
