import type { Metadata } from "next";
import { Suspense } from "react";
import WorkIndex from "@/components/work/WorkIndex";
import CategoryQueryRedirect from "@/components/work/CategoryQueryRedirect";
import { allCategory } from "@/content/categories";

export const metadata: Metadata = {
  title: "Selected Work",
  description: allCategory.description,
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <Suspense fallback={null}>
        <CategoryQueryRedirect fallback="/work/" />
      </Suspense>
      <WorkIndex active="all" />
    </>
  );
}
