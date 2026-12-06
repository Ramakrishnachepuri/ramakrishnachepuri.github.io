import Reveal from "./Reveal";

export default function SectionHeading({ kicker, title, intro, id }: { kicker: string; title: string; intro?: string; id?: string }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="eyebrow text-accent">{kicker}</p>
      <h2 id={id} className="display mt-2 text-[22px] text-ink md:text-[26px]">
        {title}
      </h2>
      {intro ? <p className="mt-2 text-[15px] leading-[1.6] text-muted md:text-[16px]">{intro}</p> : null}
    </Reveal>
  );
}
