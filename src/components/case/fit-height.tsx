"use client";

import { useEffect, useRef } from "react";
import { stageScale } from "@/lib/stage";

/** Keeps the fixed details column whole: if it is taller than the screen, it is drawn smaller rather than scrolled. */
export function FitHeight({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const fit = () => {
      el.style.zoom = "";
      if (innerWidth < 768) return; // phones: the details are part of the page and scroll with it
      const room = innerHeight / stageScale(innerWidth, innerHeight) - 118; // under the top bar, with a little air below
      let k = 1;
      // Smaller text also wraps onto fewer lines, so settle in a few steps.
      for (let i = 0; i < 4 && el.offsetHeight * k > room; i++) el.style.zoom = String((k = Math.max(0.5, room / el.offsetHeight)));
    };
    fit();
    document.fonts.ready.then(fit);
    addEventListener("resize", fit);
    return () => removeEventListener("resize", fit);
  }, []);
  return <div ref={ref}>{children}</div>;
}
