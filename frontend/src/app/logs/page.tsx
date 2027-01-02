
"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CalendarDays,
  Clock3,
  Code2,
  FileText,
  Filter,
  History,
  Search,
  Target,
  X,
} from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";

type ActivityType = "Learning" | "Assessment" | "Practice" | "System";

type ActivityEntry = {
  id: number;
  title: string;
  description: string;
  category: string;
  type: ActivityType;
  time: string;
  date: string;
  duration?: string;
  detail: string;
};

const entries: ActivityEntry[] = [
  {
    id: 1,
    title: "Explored neural network fundamentals",
    description: "Reviewed the architecture of artificial neural networks.",
    category: "Machine Learning",
    type: "Learning",
    time: "10:42 AM",
    date: "Today",
    duration: "32 min",
    detail:
      "A sample learning session covering neurons, layers, activation functions and the basic flow of information through a neural network.",
  },
  {
    id: 2,
    title: "Completed a concept assessment",
    description: "Tested understanding of supervised learning concepts.",
    category: "Assessment",
    type: "Assessment",
    time: "09:55 AM",
    date: "Today",
    duration: "18 min",
    detail:
      "A sample assessment event covering regression, classification, training data and model evaluation. No actual assessment result is stored.",
  },
  {
    id: 3,
    title: "Practised algorithm complexity",
    description: "Worked through time and space complexity examples.",
    category: "Data Structures",
    type: "Practice",
    time: "06:20 PM",
    date: "Yesterday",
    duration: "25 min",
    detail:
      "A sample practice session covering Big-O notation, common complexity classes and analysing algorithm efficiency.",
  },
  {
    id: 4,
    title: "Discussed model evaluation",
    description: "Explored precision, recall and F1-score.",
    category: "AI Tutor",
    type: "Learning",
    time: "04:10 PM",
    date: "Yesterday",
    duration: "21 min",
    detail:
      "A sample tutor conversation exploring classification metrics and when accuracy alone can be misleading.",
  },
  {
    id: 5,
    title: "Reviewed learning pathway",
    description: "Checked the progression of the machine learning track.",
    category: "Learning Path",
    type: "System",
    time: "11:30 AM",
    date: "Yesterday",
    detail:
      "A sample workspace event representing a review of learning objectives and prerequisite dependencies.",
  },
  {
    id: 6,
    title: "Practised Python problem solving",
    description: "Worked through list and dictionary exercises.",
    category: "Programming",
    type: "Practice",
    time: "03:15 PM",
    date: "Dec 30",
    duration: "40 min",
    detail:
      "A sample coding practice session covering Python collections, iteration and problem decomposition.",
  },
  {
    id: 7,
    title: "Reviewed technical foundations",
    description: "Revisited operating systems and networking concepts.",
    category: "Computer Science",
    type: "Learning",
    time: "12:05 PM",
    date: "Dec 30",
    duration: "35 min",
    detail:
      "A sample study session covering operating system fundamentals, process management and networking basics.",
  },
];

const filters = ["All activity", "Learning", "Assessment", "Practice", "System"];

const typeStyles: Record<ActivityType, string> = {
  Learning: "bg-[#e9e3fa] text-[#7661b5]",
  Assessment: "bg-[#fce9dc] text-[#d96d32]",
  Practice: "bg-[#e1eee8] text-[#43836b]",
  System: "bg-[#e4edf5] text-[#557eaa]",
};

function ActivityIcon({ type }: { type: ActivityType }) {
  const iconProps = { size: 17 };

  if (type === "Learning") return <BookOpen {...iconProps} />;
  if (type === "Assessment") return <Target {...iconProps} />;
  if (type === "Practice") return <Code2 {...iconProps} />;
  return <Activity {...iconProps} />;
}

