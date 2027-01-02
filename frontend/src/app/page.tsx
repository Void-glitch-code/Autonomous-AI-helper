
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CircleHelp,
  Compass,
  GraduationCap,
  MessageSquareText,
  Network,
  Target,
} from "lucide-react";

import { AppShell } from "@/components/shell/app-shell";
import { ZeraMark } from "@/components/brand/zera-mark";

const workspaceModules = [
  {
    number: "01",
    name: "Learning path",
    description: "Structure your journey from fundamentals to mastery.",
    detail: "PLAN YOUR DEVELOPMENT",
    href: "/roadmap",
    icon: Compass,
  },
  {
    number: "02",
    name: "Knowledge studio",
    description: "Explore concepts and develop deeper understanding.",
    detail: "LEARN WITH ZERA",
    href: "/tutor",
    icon: BrainCircuit,
  },
  {
    number: "03",
    name: "Skill intelligence",
    description: "Identify strengths, weaknesses and opportunities.",
    detail: "UNDERSTAND YOUR SKILLS",
    href: "/skills",
    icon: Network,
  },
  {
    number: "04",
    name: "Interview laboratory",
    description: "Practise technical communication and problem solving.",
    detail: "TEST YOUR KNOWLEDGE",
    href: "/interviews",
    icon: GraduationCap,
  },
];

const learningStages = [
  {
    id: "01",
    title: "Discover",
    description: "Establish your direction",
    state: "BEGIN HERE",
  },
  {
    id: "02",
    title: "Understand",
    description: "Develop core knowledge",
    state: "UPCOMING",
  },
  {
    id: "03",
    title: "Apply",
    description: "Practise what you learn",
    state: "UPCOMING",
  },
  {
    id: "04",
    title: "Demonstrate",
    description: "Validate your abilities",
    state: "UPCOMING",
  },
];

