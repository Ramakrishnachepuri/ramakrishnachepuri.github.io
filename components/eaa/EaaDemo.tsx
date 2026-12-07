"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const EaaChat = dynamic(() => import("./EaaChat"), {
  ssr: false,
  loading: () => <Placeholder text="Loading the demo…" />,
});

function Placeholder({ text }: { text: string }) {
  return (
    <div className="flex min-h-[420px] items-center justify-center rounded-[14px] border border-line bg-white p-6 text-[14px] text-muted">{text}</div>
  );
}

/**
 * Loads the chat demo only when it scrolls near the screen, so the rest of the page stays light.
 * The result data (about 25 KB over the wire) is fetched on the first question.
 */
export default function EaaDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref}>{show ? <EaaChat /> : <Placeholder text="The demo loads when you scroll here." />}</div>;
}
