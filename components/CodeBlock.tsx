"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { IconCopy, IconCheck } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
export function CodeBlock({ children }: { children: string }) {
  const reduced = useReducedMotion();
  const [status,setStatus] = useState("");
  return <div className="relative my-4 overflow-hidden rounded-lg border bg-card">
    <Button variant="ghost" size="icon" className="absolute top-1 right-1 min-h-11 min-w-11 bg-card" title={status === "已複製" ? "已複製" : "複製程式碼"} aria-label={status === "已複製" ? "已複製" : "複製程式碼"} onClick={async()=>{try{await navigator.clipboard.writeText(children);setStatus("已複製");}catch{setStatus("無法複製，請手動選取程式碼");}}}><AnimatePresence mode="wait" initial={false}><motion.span key={status === "已複製" ? "copied" : "copy"} className="flex items-center justify-center" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ duration: reduced ? 0 : 0.12 }}>{status === "已複製" ? <IconCheck/> : <IconCopy/>}</motion.span></AnimatePresence></Button>
    <span role="status" className="sr-only">{status === "已複製" ? status : ""}</span>
    <pre className="overflow-x-auto p-4 pr-16 font-mono text-sm leading-relaxed"><code>{children}</code></pre>
    {status && status !== "已複製" && <p role="alert" className="px-4 pb-4 text-sm text-destructive">{status}</p>}
  </div>;
}
