type Props = { className?: string; title?: string };

/** Original RC monogram. Geometry shared with /public/rc-monogram.svg and app/icon.svg. */
export const MONOGRAM_PATH =
  "M3.5 2V38M3.5 5.5H15a8.25 8.25 0 0 1 0 16.5H3.5M14 22L26 38M57.2 9.22A14.5 14.5 0 1 0 57.2 30.78";

export default function Monogram({ className = "h-8 w-auto", title = "Ramakrishna Chepuri" }: Props) {
  return (
    <svg viewBox="0 0 64 40" className={className} role="img" aria-label={title}>
      <path d={MONOGRAM_PATH} fill="none" stroke="currentColor" strokeWidth={7} strokeLinecap="butt" />
    </svg>
  );
}
