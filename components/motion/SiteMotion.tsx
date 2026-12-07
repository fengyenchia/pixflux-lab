"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";

export function SiteMotion() {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    const main = Array.from(document.getElementById("site-motion")?.querySelectorAll("main") ?? []).find(element => element.getClientRects().length > 0);
    if (!main || typeof main.animate !== "function" || reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Descendants can still be hydrating. Animate presentation without writing
    // inline attributes that would disagree with their server-rendered HTML.
    const animation = main.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 250, easing: "ease-out" });
    return () => { animation.cancel(); };
  }, [pathname, reduced]);

  return null;
}
