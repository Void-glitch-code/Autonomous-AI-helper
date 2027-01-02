
"use client";

import { useState } from "react";
import {
  Bell,
  Check,
  ChevronRight,
  Database,
  Eye,
  Globe2,
  LockKeyhole,
  Moon,
  Palette,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  UserRound,
  Volume2,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/shell/app-shell";

const sections = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "learning", label: "Learning preferences", icon: SlidersHorizontal },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy & data", icon: ShieldCheck },
];

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

function SettingRow({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold">{title}</p>
        <p className="mt-1 text-xs leading-5 text-[var(--foreground-secondary)]">
          {description}
        </p>
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [displayName, setDisplayName] = useState("Learner");
  const [email, setEmail] = useState("learner@example.com");
  const [theme, setTheme] = useState("light");
  const [language, setLanguage] = useState("English");
  const [learningMode, setLearningMode] = useState("Balanced");
  const [dailyGoal, setDailyGoal] = useState("90 minutes");

  const [notifications, setNotifications] = useState({
    learningReminders: true,
    weeklySummary: true,
    milestoneUpdates: true,
    productUpdates: false,
  });

  const [preferences, setPreferences] = useState({
    animations: true,
    sound: false,
    personalisedSuggestions: true,
    saveConversationHistory: true,
  });

  const [saved, setSaved] = useState(false);

  const updateNotification = (key: keyof typeof notifications, value: boolean) => {
    setNotifications((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const updatePreference = (key: keyof typeof preferences, value: boolean) => {
    setPreferences((current) => ({ ...current, [key]: value }));
    setSaved(false);
  };

  const currentSection = sections.find((section) => section.id === activeSection);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Header */}
        <section>
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
            <Settings2 size={15} />
            Workspace configuration
          </div>
          <h1 className="mb-3">Make it yours.</h1>
          <p className="max-w-xl text-sm leading-7 text-[var(--foreground-secondary)]">
            Configure your learning environment, manage preferences and
            control how Zera works alongside you.
          </p>
        </section>

        {/* Settings layout */}
        <section className="grid items-start gap-5 lg:grid-cols-[250px_minmax(0,1fr)]">
          {/* Navigation rail */}
          <aside className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
            <p className="px-3 pb-3 pt-2 text-[10px] font-bold uppercase tracking-[0.17em] text-[var(--foreground-muted)]">
              Configuration
            </p>

            <nav className="space-y-1">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSection(section.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs font-semibold transition ${
                      active
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "text-[var(--foreground-secondary)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    <Icon size={16} />
                    <span className="flex-1">{section.label}</span>
                    {active && <ChevronRight size={15} />}
                  </button>
                );
              })}
            </nav>

            <div className="mt-5 rounded-xl bg-[var(--background)] p-4">
              <div className="mb-2 flex items-center gap-2">
                <Sparkles size={15} className="text-[var(--accent)]" />
                <span className="text-xs font-bold">Zera workspace</span>
              </div>
              <p className="text-[10px] leading-5 text-[var(--foreground-secondary)]">
                Your learning environment is designed to adapt as your goals
                and capabilities evolve.
              </p>
            </div>
          </aside>

          {/* Configuration content */}
          <div className="min-w-0 space-y-5">
            <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--foreground-muted)]">
                  Workspace settings
                </p>
                <h2 className="text-2xl">{currentSection?.label}</h2>
              </div>
              <span className="text-[10px] text-[var(--foreground-muted)]">
                Local preview · Not persisted
              </span>
            </div>

            {activeSection === "profile" && (
              <>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] font-display text-xl font-semibold text-[var(--accent)]">
                      {displayName.trim().charAt(0).toUpperCase() || "L"}
                    </div>
                    <div>
                      <h3 className="text-base">{displayName || "Your profile"}</h3>
                      <p className="text-xs text-[var(--foreground-muted)]">
                        Workspace profile
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="space-y-2">
                      <span className="text-xs font-semibold">Display name</span>
                      <input
                        value={displayName}
                        onChange={(event) => {
                          setDisplayName(event.target.value);
                          setSaved(false);
                        }}
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
                        placeholder="Enter your name"
                      />
                    </label>

                    <label className="space-y-2">
                      <span className="text-xs font-semibold">Email address</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(event) => {
                          setEmail(event.target.value);
                          setSaved(false);
                        }}
                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]"
                        placeholder="you@example.com"
                      />
                    </label>
                  </div>

                  <p className="mt-5 text-[10px] text-[var(--foreground-muted)]">
                    Sample profile details. Account management is not connected.
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                  <div className="mb-2 flex items-center gap-2">
                    <LockKeyhole size={16} className="text-[var(--foreground-muted)]" />
                    <h3 className="text-sm">Account security</h3>
                  </div>
                  <p className="text-xs leading-6 text-[var(--foreground-secondary)]">
                    Password management, authentication and account recovery
                    will be available when account services are integrated.
                  </p>
                </div>
              </>
            )}

            {activeSection === "appearance" && (
              <>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
                  <div className="mb-5 flex items-center gap-2">
                    <Eye size={17} className="text-[var(--foreground-muted)]" />
                    <h3 className="text-sm">Interface theme</h3>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { id: "light", label: "Light", icon: Sun, background: "#f5f2ec", surface: "#fffefa" },
                      { id: "dark", label: "Dark", icon: Moon, background: "#252622", surface: "#343530" },
                    ].map((option) => {
                      const Icon = option.icon;
                      const selected = theme === option.id;

                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setTheme(option.id);
                            setSaved(false);
                          }}
                          className={`rounded-2xl border p-3 text-left transition ${
                            selected
                              ? "border-[var(--accent)]"
                              : "border-[var(--border)] hover:border-[var(--border-strong)]"
                          }`}
                        >
                          <div
                            className="mb-3 flex h-24 items-center justify-center rounded-xl"
                            style={{ background: option.background }}
                          >
                            <div
                              className="flex h-14 w-24 items-center justify-center rounded-lg shadow-sm"
                              style={{ background: option.surface }}
                            >
                              <Icon size={20} color={option.id === "dark" ? "#f6a16c" : "#d96d32"} />
                            </div>
                          </div>
                          <div className="flex items-center justify-between px-1">
                            <span className="text-xs font-semibold">{option.label}</span>
                            {selected && <Check size={15} className="text-[var(--accent)]" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-4 text-[10px] text-[var(--foreground-muted)]">
                    Theme selection is a preview only; it does not change the
                    application-wide theme.
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                  <SettingRow
                    title="Interface animations"
                    description="Use subtle transitions and motion throughout the workspace."
                    checked={preferences.animations}
                    onChange={(value) => updatePreference("animations", value)}
                  />
                </div>
              </>
            )}

            {activeSection === "learning" && (
              <>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
                  <div className="mb-6 flex items-center gap-2">
                    <Zap size={17} className="text-[var(--accent)]" />
                    <h3 className="text-sm">Learning approach</h3>
                  </div>

                  <label className="mb-5 block space-y-2">
                    <span className="text-xs font-semibold">Preferred learning mode</span>
                    <select
                      value={learningMode}
                      onChange={(event) => {
                        setLearningMode(event.target.value);
                        setSaved(false);
                      }}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                    >
                      <option>Balanced</option>
                      <option>Concept-first</option>
                      <option>Practice-first</option>
                      <option>Project-driven</option>
                    </select>
                  </label>

                  <label className="block space-y-2">
                    <span className="text-xs font-semibold">Daily learning goal</span>
                    <select
                      value={dailyGoal}
                      onChange={(event) => {
                        setDailyGoal(event.target.value);
                        setSaved(false);
                      }}
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                    >
                      <option>30 minutes</option>
                      <option>60 minutes</option>
                      <option>90 minutes</option>
                      <option>120 minutes</option>
                      <option>180 minutes</option>
                    </select>
                  </label>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                  <SettingRow
                    title="Personalised learning suggestions"
                    description="Allow the learning experience to adapt its suggestions to your progress."
                    checked={preferences.personalisedSuggestions}
                    onChange={(value) => updatePreference("personalisedSuggestions", value)}
                  />
                </div>
              </>
            )}

            {activeSection === "notifications" && (
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
                <div className="mb-2 flex items-center gap-2">
                  <Bell size={17} className="text-[var(--foreground-muted)]" />
                  <h3 className="text-sm">Notification preferences</h3>
                </div>
                <p className="mb-3 text-xs leading-6 text-[var(--foreground-secondary)]">
                  Choose which updates you would like to receive.
                </p>

                <div className="divide-y divide-[var(--border)]">
                  <SettingRow
                    title="Learning reminders"
                    description="Reminders to return to your learning plan."
                    checked={notifications.learningReminders}
                    onChange={(value) => updateNotification("learningReminders", value)}
                  />
                  <SettingRow
                    title="Weekly learning summary"
                    description="A recap of your learning activity and progress."
                    checked={notifications.weeklySummary}
                    onChange={(value) => updateNotification("weeklySummary", value)}
                  />
                  <SettingRow
                    title="Milestone updates"
                    description="Updates when learning milestones are reached."
                    checked={notifications.milestoneUpdates}
                    onChange={(value) => updateNotification("milestoneUpdates", value)}
                  />
                  <SettingRow
                    title="Product updates"
                    description="News about new workspace features."
                    checked={notifications.productUpdates}
                    onChange={(value) => updateNotification("productUpdates", value)}
                  />
                </div>
              </div>
            )}

            {activeSection === "privacy" && (
              <>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
                  <div className="mb-2 flex items-center gap-2">
                    <ShieldCheck size={17} className="text-[var(--foreground-muted)]" />
                    <h3 className="text-sm">Privacy controls</h3>
                  </div>
                  <p className="mb-3 text-xs leading-6 text-[var(--foreground-secondary)]">
                    Manage how workspace preferences and learning conversations
                    are intended to be handled.
                  </p>

                  <div className="divide-y divide-[var(--border)]">
                    <SettingRow
                      title="Save conversation history"
                      description="Keep learning conversations available for future reference."
                      checked={preferences.saveConversationHistory}
                      onChange={(value) => updatePreference("saveConversationHistory", value)}
                    />
                    <SettingRow
                      title="Personalised suggestions"
                      description="Use learning preferences to tailor suggested activities."
                      checked={preferences.personalisedSuggestions}
                      onChange={(value) => updatePreference("personalisedSuggestions", value)}
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Database size={17} className="text-[var(--foreground-muted)]" />
                    <h3 className="text-sm">Data and integrations</h3>
                  </div>
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--background)] p-4">
                    <div>
                      <p className="text-xs font-semibold">Backend connection</p>
                      <p className="mt-1 text-[10px] text-[var(--foreground-muted)]">
                        API integration is handled separately.
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-1 text-[9px] font-bold text-[var(--foreground-secondary)]">
                      Not configured here
                    </span>
                  </div>
                </div>
              </>
            )}

            {/* Save preview */}
            <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs text-[var(--foreground-secondary)]">
                {saved ? (
                  <>
                    <Check size={15} className="text-[var(--success)]" />
                    Preview state acknowledged.
                  </>
                ) : (
                  <>
                    <Globe2 size={15} />
                    Changes currently exist in this page session only.
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSaved(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--foreground)] px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-85"
              >
                <Check size={14} />
                Save preview
              </button>
            </div>
          </div>
        </section>

        {/* Bottom note */}
        <section className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="rounded-xl bg-[var(--accent-soft)] p-2.5 text-[var(--accent)]">
            <Volume2 size={17} />
          </div>
          <div>
            <p className="text-xs font-semibold">Your workspace, your rules.</p>
            <p className="mt-1 text-[10px] leading-5 text-[var(--foreground-secondary)]">
              These controls are frontend previews. Account persistence,
              notification delivery and data management will be integrated later.
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
