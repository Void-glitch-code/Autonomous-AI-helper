
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  ChartNoAxesCombined,
  Check,
  ChevronRight,
  Compass,
  GraduationCap,
  LayoutDashboard,
  Settings2,
  X,
  Layers3,
} from "lucide-react";
import { motion } from "framer-motion";
import { ZeraMark } from "@/components/brand/zera-mark";

const navigation = [
  {
    label: "YOUR SPACE",
    items: [
      { name: "Overview", href: "/", icon: LayoutDashboard },
      { name: "Learning path", href: "/roadmap", icon: Compass },
      { name: "My skills", href: "/skills", icon: ChartNoAxesCombined },
    ],
  },
  {
    label: "DEVELOPMENT",
    items: [
      { name: "AI Tutor", href: "/tutor", icon: BrainCircuit },
      { name: "Interviews", href: "/interviews", icon: GraduationCap },
      { name: "Resources", href: "/resources", icon: BookOpen },
    ],
  },
  {
    label: "INTELLIGENCE",
    items: [
      { name: "Diagnostics", href: "/diagnostics", icon: Activity },
    ],
  },
];

type SidebarProps = {
  mobileOpen: boolean;
  onClose: () => void;
};

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [workspaceOpen, setWorkspaceOpen] = useState(false);

  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-[#171815]/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <motion.aside
        initial={false}
        animate={{ x: mobileOpen ? 0 : undefined }}
        className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-[var(--border)] bg-[#FBFAF7] transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Workspace selector */}
        <div className="relative px-5 pb-6 pt-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setWorkspaceOpen((open) => !open)}
              aria-expanded={workspaceOpen}
              aria-haspopup="true"
              className="group flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-transparent p-2 text-left transition hover:border-[var(--border)] hover:bg-white"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#252622]">
                <Layers3 size={19} className="text-[#F49A65]" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold tracking-tight text-[var(--foreground)]">
                  Personal workspace
                </p>
                <p className="mt-0.5 text-[10px] text-[var(--foreground-muted)]">
                  Private learning environment
                </p>
              </div>

              <ArrowDown
                size={14}
                className={`shrink-0 text-[var(--foreground-muted)] transition ${
                  workspaceOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <button
              onClick={onClose}
              aria-label="Close menu"
              className="ml-1 rounded-lg p-2 text-[var(--foreground-secondary)] hover:bg-[var(--surface-muted)] lg:hidden"
            >
              <X size={18} />
            </button>
          </div>

          {workspaceOpen && (
            <div className="absolute left-5 right-5 top-[82px] z-[60] overflow-hidden rounded-xl border border-[var(--border)] bg-white p-2 shadow-[0_16px_40px_rgba(30,28,22,0.12)]">
              <div className="px-3 py-2">
                <p className="text-[9px] font-bold tracking-[1.5px] text-[var(--foreground-muted)]">
                  CURRENT WORKSPACE
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-lg bg-[var(--background)] px-3 py-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#252622]">
                  <Layers3 size={15} className="text-[#F49A65]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold">Personal workspace</p>
                  <p className="text-[10px] text-[var(--foreground-muted)]">
                    Active environment
                  </p>
                </div>
                <Check size={15} className="text-[var(--accent)]" />
              </div>

              <Link
                href="/settings"
                onClick={() => {
                  setWorkspaceOpen(false);
                  onClose();
                }}
                className="mt-1 flex items-center gap-3 rounded-lg px-3 py-3 text-xs font-medium text-[var(--foreground-secondary)] transition hover:bg-[var(--background)] hover:text-[var(--foreground)]"
              >
                <Settings2 size={15} />
                Workspace settings
                <ArrowUpRight size={13} className="ml-auto" />
              </Link>
            </div>
          )}
        </div>

        {/* Zera identity */}
        <div className="mx-5 mb-8 flex items-center gap-2.5 border-b border-[var(--border)] pb-5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)]">
            <ZeraMark width={19} height={19} aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-tight">Zera</p>
            <p className="text-[9px] text-[var(--foreground-muted)]">
              Learning intelligence
            </p>
          </div>
          <span className="ml-auto text-[9px] font-semibold tracking-wider text-[var(--foreground-muted)]">
            AI
          </span>
        </div>

        {/* Navigation */}
        <nav
          aria-label="Main navigation"
          className="flex-1 space-y-8 overflow-y-auto px-5 pb-5"
        >
          {navigation.map((group) => (
            <section key={group.label}>
              <p className="mb-3 px-2 text-[9px] font-bold tracking-[1.8px] text-[var(--foreground-muted)]">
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
                      className={`group relative flex items-center gap-3 rounded-lg px-3 py-3 text-[12px] transition-colors ${
                        active
                          ? "font-bold text-[var(--foreground)]"
                          : "font-medium text-[var(--foreground-secondary)] hover:bg-white hover:text-[var(--foreground)]"
                      }`}
                    >
                      {active && (
                        <motion.div
                          layoutId="active-navigation"
                          className="absolute inset-0 rounded-lg border border-[#EBC8B1] bg-[#F8EDE4]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      )}

                      <Icon
                        size={16}
                        strokeWidth={active ? 2.2 : 1.7}
                        className={`relative z-10 ${
                          active
                            ? "text-[var(--accent-hover)]"
                            : "text-[var(--foreground-muted)] group-hover:text-[var(--foreground)]"
                        }`}
                      />
                      <span className="relative z-10">{item.name}</span>

                      {active && (
                        <ChevronRight
                          size={14}
                          className="relative z-10 ml-auto text-[var(--accent)]"
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}

          <section>
            <p className="mb-3 px-2 text-[9px] font-bold tracking-[1.8px] text-[var(--foreground-muted)]">
              HISTORY
            </p>
            <Link
              href="/logs"
              onClick={onClose}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-[12px] font-medium transition hover:bg-white ${
                pathname === "/logs"
                  ? "bg-[#F8EDE4] font-bold text-[var(--foreground)]"
                  : "text-[var(--foreground-secondary)]"
              }`}
            >
              <Activity size={16} className="text-[var(--foreground-muted)]" />
              Activity log
            </Link>
          </section>
        </nav>

        {/* Account footer */}
        <div className="border-t border-[var(--border)] p-5">
          <Link
            href="/settings"
            onClick={onClose}
            aria-current={pathname === "/settings" ? "page" : undefined}
            className="group flex items-center gap-3 rounded-lg px-2 py-3 text-xs font-semibold text-[var(--foreground-secondary)] transition hover:bg-white hover:text-[var(--foreground)]"
          >
            <Settings2 size={17} />
            Settings
            <ArrowUpRight
              size={14}
              className="ml-auto text-[var(--foreground-muted)] transition group-hover:text-[var(--accent)]"
            />
          </Link>

          <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#F0EEE8] p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#252622] font-display text-sm font-semibold text-white">
              P
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold">Your workspace</p>
              <p className="text-[9px] text-[var(--foreground-muted)]">
                Personal account
              </p>
            </div>
            <ArrowUpRight size={13} className="text-[var(--foreground-muted)]" />
          </div>
        </div>
      </motion.aside>
    </>
  );
}
