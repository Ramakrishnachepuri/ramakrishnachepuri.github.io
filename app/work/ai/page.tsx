import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { categories } from "@/content/roles";

const cat = categories.find((c) => c.id === "ai")!;

export const metadata: Metadata = {
  title: "Artificial Intelligence",
  description: cat.intro,
  alternates: { canonical: "/work/ai/" },
};

export default function Page() {
  return <CategoryPage id="ai" />;
}
