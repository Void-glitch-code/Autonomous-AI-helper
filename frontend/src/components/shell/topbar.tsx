
"use client";

import { Menu, Search, Command, Bell } from "lucide-react";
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
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
      <div className="flex min-w-0 items-center gap-4">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--foreground)] transition hover:border-[var(--border-strong)] lg:hidden"
        >
          <Menu size={19} />
        </button>

        <div className="min-w-0">
          <p className="truncate font-display text-[15px] font-semibold tracking-tight">
            {title}
          </p>
          <p className="hidden truncate text-[11px] text-[var(--foreground-muted)] sm:block">
            {description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <div
          aria-label="Workspace search, coming soon"
          className="hidden items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground-muted)] sm:flex"
        >
          <Search size={15} />
          <span>Search workspace</span>
          <span className="ml-3 flex items-center gap-1 rounded-md bg-[var(--background)] px-1.5 py-1 text-[10px]">
            <Command size={10} /> K
          </span>
        </div>

        <div
          aria-label="Notifications, coming soon"
          className="relative rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--foreground-secondary)]"
        >
          <Bell size={17} />
        </div>

        <div className="flex items-center gap-2.5 border-l border-[var(--border)] pl-3 sm:pl-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)]">
            <ZeraMark
              width={23}
              height={23}
              aria-hidden="true"
            />
          </div>

          <div className="hidden flex-col sm:flex">
            <span className="text-xs font-bold">Zera</span>
            <span className="text-[10px] text-[var(--foreground-muted)]">
              Learning intelligence
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
