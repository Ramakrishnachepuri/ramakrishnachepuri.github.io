import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkIndex from "@/components/work/WorkIndex";
import { categoryHref, expertise, isExpertiseId } from "@/content/categories";

type Params = { category: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return expertise.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const c = expertise.find((x) => x.id === category);
  if (!c) return {};
  return { title: c.heading, description: c.description, alternates: { canonical: categoryHref(c.id) } };
}

export default async function CategoryRoute({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  if (!isExpertiseId(category)) notFound();
  return <WorkIndex active={category} />;
}
