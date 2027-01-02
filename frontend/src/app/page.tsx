
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  ChevronRight,
  CircleDot,
  Clock3,
  Compass,
  GraduationCap,
  Layers3,
  MoveUpRight,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

import { AppShell } from "@/components/shell/app-shell";
import { ZeraMark } from "@/components/brand/zera-mark";

const pathway = [
  {
    number: "01",
    title: "Foundations",
    subtitle: "Build the fundamentals",
    state: "START",
    progress: 0,
  },
  {
    number: "02",
    title: "Core knowledge",
    subtitle: "Understand the principles",
    state: "UP NEXT",
    progress: 0,
  },
  {
    number: "03",
    title: "Applied learning",
    subtitle: "Put knowledge into practice",
    state: "LOCKED",
    progress: 0,
  },
  {
    number: "04",
    title: "Mastery",
    subtitle: "Demonstrate your ability",
    state: "LOCKED",
    progress: 0,
  },
];

const capabilities = [
  {
    number: "01",
    title: "Learn with Zera",
    description: "Explore concepts, ask questions and work through difficult ideas.",
    href: "/tutor",
    icon: BrainCircuit,
    tag: "INTELLIGENCE",
  },
  {
    number: "02",
    title: "Build your skills",
    description: "Understand your strengths and identify where to improve.",
    href: "/skills",
    icon: Layers3,
    tag: "DEVELOPMENT",
  },
  {
    number: "03",
    title: "Prepare for interviews",
    description: "Practise explaining what you know with confidence.",
    href: "/interviews",
    icon: GraduationCap,
    tag: "PRACTICE",
  },
];

