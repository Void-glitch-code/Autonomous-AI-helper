
"use client";

import { useState } from "react";
import {
  ArrowUp,
  BookOpen,
  BrainCircuit,
  Code2,
  Command,
  FileText,
  GraduationCap,
  Lightbulb,
  Network,
  Paperclip,
  Sparkles,
  Workflow,
} from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";
import { ZeraMark } from "@/components/brand/zera-mark";

const suggestions = [
  {
    icon: BrainCircuit,
    label: "Explain a concept",
    prompt: "Explain a difficult technical concept step by step.",
  },
  {
    icon: Code2,
    label: "Explore code",
    prompt: "Help me understand how a piece of code works.",
  },
  {
    icon: Workflow,
    label: "Understand a system",
    prompt: "Help me understand the architecture of an AI system.",
  },
  {
    icon: GraduationCap,
    label: "Test my knowledge",
    prompt: "Challenge me with questions about a technical topic.",
  },
];

const learningModes = [
  { name: "Learn", description: "Build understanding", icon: BookOpen },
  { name: "Explore", description: "Investigate ideas", icon: Network },
  { name: "Practice", description: "Test your knowledge", icon: GraduationCap },
];

export default function TutorPage() {
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState("Learn");

  return (
    <AppShell>
      <div className="min-h-[calc(100vh-155px)] overflow-hidden rounded-[24px] border border-[#34352F] bg-[#20211F] text-white">

        {/* Studio header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
              <ZeraMark width={27} height={27} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold">Zera Studio</p>
              <p className="mt-0.5 text-[9px] tracking-[1.5px] text-white/35">
                INTELLIGENT LEARNING ENVIRONMENT
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D6A65E]" />
            <span className="text-[9px] text-white/45">
              Interface preview · Backend not connected
            </span>
          </div>
        </header>

        <div className="grid min-h-[calc(100vh-220px)] lg:grid-cols-[minmax(0,1fr)_250px]">

          {/* Conversation canvas */}
          <main className="relative flex min-h-[650px] flex-col items-center justify-center overflow-hidden px-5 py-12 sm:px-10">

            {/* Ambient visual */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F47B35]/[0.045] blur-[100px]" />

            <div className="relative z-10 mx-auto w-full max-w-2xl">

              {/* Zera introduction */}
              <div className="mb-10 flex flex-col items-center text-center">
                <div className="relative mb-7 flex h-28 w-28 items-center justify-center">
                  <div className="absolute inset-0 rounded-full border border-white/[0.07]" />
                  <div className="absolute inset-3 rounded-full border border-[#F47B35]/20" />
                  <div className="absolute inset-6 rounded-full border border-white/[0.08]" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-[20px] border border-[#F47B35]/25 bg-[#302C26] shadow-[0_0_50px_rgba(244,123,53,0.12)]">
                    <ZeraMark width={46} height={46} aria-hidden="true" />
                  </div>
                </div>

                <p className="text-[9px] font-bold tracking-[2.5px] text-[#F49A65]">
                  AUTONOMOUS LEARNING INTELLIGENCE
                </p>

                <h1 className="mt-4 text-3xl text-white sm:text-4xl">
                  What are we learning
                  <br />
                  <span className="text-[#F49A65]">today?</span>
                </h1>

                <p className="mt-4 max-w-md text-[11px] leading-6 text-white/45">
                  Bring a question, an idea or a difficult concept.
                  We can work through it together, one layer at a time.
                </p>
              </div>

              {/* Suggested prompts */}
              <div className="grid grid-cols-2 gap-2.5">
                {suggestions.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.label}
                      onClick={() => setMessage(item.prompt)}
                      className="group rounded-xl border border-white/10 bg-white/[0.025] p-3.5 text-left transition hover:border-[#F47B35]/35 hover:bg-white/[0.05]"
                    >
                      <Icon
                        size={17}
                        className="text-[#F49A65] transition group-hover:scale-110"
                      />
                      <p className="mt-3 text-[10px] font-semibold text-white/85">
                        {item.label}
                      </p>
                      <p className="mt-1 text-[9px] leading-4 text-white/35">
                        Start exploring
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Message composer */}
              <div className="mt-5 rounded-2xl border border-white/15 bg-[#292A25] p-3 transition focus-within:border-[#F47B35]/50">
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Ask Zera anything about what you're learning..."
                  rows={3}
                  className="w-full resize-none bg-transparent px-2 py-2 text-xs leading-6 text-white outline-none placeholder:text-white/30"
                />

                <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Attachments unavailable in preview"
                      title="Attachments will be available after integration"
                      className="rounded-lg p-2 text-white/30"
                    >
                      <Paperclip size={16} />
                    </button>
                    <span className="hidden text-[9px] text-white/30 sm:inline">
                      Your learning context will appear here
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={!message.trim()}
                    title="Message sending will be enabled after backend integration"
                    className="flex items-center gap-2 rounded-xl bg-[#F47B35] px-4 py-2.5 text-[10px] font-bold text-white opacity-60"
                  >
                    Send
                    <ArrowUp size={14} />
                  </button>
                </div>
              </div>

              <p className="mt-4 text-center text-[9px] text-white/25">
                Zera is an AI learning assistant. Verify important technical information.
              </p>
            </div>
          </main>

          {/* Context rail */}
          <aside className="border-t border-white/10 bg-[#292A25] p-5 sm:p-6 lg:border-l lg:border-t-0">

            <div className="flex items-center justify-between">
              <p className="text-[9px] font-bold tracking-[1.8px] text-white/40">
                LEARNING CONTEXT
              </p>
              <Command size={15} className="text-white/30" />
            </div>

            {/* Mode selector */}
            <div className="mt-7">
              <p className="mb-3 text-[9px] font-semibold tracking-wider text-white/35">
                INTERACTION MODE
              </p>

              <div className="space-y-1.5">
                {learningModes.map((item) => {
                  const Icon = item.icon;
                  const active = mode === item.name;

                  return (
                    <button
                      key={item.name}
                      onClick={() => setMode(item.name)}
                      className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${
                        active
                          ? "border-[#F47B35]/30 bg-[#F47B35]/10"
                          : "border-transparent hover:bg-white/[0.04]"
                      }`}
                    >
                      <Icon
                        size={17}
                        className={active ? "text-[#F49A65]" : "text-white/35"}
                      />
                      <div className="min-w-0 flex-1">
                        <p className={`text-[10px] font-semibold ${
                          active ? "text-white" : "text-white/65"
                        }`}>
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[9px] text-white/35">
                          {item.description}
                        </p>
                      </div>
                      {active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F49A65]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Knowledge context */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <FileText size={15} className="text-[#F49A65]" />
                <p className="text-[9px] font-bold tracking-[1.4px] text-white/50">
                  KNOWLEDGE SOURCES
                </p>
              </div>

              <div className="mt-4 rounded-xl border border-dashed border-white/10 p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05]">
                  <BookOpen size={15} className="text-white/45" />
                </div>
                <p className="mt-3 text-[10px] font-semibold text-white/70">
                  No active sources
                </p>
                <p className="mt-1 text-[9px] leading-5 text-white/35">
                  Learning materials and retrieved knowledge will appear here
                  once connected.
                </p>
              </div>
            </div>

            {/* Learning guidance */}
            <div className="mt-7 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <Lightbulb size={15} className="text-[#F49A65]" />
                <p className="text-[9px] font-bold tracking-[1.4px] text-white/50">
                  LEARNING TIP
                </p>
              </div>

              <p className="mt-3 text-[10px] leading-6 text-white/50">
                Ask why something works, not just how. Understanding the
                underlying reasoning makes knowledge transferable.
              </p>
            </div>

            <div className="mt-8 rounded-xl bg-white/[0.035] p-4">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#F49A65]" />
                <span className="text-[9px] font-bold text-white/65">
                  ZERA STUDIO
                </span>
              </div>
              <p className="mt-2 text-[9px] leading-5 text-white/35">
                A space designed for curiosity, understanding and deliberate practice.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
