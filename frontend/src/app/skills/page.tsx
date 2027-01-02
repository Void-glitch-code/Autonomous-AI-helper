
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BrainCircuit,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Radar,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";

const domains = [
  {
    name: "Programming",
    description: "Languages and software fundamentals",
    icon: Code2,
    score: 78,
    skills: ["Python", "Java", "Data structures", "OOP"],
    color: "#F49A65",
  },
  {
    name: "Machine learning",
    description: "Models, algorithms and evaluation",
    icon: BrainCircuit,
    score: 64,
    skills: ["Scikit-learn", "Model evaluation", "Feature engineering"],
    color: "#9B9BEA",
  },
  {
    name: "Deep learning",
    description: "Neural networks and representation learning",
    icon: Layers3,
    score: 52,
    skills: ["TensorFlow", "Neural networks", "Computer vision"],
    color: "#72B9A0",
  },
  {
    name: "Engineering",
    description: "Building and operating applications",
    icon: Database,
    score: 58,
    skills: ["FastAPI", "PostgreSQL", "API design", "Git"],
    color: "#D7AD60",
  },
];

const skillRows = [
  { name: "Python", domain: "Programming", level: "Advanced", value: 82 },
  { name: "Java", domain: "Programming", level: "Intermediate", value: 65 },
  { name: "Machine learning", domain: "ML", level: "Intermediate", value: 68 },
  { name: "Computer vision", domain: "Deep learning", level: "Developing", value: 54 },
  { name: "FastAPI", domain: "Engineering", level: "Intermediate", value: 61 },
  { name: "Database design", domain: "Engineering", level: "Developing", value: 48 },
];

const focusAreas = [
  {
    title: "Model evaluation",
    category: "MACHINE LEARNING",
    reason: "Strengthen your ability to interpret model performance and select appropriate metrics.",
    icon: TrendingUp,
  },
  {
    title: "System design",
    category: "ENGINEERING",
    reason: "Develop stronger architectural reasoning for production-oriented applications.",
    icon: GitBranch,
  },
  {
    title: "Neural network foundations",
    category: "DEEP LEARNING",
    reason: "Deepen your understanding of optimisation, training dynamics and architectures.",
    icon: BrainCircuit,
  },
];

function ProficiencyBar({
  value,
  color,
}: {
  value: number;
  color: string;
}) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-muted)]">
      <div
        className="h-full rounded-full"
        style={{ width: `${value}%`, backgroundColor: color }}
      />
    </div>
  );
}

