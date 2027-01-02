
"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  ChevronRight,
  Code2,
  Clock3,
  Flame,
  GraduationCap,
  MessageSquare,
  Play,
  Sparkles,
  Target,
  Terminal,
} from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";

const tracks = [
  {
    name: "Computer Science",
    detail: "Core concepts and fundamentals",
    icon: BrainCircuit,
    progress: 68,
    completed: 17,
    total: 25,
    color: "bg-[#e9e3fa] text-[#7661b5]",
  },
  {
    name: "Data Structures & Algorithms",
    detail: "Patterns, complexity and problem solving",
    icon: Code2,
    progress: 42,
    completed: 11,
    total: 26,
    color: "bg-[#fce9dc] text-[#d96d32]",
  },
  {
    name: "Machine Learning",
    detail: "Models, evaluation and practical intuition",
    icon: BrainCircuit,
    progress: 31,
    completed: 8,
    total: 26,
    color: "bg-[#e1eee8] text-[#43836b]",
  },
  {
    name: "Behavioural",
    detail: "Communication and project discussions",
    icon: MessageSquare,
    progress: 20,
    completed: 3,
    total: 15,
    color: "bg-[#e4edf5] text-[#557eaa]",
  },
];

const questions = [
  {
    category: "Computer Networks",
    difficulty: "Intermediate",
    question: "Explain the difference between TCP and UDP.",
    time: "5 min",
  },
  {
    category: "Machine Learning",
    difficulty: "Advanced",
    question: "How does overfitting affect model generalisation?",
    time: "8 min",
  },
  {
    category: "Data Structures",
    difficulty: "Intermediate",
    question: "When would you choose a hash map over a binary search tree?",
    time: "6 min",
  },
];

