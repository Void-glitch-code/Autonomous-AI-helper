
"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Crosshair,
  Layers3,
  Microscope,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";

const domains = [
  { name: "Programming", score: 82, status: "Strong", color: "#43836b" },
  { name: "Computer Science", score: 74, status: "Developing", color: "#b88942" },
  { name: "Machine Learning", score: 58, status: "Needs attention", color: "#d97745" },
  { name: "Deep Learning", score: 41, status: "Priority gap", color: "#c75b52" },
];

const gaps = [
  {
    topic: "Neural network optimisation",
    domain: "Deep Learning",
    level: "High priority",
    width: "28%",
    color: "bg-[#c75b52]",
  },
  {
    topic: "Backpropagation",
    domain: "Deep Learning",
    level: "High priority",
    width: "38%",
    color: "bg-[#c75b52]",
  },
  {
    topic: "Model evaluation metrics",
    domain: "Machine Learning",
    level: "Medium priority",
    width: "56%",
    color: "bg-[#c58a32]",
  },
  {
    topic: "Algorithm complexity",
    domain: "Computer Science",
    level: "Medium priority",
    width: "64%",
    color: "bg-[#c58a32]",
  },
];

const focusAreas = [
  {
    number: "01",
    title: "Neural network fundamentals",
    reason: "Strengthen the concepts behind training and optimisation.",
    duration: "Suggested: 3 sessions",
    icon: BrainCircuit,
  },
  {
    number: "02",
    title: "Backpropagation and gradients",
    reason: "Build a clearer understanding of how model parameters are updated.",
    duration: "Suggested: 2 sessions",
    icon: Microscope,
  },
  {
    number: "03",
    title: "Evaluation and generalisation",
    reason: "Connect evaluation metrics to real model performance.",
    duration: "Suggested: 2 sessions",
    icon: Target,
  },
];

