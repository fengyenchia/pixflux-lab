"use client";

import { Children, isValidElement, useId } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { Select, type SelectOption } from "@/components/ui/select";

export function RangeControl({ label, value, min, max, step = 1, unit = "", onChange }: {
  label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (value: number) => void;
}) {
  const id = useId();
  const decimals = step.toString().split(".")[1]?.length ?? 0;
  const displayValue = Number(value.toFixed(decimals));
  return <div className="space-y-1">
    <div className="flex items-center justify-between gap-2">
      <label htmlFor={id} className="text-sm">{label}</label>
      <div className="flex items-center gap-1 rounded-md border border-border px-1">
        <input aria-label={`${label}數值`} className="h-7 min-w-0 bg-transparent p-0 text-right text-xs tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" style={{ width: `${String(displayValue).length + 0.5}ch` }} type="number" min={min} max={max} step={step} value={displayValue}
          onChange={(event) => { if (event.target.value !== "") onChange(Math.min(max, Math.max(min, Number(event.target.value)))); }} />
        {unit && <span className="text-xs text-muted-foreground">{unit}</span>}
      </div>
    </div>
    <input id={id} className="h-8 w-full cursor-pointer accent-primary lg:h-5" type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(Number(event.target.value))} />
  </div>;
}

export function ToggleControl({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  const reduced = useReducedMotion();
  return <label className="flex min-h-11 cursor-pointer items-center justify-between gap-2 text-sm lg:min-h-8">
    <span>{label}</span>
    <input type="checkbox" role="switch" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    <span aria-hidden className="relative h-5 w-9 shrink-0 rounded-full bg-input transition-colors peer-checked:bg-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary motion-reduce:transition-none"><motion.span initial={false} animate={{ x: checked ? 16 : 0 }} transition={{ duration: reduced ? 0 : 0.18 }} className="absolute top-0.5 left-0.5 size-4 rounded-full bg-white" /></span>
  </label>;
}

export function SelectControl({ label, value, children, onChange }: { label: string; value: string; children: ReactNode; onChange: (value: string) => void }) {
  const id = useId();
  const options: SelectOption[] = Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ value: string | number; children: ReactNode; disabled?: boolean }>(child) || child.type !== "option") return [];
    return [{ value: String(child.props.value), label: child.props.children, disabled: child.props.disabled }];
  });
  return <div className="space-y-1 text-sm"><label htmlFor={id} className="block">{label}</label>
    <Select id={id} label={label} value={value} options={options} onValueChange={onChange} />
  </div>;
}

export function ColorControl({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const id = useId();
  return <div className="flex min-h-11 items-center justify-between gap-2 text-sm lg:min-h-8"><label htmlFor={id}>{label}</label>
    <span className="flex items-center gap-2"><span className="text-xs text-muted-foreground uppercase">{value}</span><input id={id} className="size-8 cursor-pointer rounded-md border border-input bg-card p-0.5" type="color" value={value} onChange={(event) => onChange(event.target.value)} /></span>
  </div>;
}
export function ControlGroup({ title, children }: { title: string; children: ReactNode }) {
  return <fieldset className="space-y-2 border-b border-border pb-3 last:border-0"><legend className="mb-2 text-sm font-semibold">{title}</legend>{children}</fieldset>;
}
