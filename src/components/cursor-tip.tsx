"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { stageScale } from "@/lib/stage";

export type Tip = { text: string; x: number; y: number; file: DOMRect };

/**
 * Prompt that types out while a file is hovered. It follows the mouse sideways but sits clear of that file (under its
 * name, or above it near the bottom edge), on a soft blurred tint so it stays readable over anything else.
 */
export function CursorTip({ text, x, y, file }: Tip) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  const pointer = useRef({ x, y });
  const place = () => {
    const el = ref.current;
    if (!el) return;
    const s = stageScale(innerWidth, innerHeight);
    const w = el.offsetWidth * s;
    const h = el.offsetHeight * s;
    const left = Math.max(8, Math.min(innerWidth - w - 8, pointer.current.x + 12));
    let top = Math.max(file.bottom + 8, pointer.current.y + 20);
    if (top + h > innerHeight - 8) top = file.top - h - 8;
    el.style.transform = `translate(${left / s}px, ${top / s}px)`;
  };
  useLayoutEffect(place);
  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current = { x: e.clientX, y: e.clientY };
      place();
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  });
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setN(++i);
      if (i >= text.length) clearInterval(t);
    }, 22);
    return () => clearInterval(t);
  }, [text]);
  return (
    <span ref={ref} aria-hidden className="fit pointer-events-none fixed left-0 top-0 z-[99] whitespace-nowrap rounded-[6px] border border-line bg-bg/70 px-2 py-1 font-file text-[12px] font-medium text-ink backdrop-blur-md">
      {text.slice(0, n)}
      <span className="invisible">{text.slice(n)}</span>
    </span>
  );
}
