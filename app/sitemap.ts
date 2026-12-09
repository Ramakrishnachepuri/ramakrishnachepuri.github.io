import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { categoryHref, expertise } from "@/content/categories";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/work/", "/experience/", "/playground/", "/story/", ...expertise.map((c) => categoryHref(c.id)), "/work/product/", ...projects.map((p) => `/work/${p.slug}/`)];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
