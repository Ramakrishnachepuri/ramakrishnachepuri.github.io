export default function PageIntro({ title, intro, children, before }: { title: string; intro?: string | readonly string[]; children?: React.ReactNode; before?: React.ReactNode }) {
  const paras = intro ? (typeof intro === "string" ? [intro] : intro) : [];
  return (
    <section className="container-x pt-6 md:pt-10">
      <div className="max-w-3xl">
        {before}
        <h1 className={`display text-[28px] text-ink md:text-[36px] ${before ? "mt-4" : ""}`}>{title}</h1>
        {paras.length ? (
          <div className="mt-4 max-w-2xl space-y-3 text-[15px] leading-[1.6] text-muted md:text-[16px]">
            {paras.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
