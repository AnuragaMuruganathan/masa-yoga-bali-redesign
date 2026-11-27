export function getLenis() {
  if (typeof window === "undefined") return null;
  return (window as unknown as { lenis?: { scrollTo: (target: string | HTMLElement, options?: object) => void } }).lenis ?? null;
}
