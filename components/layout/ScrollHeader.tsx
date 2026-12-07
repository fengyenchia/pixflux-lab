"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export function ScrollHeader({ children }: { children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const header = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const position = () => Math.min(
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
      Math.max(0, window.scrollY),
    );
    let previous = position();
    let direction = 0;
    let distance = 0;
    let frame = 0;
    const syncPosition = () => {
      previous = position();
      direction = 0;
      distance = 0;
    };
    const update = () => {
      frame = 0;
      // Clamp touch overscroll so bouncing cannot reverse the scroll direction.
      const current = position();
      const delta = current - previous;
      previous = current;

      if (current <= 56) {
        distance = 0;
        direction = 0;
        setHidden(false);
        return;
      }
      if (!delta) return;

      const nextDirection = Math.sign(delta);
      distance = nextDirection === direction ? distance + Math.abs(delta) : Math.abs(delta);
      direction = nextDirection;

      if (nextDirection < 0 && distance >= 8) setHidden(false);
      else if (nextDirection > 0 && distance >= 40 && !header.current?.contains(document.activeElement)) setHidden(true);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const restore = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      syncPosition();
      setHidden(false);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", syncPosition);
    window.addEventListener("pageshow", restore);
    schedule();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", syncPosition);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  return (
    <motion.header
      ref={header}
      className="sticky top-0 z-40 shrink-0 bg-background"
      initial={false}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{
        duration: reducedMotion ? 0 : 0.32,
        ease: [0.4, 0, 0.2, 1],
      }}
      data-header-hidden={hidden}
      onFocusCapture={() => setHidden(false)}
    >
      {children}
    </motion.header>
  );
}