export default function Home() {
  return (
    <AppShell>
      <div className="space-y-8">

        {/* Opening */}
        <section className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[2.2px] text-[var(--accent-hover)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              PATHWAY / LEARNING INTELLIGENCE
            </div>

            <h1 className="max-w-3xl text-[clamp(2.8rem,5vw,4.8rem)]">
              Your potential.
              <br />
              <span className="text-[var(--accent)]">In motion.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--foreground-secondary)]">
              A space to think clearly, develop deliberately and turn
              knowledge into capability.
            </p>
          </div>

          <div className="flex items-center gap-3 pb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]">
              <CalendarDays size={17} className="text-[var(--foreground-secondary)]" />
            </div>
            <div>
              <p className="text-xs font-semibold">Your workspace</p>
              <p className="mt-0.5 text-[10px] text-[var(--foreground-muted)]">
                Personal learning environment
              </p>
            </div>
          </div>
        </section>

        {/* Zera command centre */}
        <section className="relative isolate overflow-hidden rounded-[28px] bg-[#1E201D] text-white shadow-[0_22px_65px_rgba(25,25,20,0.12)]">

          {/* Ambient lighting */}
          <div className="pointer-events-none absolute -right-20 -top-40 h-[420px] w-[420px] rounded-full bg-[#F47B35]/[0.12] blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-52 left-[25%] h-[350px] w-[350px] rounded-full bg-[#F47B35]/[0.07] blur-[100px]" />

          <div className="relative grid min-h-[390px] lg:grid-cols-[1.15fr_0.85fr]">

            {/* Agent introduction */}
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.045] px-3 py-2">
                  <ZeraMark width={19} height={19} aria-hidden="true" />
                  <span className="text-[9px] font-bold tracking-[1.8px] text-white/65">
                    AUTONOMOUS LEARNING INTELLIGENCE
                  </span>
                </div>

                <h2 className="mt-10 max-w-xl text-[clamp(2.4rem,4vw,4rem)] leading-[1.08] text-white">
                  Don&apos;t just
                  <br />
                  consume knowledge.
                  <br />
                  <span className="text-[#F49A65]">Understand it.</span>
                </h2>

                <p className="mt-5 max-w-md text-sm leading-7 text-white/50">
                  Zera helps you navigate your learning journey —
                  connecting concepts, finding gaps and guiding
                  your next move.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/tutor"
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#F47B35] px-5 py-3.5 text-xs font-bold text-white transition hover:bg-[#DF6828]"
                >
                  Enter Zera workspace
                  <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>

                <span className="text-[10px] text-white/35">
                  Your learning companion
                </span>
              </div>
            </div>

            {/* Agent visual */}
            <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden border-t border-white/[0.07] lg:border-l lg:border-t-0">
              <div className="absolute inset-0 opacity-40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,123,53,0.13),transparent_55%)]" />
              </div>

              {/* Fine concentric rings */}
              <div className="absolute h-[280px] w-[280px] rounded-full border border-white/[0.06]" />
              <div className="absolute h-[220px] w-[220px] rounded-full border border-white/[0.07]" />
              <div className="absolute h-[160px] w-[160px] rounded-full border border-white/[0.09]" />

              <div className="relative flex h-[130px] w-[130px] items-center justify-center rounded-[38px] border border-white/10 bg-[#30312B] shadow-[0_20px_80px_rgba(0,0,0,0.35)]">
                <div className="absolute inset-0 rounded-[38px] bg-[#F47B35]/[0.07] blur-xl" />
                <ZeraMark width={94} height={94} aria-hidden="true" />
              </div>

              <div className="absolute bottom-9 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#292A25]/90 px-4 py-2.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F49A65]" />
                <span className="text-[10px] font-medium text-white/70">
                  ZERA / LEARNING AGENT
                </span>
              </div>

              <span className="absolute right-7 top-7 font-mono text-[9px] tracking-[2px] text-white/25">
                P / 001
              </span>
            </div>
          </div>
        </section>

        {/* Learning intelligence */}
        <section className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">

          <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[var(--foreground-muted)]">
                  Your intelligence
                </p>
                <h2 className="mt-1 text-xl">Learning signals</h2>
              </div>
              <BrainCircuit size={21} className="text-[var(--accent)]" />
            </div>

            <p className="mt-5 text-xs leading-6 text-[var(--foreground-secondary)]">
              Your learning data will help Zera understand your development
              and identify where your attention is needed.
            </p>

            <div className="mt-6 space-y-4">
              {[
                { label: "Knowledge", value: "Not assessed" },
                { label: "Consistency", value: "No activity yet" },
                { label: "Skill growth", value: "Not assessed" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between border-b border-[var(--border)] pb-3 last:border-0 last:pb-0">
                  <span className="text-xs font-medium">{item.label}</span>
                  <span className="text-[10px] text-[var(--foreground-muted)]">{item.value}</span>
                </div>
              ))}
            </div>

            <Link
              href="/diagnostics"
              className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[var(--accent-hover)] transition hover:gap-3"
            >
              Explore diagnostics <ArrowRight size={14} />
            </Link>
          </div>

          {/* Current objective */}
          <div className="relative overflow-hidden rounded-[24px] border border-[var(--border)] bg-[#ECE7DE] p-6 sm:p-7">
            <div className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full border border-[#D9CFC1]" />
            <div className="pointer-events-none absolute -bottom-10 -right-3 h-40 w-40 rounded-full border border-[#D9CFC1]" />

            <div className="relative flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[var(--foreground-muted)]">
                  Direction / 01
                </p>
                <h2 className="mt-1 text-xl">Define your objective</h2>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/70 text-[var(--accent)]">
                <Target size={20} />
              </div>
            </div>

            <div className="relative mt-8 max-w-lg">
              <h3 className="text-2xl leading-tight sm:text-3xl">
                What do you want to become capable of?
              </h3>

              <p className="mt-4 max-w-md text-xs leading-6 text-[var(--foreground-secondary)]">
                Start with a goal. Zera can help turn it into a structured
                learning journey with clear milestones and meaningful practice.
              </p>

              <Link
                href="/roadmap"
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#22231F] px-5 py-3.5 text-xs font-bold text-white transition hover:bg-[#383A33]"
              >
                Build my learning path
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* Pathway progression */}
        <section className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[var(--foreground-muted)]">
                The journey
              </p>
              <h2 className="mt-1 text-2xl">From knowledge to mastery.</h2>
              <p className="mt-2 text-xs text-[var(--foreground-secondary)]">
                A progression framework for deliberate learning.
              </p>
            </div>

            <Link
              href="/roadmap"
              className="inline-flex items-center gap-2 text-xs font-bold text-[var(--accent-hover)]"
            >
              View learning path <MoveUpRight size={15} />
            </Link>
          </div>

          <div className="mt-9 grid gap-3 md:grid-cols-4">
            {pathway.map((stage, index) => (
              <div
                key={stage.number}
                className={`relative min-h-[165px] rounded-2xl border p-5 ${
                  index === 0
                    ? "border-[#EFC3A6] bg-[#FCF0E7]"
                    : "border-[var(--border)] bg-[var(--background)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[10px] font-bold ${index === 0 ? "text-[var(--accent-hover)]" : "text-[var(--foreground-muted)]"}`}>
                    / {stage.number}
                  </span>
                  {index === 0 ? (
                    <CircleDot size={16} className="text-[var(--accent)]" />
                  ) : (
                    <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
                  )}
                </div>

                <h3 className="mt-8 text-base">{stage.title}</h3>
                <p className="mt-1 text-[10px] text-[var(--foreground-secondary)]">
                  {stage.subtitle}
                </p>

                <div className="mt-4 flex items-center justify-between">
                  <span className={`text-[9px] font-bold tracking-[1px] ${index === 0 ? "text-[var(--accent-hover)]" : "text-[var(--foreground-muted)]"}`}>
                    {stage.state}
                  </span>
                  <span className="text-[9px] text-[var(--foreground-muted)]">
                    {index === 0 ? "Not started" : "Pending"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[10px] text-[var(--foreground-muted)]">
            Illustrative pathway structure · Your actual stages will be determined by your learning objectives.
          </p>
        </section>

        {/* Capabilities */}
        <section className="space-y-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[var(--foreground-muted)]">
                The workspace
              </p>
              <h2 className="mt-1 text-2xl">Explore your capabilities.</h2>
            </div>
            <span className="hidden text-[10px] text-[var(--foreground-muted)] sm:block">
              THREE WAYS TO MOVE FORWARD
            </span>
          </div>

          <div className="grid gap-3 lg:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.number}
                  href={item.href}
                  className="group rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#EFC3A6] hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-[var(--foreground-muted)]">
                      / {item.number}
                    </span>
                    <ArrowUpRight size={17} className="text-[var(--foreground-muted)] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
                  </div>

                  <div className="mt-7 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon size={20} />
                  </div>

                  <p className="mt-5 text-[9px] font-bold tracking-[1.5px] text-[var(--accent-hover)]">
                    {item.tag}
                  </p>

                  <h3 className="mt-2 text-lg">{item.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-[var(--foreground-secondary)]">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-col justify-between gap-3 border-t border-[var(--border)] py-5 text-[9px] font-semibold tracking-[1.5px] text-[var(--foreground-muted)] sm:flex-row">
          <span>PATHWAY / AUTONOMOUS LEARNING ENVIRONMENT</span>
          <span>INTELLIGENCE WITH INTENTION.</span>
        </footer>

      </div>
    </AppShell>
  );
}
