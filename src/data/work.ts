/**
 * The projects, in the order they are shown.
 *
 * Every claim here is public or general. No client figures, prices or
 * credentials. The slugs are live addresses: don't change them.
 */

export interface Shot {
  /** Path without "-dark.png" / "-light.png". Both files must exist in /public. */
  src: string;
  w: number;
  h: number;
  alt: string;
  /**
   * Kept in the list but not shown, because people were copying the app from
   * its pictures. Its files live in /hidden-pictures, where they have no
   * address. To show it again, move them back to /public and remove this.
   */
  hidden?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  /** All the home page says. */
  line: string;
  kind: "Client work" | "Our own product";
  what: string;
  year: string;
  status: string;
  stack: string[];
  link?: { href: string; label: string };
  problem: string;
  built: string;
  points: string[];
  result: string;
  /** Its own logo. `light` is only needed when one file can't serve both themes. */
  logo: { src: string; light?: string; w: number; h: number };
  /** The first one is the cover. */
  shots: Shot[];
  /** Tall phone pictures, shown side by side. */
  phones?: Shot[];
  seo: { title: string; description: string };
}

const ALL_PROJECTS: Project[] = [
  {
    slug: "bizstock",
    name: "Bizstock",
    logo: { src: "/logos/bizstock.svg", w: 200, h: 200 },
    line: "The AI-native operating system for a whole business.",
    kind: "Our own product",
    what: "AI-native business operating system",
    year: "2026",
    status: "Live",
    stack: ["Rust", "React", "TypeScript", "SQLite"],
    link: { href: "https://bizstock.net", label: "bizstock.net" },
    problem:
      "A growing business ends up with a till here, a stock register there, a ledger for who owes what and a spreadsheet to add it all up. Software that promises to replace them usually needs a perfect internet connection.",
    built:
      "One system that runs a business end to end. Selling, purchasing, stock, accounts, staff, tax and reports are all modules inside it, and an AI assistant works across every one. Make a sale and the stock, the customer's balance, the tax and the profit all move with it. The data lives on the device, so nothing waits for a server. When there's a connection, devices catch up with each other.",
    points: [
      "Ask it anything about the business and it answers from the real records",
      "Turns a photo of a supplier's bill into a purchase",
      "Fits nine kinds of business, from pharmacies to small factories",
      "Works fully offline on Windows and Android",
      "English, Urdu and Arabic",
    ],
    result:
      "It's live, we ship updates regularly, and we're growing it into a platform. It's also how we test our own advice: fast, offline and pleasant to use, all at once.",
    shots: [
      {
        src: "/bizstock/dashboard",
        w: 2560,
        h: 1228,
        alt: "The Bizstock dashboard with revenue, sales, money owed, money collected and best sellers",
      },
      {
        src: "/bizstock/pos",
        w: 2560,
        h: 1360,
        alt: "Selling in Bizstock, with products on the left and a live cart on the right",
      },
      {
        src: "/bizstock/assistant",
        w: 2560,
        h: 1360,
        alt: "The Bizstock assistant answering a question about best sellers with a summary and a table",
      },
    ],
    phones: [
      {
        src: "/bizstock/phone-dashboard",
        w: 1080,
        h: 2400,
        alt: "The Bizstock dashboard on a phone, with revenue, sales and money owed",
      },
      {
        src: "/bizstock/phone-till",
        w: 1080,
        h: 2400,
        alt: "The cart in Bizstock on a phone, ready for card, e-wallet or cash",
      },
      {
        src: "/bizstock/phone-ledger",
        w: 1080,
        h: 2400,
        alt: "What one customer owes in Bizstock on a phone, with every payment",
        hidden: true,
      },
    ],
    seo: {
      title: "Bizstock: AI-native business operating system",
      description:
        "How dragondevs built Bizstock, an AI-native operating system that runs a business end to end: selling, stock, accounts, staff, tax and reports, online or offline.",
    },
  },
  {
    slug: "alnada-cooling-ecommerce",
    logo: { src: "/logos/alnada.svg", w: 200, h: 200 },
    name: "Al Nada Store",
    line: "A cooling company with 25 years of customers, finally online.",
    kind: "Client work",
    what: "Online store",
    year: "2025",
    status: "Live",
    stack: ["Next.js", "Payload CMS", "PostgreSQL", "PayTabs"],
    link: { href: "https://store.alnada.sa", label: "store.alnada.sa" },
    problem:
      "Al Nada has sold cooling for over 25 years, but not online. Customers couldn't browse the range, work out which cooler fits their space, pay, or ask for maintenance.",
    built:
      "An online store in Arabic and English, with an admin panel the team runs itself. A short guide helps people find the right cooler, and they pay with methods Saudi customers already use.",
    points: [
      "A guide that matches a cooler to a space",
      "Secure local checkout with discount codes",
      "Maintenance and quote requests after the sale",
      "Products, prices, orders and articles in one admin panel",
      "Arabic and English, with right-to-left layouts",
    ],
    result:
      "An offline business now sells and supports its customers online. The marketing team publishes products and offers without a developer.",
    shots: [
      {
        src: "/alnada/storefront",
        w: 1890,
        h: 871,
        alt: "The Al Nada store home page",
      },
      {
        src: "/alnada/product",
        w: 1893,
        h: 871,
        alt: "A cooler's page on the Al Nada store, with its technical details",
      },
      {
        src: "/alnada/recommendations",
        w: 1896,
        h: 865,
        alt: "The guide that asks where the cooler will be installed",
      },
    ],
    seo: {
      title: "Al Nada: an Arabic and English online store",
      description:
        "How dragondevs built Al Nada's bilingual online store, with a product guide, local Saudi checkout and an admin panel the team runs itself.",
    },
  },
  {
    slug: "craftflow-operations-platform",
    logo: {
      src: "/logos/craftflow-dark.svg",
      light: "/logos/craftflow-light.svg",
      w: 260,
      h: 161,
    },
    name: "CraftFlow",
    line: "One workspace for a studio that ran on spreadsheets and chat.",
    kind: "Client work",
    what: "Business platform",
    year: "2025",
    status: "Live",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle"],
    link: { href: "https://craftksa.com", label: "craftksa.com" },
    problem:
      "CraftKSA, a design and craft studio in Saudi Arabia, was growing faster than its spreadsheets. Contracts sat in one folder, quotations in another, and the status of a job in someone's head.",
    built:
      "One web app for projects, clients, contracts and quotations. We mapped how a job really moves, from first conversation to delivery, and built the app around that.",
    points: [
      "Each project on one page: status, people, client and contract",
      "Quotations from one shared template",
      "Contracts with their payments tracked",
      "People see only what their role needs",
      "Arabic and English from day one",
    ],
    result:
      "The team works from one place. A new project takes minutes to set up, and managers can see everything in progress without asking for a report.",
    shots: [
      {
        src: "/craftflow/dashboard",
        w: 1905,
        h: 1012,
        alt: "The CraftFlow dashboard in Arabic",
      },
      {
        src: "/craftflow/contract-detail",
        w: 1905,
        h: 1012,
        alt: "A contract in CraftFlow with its payment schedule",
      },
      {
        src: "/craftflow/task-gallery",
        w: 1905,
        h: 1012,
        alt: "A task in CraftFlow with handover photos",
      },
    ],
    seo: {
      title: "CraftFlow: custom software for a design studio",
      description:
        "How dragondevs replaced a Saudi design studio's spreadsheets with one app for projects, clients, contracts and quotations, in Arabic and English.",
    },
  },
  {
    slug: "quickbeam-offline-file-transfer",
    logo: { src: "/logos/quickbeam.png", w: 512, h: 512 },
    name: "Quickbeam",
    line: "Sends files between devices with no network at all, if it has to.",
    kind: "Our own product",
    what: "File transfer app",
    year: "2026",
    status: "In development",
    stack: ["Flutter", "Dart", "Kotlin"],
    problem:
      "Moving a file between two devices on the same desk is still harder than it should be. There's always a catch: an account, a cable, the internet, or the same app on both ends.",
    built:
      "An app with three ways across. It uses the local network when there is one, and makes its own hotspot when there isn't. With no radio at all, it plays the file as moving QR codes on one screen while the other device's camera reads them.",
    points: [
      "Nothing to install on the receiving device, just a browser",
      "No account and no cloud",
      "Pair by scanning a code or typing six digits",
      "A dropped transfer picks up where it stopped",
      "38.5 MB/s in our local network test",
    ],
    result:
      "Sending and receiving work on Android, Windows and in the browser. Encrypted transfers are next.",
    shots: [
      {
        src: "/quickbeam/beambylight",
        w: 1920,
        h: 1020,
        alt: "Quickbeam sending a file as moving QR codes",
      },
      {
        src: "/quickbeam/send",
        w: 1920,
        h: 1020,
        alt: "Files ready to send in Quickbeam",
      },
      {
        src: "/quickbeam/sending",
        w: 1920,
        h: 1020,
        alt: "A Quickbeam transfer in progress, with speed and time left",
      },
    ],
    seo: {
      title: "Quickbeam: a file transfer app that works offline",
      description:
        "How dragondevs built Quickbeam, an app that sends files over the local network, its own hotspot, or moving QR codes with no network at all.",
    },
  },
];

const shown = (shot: Shot) => !shot.hidden;

/** What the site uses: every project, without its hidden pictures. */
export const PROJECTS: Project[] = ALL_PROJECTS.map((project) => ({
  ...project,
  shots: project.shots.filter(shown),
  phones: project.phones?.filter(shown),
}));
