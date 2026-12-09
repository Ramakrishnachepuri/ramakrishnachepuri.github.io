"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { categoryHref, isExpertiseId } from "@/content/categories";

/** Old category ids from earlier versions of the site, mapped to today's pages. */
const legacy: Record<string, string> = {
  ai: categoryHref("ai-genai"),
  analytics: categoryHref("bi-analytics"),
  "data-engineering": categoryHref("data-engineering"),
  product: "/work/product/",
};

/**
 * Keeps older filter links working: /work/?area=<id>, /work/?category=<id> and /?area=<id>
 * open the matching category page. An unknown value falls back to All Projects with a clean URL.
 * The page itself always renders All Projects first, so there is no hydration mismatch.
 */
export default function CategoryQueryRedirect({ fallback }: { fallback: string }) {
  const router = useRouter();
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const v = q.get("category") ?? q.get("area");
    if (v === null && !q.has("role")) return;
    const target = v && isExpertiseId(v) ? categoryHref(v) : v && legacy[v] ? legacy[v] : fallback;
    router.replace(`${target}${window.location.hash}`);
  }, [router, fallback]);
  return null;
}
