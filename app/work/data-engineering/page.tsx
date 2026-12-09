import type { Metadata } from "next";
import WorkIndex from "@/components/work/WorkIndex";
import { categoryHref, categoryInfo } from "@/content/categories";

/** Older address kept so existing links keep working. It shows the same list as /work/category/data-engineering/. */
const info = categoryInfo("data-engineering");

export const metadata: Metadata = {
  title: info.heading,
  description: info.description,
  alternates: { canonical: categoryHref("data-engineering") },
};

export default function Page() {
  return <WorkIndex active="data-engineering" />;
}
