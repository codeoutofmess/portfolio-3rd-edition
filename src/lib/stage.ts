/**
 * One scale per kind of screen. Every layout is drawn for a reference size and then scaled as a whole, so it looks the
 * same on any screen of that kind, full screen or not. Kept free of imports and outer references: layout.tsx also runs
 * this function's source in the page, before first paint, to set the CSS variable --s.
 */
export const stageScale = (W: number, H: number) =>
  W < 768
    ? Math.max(0.85, Math.min(1.2, W / 390)) // phones (the floor keeps text readable)
    : H > W
      ? Math.max(0.9, Math.min(1.35, W / 820)) // tablets held upright
      : Math.max(0.65, Math.min(2, Math.min(W / 1440, H / 810))); // laptops and desktops

export const REFERENCE = { phone: { W: 390, H: 844 }, tablet: { W: 820, H: 1180 }, desktop: { W: 1440, H: 810 } };
