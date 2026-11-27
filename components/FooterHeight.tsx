"use client";

import { useEffect, useRef } from "react";

export function FooterHeight({ children }: { children: React.ReactNode }) {
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const setHeight = () => {
      document.documentElement.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
    };

    setHeight();
    window.addEventListener("resize", setHeight);

    const observer = new ResizeObserver(setHeight);
    observer.observe(footer);

    return () => {
      window.removeEventListener("resize", setHeight);
      observer.disconnect();
    };
  }, []);

  return <div ref={footerRef}>{children}</div>;
}