export default function Home() {
  return (
    <AppShell>
      <div className="space-y-6">

        {/* Context header */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[9px] font-bold tracking-[2px] text-[var(--accent-hover)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              PATHWAY / INTELLIGENCE SYSTEM
            </div>
            <h1 className="mt-3 text-3xl sm:text-4xl">
              Command centre<span className="text-[var(--accent)]">.</span>
            </h1>
            <p className="mt-2 text-xs text-[var(--foreground-secondary)]">
              One environment. Every step of your learning journey.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[var(--warning)]" />
            <span className="text-[10px] text-[var(--foreground-secondary)]">
              Learner profile not configured
            </span>
          </div>
        </section>

        {/* Main command centre */}
        <section className="grid overflow-hidden rounded-[26px] border border-[#34352F] bg-[#20211F] text-white shadow-[0_20px_60px_rgba(25,25,20,0.12)] lg:grid-cols-[minmax(0,1fr)_320px]">

          {/* Primary Zera workspace */}
          <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden p-6 sm:p-9 lg:p-10">

            <div className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full bg-[#F47B35]/10 blur-[100px]" />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06]">
                    <ZeraMark width={27} height={27} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wide">Zera</p>
                    <p className="mt-0.5 text-[9px] tracking-wide text-white/40">
                      AUTONOMOUS LEARNING INTELLIGENCE
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-white/10 px-3 py-1.5 text-[9px] tracking-wider text-white/40">
                  AGENT WORKSPACE
                </span>
              </div>

              <div className="mt-14 max-w-xl">
                <p className="text-[10px] font-bold tracking-[2px] text-[#F49A65]">
                  YOUR LEARNING STARTS WITH A QUESTION
                </p>

                <h2 className="mt-5 text-[clamp(2.5rem,4.5vw,4.2rem)] leading-[1.08] text-white">
                  Knowledge is
                  <br />
                  not the destination.
                  <br />
                  <span className="text-[#F49A65]">Capability is.</span>
                </h2>

                <p className="mt-5 max-w-md text-xs leading-7 text-white/50">
                  Work with Zera to organise your learning, investigate
                  difficult concepts and develop the ability to apply
                  what you know.
                </p>
              </div>
            </div>

            {/* Agent entry */}
            <div className="relative mt-12 max-w-2xl">
              <Link
                href="/tutor"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition hover:border-[#F47B35]/50 hover:bg-white/[0.08] sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47B35] text-white">
                    <MessageSquareText size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">
                      Enter your learning workspace
                    </p>
                    <p className="mt-1 truncate text-[10px] text-white/40">
                      Ask, explore and work through concepts with Zera
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={19}
                  className="shrink-0 text-[#F49A65] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </Link>

              <p className="mt-3 text-[9px] text-white/30">
                ZERA / YOUR PERSONAL LEARNING AGENT
              </p>
            </div>
          </div>

          {/* Intelligence rail */}
          <aside className="relative flex flex-col border-t border-white/10 bg-[#292A25] p-6 sm:p-8 lg:border-l lg:border-t-0">

            <div className="flex items-center justify-between">
              <p className="text-[9px] font-bold tracking-[1.8px] text-white/45">
                INTELLIGENCE RAIL
              </p>
              <BrainCircuit size={17} className="text-[#F49A65]" />
            </div>

            <div className="mt-9 flex flex-col items-center">
              <div className="relative flex h-36 w-36 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-white/[0.07]" />
                <div className="absolute inset-3 rounded-full border border-white/[0.08]" />
                <div className="absolute inset-6 rounded-full border border-[#F47B35]/20" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] border border-white/10 bg-[#36372F] shadow-xl">
                  <ZeraMark width={58} height={58} aria-hidden="true" />
                </div>
              </div>

              <p className="mt-4 text-sm font-semibold">Zera intelligence</p>
              <p className="mt-1 text-[10px] text-white/40">
                Your learning companion
              </p>
            </div>

            <div className="mt-9 border-t border-white/10 pt-6">
              <p className="text-[9px] font-bold tracking-[1.5px] text-white/35">
                LEARNER PROFILE
              </p>

              <div className="mt-5 space-y-5">
                {[
                  { label: "Learning objective", value: "Not defined" },
                  { label: "Knowledge baseline", value: "Not assessed" },
                  { label: "Learning activity", value: "No sessions yet" },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-white/45">
                      {item.label}
                    </span>
                    <span className="text-xs font-semibold text-white/85">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="/diagnostics"
              className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 text-[10px] font-semibold text-[#F49A65] transition hover:text-white"
            >
              Explore learner diagnostics
              <ArrowUpRight size={15} />
            </Link>
          </aside>
        </section>

        {/* Learning journey */}
        <section className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[9px] font-bold tracking-[2px] text-[var(--accent-hover)]">
                THE LEARNING ENGINE
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl">
                From curiosity to capability.
              </h2>
              <p className="mt-2 text-xs text-[var(--foreground-secondary)]">
                The four stages of a structured learning journey.
              </p>
            </div>

            <Link
              href="/roadmap"
              className="inline-flex items-center gap-2 text-xs font-bold text-[var(--accent-hover)] hover:gap-3"
            >
              Open roadmap <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-9 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {learningStages.map((stage, index) => (
              <div key={stage.id} className="relative">
                <div
                  className={`relative min-h-[155px] rounded-2xl border p-5 ${
                    index === 0
                      ? "border-[#EFC3A6] bg-[#FCF0E7]"
                      : "border-[var(--border)] bg-[var(--background)]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-[var(--foreground-muted)]">
                      0{index + 1} /
                    </span>
                    {index === 0 ? (
                      <Target size={17} className="text-[var(--accent)]" />
                    ) : (
                      <CircleHelp size={16} className="text-[var(--foreground-muted)]" />
                    )}
                  </div>

                  <h3 className="mt-7 text-lg">{stage.title}</h3>
                  <p className="mt-1 text-[10px] text-[var(--foreground-secondary)]">
                    {stage.description}
                  </p>

                  <p className={`mt-4 text-[9px] font-bold tracking-[1.2px] ${
                    index === 0
                      ? "text-[var(--accent-hover)]"
                      : "text-[var(--foreground-muted)]"
                  }`}>
                    {stage.state}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[9px] text-[var(--foreground-muted)]">
            Conceptual framework. Your actual learning stages will be
            established from your objectives.
          </p>
        </section>

        {/* Workspace modules */}
        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold tracking-[2px] text-[var(--accent-hover)]">
                SYSTEM MODULES
              </p>
              <h2 className="mt-2 text-2xl">Your workspace.</h2>
            </div>
            <span className="text-[10px] text-[var(--foreground-muted)]">
              SELECT A MODULE TO EXPLORE
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {workspaceModules.map((module) => {
              const Icon = module.icon;

              return (
                <Link
                  key={module.number}
                  href={module.href}
                  className="group relative flex min-h-[215px] flex-col overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 transition duration-200 hover:-translate-y-1 hover:border-[#EFC3A6] hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-[var(--foreground-muted)]">
                      / {module.number}
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-[var(--foreground-muted)] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                    />
                  </div>

                  <div className="mt-7 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon size={19} />
                  </div>

                  <div className="mt-auto pt-6">
                    <p className="text-[8px] font-bold tracking-[1.3px] text-[var(--accent-hover)]">
                      {module.detail}
                    </p>
                    <h3 className="mt-1 text-base">{module.name}</h3>
                    <p className="mt-2 text-[10px] leading-5 text-[var(--foreground-secondary)]">
                      {module.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] py-5 text-[9px] font-semibold tracking-[1.4px] text-[var(--foreground-muted)]">
          <span>PATHWAY / AUTONOMOUS LEARNING ENVIRONMENT</span>
          <span>BUILT AROUND UNDERSTANDING.</span>
        </footer>
      </div>
    </AppShell>
  );
}
