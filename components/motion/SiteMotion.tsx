"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";

export function SiteMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    const main = Array.from(scope.current?.querySelectorAll("main") ?? []).find(element => element.getClientRects().length > 0);
    if (!main || typeof main.animate !== "function" || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Descendants can still be hydrating. Animate presentation without writing
    // inline attributes that would disagree with their server-rendered HTML.
    const animation = main.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 250, easing: "ease-out" });
    return () => { animation.cancel(); };
  }, [pathname, reduced]);

  return <MotionConfig reducedMotion="user" transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}>
    <div ref={scope} className="flex min-h-0 flex-1 flex-col">{children}</div>
  </MotionConfig>;
}
