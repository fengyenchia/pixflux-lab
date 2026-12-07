"use client";
import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IconChevronDown } from "@tabler/icons-react";

export function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduced = useReducedMotion();
  return <div className="rounded-lg border bg-card p-4">
    <button type="button" id={`${id}-title`} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-3 text-left text-sm font-medium">
      {title}<motion.span aria-hidden animate={{ rotate: open ? 180 : 0 }} transition={{ duration: reduced ? 0 : 0.2 }}><IconChevronDown className="size-4" /></motion.span>
    </button>
    <AnimatePresence initial={false}>{open && <motion.div id={id} role="region" aria-labelledby={`${id}-title`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.2 }} className="overflow-hidden">{children}</motion.div>}</AnimatePresence>
  </div>;
}
