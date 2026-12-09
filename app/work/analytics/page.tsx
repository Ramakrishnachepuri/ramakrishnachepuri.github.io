import type { Metadata } from "next";
import WorkIndex from "@/components/work/WorkIndex";
import { categoryHref, categoryInfo } from "@/content/categories";

/** Older address kept so existing links keep working. It shows the same list as /work/category/bi-analytics/. */
const info = categoryInfo("bi-analytics");

export const metadata: Metadata = {
  title: info.heading,
  description: info.description,
  alternates: { canonical: categoryHref("bi-analytics") },
};

export default function Page() {
  return <WorkIndex active="bi-analytics" />;
}
