import { useSyncExternalStore } from "react";
import { REFERENCE, stageScale } from "@/lib/stage";

/** Phones: anything under 768px wide. Always false on the server and during hydration, then true/false from the real screen. */
const QUERY = "(max-width: 767.98px)";

export function useMobile() {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(QUERY);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(QUERY).matches,
    () => false,
  );
}

/** The dial's width: a little smaller on phones, so the row of files above it has room. Keep in step with --dial in globals.css. */
export const dialWidth = (W: number, H: number) => Math.min(W * (W < 768 ? 0.72 : 0.94), H * 0.72, 600 * stageScale(W, H));

/** The window's width and height, kept up to date. 0 x 0 on the server. */
export function useViewport() {
  const size = useSyncExternalStore(
    (cb) => {
      addEventListener("resize", cb);
      return () => removeEventListener("resize", cb);
    },
    () => `${innerWidth}x${innerHeight}`,
    () => "0x0",
  );
  const [W, H] = size.split("x").map(Number);
  return { W, H };
}

/** The visitor's "reduce motion" setting. */
export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia("(prefers-reduced-motion: reduce)");
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/**
 * The screen in the units layouts are worked out in: the real size divided by the scale. Draw with these and give the
 * element `zoom: s`. `ref` is the fixed reference size, for arrangements that must be identical on every screen.
 */
export function useStage() {
  const real = useViewport();
  const s = stageScale(real.W, real.H);
  const ref = real.W < 768 ? REFERENCE.phone : real.H > real.W ? REFERENCE.tablet : REFERENCE.desktop;
  const refDialW = Math.min(ref.W * (ref.W < 768 ? 0.72 : 0.94), ref.H * 0.72, 600);
  return { s, W: real.W / s, H: real.H / s, dialW: dialWidth(real.W, real.H) / s, ref, refDialW };
}