export default function InterviewsPage() {
  const [activeTrack, setActiveTrack] = useState("Computer Science");
  const [selectedQuestion, setSelectedQuestion] = useState(0);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Page introduction */}
        <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              <GraduationCap size={15} />
              Career preparation
            </div>
            <h1 className="mb-3">Prepare with purpose.</h1>
            <p className="max-w-xl text-sm leading-7 text-[var(--foreground-secondary)]">
              Build the technical depth and communication skills to walk into
              an interview with clarity. Your preparation, organised in one
              place.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground-secondary)] lg:self-auto">
            <span className="h-2 w-2 rounded-full bg-[#c58a32]" />
            Interview engine · Preview
          </div>
        </section>

        {/* Main briefing panel */}
        <section className="relative overflow-hidden rounded-[28px] bg-[#22231f] p-6 text-white sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-8 -top-16 h-56 w-56 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-32 right-36 h-72 w-72 rounded-full bg-[#f47b35]/10 blur-3xl" />

          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_280px] lg:items-center">
            <div>
              <div className="mb-6 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f6a16c]">
                <Sparkles size={14} />
                Your next challenge
              </div>

              <h2 className="mb-3 max-w-xl text-3xl leading-tight text-white sm:text-4xl">
                Think clearly.
                <br />
                Explain confidently.
              </h2>

              <p className="mb-7 max-w-lg text-sm leading-7 text-white/55">
                A focused practice session helps you turn what you know into
                answers you can communicate under pressure.
              </p>

              <button
                type="button"
                disabled
                className="inline-flex cursor-not-allowed items-center gap-3 rounded-xl bg-[#f47b35] px-5 py-3 text-sm font-bold text-white opacity-70"
                title="Interview session will be enabled after backend integration"
              >
                <Play size={15} fill="currentColor" />
                Start practice session
                <ArrowUpRight size={16} />
              </button>
              <p className="mt-3 text-[10px] text-white/35">
                Session engine will be connected after the design phase.
              </p>
            </div>

            <div className="relative rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs font-semibold text-white/70">
                  Preparation snapshot
                </span>
                <Target size={17} className="text-[#f6a16c]" />
              </div>

              <div className="mb-2 flex items-end justify-between">
                <span className="font-display text-4xl font-semibold">39%</span>
                <span className="pb-1 text-[10px] text-white/40">
                  Illustrative score
                </span>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[39%] rounded-full bg-[#f47b35]" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                <div>
                  <p className="text-xl font-semibold">39</p>
                  <p className="text-[10px] text-white/40">Questions practised</p>
                </div>
                <div>
                  <p className="text-xl font-semibold">4</p>
                  <p className="text-[10px] text-white/40">Preparation tracks</p>
                </div>
              </div>
              <p className="mt-4 text-[9px] text-white/30">
                Sample figures — not live user progress.
              </p>
            </div>
          </div>
        </section>

        {/* Preparation tracks */}
        <section>
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
                Structured preparation
              </p>
              <h2 className="text-2xl">Your preparation tracks</h2>
            </div>
            <span className="hidden text-xs text-[var(--foreground-muted)] sm:block">
              Sample progress data
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {tracks.map((track) => {
              const Icon = track.icon;
              const isActive = activeTrack === track.name;

              return (
                <button
                  key={track.name}
                  type="button"
                  onClick={() => setActiveTrack(track.name)}
                  className={`group rounded-2xl border p-5 text-left transition-all ${
                    isActive
                      ? "border-[var(--accent)] bg-[var(--surface)] shadow-[var(--shadow-soft)]"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="mb-5 flex items-start justify-between">
                    <div className={`rounded-xl p-3 ${track.color}`}>
                      <Icon size={19} />
                    </div>
                    <ArrowUpRight
                      size={17}
                      className="text-[var(--foreground-muted)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>

                  <h3 className="mb-1 text-base">{track.name}</h3>
                  <p className="mb-5 text-xs text-[var(--foreground-secondary)]">
                    {track.detail}
                  </p>

                  <div className="mb-2 flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-[var(--foreground-secondary)]">
                      {track.completed} of {track.total} completed
                    </span>
                    <span className="font-bold">{track.progress}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
                    <div
                      className="h-full rounded-full bg-[var(--accent)]"
                      style={{ width: `${track.progress}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-[10px] text-[var(--foreground-muted)]">
            Track progress is illustrative. Selecting a track changes the
            current selection only.
          </p>
        </section>

        {/* Question practice area */}
        <section className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4 sm:px-6">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                  Practice material
                </p>
                <h3 className="text-lg">Question queue</h3>
              </div>
              <div className="rounded-lg bg-[var(--surface-muted)] p-2 text-[var(--foreground-secondary)]">
                <Terminal size={17} />
              </div>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {questions.map((question, index) => (
                <button
                  key={question.question}
                  type="button"
                  onClick={() => setSelectedQuestion(index)}
                  className={`flex w-full items-start gap-4 px-5 py-5 text-left transition sm:px-6 ${
                    selectedQuestion === index
                      ? "bg-[var(--accent-soft)]/50"
                      : "hover:bg-[var(--surface-muted)]/50"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      selectedQuestion === index
                        ? "bg-[var(--accent)] text-white"
                        : "bg-[var(--surface-muted)] text-[var(--foreground-secondary)]"
                    }`}
                  >
                    0{index + 1}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[var(--foreground-muted)]">
                      {question.category}
                    </span>
                    <span className="block text-sm font-semibold leading-6">
                      {question.question}
                    </span>
                    <span className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-[var(--foreground-muted)]">
                      <span>{question.difficulty}</span>
                      <span className="flex items-center gap-1">
                        <Clock3 size={11} />
                        {question.time}
                      </span>
                    </span>
                  </span>

                  <ChevronRight
                    size={17}
                    className="mt-2 shrink-0 text-[var(--foreground-muted)]"
                  />
                </button>
              ))}
            </div>
            <div className="border-t border-[var(--border)] px-5 py-3 sm:px-6">
              <p className="text-[10px] text-[var(--foreground-muted)]">
                Example questions for interface preview. No answers are
                submitted or evaluated.
              </p>
            </div>
          </div>

          {/* Selected question */}
          <div className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                Selected question
              </span>
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[10px] font-bold text-[var(--accent)]">
                Preview
              </span>
            </div>

            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--foreground-secondary)]">
              <MessageSquare size={19} />
            </div>

            <h3 className="mb-3 text-xl leading-snug">
              {questions[selectedQuestion].question}
            </h3>
            <p className="mb-6 text-xs leading-6 text-[var(--foreground-secondary)]">
              Take a moment to structure your explanation. Focus on the core
              concept, the reasoning behind it, and a practical example.
            </p>

            <div className="mt-auto space-y-3 rounded-xl bg-[var(--background)] p-4">
              <div className="flex items-center gap-2 text-xs font-bold">
                <CheckCircle2 size={15} className="text-[var(--success)]" />
                What a strong answer should include
              </div>
              <ul className="space-y-2 pl-5 text-[11px] leading-5 text-[var(--foreground-secondary)]">
                <li className="list-disc">A clear and accurate definition</li>
                <li className="list-disc">Reasoning and relevant trade-offs</li>
                <li className="list-disc">A concrete technical example</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Bottom preparation note */}
        <section className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[var(--accent-soft)] p-2.5 text-[var(--accent)]">
              <Flame size={18} />
            </div>
            <div>
              <h3 className="mb-1 text-sm">Consistency beats cramming.</h3>
              <p className="max-w-xl text-xs leading-6 text-[var(--foreground-secondary)]">
                Practise explaining concepts aloud. Being able to reason
                through a problem is just as important as remembering the
                answer.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--foreground-muted)]">
            <span>One question at a time</span>
            <ArrowRight size={15} />
          </div>
        </section>
      </div>
    </AppShell>
  );
}
