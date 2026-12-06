import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { categories } from "@/content/roles";

const cat = categories.find((c) => c.id === "analytics")!;

export const metadata: Metadata = {
  title: "Analytics",
  description: cat.intro,
  alternates: { canonical: "/work/analytics/" },
};

export default function Page() {
  return <CategoryPage id="analytics" />;
}
