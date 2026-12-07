import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { IconArrowUpRight, IconBook2 } from "@tabler/icons-react";
import { buttonVariants } from "@/components/ui/button";
import { ScrollHeader } from "./ScrollHeader";

export function Header({ active, actions }: { active?: "docs" | "editor"; actions?: ReactNode }) {
  return (
    <ScrollHeader>
      <div className="page-container flex h-14 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label="PixFlux Lab 首頁"
          className="flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold tracking-tight sm:text-base"
        >
          <Image src="/logo-bloom-v2.png" alt="" width={24} height={24} className="size-6 shrink-0" />
          PixFlux <span className="font-normal text-muted-foreground">Lab</span>
        </Link>
        <nav
          aria-label="主要導覽"
          className="flex shrink-0 items-center gap-3 text-sm sm:gap-6"
        >
          <Link
            href="/docs"
            aria-label="使用文件"
            aria-current={active === "docs" ? "page" : undefined}
            className="inline-flex min-h-11 min-w-11 items-center justify-center hover:text-primary sm:min-w-0"
          >
            <IconBook2 className="size-4 sm:hidden" aria-hidden />
            <span className="hidden sm:inline">使用文件</span>
          </Link>
          {actions ?? <Link
            href="/editor"
            aria-current={active === "editor" ? "page" : undefined}
            className={buttonVariants({ size: "lg", className: "gap-1.5 px-3" })}
          >
            開始創作
            <IconArrowUpRight className="size-4" />
          </Link>}
        </nav>
      </div>
    </ScrollHeader>
  );
}
