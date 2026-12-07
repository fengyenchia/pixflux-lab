"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { animate, useReducedMotion } from "motion/react";

export function DocsContent({ children }: { children: ReactNode }) {
  const article = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const element = article.current;
    let current: ReturnType<typeof animate> | undefined;
    const transition = () => {
      current?.stop();
      if (
        element &&
        !reduced &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        current = animate(
          element,
          { opacity: [0.45, 1], y: [6, 0] },
          { duration: 0.4, ease: "easeOut" },
        );
      }
    };
    window.addEventListener("pixflux:docs-section", transition);
    return () => {
      current?.stop();
      window.removeEventListener("pixflux:docs-section", transition);
      element?.style.removeProperty("opacity");
      element?.style.removeProperty("transform");
    };
  }, [reduced]);
  return (
    <article ref={article} className="w-full min-w-0 max-w-[48rem] space-y-8">
      {children}
    </article>
  );
}
