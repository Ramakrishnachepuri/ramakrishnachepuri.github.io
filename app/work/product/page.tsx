import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";
import { categories } from "@/content/roles";

const cat = categories.find((c) => c.id === "product")!;

export const metadata: Metadata = {
  title: "Product Management",
  description: cat.intro,
  alternates: { canonical: "/work/product/" },
};

export default function Page() {
  return <CategoryPage id="product" />;
}
