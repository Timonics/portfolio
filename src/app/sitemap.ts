import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projects";
import { NAV, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    ...NAV.map(({ href }) => href),
    ...PROJECTS.map(({ slug }) => `/projects/${slug}/case-study`),
  ].map((path) => ({ url: `${SITE.url}${path}` }));
}
