"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export function RevealSection({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  const reduced = useReducedMotion();
  return <motion.section className={className} aria-label={label} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: reduced ? 0 : 0.35 }}>{children}</motion.section>;
}
export function RevealCard({ children, className, index = 0 }: { children: ReactNode; className?: string; index?: number }) {
  const reduced = useReducedMotion();
  return <motion.article className={className} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : index * 0.05 }}>{children}</motion.article>;
}
export function RevealPanel({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  const reduced = useReducedMotion();
  return <motion.div id={id} className={className} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.2 }} viewport={{ amount: 0.05 }}>{children}</motion.div>;
}