export default function DiagnosticsPage() {
  const [selectedDomain, setSelectedDomain] = useState("All domains");

  const visibleGaps =
    selectedDomain === "All domains"
      ? gaps
      : gaps.filter((gap) => gap.domain === selectedDomain);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              <Activity size={15} />
              Learning assessment
            </div>
            <h1 className="mb-3">Know where you stand.</h1>
            <p className="max-w-xl text-sm leading-7 text-[var(--foreground-secondary)]">
              Measure what you understand, expose what you do not, and turn
              those findings into a more intelligent learning plan.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground-secondary)] lg:self-auto">
            <span className="h-2 w-2 rounded-full bg-[#c58a32]" />
            Assessment engine · Preview
          </div>
        </section>

        {/* Assessment overview */}
        <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden rounded-[26px] bg-[#22231f] p-7 text-white sm:p-9">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -right-2 -top-8 h-44 w-44 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -bottom-28 right-20 h-64 w-64 rounded-full bg-[#f47b35]/10 blur-3xl" />

            <div className="relative">
              <div className="mb-7 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f6a16c]">
                <Crosshair size={14} />
                Diagnostic overview
              </div>

              <div className="flex flex-col gap-7 sm:flex-row sm:items-center">
                <div className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full border-[10px] border-white/[0.08]">
                  <svg
                    viewBox="0 0 160 160"
                    className="absolute inset-0 h-full w-full -rotate-90"
                    aria-label="Illustrative overall understanding score of 64 percent"
                  >
                    <circle
                      cx="80"
                      cy="80"
                      r="69"
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="9"
                    />
                    <circle
                      cx="80"
                      cy="80"
                      r="69"
                      fill="none"
                      stroke="#f47b35"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray="434"
                      strokeDashoffset="156"
                    />
                  </svg>
                  <div className="text-center">
                    <p className="font-display text-4xl font-semibold">64%</p>
                    <p className="text-[9px] uppercase tracking-wider text-white/45">
                      Overall score
                    </p>
                  </div>
                </div>

                <div className="max-w-sm">
                  <h2 className="mb-2 text-2xl text-white">
                    A foundation to build on.
                  </h2>
                  <p className="text-xs leading-6 text-white/55">
                    Your strongest areas are programming and core computer
                    science. Deep learning concepts represent the clearest
                    opportunity for improvement.
                  </p>
                  <div className="mt-5 flex items-center gap-2 text-xs text-white/40">
                    <TrendingUp size={14} className="text-[#f6a16c]" />
                    Sample assessment interpretation
                  </div>
                </div>
              </div>
              <p className="mt-7 border-t border-white/10 pt-4 text-[10px] text-white/30">
                Illustrative data — this is not a real assessment result.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9e3fa] text-[#7661b5]">
                <Layers3 size={19} />
              </div>
              <div>
                <p className="font-display text-3xl font-semibold">04</p>
                <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
                  Domains reviewed
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fce9dc] text-[#d96d32]">
                <CircleAlert size={19} />
              </div>
              <div>
                <p className="font-display text-3xl font-semibold">04</p>
                <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
                  Knowledge gaps
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e1eee8] text-[#43836b]">
                <CheckCircle2 size={19} />
              </div>
              <div>
                <p className="font-display text-3xl font-semibold">01</p>
                <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
                  Strong domain
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7e6e5] text-[#c75b52]">
                <Zap size={19} />
              </div>
              <div>
                <p className="font-display text-3xl font-semibold">02</p>
                <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
                  Priority topics
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Domain analysis */}
        <section>
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
                Capability analysis
              </p>
              <h2 className="text-2xl">Domain breakdown</h2>
            </div>
            <span className="text-[10px] text-[var(--foreground-muted)]">
              Illustrative proficiency scores
            </span>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
            <div className="mb-7 flex items-center justify-between">
              <p className="text-xs font-semibold text-[var(--foreground-secondary)]">
                Understanding by domain
              </p>
              <span className="text-[10px] text-[var(--foreground-muted)]">
                0–100 scale
              </span>
            </div>

            <div className="space-y-6">
              {domains.map((domain) => (
                <div key={domain.name}>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{domain.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-[var(--foreground-muted)]">
                        {domain.status}
                      </span>
                      <span className="w-9 text-right text-sm font-bold tabular-nums">
                        {domain.score}
                      </span>
                    </div>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${domain.score}%`,
                        backgroundColor: domain.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Knowledge gap explorer */}
        <section className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex flex-col gap-3 border-b border-[var(--border)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                  Gap analysis
                </p>
                <h3 className="text-lg">Topics needing attention</h3>
              </div>

              <select
                value={selectedDomain}
                onChange={(event) => setSelectedDomain(event.target.value)}
                className="rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-xs outline-none focus:border-[var(--accent)]"
                aria-label="Filter knowledge gaps by domain"
              >
                <option>All domains</option>
                <option>Deep Learning</option>
                <option>Machine Learning</option>
                <option>Computer Science</option>
              </select>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {visibleGaps.length > 0 ? (
                visibleGaps.map((gap) => (
                  <div key={gap.topic} className="p-5 sm:px-6">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold">{gap.topic}</p>
                        <p className="mt-1 text-[10px] text-[var(--foreground-muted)]">
                          {gap.domain}
                        </p>
                      </div>
                      <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-1 text-[9px] font-bold text-[var(--foreground-secondary)]">
                        {gap.level}
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                      <div
                        className={`h-full rounded-full ${gap.color}`}
                        style={{ width: gap.width }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="p-6 text-sm text-[var(--foreground-muted)]">
                  No sample gaps listed for this domain.
                </p>
              )}
            </div>

            <div className="border-t border-[var(--border)] px-5 py-3 sm:px-6">
              <p className="text-[10px] text-[var(--foreground-muted)]">
                Topic indicators are illustrative, not measured confidence.
              </p>
            </div>
          </div>

          {/* Interpretation panel */}
          <div className="relative overflow-hidden rounded-2xl bg-[#eeeae2] p-6 sm:p-7">
            <div className="absolute -bottom-16 -right-16 h-48 w-48 rounded-full border border-[#d8d1c5]" />
            <div className="relative">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[var(--accent)] shadow-sm">
                <Microscope size={20} />
              </div>

              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[var(--foreground-muted)]">
                Diagnostic interpretation
              </p>
              <h3 className="mb-3 max-w-xs text-2xl">
                Find the root cause, not just the weak score.
              </h3>
              <p className="mb-6 text-xs leading-6 text-[var(--foreground-secondary)]">
                A low score can indicate a missing prerequisite, a conceptual
                misunderstanding, or difficulty applying knowledge. The
                assessment engine should distinguish between them.
              </p>

              <div className="space-y-3 border-t border-[#d8d1c5] pt-5">
                {[
                  "Conceptual understanding",
                  "Prerequisite knowledge",
                  "Practical application",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs font-semibold">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recommended focus */}
        <section>
          <div className="mb-5">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
              Next steps
            </p>
            <h2 className="text-2xl">Recommended focus areas</h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {focusAreas.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className={`flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:px-6 ${
                    index !== focusAreas.length - 1
                      ? "border-b border-[var(--border)]"
                      : ""
                  }`}
                >
                  <span className="font-display text-sm font-semibold text-[var(--foreground-muted)]">
                    {item.number}
                  </span>
                  <div className="flex flex-1 items-start gap-3">
                    <div className="rounded-xl bg-[var(--surface-muted)] p-2.5 text-[var(--foreground-secondary)]">
                      <Icon size={17} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="mt-1 text-xs leading-5 text-[var(--foreground-secondary)]">
                        {item.reason}
                      </p>
                      <p className="mt-2 text-[10px] font-semibold text-[var(--accent)]">
                        {item.duration}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-semibold text-[var(--foreground-muted)]">
                    Priority {index + 1}
                    <ChevronRight size={15} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer */}
        <section className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h3 className="mb-1 text-sm">Assessment is more than a score.</h3>
            <p className="text-xs leading-6 text-[var(--foreground-secondary)]">
              The goal is to understand why a concept is difficult and decide
              what to work on next.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--foreground-muted)]">
            <span>Measure · Understand · Improve</span>
            <ArrowRight size={15} />
          </div>
        </section>
      </div>
    </AppShell>
  );
}
