"use client";

import Image from "next/image";
import { useState } from "react";
import { tableauEmbedUrl, tableauViewUrl } from "@/content/projects";

type Props = {
  workbook: string;
  sheet: string;
  title: string;
  image: { src: string; alt: string; width: number; height: number };
};

/** Shows the real Tableau thumbnail; loads the interactive Tableau Public embed only when clicked. */
export default function TableauEmbed({ workbook, sheet, title, image }: Props) {
  const [live, setLive] = useState(false);
  return (
    <div>
      <div className="relative overflow-hidden rounded-[18px] border border-line bg-white">
        {live ? (
          <iframe
            src={tableauEmbedUrl(workbook, sheet)}
            title={`${title}, interactive Tableau dashboard`}
            className="block h-[78vh] max-h-[860px] min-h-[520px] w-full"
            loading="lazy"
            allowFullScreen
          />
        ) : (
          <button type="button" onClick={() => setLive(true)} className="group relative block w-full text-left" aria-label={`Load interactive ${title} dashboard`}>
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} className="mx-auto h-auto w-full" style={{ maxWidth: image.width }} />
            <span className="absolute inset-0 flex items-end justify-start bg-gradient-to-t from-ink/35 via-transparent to-transparent p-5 opacity-90 transition-opacity group-hover:opacity-100">
              <span className="rounded-full bg-paper px-4 py-2 tabular-nums text-[13px] text-ink shadow-sm transition-colors group-hover:bg-ink group-hover:text-paper">
                ▶ Load interactive dashboard
              </span>
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 tabular-nums text-[13px] text-muted">
        {live ? "Interactive view loaded from Tableau Public. " : "Preview image from Tableau Public. "}
        <a href={tableauViewUrl(workbook, sheet)} target="_blank" rel="noopener noreferrer" className="link-underline text-ink">
          Open on Tableau Public ↗
        </a>
      </p>
    </div>
  );
}
