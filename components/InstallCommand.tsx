"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CodeBlock } from "./CodeBlock";
import { PIXI_VERSION } from "@/features/exporter/generate-readme";

const commands = {
  npm: `npm install pixi.js@${PIXI_VERSION}`,
  pnpm: `pnpm add pixi.js@${PIXI_VERSION}`,
  yarn: `yarn add pixi.js@${PIXI_VERSION}`,
  bun: `bun add pixi.js@${PIXI_VERSION}`,
};
const managers = Object.keys(commands) as (keyof typeof commands)[];

export function InstallCommand() {
  const reduced = useReducedMotion();
  const [manager, setManager] = useState<keyof typeof commands>("npm");
  const id = useId();
  return (
    <div>
      <div role="tablist" aria-label="套件管理工具" className="flex gap-1 border-b">
        {managers.map((name, index) => (
          <button
            key={name}
            type="button"
            role="tab"
            id={`${id}-${name}`}
            aria-selected={manager === name}
            aria-controls={`${id}-command`}
            tabIndex={manager === name ? 0 : -1}
            className={`relative min-h-8 border-b-2 border-transparent px-3 text-sm transition-colors motion-reduce:transition-none ${manager === name ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
            onClick={() => setManager(name)}
            onKeyDown={(event) => {
              let next: number;
              if (event.key === "ArrowRight") next = (index + 1) % managers.length;
              else if (event.key === "ArrowLeft") next = (index - 1 + managers.length) % managers.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = managers.length - 1;
              else return;
              event.preventDefault();
              setManager(managers[next]);
              document.getElementById(`${id}-${managers[next]}`)?.focus();
            }}
          >
            {name}
            {manager === name && <motion.span aria-hidden layoutId={`${id}-indicator`} className="absolute inset-x-0 bottom-0 h-0.5 bg-primary" transition={{ duration: reduced ? 0 : 0.2 }} />}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-command`} aria-labelledby={`${id}-${manager}`} tabIndex={0}>
        <AnimatePresence mode="wait" initial={false}><motion.div key={manager} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: reduced ? 0 : 0.12 }}><CodeBlock>{commands[manager]}</CodeBlock></motion.div></AnimatePresence>
      </div>
    </div>
  );
}
