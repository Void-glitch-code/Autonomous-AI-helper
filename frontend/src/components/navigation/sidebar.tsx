
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BookOpen,
  BrainCircuit,
  ChartNoAxesCombined,
  ClipboardList,
  Compass,
  GraduationCap,
  LayoutDashboard,
  Settings2,
  X,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { ZeraMark } from "@/components/brand/zera-mark";

const navigation = [
  {
    label: "WORKSPACE",
    items: [
      { name: "Overview", href: "/", icon: LayoutDashboard },
      { name: "Learning path", href: "/roadmap", icon: Compass },
      { name: "My skills", href: "/skills", icon: ChartNoAxesCombined },
    ],
  },
  {
    label: "LEARNING",
    items: [
      { name: "AI Tutor", href: "/tutor", icon: BrainCircuit },
      { name: "Interviews", href: "/interviews", icon: GraduationCap },
      { name: "Resources", href: "/resources", icon: BookOpen },
    ],
  },
  {
    label: "INSIGHTS",
    items: [
      { name: "Diagnostics", href: "/diagnostics", icon: Activity },
      { name: "Activity log", href: "/logs", icon: ClipboardList },
    ],
  },
];

type SidebarProps = {
  mobileOpen: boolean;
  onClose: () => void;
};

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <motion.aside
        initial={false}
        animate={{ x: mobileOpen ? 0 : undefined }}
        className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Platform identity */}
        <div className="flex h-[84px] items-center justify-between px-7">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#252622]">
              <ZeraMark width={27} height={27} aria-hidden="true" />
            </div>

            <div>
              <p className="font-display text-[20px] font-bold tracking-[-0.9px]">
                pathway<span className="text-[var(--accent)]">.</span>
              </p>
              <p className="text-[9px] font-semibold uppercase tracking-[1.8px] text-[var(--foreground-muted)]">
                Learning workspace
              </p>
            </div>
          </Link>

          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-2 text-[var(--foreground-secondary)] transition hover:bg-[var(--surface-muted)] lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        {/* Zera identity panel */}
        <div className="mx-5 mb-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)]">
              <ZeraMark width={23} height={23} aria-hidden="true" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold tracking-tight">
                Zera
              </p>
              <p className="text-[10px] text-[var(--foreground-muted)]">
                Autonomous learning agent
              </p>
            </div>

            <div
              className="h-2 w-2 rounded-full bg-[var(--success)]"
              aria-label="Agent interface available"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex-1 space-y-7 overflow-y-auto px-4 pb-5"
        >
          {navigation.map((group) => (
            <section key={group.label}>
              <p className="mb-2 px-3 text-[10px] font-bold tracking-[1.8px] text-[var(--foreground-muted)]">
                {group.label}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const active = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex items-center gap-3 rounded-xl px-3 py-[11px] text-[13px] font-semibold transition-colors ${
                        active
                          ? "bg-[var(--accent-soft)] text-[var(--accent-hover)]"
                          : "text-[var(--foreground-secondary)] hover:bg-[var(--background)] hover:text-[var(--foreground)]"
                      }`}
                    >
                      {active && (
                        <motion.div
                          layoutId="active-navigation"
                          className="absolute inset-0 rounded-xl border border-[#f4c7a9]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      )}

                      <Icon
                        size={17}
                        strokeWidth={active ? 2.3 : 1.8}
                        className="relative"
                      />

                      <span className="relative">{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-[var(--border)] p-4">
          <Link
            href="/settings"
            onClick={onClose}
            aria-current={pathname === "/settings" ? "page" : undefined}
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-[var(--foreground-secondary)] transition hover:bg-[var(--background)] hover:text-[var(--foreground)]"
          >
            <Settings2 size={18} />
            Settings
            <ArrowUpRight
              size={14}
              className="ml-auto text-[var(--foreground-muted)]"
            />
          </Link>

          <div className="mt-3 flex items-center gap-3 rounded-xl bg-[var(--background)] p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#252622] font-display text-sm font-semibold text-white">
              P
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold">
                Your workspace
              </p>
              <p className="text-[10px] text-[var(--foreground-muted)]">
                Personal account
              </p>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
