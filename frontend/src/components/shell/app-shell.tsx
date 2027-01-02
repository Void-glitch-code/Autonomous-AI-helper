
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sidebar } from "@/components/navigation/sidebar";
import { Topbar } from "@/components/shell/topbar";

const pageInfo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Overview",
    description: "Your learning journey at a glance",
  },
  "/roadmap": {
    title: "Learning path",
    description: "Your structured route to mastery",
  },
  "/skills": {
    title: "My skills",
    description: "Track your technical development",
  },
  "/tutor": {
    title: "AI Tutor",
    description: "Learn, explore and ask questions",
  },
  "/interviews": {
    title: "Interviews",
    description: "Prepare for technical interviews",
  },
  "/resources": {
    title: "Resources",
    description: "Your learning material",
  },
  "/diagnostics": {
    title: "Diagnostics",
    description: "Understand your strengths and gaps",
  },
  "/logs": {
    title: "Activity log",
    description: "A record of your learning activity",
  },
  "/settings": {
    title: "Settings",
    description: "Manage your workspace",
  },
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const currentPage = pageInfo[pathname] ?? {
    title: "Workspace",
    description: "Your personal learning environment",
  };

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="min-h-screen lg:pl-[264px]">
        <Topbar
          title={currentPage.title}
          description={currentPage.description}
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1600px] px-5 py-7 sm:px-8 lg:px-10 lg:py-9">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -6 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.24,
                ease: "easeOut",
              }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
