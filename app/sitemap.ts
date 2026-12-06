import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { categories } from "@/content/roles";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work/", "/experience/", "/playground/", "/story/", ...categories.map((c) => `/work/${c.id}/`), ...projects.map((p) => `/work/${p.slug}/`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
