import Link from "next/link";
import UnknownCategoryFallback from "@/components/work/UnknownCategoryFallback";

export default function NotFound() {
  return (
    <section className="container-x py-24">
      <p className="eyebrow text-accent">404</p>
      <h1 className="display mt-3 text-[28px] text-ink md:text-[36px]">Sorry, this page does not exist.</h1>
      <p className="mt-4 text-[16px] text-muted">It may have moved. You can go back to the home page or see my work.</p>
      <UnknownCategoryFallback />
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/work/" className="btn-ghost">Selected work</Link>
      </div>
    </section>
  );
}
