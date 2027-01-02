
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Circle,
  Clock3,
  Compass,
  GitBranch,
  LockKeyhole,
  Route,
  Target,
  Waypoints,
} from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";

const stages = [
  {
    number: "01",
    title: "Foundations",
    subtitle: "Build the essential knowledge",
    duration: "3–4 weeks",
    topics: ["Python programming", "Mathematical foundations", "Data structures"],
    status: "START HERE",
    state: "current",
  },
  {
    number: "02",
    title: "Machine learning",
    subtitle: "Understand how models learn",
    duration: "5–6 weeks",
    topics: ["Supervised learning", "Model evaluation", "Feature engineering"],
    status: "UP NEXT",
    state: "upcoming",
  },
  {
    number: "03",
    title: "Deep learning",
    subtitle: "Explore neural architectures",
    duration: "5–7 weeks",
    topics: ["Neural networks", "CNNs and sequence models", "Optimisation"],
    status: "LOCKED",
    state: "locked",
  },
  {
    number: "04",
    title: "Applied intelligence",
    subtitle: "Turn knowledge into systems",
    duration: "6–8 weeks",
    topics: ["Computer vision", "LLM applications", "AI system design"],
    status: "LOCKED",
    state: "locked",
  },
];

const milestones = [
  { title: "Define a learning objective", detail: "Establish your target capability", number: "01" },
  { title: "Establish a knowledge baseline", detail: "Identify prerequisite knowledge", number: "02" },
  { title: "Build your learning sequence", detail: "Arrange topics and dependencies", number: "03" },
];

