"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const MedBridgeClient = dynamic(() => import("./MedBridgeClient"), {
  ssr: false,
  loading: () => <Placeholder text="Loading the demo…" />,
});

function Placeholder({ text }: { text: string }) {
  return <div className="flex min-h-[420px] items-center justify-center p-6 text-[15px] text-muted">{text}</div>;
}

/**
 * Loads the MedBridge demo only when it scrolls near the screen, so the rest of the page stays light.
 * Sample reports, cached medicine data and recorded answers are fetched from /demo/medbridge when needed.
 */
export default function MedBridgeDemo() {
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
  return (
    <div ref={ref} className="rounded-[14px] border border-line bg-white p-4 md:p-6">
      {show ? <MedBridgeClient /> : <Placeholder text="The demo loads when you scroll here." />}
    </div>
  );
}
