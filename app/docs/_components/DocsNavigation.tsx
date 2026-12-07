"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function DocsNavigation({ sections }: { sections: string[][] }) {
  const [active, setActive] = useState(sections[0]?.[0] ?? "");
  const pending = useRef<string | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    let release = 0;
    const update = () => {
      frame = 0;
      if (pending.current) return;
      let current = sections[0]?.[0] ?? "";
      for (const [id] of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 120) current = id;
      }
      if (
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2
      ) {
        current = sections.at(-1)?.[0] ?? current;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const unlock = () => {
      pending.current = null;
      schedule();
    };
    const selected = () => {
      window.clearTimeout(release);
      release = window.setTimeout(unlock, 1200);
    };
    window.addEventListener("wheel", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("scrollend", unlock);
    window.addEventListener("pixflux:docs-section", selected);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    const observer = new ResizeObserver(schedule);
    for (const [id] of sections) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    schedule();
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.clearTimeout(release);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("scrollend", unlock);
      window.removeEventListener("pixflux:docs-section", selected);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [sections]);

  return (
    <nav
      aria-label="文件章節"
      className="sticky top-6 flex flex-wrap gap-2 lg:flex-col"
    >
      {sections.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "location" : undefined}
          onClick={(event) => {
            event.preventDefault();
            pending.current = id;
            setActive(id);
            window.history.pushState(null, "", `#${id}`);
            document
              .getElementById(id)
              ?.scrollIntoView({
                behavior: reduced ? "auto" : "smooth",
                block: "start",
              });
            window.dispatchEvent(new Event("pixflux:docs-section"));
          }}
          className={`relative isolate rounded-md px-3 py-3 text-sm transition-colors motion-reduce:transition-none ${active === id ? "font-medium text-primary" : "hover:bg-accent"}`}
        >
          {active === id && (
            <motion.span
              layoutId="docs-active-section"
              aria-hidden
              className="pointer-events-none absolute inset-0 -z-10 rounded-md bg-primary/10"
              transition={{ duration: reduced ? 0 : 0.22 }}
            />
          )}
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
