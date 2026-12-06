import Reveal from "./Reveal";

export default function SectionHeading({ kicker, title, intro, id }: { kicker: string; title: string; intro?: string; id?: string }) {
  return (
    <Reveal className="max-w-3xl">
      <p className="mono-label text-accent">{kicker}</p>
      <h2 id={id} className="display mt-4 text-[36px] text-ink md:text-[52px]">
        {title}
      </h2>
      {intro ? <p className="mt-5 text-[18px] leading-[1.7] text-muted">{intro}</p> : null}
    </Reveal>
  );
}
