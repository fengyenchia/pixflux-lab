"use client";

import type { ReactNode } from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";

export interface SelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export function Select({ id, label, value, options, onValueChange }: {
  id: string;
  label: string;
  value: string;
  options: SelectOption[];
  onValueChange: (value: string) => void;
}) {
  return (
    <SelectPrimitive.Root items={options} value={value} onValueChange={(next) => { if (next !== null) onValueChange(next); }}>
      <SelectPrimitive.Trigger id={id} aria-label={label} className="flex min-h-8 w-full items-center justify-between gap-2 rounded-md border border-input bg-card px-2 text-left text-sm font-normal transition-colors hover:bg-accent focus-visible:border-primary motion-reduce:transition-none">
        <SelectPrimitive.Value />
        <SelectPrimitive.Icon><IconChevronDown className="size-4 text-muted-foreground" aria-hidden /></SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner align="start" sideOffset={4} alignItemWithTrigger={false} className="z-50">
          <SelectPrimitive.Popup className="max-h-[min(20rem,var(--available-height))] w-[var(--anchor-width)] overflow-y-auto rounded-md border bg-card p-1 text-foreground shadow-md outline-none">
            <SelectPrimitive.List>
              {options.map((option) => (
                <SelectPrimitive.Item key={option.value} value={option.value} disabled={option.disabled} className="relative flex min-h-8 cursor-pointer items-center rounded-sm py-1 pr-8 pl-2 text-sm outline-none select-none data-highlighted:bg-accent data-selected:bg-primary/10 data-selected:text-primary data-disabled:pointer-events-none data-disabled:opacity-50">
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className="absolute right-2 flex items-center text-primary"><IconCheck className="size-4" aria-hidden /></SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}