export default function RoadmapPage() {
  return (
    <AppShell>
      <div className="space-y-8">

        {/* Page introduction */}
        <section className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-[9px] font-bold tracking-[2px] text-[var(--accent-hover)]">
              <Route size={13} />
              LEARNING ARCHITECTURE / 01
            </div>
            <h1 className="mt-3 text-3xl sm:text-4xl">
              Design your direction<span className="text-[var(--accent)]">.</span>
            </h1>
            <p className="mt-3 max-w-xl text-xs leading-6 text-[var(--foreground-secondary)]">
              A learning roadmap is more than a list of topics. It is a
              deliberate sequence of knowledge, practice and demonstrated
              capability.
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
            <p className="text-[9px] font-bold tracking-[1.4px] text-[var(--foreground-muted)]">
              ROADMAP STATUS
            </p>
            <p className="mt-1 flex items-center gap-2 text-xs font-semibold">
              <span className="h-2 w-2 rounded-full bg-[var(--warning)]" />
              Awaiting your objectives
            </p>
          </div>
        </section>

        {/* Roadmap overview */}
        <section className="grid gap-4 xl:grid-cols-[1fr_300px]">

          {/* Main progression canvas */}
          <div className="overflow-hidden rounded-[24px] border border-[#34352F] bg-[#20211F] text-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-6 py-5 sm:px-8">
              <div>
                <p className="text-[9px] font-bold tracking-[1.8px] text-[#F49A65]">
                  THE KNOWLEDGE SEQUENCE
                </p>
                <h2 className="mt-1 text-xl text-white">Your learning architecture</h2>
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-[9px] text-white/50">
                <Waypoints size={13} />
                4 illustrative stages
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="mb-8 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] text-white/40">LEARNING SEQUENCE</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    From fundamentals to applied systems
                  </p>
                </div>
                <span className="text-[9px] text-white/35">CONCEPT MAP / DEMO</span>
              </div>

              <div className="relative space-y-3">
                <div className="absolute bottom-12 left-[27px] top-12 w-px bg-white/10" />

                {stages.map((stage, index) => (
                  <div key={stage.number} className="relative flex gap-4">
                    <div className="relative z-10 flex shrink-0 flex-col items-center pt-5">
                      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                        stage.state === "current"
                          ? "border-[#F47B35]/50 bg-[#F47B35]/15 text-[#F49A65]"
                          : "border-white/10 bg-[#292A25] text-white/40"
                      }`}>
                        {stage.state === "current" ? (
                          <Compass size={22} />
                        ) : stage.state === "locked" ? (
                          <LockKeyhole size={18} />
                        ) : (
                          <GitBranch size={21} />
                        )}
                      </div>
                    </div>

                    <div className={`min-w-0 flex-1 rounded-2xl border p-5 transition ${
                      stage.state === "current"
                        ? "border-[#F47B35]/35 bg-[#343029]"
                        : "border-white/[0.07] bg-white/[0.025]"
                    }`}>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-[9px] font-bold tracking-[1.5px] text-white/35">
                            STAGE {stage.number}
                          </p>
                          <h3 className="mt-1 text-lg text-white">{stage.title}</h3>
                          <p className="mt-1 text-[10px] text-white/45">{stage.subtitle}</p>
                        </div>

                        <span className={`rounded-full px-2.5 py-1 text-[8px] font-bold tracking-wider ${
                          stage.state === "current"
                            ? "bg-[#F47B35]/15 text-[#F49A65]"
                            : "bg-white/[0.06] text-white/40"
                        }`}>
                          {stage.status}
                        </span>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                        <span className="flex items-center gap-1.5 text-[9px] text-white/40">
                          <Clock3 size={12} />
                          {stage.duration}
                        </span>
                        <span className="flex items-center gap-1.5 text-[9px] text-white/40">
                          <BookOpen size={12} />
                          {stage.topics.length} example topics
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {stage.topics.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-2.5 py-1.5 text-[9px] text-white/55"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F47B35]/10 text-[#F49A65]">
                  <GitBranch size={17} />
                </div>
                <p className="text-[10px] leading-5 text-white/40">
                  Each stage builds on the knowledge established in the
                  previous stage. Actual prerequisites will depend on your
                  objectives and baseline.
                </p>
              </div>
            </div>
          </div>

          {/* Right planning rail */}
          <aside className="flex flex-col gap-4">
            <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5">
              <div className="flex items-center justify-between">
                <p className="text-[9px] font-bold tracking-[1.7px] text-[var(--foreground-muted)]">
                  ROADMAP INTELLIGENCE
                </p>
                <Target size={17} className="text-[var(--accent)]" />
              </div>

              <h3 className="mt-6 text-xl">Start with clarity.</h3>
              <p className="mt-2 text-[11px] leading-6 text-[var(--foreground-secondary)]">
                Before building a pathway, establish what you want to
                become capable of doing.
              </p>

              <div className="mt-6 space-y-5">
                {milestones.map((item, index) => (
                  <div key={item.number} className="flex gap-3">
                    <span className="font-mono text-[10px] text-[var(--accent)]">
                      {item.number}
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold">{item.title}</p>
                      <p className="mt-1 text-[9px] text-[var(--foreground-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/diagnostics"
                className="mt-7 flex items-center justify-between rounded-xl bg-[#252622] px-4 py-3 text-[10px] font-semibold text-white transition hover:bg-[#34352F]"
              >
                Explore diagnostics
                <ArrowUpRight size={15} className="text-[#F49A65]" />
              </Link>
            </div>

            <div className="rounded-[22px] border border-[#EFC3A6] bg-[#F8EDE4] p-5">
              <div className="flex items-center gap-2 text-[var(--accent-hover)]">
                <Circle size={9} fill="currentColor" />
                <p className="text-[9px] font-bold tracking-[1.5px]">
                  YOUR NEXT DECISION
                </p>
              </div>
              <h3 className="mt-4 text-lg">Define your objective.</h3>
              <p className="mt-2 text-[10px] leading-5 text-[var(--foreground-secondary)]">
                Give your learning journey a destination before deciding
                which route to take.
              </p>
              <Link
                href="/tutor"
                className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold text-[var(--accent-hover)]"
              >
                Discuss your goals with Zera
                <ArrowRight size={14} />
              </Link>
            </div>
          </aside>
        </section>

        {/* Planning principles */}
        <section>
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold tracking-[1.8px] text-[var(--accent-hover)]">
                DESIGN PRINCIPLES
              </p>
              <h2 className="mt-2 text-2xl">A pathway with purpose.</h2>
            </div>
            <span className="hidden text-[9px] text-[var(--foreground-muted)] sm:block">
              HOW YOUR JOURNEY IS STRUCTURED
            </span>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              {
                icon: Target,
                title: "Objective first",
                description: "Every learning sequence starts with a capability you want to develop.",
              },
              {
                icon: GitBranch,
                title: "Dependencies matter",
                description: "Prerequisite concepts establish the foundation for advanced learning.",
              },
              {
                icon: Check,
                title: "Demonstrate mastery",
                description: "Progress should reflect what you can explain, build and apply.",
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[var(--foreground-muted)]">
                      PRINCIPLE / 0{index + 1}
                    </span>
                    <Icon size={18} className="text-[var(--accent)]" />
                  </div>
                  <h3 className="mt-6 text-base">{item.title}</h3>
                  <p className="mt-2 text-[10px] leading-5 text-[var(--foreground-secondary)]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5 text-[9px] text-[var(--foreground-muted)]">
          <span>PATHWAY / LEARNING ARCHITECTURE</span>
          <span>ILLUSTRATIVE CONTENT · NOT LIVE LEARNER DATA</span>
        </div>
      </div>
    </AppShell>
  );
}
