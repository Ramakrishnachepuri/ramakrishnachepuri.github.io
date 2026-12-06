import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-32">
      <p className="mono-label text-accent">404</p>
      <h1 className="display mt-4 text-[48px] text-ink md:text-[72px]">This page isn&rsquo;t in the dataset.</h1>
      <p className="mt-6 text-[18px] text-muted">It may have moved. Try the work index instead.</p>
      <div className="mt-10 flex gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/work/" className="btn-ghost">Selected work</Link>
      </div>
    </section>
  );
}
