/**
 * What the studio says about itself. The pages, the structured data and
 * /llms.txt all read from here, so people, Google and AI assistants get the
 * same answers. Keep it short, and keep it true.
 */

/** One sentence that says who we are. Used word for word wherever a machine reads us. */
export const STUDIO =
  "dragondevs is a small software studio in Islamabad, Pakistan. We design, build and maintain websites, web apps, mobile apps and custom software for businesses and startups.";

export const PROMISES = [
  {
    title: "You talk to the builders",
    body: "No account managers in between.",
  },
  {
    title: "A reply in one business day",
    body: "From a person, not a ticket queue.",
  },
  {
    title: "A written plan and price first",
    body: "Yours to keep, even if you don't hire us.",
  },
];

export interface Service {
  /** Also the `type` the contact form understands. */
  slug: string;
  name: string;
  line: string;
  includes: string[];
  /** The project that shows it. */
  proof?: { slug: string; text: string };
}

export const SERVICES: Service[] = [
  {
    slug: "web-app",
    name: "Websites & web apps",
    line: "Fast sites, online stores and web apps, built to be found on Google and easy to change.",
    includes: [
      "Company sites",
      "Landing pages",
      "Online stores",
      "Customer portals",
      "Content you can edit yourself",
    ],
    proof: { slug: "alnada-cooling-ecommerce", text: "See the Al Nada store" },
  },
  {
    slug: "custom-software",
    name: "Custom software",
    line: "Tools that fit the way you already work, so the spreadsheets can retire.",
    includes: [
      "Stock and inventory",
      "CRM",
      "Quotations and contracts",
      "Dashboards and reports",
      "Connecting your other tools",
    ],
    proof: { slug: "craftflow-operations-platform", text: "See CraftFlow" },
  },
  {
    slug: "mvp",
    name: "MVPs for startups",
    line: "A real first version in front of real users, quickly, on a base you can keep building on.",
    includes: [
      "Prototype",
      "Core features",
      "Launch",
      "Changes from user feedback",
    ],
  },
  {
    slug: "mobile",
    name: "Mobile & desktop apps",
    line: "Phone and computer apps from one codebase. They can keep working without internet.",
    includes: [
      "Android and iOS",
      "Windows, macOS and Linux",
      "Offline use",
      "Sync between devices",
      "Barcode and camera",
    ],
    proof: { slug: "bizstock", text: "See Bizstock" },
  },
  {
    slug: "ai",
    name: "AI features",
    line: "AI that does a real job in your product: answers from your data, reads documents, clears busywork.",
    includes: [
      "Assistants that know your data",
      "Reading bills and documents",
      "Recommendations",
      "Automation",
      "On-device AI for private data",
    ],
    proof: {
      slug: "bizstock",
      text: "See the assistant in Bizstock",
    },
  },
  {
    slug: "support",
    name: "Launch & support",
    line: "We put it live, keep an eye on it, and keep making it better.",
    includes: [
      "Hosting and deployment",
      "Monitoring",
      "Fixes and updates",
      "Speed",
      "New features",
    ],
  },
];

export const STEPS = [
  {
    title: "Write to us",
    body: "Say what you need in your own words. You'll hear back within one business day.",
  },
  {
    title: "Have a short call",
    body: "30 minutes on the problem, the limits and the deadline. No pitch.",
  },
  {
    title: "Get a plan and a price",
    body: "What we'd build, in what order, what it costs and when it ships.",
  },
];

export const FAQS = [
  {
    q: "What does dragondevs do?",
    a: `${STUDIO} We also build our own products, like Bizstock, an AI-native business operating system.`,
  },
  {
    q: "How much does a project cost?",
    a: "It depends on what you need, so we don't guess. After a short call you get a written plan: what we'd build, in what order, what it costs and when it ships. You keep it even if you don't hire us.",
  },
  {
    q: "Who will I work with?",
    a: "The engineers building your product. We're a small team, so nothing gets lost on the way. When a project needs a specialist, we bring in one we trust.",
  },
  {
    q: "Do you work with clients in other countries?",
    a: "Yes. We're in Islamabad and work online. CraftKSA and Al Nada, both on our work page, are in Saudi Arabia.",
  },
  {
    q: "Can you build in Arabic and other right-to-left languages?",
    a: "Yes. CraftFlow and the Al Nada store run in Arabic and English. Bizstock runs in English, Urdu and Arabic. All of them have proper right-to-left layouts.",
  },
  {
    q: "What do you build with?",
    a: "Next.js, React, TypeScript and PostgreSQL for the web. React Native or Flutter for phones, Electron for desktop, and Rust or Python where they do the job better. We pick what fits.",
  },
  {
    q: "Do you stay after launch?",
    a: "Yes. We put it live, then stay for fixes, updates and whatever comes next.",
  },
];
