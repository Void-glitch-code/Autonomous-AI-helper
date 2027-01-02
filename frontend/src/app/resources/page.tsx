
"use client";

import { useMemo, useState } from "react";
import {
  Archive,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  BookMarked,
  BrainCircuit,
  Check,
  ChevronRight,
  Clock3,
  FileText,
  FileType2,
  Filter,
  FolderOpen,
  GraduationCap,
  Layers3,
  Library,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";

type Resource = {
  id: number;
  title: string;
  description: string;
  subject: string;
  type: "PDF" | "Guide" | "Reference";
  level: "Beginner" | "Intermediate" | "Advanced";
  readTime: string;
  updated: string;
  accent: string;
  icon: typeof FileText;
  content: string[];
};

const resources: Resource[] = [
  {
    id: 1,
    title: "Machine Learning Foundations",
    description: "Core principles, learning paradigms and model fundamentals.",
    subject: "Machine Learning",
    type: "PDF",
    level: "Beginner",
    readTime: "24 min",
    updated: "Sample resource",
    accent: "bg-[#e9e3fa] text-[#7661b5]",
    icon: BrainCircuit,
    content: [
      "Introduction to machine learning",
      "Supervised and unsupervised learning",
      "Training, validation and test datasets",
      "Model generalisation and overfitting",
    ],
  },
  {
    id: 2,
    title: "Neural Networks — A Practical Guide",
    description: "Understand layers, activation functions and optimisation.",
    subject: "Deep Learning",
    type: "Guide",
    level: "Intermediate",
    readTime: "32 min",
    updated: "Sample resource",
    accent: "bg-[#fce9dc] text-[#d96d32]",
    icon: Layers3,
    content: [
      "Neural network architecture",
      "Activation functions",
      "Loss functions and optimisation",
      "Backpropagation overview",
    ],
  },
  {
    id: 3,
    title: "Python Engineering Reference",
    description: "Language concepts, patterns and practical development notes.",
    subject: "Programming",
    type: "Reference",
    level: "Intermediate",
    readTime: "18 min",
    updated: "Sample resource",
    accent: "bg-[#e1eee8] text-[#43836b]",
    icon: FileType2,
    content: [
      "Python data structures",
      "Functions and modularity",
      "Error handling",
      "Object-oriented programming",
    ],
  },
  {
    id: 4,
    title: "Data Structures and Algorithms",
    description: "A structured reference for problem-solving foundations.",
    subject: "Computer Science",
    type: "PDF",
    level: "Advanced",
    readTime: "40 min",
    updated: "Sample resource",
    accent: "bg-[#e4edf5] text-[#557eaa]",
    icon: BookOpen,
    content: [
      "Complexity analysis",
      "Arrays, linked lists and trees",
      "Hashing and search",
      "Algorithm design patterns",
    ],
  },
  {
    id: 5,
    title: "Model Evaluation Handbook",
    description: "Metrics, validation strategies and practical interpretation.",
    subject: "Machine Learning",
    type: "Guide",
    level: "Advanced",
    readTime: "21 min",
    updated: "Sample resource",
    accent: "bg-[#f7e6e5] text-[#c75b52]",
    icon: FileText,
    content: [
      "Classification metrics",
      "Regression metrics",
      "Cross-validation",
      "Error analysis",
    ],
  },
  {
    id: 6,
    title: "Computer Networks Essentials",
    description: "Protocols, networking layers and communication fundamentals.",
    subject: "Computer Science",
    type: "Reference",
    level: "Beginner",
    readTime: "26 min",
    updated: "Sample resource",
    accent: "bg-[#e4edf5] text-[#557eaa]",
    icon: Archive,
    content: [
      "OSI and TCP/IP models",
      "Transport layer protocols",
      "IP addressing",
      "Network routing",
    ],
  },
];

const categories = [
  { name: "All resources", icon: Library },
  { name: "Machine Learning", icon: BrainCircuit },
  { name: "Deep Learning", icon: Layers3 },
  { name: "Programming", icon: FileType2 },
  { name: "Computer Science", icon: GraduationCap },
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All resources");
  const [activeType, setActiveType] = useState("All types");
  const [search, setSearch] = useState("");
  const [selectedResource, setSelectedResource] = useState<Resource | null>(
    resources[0]
  );
  const [savedIds, setSavedIds] = useState<number[]>([2, 4]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesCategory =
        activeCategory === "All resources" ||
        resource.subject === activeCategory;

      const matchesType =
        activeType === "All types" || resource.type === activeType;

      const matchesSearch =
        `${resource.title} ${resource.description} ${resource.subject}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesSaved =
        !showSavedOnly || savedIds.includes(resource.id);

      return (
        matchesCategory &&
        matchesType &&
        matchesSearch &&
        matchesSaved
      );
    });
  }, [activeCategory, activeType, search, savedIds, showSavedOnly]);

  const toggleSaved = (id: number) => {
    setSavedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              <Library size={15} />
              Knowledge library
            </div>
            <h1 className="mb-3">Your knowledge, organised.</h1>
            <p className="max-w-xl text-sm leading-7 text-[var(--foreground-secondary)]">
              A central library for the material behind your learning journey.
              Find references, revisit concepts and keep useful knowledge
              within reach.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground-secondary)] lg:self-auto">
            <span className="h-2 w-2 rounded-full bg-[#c58a32]" />
            Library preview · Sample resources
          </div>
        </section>

        {/* Library feature banner */}
        <section className="relative overflow-hidden rounded-[26px] bg-[#22231f] p-6 text-white sm:p-8">
          <div className="pointer-events-none absolute -right-10 -top-24 h-72 w-72 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -right-2 -top-16 h-52 w-52 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-[#f47b35]/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f6a16c]">
                <Sparkles size={14} />
                Knowledge workspace
              </div>
              <h2 className="mb-3 max-w-xl text-3xl text-white sm:text-4xl">
                Build a library that grows with you.
              </h2>
              <p className="max-w-lg text-xs leading-6 text-white/55">
                Keep learning references organised by subject, connect
                documents to your learning objectives and return to useful
                material whenever you need it.
              </p>
            </div>

            <div className="flex gap-3">
              <div className="min-w-[110px] rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <BookMarked size={19} className="mb-4 text-[#f6a16c]" />
                <p className="font-display text-3xl font-semibold">06</p>
                <p className="mt-1 text-[10px] text-white/45">
                  Sample items
                </p>
              </div>
              <div className="min-w-[110px] rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <FolderOpen size={19} className="mb-4 text-[#f6a16c]" />
                <p className="font-display text-3xl font-semibold">04</p>
                <p className="mt-1 text-[10px] text-white/45">
                  Subject areas
                </p>
              </div>
            </div>
          </div>
          <p className="relative mt-6 border-t border-white/10 pt-4 text-[9px] text-white/30">
            Illustrative catalogue — no actual documents are stored here.
          </p>
        </section>

        {/* Main library */}
        <section className="grid items-start gap-5 xl:grid-cols-[230px_minmax(0,1fr)]">
          {/* Subject navigation */}
          <aside className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
              Browse library
            </p>

            <nav className="space-y-1">
              {categories.map((category) => {
                const Icon = category.icon;
                const active = activeCategory === category.name;

                return (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() => setActiveCategory(category.name)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-semibold transition ${
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "text-[var(--foreground-secondary)] hover:bg-[var(--background)]"
                    }`}
                  >
                    <Icon size={16} />
                    <span className="flex-1">{category.name}</span>
                    {active && <ChevronRight size={14} />}
                  </button>
                );
              })}
            </nav>

            <div className="my-5 border-t border-[var(--border)]" />

            <button
              type="button"
              onClick={() => setShowSavedOnly((current) => !current)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold transition ${
                showSavedOnly
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--foreground-secondary)] hover:bg-[var(--background)]"
              }`}
            >
              <Bookmark size={16} />
              <span className="flex-1 text-left">Saved resources</span>
              <span className="text-[10px]">{savedIds.length}</span>
            </button>

            <div className="mt-5 rounded-xl bg-[var(--background)] p-4">
              <div className="mb-2 flex items-center gap-2">
                <Archive size={14} className="text-[var(--accent)]" />
                <span className="text-xs font-bold">Library tip</span>
              </div>
              <p className="text-[10px] leading-5 text-[var(--foreground-secondary)]">
                Save important resources so you can return to them quickly.
              </p>
            </div>
          </aside>

          {/* Resource catalogue */}
          <div className="min-w-0">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                  Resource catalogue
                </p>
                <h2 className="text-2xl">
                  {showSavedOnly ? "Saved resources" : activeCategory}
                </h2>
              </div>

              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--foreground-muted)]"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search the library..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-9 pr-9 text-xs outline-none transition focus:border-[var(--accent)] sm:w-64"
                />
                {search && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--foreground-muted)]"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
            </div>

            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[10px] text-[var(--foreground-muted)]">
                <Filter size={13} />
                <span>Filter by format</span>
                <select
                  value={activeType}
                  onChange={(event) => setActiveType(event.target.value)}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5 text-[10px] font-semibold text-[var(--foreground-secondary)] outline-none"
                >
                  <option>All types</option>
                  <option>PDF</option>
                  <option>Guide</option>
                  <option>Reference</option>
                </select>
              </div>
              <span className="text-[10px] text-[var(--foreground-muted)]">
                {filteredResources.length} resources
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {filteredResources.map((resource) => {
                const Icon = resource.icon;
                const saved = savedIds.includes(resource.id);
                const selected = selectedResource?.id === resource.id;

                return (
                  <div
                    key={resource.id}
                    className={`group rounded-2xl border bg-[var(--surface)] p-5 transition-all ${
                      selected
                        ? "border-[var(--accent)] shadow-[var(--shadow-soft)]"
                        : "border-[var(--border)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <div className="mb-5 flex items-start justify-between">
                      <div className={`rounded-xl p-3 ${resource.accent}`}>
                        <Icon size={19} />
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSaved(resource.id)}
                        aria-label={saved ? "Remove saved resource" : "Save resource"}
                        className={`rounded-lg p-2 transition ${
                          saved
                            ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                            : "text-[var(--foreground-muted)] hover:bg-[var(--background)]"
                        }`}
                      >
                        <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
                      </button>
                    </div>

                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--surface-muted)] px-2 py-1 text-[9px] font-bold text-[var(--foreground-secondary)]">
                        {resource.type}
                      </span>
                      <span className="text-[9px] text-[var(--foreground-muted)]">
                        {resource.level}
                      </span>
                    </div>

                    <h3 className="mb-2 text-base leading-snug">{resource.title}</h3>
                    <p className="mb-5 min-h-[40px] text-[11px] leading-5 text-[var(--foreground-secondary)]">
                      {resource.description}
                    </p>

                    <div className="flex items-center justify-between border-t border-[var(--border)] pt-4">
                      <div className="flex items-center gap-3 text-[9px] text-[var(--foreground-muted)]">
                        <span>{resource.subject}</span>
                        <span className="flex items-center gap-1">
                          <Clock3 size={10} />
                          {resource.readTime}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedResource(resource)}
                        className="flex items-center gap-1 text-[10px] font-bold text-[var(--accent)]"
                      >
                        Details
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredResources.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface)] px-5 py-16 text-center">
                <Search
                  size={22}
                  className="mx-auto mb-3 text-[var(--foreground-muted)]"
                />
                <p className="text-sm font-semibold">No resources found</p>
                <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                  Try a different subject, format or search term.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveType("All types");
                    setActiveCategory("All resources");
                    setShowSavedOnly(false);
                  }}
                  className="mt-4 text-xs font-bold text-[var(--accent)]"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Resource detail preview */}
        {selectedResource && (
          <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="flex flex-col gap-4 border-b border-[var(--border)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-center gap-3">
                <div className={`rounded-xl p-3 ${selectedResource.accent}`}>
                  <FileText size={19} />
                </div>
                <div>
                  <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                    Resource details
                  </p>
                  <h3 className="text-base">{selectedResource.title}</h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedResource(null)}
                aria-label="Close resource details"
                className="self-start rounded-lg p-2 text-[var(--foreground-muted)] hover:bg-[var(--background)] sm:self-auto"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[1fr_280px]">
              <div>
                <p className="mb-4 text-xs leading-6 text-[var(--foreground-secondary)]">
                  {selectedResource.description}
                </p>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                  Contents overview
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {selectedResource.content.map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-[var(--background)] p-3"
                    >
                      <span className="text-[10px] font-bold text-[var(--accent)]">
                        0{index + 1}
                      </span>
                      <span className="text-[11px] font-semibold">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[var(--background)] p-4">
                <p className="mb-4 text-xs font-bold">Resource information</p>
                <div className="space-y-3">
                  {[
                    ["Subject", selectedResource.subject],
                    ["Format", selectedResource.type],
                    ["Level", selectedResource.level],
                    ["Estimated reading", selectedResource.readTime],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-3 text-[10px]">
                      <span className="text-[var(--foreground-muted)]">{label}</span>
                      <span className="font-semibold">{value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <div className="flex items-center gap-2 text-[10px] text-[var(--foreground-muted)]">
                    <Check size={13} className="text-[var(--success)]" />
                    Metadata preview available
                  </div>
                  <p className="mt-2 text-[9px] leading-5 text-[var(--foreground-muted)]">
                    The actual document viewer and download will be connected
                    when resource ingestion is implemented.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Footer */}
        <section className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold">Knowledge should be easy to revisit.</p>
            <p className="mt-1 text-[10px] text-[var(--foreground-secondary)]">
              Real document ingestion, retrieval and resource linking will be
              connected after the visual design phase.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-semibold text-[var(--foreground-muted)]">
            <BookOpen size={14} />
            Collect · Organise · Learn
          </div>
        </section>
      </div>
    </AppShell>
  );
}
