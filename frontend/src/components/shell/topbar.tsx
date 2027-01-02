
"use client";

import Link from "next/link";
import { Menu, ArrowUpRight, ChevronRight } from "lucide-react";
import { ZeraMark } from "@/components/brand/zera-mark";

type TopbarProps = {
  onMenuClick: () => void;
  title: string;
  description: string;
};

export function Topbar({
  onMenuClick,
  title,
  description,
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[var(--border)] bg-[#F5F2EC]/95 px-5 backdrop-blur-xl sm:px-8 lg:px-10">

      {/* Page context */}
      <div className="flex min-w-0 items-center gap-4">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--foreground)] transition hover:border-[var(--border-strong)] lg:hidden"
        >
          <Menu size={18} />
        </button>

        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-2 text-[9px] font-bold tracking-[1.5px] text-[var(--foreground-muted)]">
            <span>YOUR SPACE</span>
            <ChevronRight size={11} />
            <span className="text-[var(--accent-hover)]">{title.toUpperCase()}</span>
          </div>

          <p className="truncate text-[11px] text-[var(--foreground-secondary)]">
            {description}
          </p>
        </div>
      </div>

      {/* Agent entry */}
      <Link
        href="/tutor"
        className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 transition hover:border-[#EFC3A6] hover:bg-white sm:px-4"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)]">
          <ZeraMark width={21} height={21} aria-hidden="true" />
        </div>

        <div className="hidden sm:block">
          <p className="text-[11px] font-bold">Enter Zera</p>
          <p className="text-[9px] text-[var(--foreground-muted)]">
            Learning intelligence
          </p>
        </div>

        <ArrowUpRight
          size={15}
          className="text-[var(--foreground-muted)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
        />
      </Link>
    </header>
  );
}