export default function SkillsPage() {
  return (
    <AppShell>
      <div className="space-y-8">

        {/* Introduction */}
        <section className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 text-[9px] font-bold tracking-[2px] text-[var(--accent-hover)]">
              <Radar size={13} />
              CAPABILITY INTELLIGENCE / 02
            </div>
            <h1 className="mt-3 text-3xl sm:text-4xl">
              Know your strengths<span className="text-[var(--accent)]">.</span>
            </h1>
            <p className="mt-3 max-w-xl text-xs leading-6 text-[var(--foreground-secondary)]">
              Technical capability is more than knowing a tool. Understand
              what you know, where you can apply it and what needs to
              develop next.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
            <span className="h-2 w-2 rounded-full bg-[var(--warning)]" />
            <span className="text-[10px] text-[var(--foreground-secondary)]">
              Awaiting skill assessment
            </span>
          </div>
        </section>

        {/* Dark capability summary */}
        <section className="relative overflow-hidden rounded-[24px] border border-[#34352F] bg-[#20211F] p-6 text-white sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border border-white/[0.06]" />
          <div className="pointer-events-none absolute -right-2 -top-12 h-52 w-52 rounded-full border border-[#F47B35]/10" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_260px] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-[9px] font-bold tracking-[1.8px] text-[#F49A65]">
                <Sparkles size={13} />
                YOUR TECHNICAL IDENTITY
              </div>
              <h2 className="mt-4 max-w-lg text-3xl text-white sm:text-4xl">
                Build depth.
                <br />
                <span className="text-[#F49A65]">Develop range.</span>
              </h2>
              <p className="mt-4 max-w-lg text-[11px] leading-6 text-white/50">
                Your skill profile should represent demonstrated
                understanding, not just the technologies listed on your
                resume.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/diagnostics"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F47B35] px-4 py-3 text-[10px] font-bold text-white transition hover:bg-[#DF6828]"
                >
                  Assess my capabilities
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  href="/roadmap"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-[10px] font-semibold text-white/70 transition hover:bg-white/5"
                >
                  View learning path
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="relative rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-[1.5px] text-white/40">
                  PROFILE SUMMARY
                </span>
                <Award size={17} className="text-[#F49A65]" />
              </div>
              <div className="mt-7 flex items-end gap-2">
                <span className="font-display text-5xl font-semibold tracking-tight text-white">
                  —
                </span>
                <span className="mb-2 text-[10px] text-white/40">
                  overall proficiency
                </span>
              </div>
              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-[10px] text-white/45">
                  No verified assessment yet.
                </p>
                <p className="mt-1 text-[9px] text-white/30">
                  Your profile will develop with evidence.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Domain overview */}
        <section>
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold tracking-[1.8px] text-[var(--accent-hover)]">
                CAPABILITY DOMAINS
              </p>
              <h2 className="mt-2 text-2xl">Your technical landscape.</h2>
            </div>
            <span className="text-[9px] text-[var(--foreground-muted)]">
              ILLUSTRATIVE PROFILE
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {domains.map((domain, index) => {
              const Icon = domain.icon;

              return (
                <article
                  key={domain.name}
                  className="rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${domain.color}18`, color: domain.color }}
                      >
                        <Icon size={21} />
                      </div>
                      <div>
                        <h3 className="text-base">{domain.name}</h3>
                        <p className="mt-1 text-[9px] text-[var(--foreground-muted)]">
                          {domain.description}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[9px] text-[var(--foreground-muted)]">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {domain.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2.5 py-1.5 text-[9px] text-[var(--foreground-secondary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                    <span className="text-[9px] text-[var(--foreground-muted)]">
                      Example proficiency
                    </span>
                    <span className="font-mono text-xs font-semibold">
                      {domain.score}%
                    </span>
                  </div>
                  <div className="mt-2">
                    <ProficiencyBar value={domain.score} color={domain.color} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Skill inventory */}
        <section className="grid gap-5 xl:grid-cols-[1.4fr_0.8fr]">
          <div className="overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-5">
              <div>
                <p className="text-[9px] font-bold tracking-[1.6px] text-[var(--foreground-muted)]">
                  SKILL INVENTORY
                </p>
                <h2 className="mt-1 text-xl">Technical proficiency</h2>
              </div>
              <Braces size={20} className="text-[var(--accent)]" />
            </div>

            <div className="divide-y divide-[var(--border)]">
              {skillRows.map((skill) => (
                <div key={skill.name} className="px-5 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold">{skill.name}</p>
                      <p className="mt-1 text-[9px] text-[var(--foreground-muted)]">
                        {skill.domain}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-1 text-[9px] text-[var(--foreground-secondary)]">
                      {skill.level}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex-1">
                      <ProficiencyBar value={skill.value} color="#F47B35" />
                    </div>
                    <span className="w-8 text-right font-mono text-[9px] text-[var(--foreground-muted)]">
                      {skill.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--border)] px-5 py-3 text-[9px] text-[var(--foreground-muted)]">
              Sample inventory · Scores are illustrative, not assessed.
            </div>
          </div>

          {/* Development priorities */}
          <div className="rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-bold tracking-[1.6px] text-[var(--accent-hover)]">
                  DEVELOPMENT PRIORITIES
                </p>
                <h2 className="mt-1 text-xl">Where to go deeper.</h2>
              </div>
              <TrendingUp size={20} className="text-[var(--accent)]" />
            </div>

            <p className="mt-3 text-[10px] leading-5 text-[var(--foreground-secondary)]">
              Example areas that could strengthen an engineering profile.
              Actual priorities require an assessment.
            </p>

            <div className="mt-5 space-y-4">
              {focusAreas.map((area, index) => {
                const Icon = area.icon;
                return (
                  <div key={area.title} className="border-t border-[var(--border)] pt-4">
                    <div className="flex items-center gap-2">
                      <Icon size={15} className="text-[var(--accent)]" />
                      <span className="text-[8px] font-bold tracking-[1.2px] text-[var(--foreground-muted)]">
                        {area.category}
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm">{area.title}</h3>
                    <p className="mt-1 text-[10px] leading-5 text-[var(--foreground-secondary)]">
                      {area.reason}
                    </p>
                  </div>
                );
              })}
            </div>

            <Link
              href="/tutor"
              className="mt-6 flex items-center justify-between rounded-xl bg-[#252622] px-4 py-3 text-[10px] font-semibold text-white transition hover:bg-[#34352F]"
            >
              Explore with Zera
              <ArrowUpRight size={15} className="text-[#F49A65]" />
            </Link>
          </div>
        </section>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5 text-[9px] text-[var(--foreground-muted)]">
          <span>PATHWAY / CAPABILITY INTELLIGENCE</span>
          <span>ILLUSTRATIVE CONTENT · NOT LIVE ASSESSMENT DATA</span>
        </div>
      </div>
    </AppShell>
  );
}