export default function LogsPage() {
  const [activeFilter, setActiveFilter] = useState("All activity");
  const [search, setSearch] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<ActivityEntry | null>(null);
  const [dateFilter, setDateFilter] = useState("All dates");

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesType =
        activeFilter === "All activity" || entry.type === activeFilter;

      const matchesSearch =
        `${entry.title} ${entry.description} ${entry.category}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesDate =
        dateFilter === "All dates" ||
        (dateFilter === "Today" && entry.date === "Today") ||
        (dateFilter === "Yesterday" && entry.date === "Yesterday");

      return matchesType && matchesSearch && matchesDate;
    });
  }, [activeFilter, search, dateFilter]);

  const groupedEntries = useMemo(() => {
    return filteredEntries.reduce<Record<string, ActivityEntry[]>>(
      (groups, entry) => {
        if (!groups[entry.date]) groups[entry.date] = [];
        groups[entry.date].push(entry);
        return groups;
      },
      {}
    );
  }, [filteredEntries]);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <section className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              <History size={15} />
              Learning history
            </div>
            <h1 className="mb-3">Every step counts.</h1>
            <p className="max-w-xl text-sm leading-7 text-[var(--foreground-secondary)]">
              A chronological record of your learning journey. Review what
              you studied, what you practised and how your workspace evolved.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs text-[var(--foreground-secondary)] lg:self-auto">
            <span className="h-2 w-2 rounded-full bg-[#c58a32]" />
            Activity journal · Sample data
          </div>
        </section>

        {/* Journal summary */}
        <section className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--foreground-muted)]">
                Recorded events
              </span>
              <History size={17} className="text-[var(--foreground-muted)]" />
            </div>
            <p className="font-display text-3xl font-semibold">07</p>
            <p className="mt-1 text-[10px] text-[var(--foreground-muted)]">
              Illustrative entries
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--foreground-muted)]">
                Learning sessions
              </span>
              <BookOpen size={17} className="text-[#7661b5]" />
            </div>
            <p className="font-display text-3xl font-semibold">03</p>
            <p className="mt-1 text-[10px] text-[var(--foreground-muted)]">
              Sample learning events
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--foreground-muted)]">
                Practice time
              </span>
              <Clock3 size={17} className="text-[#43836b]" />
            </div>
            <p className="font-display text-3xl font-semibold">58m</p>
            <p className="mt-1 text-[10px] text-[var(--foreground-muted)]">
              From sample entries only
            </p>
          </div>
        </section>

        {/* Journal content */}
        <section className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_310px]">
          <div className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
            {/* Toolbar */}
            <div className="border-b border-[var(--border)] p-5 sm:p-6">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                    Timeline
                  </p>
                  <h2 className="text-xl">Activity history</h2>
                </div>
                <div className="relative">
                  <Search
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--foreground-muted)]"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search activity..."
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-[var(--accent)] sm:w-56"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--foreground-muted)]"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-3 py-2 text-[10px] font-bold transition ${
                      activeFilter === filter
                        ? "bg-[var(--foreground)] text-white"
                        : "bg-[var(--background)] text-[var(--foreground-secondary)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Date groups */}
            <div className="p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <CalendarDays size={15} className="text-[var(--foreground-muted)]" />
                  Activity timeline
                </div>
                <select
                  value={dateFilter}
                  onChange={(event) => setDateFilter(event.target.value)}
                  aria-label="Filter by date"
                  className="rounded-lg border border-[var(--border)] bg-[var(--background)] px-2 py-2 text-[10px] outline-none"
                >
                  <option>All dates</option>
                  <option>Today</option>
                  <option>Yesterday</option>
                </select>
              </div>

              {Object.keys(groupedEntries).length > 0 ? (
                <div className="space-y-7">
                  {Object.entries(groupedEntries).map(([date, dateEntries]) => (
                    <div key={date}>
                      <div className="mb-4 flex items-center gap-3">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                          {date}
                        </span>
                        <div className="h-px flex-1 bg-[var(--border)]" />
                        <span className="text-[10px] text-[var(--foreground-muted)]">
                          {dateEntries.length} events
                        </span>
                      </div>

                      <div className="relative space-y-1 before:absolute before:bottom-7 before:left-[17px] before:top-7 before:w-px before:bg-[var(--border)]">
                        {dateEntries.map((entry) => (
                          <button
                            key={entry.id}
                            type="button"
                            onClick={() => setSelectedEntry(entry)}
                            className={`relative flex w-full items-start gap-4 rounded-xl p-3 text-left transition ${
                              selectedEntry?.id === entry.id
                                ? "bg-[var(--accent-soft)]/60"
                                : "hover:bg-[var(--background)]"
                            }`}
                          >
                            <div
                              className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${typeStyles[entry.type]}`}
                            >
                              <ActivityIcon type={entry.type} />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="mb-1 flex flex-wrap items-center gap-2">
                                <p className="text-xs font-bold">{entry.title}</p>
                                <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-[9px] font-semibold text-[var(--foreground-secondary)]">
                                  {entry.type}
                                </span>
                              </div>
                              <p className="text-[11px] leading-5 text-[var(--foreground-secondary)]">
                                {entry.description}
                              </p>
                              <div className="mt-2 flex flex-wrap items-center gap-3 text-[9px] text-[var(--foreground-muted)]">
                                <span>{entry.category}</span>
                                {entry.duration && (
                                  <span className="flex items-center gap-1">
                                    <Clock3 size={10} />
                                    {entry.duration}
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-2 pt-1">
                              <span className="text-[10px] tabular-nums text-[var(--foreground-muted)]">
                                {entry.time}
                              </span>
                              <ArrowUpRight
                                size={14}
                                className="text-[var(--foreground-muted)]"
                              />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="mb-3 rounded-2xl bg-[var(--background)] p-4 text-[var(--foreground-muted)]">
                    <Search size={22} />
                  </div>
                  <p className="text-sm font-semibold">No matching activity</p>
                  <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                    Try another search term or filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("All activity");
                      setDateFilter("All dates");
                    }}
                    className="mt-4 text-xs font-bold text-[var(--accent)]"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>

            <div className="border-t border-[var(--border)] px-5 py-3 sm:px-6">
              <p className="text-[10px] text-[var(--foreground-muted)]">
                This timeline is populated with sample entries for visual
                demonstration.
              </p>
            </div>
          </div>

          {/* Event detail panel */}
          <aside className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                Event details
              </p>
              <FileText size={16} className="text-[var(--foreground-muted)]" />
            </div>

            {selectedEntry ? (
              <>
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${typeStyles[selectedEntry.type]}`}
                >
                  <ActivityIcon type={selectedEntry.type} />
                </div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  {selectedEntry.category}
                </span>
                <h3 className="mb-3 mt-2 text-xl leading-snug">
                  {selectedEntry.title}
                </h3>
                <p className="mb-5 text-xs leading-6 text-[var(--foreground-secondary)]">
                  {selectedEntry.detail}
                </p>

                <div className="space-y-3 border-t border-[var(--border)] pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--foreground-muted)]">Date</span>
                    <span className="font-semibold">{selectedEntry.date}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--foreground-muted)]">Time</span>
                    <span className="font-semibold">{selectedEntry.time}</span>
                  </div>
                  {selectedEntry.duration && (
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[var(--foreground-muted)]">Duration</span>
                      <span className="font-semibold">{selectedEntry.duration}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--foreground-muted)]">Event type</span>
                    <span className="font-semibold">{selectedEntry.type}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-8 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--background)] text-[var(--foreground-muted)]">
                  <History size={21} />
                </div>
                <p className="text-sm font-semibold">Select an event</p>
                <p className="mx-auto mt-2 max-w-[190px] text-xs leading-5 text-[var(--foreground-muted)]">
                  Choose an entry from the timeline to inspect its details.
                </p>
              </div>
            )}

            <div className="mt-6 rounded-xl bg-[var(--background)] p-4">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold">
                <BrainCircuit size={14} className="text-[var(--accent)]" />
                Learning context
              </div>
              <p className="text-[10px] leading-5 text-[var(--foreground-secondary)]">
                In the connected version, this panel will show the relevant
                learning objective, assessment outcome or session context.
              </p>
            </div>
          </aside>
        </section>

        {/* Footer */}
        <section className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold">Your learning history should be transparent.</p>
            <p className="mt-1 text-[10px] text-[var(--foreground-secondary)]">
              Actual activity records will come from the connected backend.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[10px] font-semibold text-[var(--foreground-muted)]">
            <Filter size={13} />
            Filter · Review · Reflect
          </div>
        </section>
      </div>
    </AppShell>
  );
}
