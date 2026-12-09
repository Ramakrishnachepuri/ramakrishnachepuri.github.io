import type { Metadata } from "next";
import WorkIndex from "@/components/work/WorkIndex";
import { categoryHref, categoryInfo } from "@/content/categories";

/** Older address kept so existing links keep working. It shows the same list as /work/category/ai-genai/. */
const info = categoryInfo("ai-genai");

export const metadata: Metadata = {
  title: info.heading,
  description: info.description,
  alternates: { canonical: categoryHref("ai-genai") },
};

export default function Page() {
  return <WorkIndex active="ai-genai" />;
}
