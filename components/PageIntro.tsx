export default function PageIntro({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="container-x pt-8 md:pt-12">
      <div className="max-w-4xl">
        <h1 className="display text-[44px] text-ink md:text-[72px]">{title}</h1>
        {intro ? <p className="mt-6 max-w-2xl text-[18px] leading-[1.75] text-muted md:text-[19px]">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
