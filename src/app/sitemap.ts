import type { MetadataRoute } from "next";
import { TEAM } from "@/data/team";
import { PROJECTS } from "@/data/work";
import { SITE_URL } from "@/lib/seo";

/** Change these when the words on the pages change, not on every build. */
const UPDATED = "2026-12-25";
const LEGAL_UPDATED = "2026-06-19";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["", "/services", "/case-studies", "/contact"].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: UPDATED,
    })),
    {
      url: `${SITE_URL}/about`,
      lastModified: UPDATED,
      images: TEAM.map((person) => `${SITE_URL}${person.photo.src}`),
    },
    ...PROJECTS.map((project) => ({
      url: `${SITE_URL}/case-studies/${project.slug}`,
      lastModified: UPDATED,
      images: project.shots.map((shot) => `${SITE_URL}${shot.src}-dark.png`),
    })),
    ...["/privacy", "/terms"].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: LEGAL_UPDATED,
    })),
  ];
}
