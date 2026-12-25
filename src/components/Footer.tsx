import Link from "next/link";
import {
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import { Mark } from "@/components/Mark";
import { PROJECTS } from "@/data/work";
import { CONTACT_EMAIL, SOCIAL_LINKS, WHATSAPP_URL } from "@/lib/seo";

const SOCIALS = [
  { icon: FaWhatsapp, label: "WhatsApp", href: WHATSAPP_URL },
  { icon: FaGithub, label: "GitHub", href: SOCIAL_LINKS.github },
  { icon: FaLinkedinIn, label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
  { icon: FaXTwitter, label: "X", href: SOCIAL_LINKS.x },
];

const PAGES = [
  { label: "Work", href: "/case-studies" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const LEGAL = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

const link =
  "text-muted-foreground transition-colors hover:text-foreground py-1 inline-block";

export const Footer = () => (
  <footer className="border-t border-border">
    <div className="wrap flex flex-wrap justify-between gap-x-16 gap-y-10 py-14">
      <div>
        <p className="flex items-center gap-2.5 text-2xl tracking-tight">
          <Mark className="size-8" />
          <span>
            <span className="font-black">dragon</span>
            <span className="font-light">devs</span>
          </span>
        </p>
        <p className="mt-4 text-muted-foreground">Islamabad, Pakistan</p>
        <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
          {CONTACT_EMAIL}
        </a>
        <div className="mt-4 flex gap-2.5">
          {SOCIALS.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={`dragondevs on ${label}`}
              className="chamfer-sm flex size-11 items-center justify-center bg-foreground/[0.055] text-muted-foreground transition-colors hover:bg-foreground/[0.1] hover:text-primary"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>

      <nav aria-label="Footer" className="flex flex-wrap gap-x-16 gap-y-8">
        <ul>
          {PAGES.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className={link}>
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul>
          {PROJECTS.map((project) => (
            <li key={project.slug}>
              <Link href={`/case-studies/${project.slug}`} className={link}>
                {project.name}
                <span className="sr-only"> case study</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul>
          {LEGAL.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className={link}>
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <p className="wrap pb-10 text-sm text-muted-foreground">
      © {new Date().getFullYear()} dragondevs
    </p>
  </footer>
);
