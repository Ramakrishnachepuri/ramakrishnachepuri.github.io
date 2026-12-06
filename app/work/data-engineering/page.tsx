import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { categories } from "@/content/roles";

const cat = categories.find((c) => c.id === "data-engineering")!;

export const metadata: Metadata = {
  title: "Data Engineering",
  description: cat.intro,
  alternates: { canonical: "/work/data-engineering/" },
};

export default function Page() {
  return <CategoryPage id="data-engineering" />;
}
