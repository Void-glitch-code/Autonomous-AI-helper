import { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import "./styles.css";

const rise = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};
const navItems = [
  ["dashboard", "Dashboard", "▦", "WORKSPACE"],
  ["roadmap", "Learning roadmap", "◇", "WORKSPACE"],
  ["logs", "Execution log", "▤", "WORKSPACE"],
  ["skills", "Skill synthesis", "✧", "WORKSPACE"],
  ["tutor", "AI tutor", "✳", "WORKSPACE"],
  ["interview", "Interview lab", "♧", "WORKSPACE"],
  ["settings", "Agent config & APIs", "⚙", "SYSTEM"],
];

const initial = () => {
  try {
    return JSON.parse(localStorage.getItem("pathway-agent")) || {};
  } catch {
    return {};
  }
};
const timeLabel = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const makeLog = (message, kind = "info") => ({
  id: `${Date.now()}-${Math.random()}`,
  time: timeLabel(),
  message,
  kind,
});

function Icon({ children }) {
  return (
    <span className="nav-icon" aria-hidden="true">
      {children}
    </span>
  );
}
function ProgressRing({ value = 0, label = "mastery", size = "normal" }) {
  const pct = Math.max(0, Math.min(100, Math.round(value * 100)));
  return (
    <div
      className={`progress-ring ${size}`}
      style={{ "--progress": `${pct * 3.6}deg` }}
    >
      <div>
        <b>{pct}%</b>
        <small>{label}</small>
      </div>
    </div>
  );
}
function Meter({ value = 0, color = "orange" }) {
  return (
    <div className={`meter ${color}`}>
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
}
function Questions({ list, onSubmit, busy }) {
  const [answers, setAnswers] = useState([]);
  return (
    <motion.div className="panel quiz-panel" {...rise}>
      <div className="eyebrow">SKILL DIAGNOSTIC / BASELINE</div>
      <h2>Let's understand where you are.</h2>
      <p className="muted">
        Answer honestly. "I don't know" is a valid answer. The agent uses this
        to identify real gaps.
      </p>
      {list.map((q, i) => (
        <label className="question" key={i}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          <strong>{q.question}</strong>
          <textarea
            placeholder="Write your answer..."
            value={answers[i] || ""}
            onChange={(e) => {
              const next = [...answers];
              next[i] = e.target.value;
              setAnswers(next);
            }}
          />
        </label>
      ))}
      <div className="quiz-actions">
        <span>
          {answers.filter((x) => x?.trim()).length} of {list.length} answered
        </span>
        <button
          className="primary"
          disabled={busy || answers.every((x) => !x?.trim())}
          onClick={() =>
            onSubmit(list.map((q, i) => ({ ...q, answer: answers[i] || "" })))
          }
        >
          Submit diagnostic <b>↗</b>
        </button>
      </div>
    </motion.div>
  );
}
function MetricCard({ icon, label, value, detail, tone = "orange", trend }) {
  return (
    <div className="metric-card panel">
      <div className={`metric-icon ${tone}`}>{icon}</div>
      <div className="metric-main">
        <span>{label}</span>
        <b>{value}</b>
        <small>{detail}</small>
      </div>
      {trend && (
        <div className={`sparkline ${tone}`}>
          <svg viewBox="0 0 80 34" aria-hidden="true">
            <path d={trend} />
          </svg>
        </div>
      )}
    </div>
  );
}
function LogList({ logs, compact = false }) {
  const items = logs.slice(0, compact ? 4 : 30);
  return (
    <div className="log-list">
      {items.length ? (
        items.map((item) => (
          <div className="log-row" key={item.id}>
            <span className={`log-dot ${item.kind}`} />
            <time>{item.time}</time>
            <p>{item.message}</p>
            <span className={`log-status ${item.kind}`}>
              {item.kind === "success"
                ? "DONE"
                : item.kind === "error"
                  ? "ERROR"
                  : "INFO"}
            </span>
          </div>
        ))
      ) : (
        <div className="empty-log">
          No execution events yet. Start a diagnostic to create the first agent
          trace.
        </div>
      )}
    </div>
  );
}
function App() {
  const [apiKey, setApiKey] = useState("");
  const [profile, setProfile] = useState(() => ({
    goal: "AI / ML Engineer",
    skills: "",
    hours: "10",
    ...initial(),
  }));
  const [page, setPage] = useState("dashboard");
  const [quiz, setQuiz] = useState(null);
  const [interview, setInterview] = useState(null);
  const [answer, setAnswer] = useState("");
  const [interviewConfig, setInterviewConfig] = useState({
    difficulty: "intermediate",
    question_type: "technical",
    focus: "",
  });
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState("");
  const [chatDraft, setChatDraft] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [kbHealth, setKbHealth] = useState(null);
  const [logs, setLogs] = useState(() => [
    makeLog("Pathway Agent workspace initialized.", "success"),
  ]);

  const stages = profile.stages || [];
  const completed = stages.filter((x) => (x.mastery ?? 0) >= 0.7).length;
  const overall = stages.length
    ? stages.reduce((n, x) => n + (x.mastery ?? 0), 0) / stages.length
    : 0;
  const activeIndex = stages.findIndex((x) => (x.mastery ?? 0) < 0.7);
  const activeStage = activeIndex >= 0 ? stages[activeIndex] : null;
  const attempts = stages.reduce((n, x) => n + (x.attempts || 0), 0);
  const progress = stages.length ? completed / stages.length : 0;
  const currentPage = navItems.find((x) => x[0] === page)?.[1] || "Dashboard";

  useEffect(() => {
    try {
      localStorage.setItem("pathway-agent", JSON.stringify(profile));
    } catch {}
  }, [profile]);
  useEffect(() => {
    if (page !== "settings") return;
    fetch("/api/tutor/health")
      .then((r) => (r.ok ? r.json() : null))
      .then(setKbHealth)
      .catch(() => setKbHealth(null));
  }, [page]);
  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
        setCommandQuery("");
      }
      if (event.key === "Escape") setCommandOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const patch = (next) => setProfile((old) => ({ ...old, ...next }));
  const addLog = (message, kind = "info") =>
    setLogs((old) => [makeLog(message, kind), ...old].slice(0, 60));
  async function call(action, data, label) {
    setBusy(label);
    addLog(`${label} started.`, "info");
    const response = await fetch("/api", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Key": apiKey },
      body: JSON.stringify({ action, data }),
    });
    const result = await response
      .json()
      .catch(() => ({ detail: "Could not read the server response." }));
    if (!response.ok)
      throw new Error(
        typeof result.detail === "string"
          ? result.detail
          : JSON.stringify(result.detail || result),
      );
    addLog(`${label} completed successfully.`, "success");
    return result;
  }
  const run =
    (fn) =>
    async (...args) => {
      setNotice("");
      try {
        await fn(...args);
      } catch (e) {
        setNotice(e.message);
        addLog(e.message, "error");
      } finally {
        setBusy("");
      }
    };

  const startDiagnostic = run(async (stage) => {
    if (!apiKey) {
      setNotice(
        "Add your Groq API key in Agent Config before starting an agent task.",
      );
      setPage("settings");
      return;
    }
    const result = await call(
      "quiz",
      stage == null
        ? { goal: profile.goal, skills: profile.skills }
        : stages[stage],
      "Preparing skill diagnostic",
    );
    setQuiz({ stage, list: result.questions });
    setPage(stage == null ? "dashboard" : "roadmap");
    addLog(
      stage == null
        ? "Diagnostic questions prepared for learner baseline."
        : `Mastery check prepared for ${stages[stage]?.title || "selected stage"}.`,
      "success",
    );
  });
  const submitQuiz = run(async (pairs) => {
    const grade = await call(
      "grade",
      { pairs },
      "Evaluating diagnostic answers",
    );
    const score = grade.grades.length
      ? grade.grades.reduce(
          (n, x) => n + Math.min(Math.max(Number(x.score) || 0, 0), 10),
          0,
        ) /
        (10 * grade.grades.length)
      : 0;
    if (quiz.stage == null) {
      const plan = await call(
        "plan",
        {
          goal: profile.goal,
          skills: profile.skills,
          hours_per_week: Number(profile.hours),
          gaps: grade.gaps,
        },
        "Synthesizing personalized roadmap",
      );
      patch({
        stages: plan.stages,
        gaps: grade.gaps,
        agentLog: plan.log || [],
        baselineScore: score,
        diagnosticCount: (profile.diagnosticCount || 0) + 1,
      });
      addLog(
        `Roadmap synthesized with ${plan.stages.length} stages and ${grade.gaps.length} identified gaps.`,
        "success",
      );
      setNotice(
        `Your roadmap is ready. ${grade.gaps.length} learning gaps identified.`,
      );
      setPage("roadmap");
    } else {
      const next = stages.map((x, i) =>
        i !== quiz.stage
          ? x
          : {
              ...x,
              mastery: score,
              attempts: (x.attempts || 0) + 1,
              latest: score,
            },
      );
      patch({
        stages: next,
        diagnosticCount: (profile.diagnosticCount || 0) + 1,
      });
      addLog(
        `Mastery for ${stages[quiz.stage]?.title || "stage"} updated to ${Math.round(score * 100)}%.`,
        "success",
      );
      setNotice(grade.grades.map((x) => x.feedback).join(" "));
    }
    setQuiz(null);
  });
  async function interviewApi(path, payload) {
    const response = await fetch(`/api/interview/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Key": apiKey },
      body: JSON.stringify(payload),
    });
    const result = await response
      .json()
      .catch(() => ({ detail: "Could not read the interview response." }));
    if (!response.ok)
      throw new Error(
        typeof result.detail === "string"
          ? result.detail
          : JSON.stringify(result.detail || result),
      );
    return result;
  }
  const beginInterview = run(async () => {
    if (!apiKey) {
      setPage("settings");
      throw new Error("Add your Groq API key before starting an interview.");
    }
    const result = await interviewApi("start", {
      goal: profile.goal,
      skills: profile.skills,
      gaps: profile.gaps || [],
      focus: interviewConfig.focus,
      difficulty: interviewConfig.difficulty,
      question_type: interviewConfig.question_type,
      previous_questions: [],
    });
    setInterview({
      question: result.question,
      skill: result.skill,
      turns: [],
      previousQuestions: [result.question],
      report: null,
      config: { ...interviewConfig },
    });
    setAnswer("");
    addLog(
      `Interview session started: ${interviewConfig.question_type}, ${interviewConfig.difficulty}.`,
      "success",
    );
  });
  const submitInterview = run(async () => {
    if (!interview || !answer.trim()) return;
    const result = await interviewApi("evaluate", {
      goal: profile.goal,
      skills: profile.skills,
      gaps: profile.gaps || [],
      question: interview.question,
      skill: interview.skill || "",
      difficulty: interview.config.difficulty,
      question_type: interview.config.question_type,
      answer: answer.trim(),
      prior_turns: interview.turns.slice(-6),
    });
    const turn = {
      question: interview.question,
      skill: interview.skill,
      answer: answer.trim(),
      score: result.score,
      technical_accuracy: result.technical_accuracy,
      depth: result.depth,
      communication: result.communication,
      strengths: result.strengths,
      improvements: result.improvements,
      model_answer: result.model_answer,
      follow_up_reason: result.follow_up_reason,
    };
    setInterview((old) => ({
      ...old,
      question: result.follow_up_question,
      skill: old.skill,
      turns: [...old.turns, turn],
      previousQuestions: [...old.previousQuestions, result.follow_up_question],
    }));
    setAnswer("");
    addLog(`Interview answer evaluated: ${result.score}/10.`, "success");
  });
  const finishInterview = run(async () => {
    if (!interview?.turns?.length)
      throw new Error(
        "Answer at least one interview question before generating a report.",
      );
    const report = await interviewApi("finish", {
      goal: profile.goal,
      turns: interview.turns,
    });
    setInterview((old) => ({ ...old, report }));
    addLog(
      `Interview completed. Average score: ${report.average_score}/10.`,
      "success",
    );
  });
  const startFreshInterview = () => {
    setInterview(null);
    setAnswer("");
    setNotice(
      "Interview session cleared. Configure and start a new mock interview.",
    );
  };

  const startNewLearnerSession = () => {
    const confirmed = window.confirm(
      "Start a new learner session? This clears the current roadmap, diagnostic results, mastery progress, tutor conversation and interview session from this browser. Your Groq key will stay in memory until you refresh.",
    );
    if (!confirmed) return;
    localStorage.removeItem("pathway-agent");
    setProfile({
      goal: "AI / ML Engineer",
      skills: "",
      hours: "10",
      stages: [],
      gaps: [],
      diagnosticCount: 0,
      baselineScore: 0,
    });
    setQuiz(null);
    setInterview(null);
    setAnswer("");
    setChatMessages([]);
    setChatDraft("");
    setCopilotOpen(false);
    setPage("dashboard");
    setLogs([
      makeLog(
        "New learner session created. Previous learner progress was cleared.",
        "success",
      ),
    ]);
    setNotice("Fresh learner session ready. Start with a new diagnostic.");
  };
  const askNext = run(async () => {
    if (!apiKey) {
      setPage("settings");
      throw new Error(
        "Add your Groq API key to request an agent recommendation.",
      );
    }
    const d = await call("next", { stages }, "Evaluating next learning action");
    setNotice(`Agent recommends ${d.action} for stage ${d.stage}: ${d.reason}`);
    addLog(`Next-step decision: ${d.action} — ${d.reason}`, "success");
  });
  const loadStageResources = run(async (index) => {
    const stage = stages[index];
    if (!stage) return;
    const response = await fetch("/api/resources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage }),
    });
    const result = await response
      .json()
      .catch(() => ({ detail: "Could not load learning resources." }));
    if (!response.ok)
      throw new Error(result.detail || "Could not load learning resources.");
    patch({
      stages: stages.map((item, i) =>
        i === index ? { ...item, resources: result.resources || [] } : item,
      ),
    });
    addLog(
      `Loaded ${result.resources?.length || 0} learning resources for ${stage.title}.`,
      "success",
    );
  });

  const learnerContext = () => ({
    goal: profile.goal,
    skills: profile.skills,
    weekly_hours: profile.hours,
    current_stage: activeStage?.title || "",
    gaps: profile.gaps || [],
    roadmap: stages.map((stage, i) => ({
      title: stage.title,
      topics: stage.topics || [],
      mastery: stage.mastery ?? 0,
      status:
        (stage.mastery ?? 0) >= 0.7
          ? "completed"
          : i === activeIndex
            ? "current"
            : "upcoming",
    })),
  });
  const sendTutor = run(async (draft = chatDraft, target = "main") => {
    const question = String(draft || "").trim();
    if (!question) return;
    if (!apiKey) {
      setPage("settings");
      throw new Error(
        "Add your Groq API key in Agent Config to use the AI co-pilot.",
      );
    }
    const previous = chatMessages;
    const nextHistory = [...previous, { role: "user", content: question }];
    setChatMessages(nextHistory);
    setChatDraft("");
    setBusy("Retrieving knowledge and preparing an answer");
    addLog(
      "AI Tutor request received; retrieving relevant learning material.",
      "info",
    );
    const response = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Key": apiKey },
      body: JSON.stringify({
        query: question,
        learner_context: learnerContext(),
        history: previous.slice(-8),
      }),
    });
    const result = await response
      .json()
      .catch(() => ({ detail: "Could not read the tutor response." }));
    if (!response.ok)
      throw new Error(
        typeof result.detail === "string"
          ? result.detail
          : JSON.stringify(result.detail || result),
      );
    setChatMessages((old) => [
      ...old,
      {
        role: "assistant",
        content: result.answer,
        sources: result.sources || [],
        grounded: result.grounded,
      },
    ]);
    addLog(
      `Tutor answer generated using ${result.sources?.length || 0} retrieved source sections.`,
      "success",
    );
    if (target === "copilot") setCopilotOpen(true);
  });

  const assessmentCount = attempts + Number(profile.diagnosticCount || 0);
  const hasAssessmentHistory = assessmentCount > 0;
  const commandItems = [
    {
      id: "diagnostic",
      label: "Start a new diagnostic",
      detail: "Assess your current skills",
      action: () => startDiagnostic(null),
    },
    {
      id: "roadmap",
      label: "Open learning roadmap",
      detail: "Review stages, topics and resources",
      action: () => setPage("roadmap"),
    },
    {
      id: "skills",
      label: "Open skill synthesis",
      detail: "Inspect mastery and identified gaps",
      action: () => setPage("skills"),
    },
    {
      id: "logs",
      label: "Open execution log",
      detail: "Review actions in this browser session",
      action: () => setPage("logs"),
    },
    {
      id: "tutor",
      label: "Open AI tutor",
      detail: "Ask a roadmap-aware learning question",
      action: () => setPage("tutor"),
    },
    {
      id: "copilot",
      label: "Open AI co-pilot",
      detail: "Open the contextual tutor drawer",
      action: () => setCopilotOpen(true),
    },
    {
      id: "interview",
      label: "Start interview practice",
      detail: "Configure a role-specific mock interview",
      action: () => setPage("interview"),
    },
    {
      id: "settings",
      label: "Agent configuration",
      detail: "Connect Groq and inspect retrieval health",
      action: () => setPage("settings"),
    },
    {
      id: "new-session",
      label: "Start a fresh learner session",
      detail: "Clear this browser's learner progress",
      action: startNewLearnerSession,
    },
  ];
  const filteredCommands = commandItems.filter((item) =>
    `${item.label} ${item.detail}`
      .toLowerCase()
      .includes(commandQuery.toLowerCase()),
  );
  const executeCommand = (item) => {
    setCommandOpen(false);
    setCommandQuery("");
    item.action();
  };

  const headings = {
    dashboard: [
      "Agentic learning workspace",
      "Your agent workspace, learning progress and next actions.",
    ],
    roadmap: [
      "Learning roadmap",
      "A learning route that evolves as your mastery changes.",
    ],
    logs: [
      "Execution log",
      "A session-scoped record of actions triggered in this workspace.",
    ],
    skills: [
      "Skill synthesis",
      "A live view of your strengths, gaps and mastery.",
    ],
    tutor: [
      "AI tutor / Co-pilot",
      "Ask questions grounded in curated learning material and your roadmap.",
    ],
    interview: [
      "Interview lab",
      "Practice technical communication with adaptive feedback.",
    ],
    settings: [
      "Agent configuration",
      "Connect your model provider and inspect the knowledge runtime.",
    ],
  };
  const heading = headings[page];

  const Workflow = () => {
    const items = [
      {
        n: "01",
        title: "Analyze & diagnose",
        desc: stages.length
          ? `${profile.gaps?.length || 0} skill gaps identified`
          : "Scan learner profile and baseline",
        status: stages.length ? "complete" : "waiting",
      },
      {
        n: "02",
        title: "Synthesize roadmap",
        desc: stages.length
          ? `${stages.length} learning stages generated`
          : "Build a role-aligned learning route",
        status: stages.length ? "complete" : "waiting",
      },
      {
        n: "03",
        title: "Execute learning",
        desc:
          activeStage?.title ||
          (stages.length
            ? "All current stages mastered"
            : "Awaiting a learning mission"),
        status: activeStage
          ? "current"
          : stages.length
            ? "complete"
            : "waiting",
      },
      {
        n: "04",
        title: "Evaluate & adapt",
        desc: attempts
          ? `${attempts} mastery checks completed`
          : "Use assessments to update mastery",
        status: attempts ? "complete" : "waiting",
      },
    ];
    return (
      <div className="workflow-track">
        {items.map((item, i) => (
          <div className={`workflow-step ${item.status}`} key={item.n}>
            <div className="workflow-top">
              <span>{item.n}</span>
              <small>
                {item.status === "complete"
                  ? "COMPLETE"
                  : item.status === "current"
                    ? "CURRENT FOCUS"
                    : "STANDBY"}
              </small>
            </div>
            <b>{item.title}</b>
            <p>{item.desc}</p>
            <div className="workflow-indicator">
              <i />
            </div>
            {i < items.length - 1 && (
              <div className="workflow-connector">→</div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const ChatTranscript = () => (
    <div className="chat-transcript">
      {chatMessages.map((message, i) => (
        <div className={`chat-message ${message.role}`} key={i}>
          <div className="message-avatar">
            {message.role === "assistant" ? "✳" : "Y"}
          </div>
          <div className="message-content">
            <div className="message-role">
              {message.role === "assistant" ? "PATHWAY CO-PILOT" : "YOU"}
            </div>
            <p>{message.content}</p>
            {message.sources?.length > 0 && (
              <div className="message-sources">
                <b>Retrieved knowledge</b>
                {message.sources.map((source) => (
                  <span key={source.id}>
                    [{source.id}] {source.document} · {source.section}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark">✳</div>
            <div className="brand-word">
              <b>pathway</b>
              <small>AGENT</small>
            </div>
          </div>
          <div className="side-label">WORKSPACE</div>
          <nav className="side-nav">
            {navItems
              .filter((x) => x[3] === "WORKSPACE")
              .map(([id, label, glyph]) => (
                <button
                  key={id}
                  className={page === id ? "active" : ""}
                  onClick={() => {
                    setPage(id);
                    setQuiz(null);
                  }}
                >
                  <Icon>{glyph}</Icon>
                  <span>{label}</span>
                  {id === "tutor" && <i className="nav-live" />}
                </button>
              ))}
          </nav>
          <div className="side-label system-label">SYSTEM</div>
          <nav className="side-nav">
            {navItems
              .filter((x) => x[3] === "SYSTEM")
              .map(([id, label, glyph]) => (
                <button
                  key={id}
                  className={page === id ? "active" : ""}
                  onClick={() => setPage(id)}
                >
                  <Icon>{glyph}</Icon>
                  <span>{label}</span>
                </button>
              ))}
          </nav>
          <div className="sidebar-spacer" />
          <div className="sidebar-agent">
            <span className="pulse-dot" />
            <div>
              <b>{busy ? "AGENT WORKING" : "AGENT READY"}</b>
              <small>{busy || "Monitoring learner workspace"}</small>
            </div>
          </div>
          <div className="profile-chip">
            <div className="avatar">
              {(profile.goal || "L").slice(0, 1).toUpperCase()}
            </div>
            <div>
              <b>Learner workspace</b>
              <small>{profile.goal || "Set your target role"}</small>
            </div>
            <span>•••</span>
          </div>
        </aside>

        <main className="main-area">
          <header className="topbar">
            <div className="breadcrumb">
              <span>Workspace</span>
              <b>/</b>
              {currentPage}
              <small>{busy ? "Working" : "Local workspace"}</small>
            </div>
            <div className="topbar-center">
              <button
                className="command-search"
                onClick={() => {
                  setCommandOpen(true);
                  setCommandQuery("");
                }}
              >
                <kbd>⌘ K</kbd>
                <span>Ask agent or trigger action...</span>
                <i>↗</i>
              </button>
            </div>
            <div className="top-actions">
              <span className="runtime-status">
                <i />
                {busy ? "TASK RUNNING" : "LOCAL RUNTIME READY"}
              </span>
              <button
                className="top-new-session"
                onClick={startNewLearnerSession}
                disabled={!!busy}
              >
                ＋ New session
              </button>
              <button
                className="top-copilot"
                onClick={() => setCopilotOpen((v) => !v)}
              >
                ✳ <span>Co-pilot</span>
              </button>
              <button
                className="avatar mini"
                onClick={() => setPage("settings")}
              >
                L
              </button>
            </div>
          </header>

          <div className="page-wrap">
            <div className="page-heading">
              <div>
                <div className="eyebrow">
                  PATHWAY AGENT <span>/</span> {page.toUpperCase()}
                </div>
                <h1>{heading[0]}</h1>
                <p>{heading[1]}</p>
              </div>
              {stages.length > 0 && (
                <div className="overall-pill">
                  <ProgressRing value={overall} />
                  <span>
                    <b>{Math.round(overall * 100)}%</b>
                    <small>overall mastery</small>
                  </span>
                </div>
              )}
            </div>

            {notice && (
              <motion.div className="notice" {...rise}>
                <span>✳</span>
                <p>{notice}</p>
                <button onClick={() => setNotice("")}>×</button>
              </motion.div>
            )}
            {busy && (
              <div className="busy-line">
                <span className="spinner" />
                {busy}…
              </div>
            )}

            <AnimatePresence mode="wait">
              <motion.div key={page + (quiz ? "-quiz" : "")} {...rise}>
                {page === "dashboard" && (
                  <>
                    {quiz ? (
                      <Questions
                        list={quiz.list}
                        onSubmit={submitQuiz}
                        busy={!!busy}
                      />
                    ) : (
                      <>
                        <div className="metric-grid">
                          <MetricCard
                            icon="◎"
                            label="CURRENT MISSION"
                            value={
                              stages.length ? profile.goal : "No mission yet"
                            }
                            detail={
                              activeStage?.title ||
                              (stages.length
                                ? "Roadmap generated"
                                : "Start with a skill diagnostic")
                            }
                            tone="orange"
                            trend={
                              hasAssessmentHistory
                                ? "M2 27 C15 25 17 18 27 20 S42 23 50 12 S66 12 78 5"
                                : null
                            }
                          />
                          <MetricCard
                            icon="↗"
                            label="ROADMAP PROGRESS"
                            value={
                              stages.length
                                ? `${Math.round(progress * 100)}%`
                                : "—"
                            }
                            detail={
                              stages.length
                                ? `${completed} of ${stages.length} stages mastered`
                                : "No stages completed"
                            }
                            tone="purple"
                            trend={
                              hasAssessmentHistory
                                ? "M2 29 C15 29 19 22 29 23 S45 17 53 14 S67 9 78 4"
                                : null
                            }
                          />
                          <MetricCard
                            icon="◈"
                            label="SKILL MASTERY"
                            value={
                              stages.length
                                ? `${Math.round(overall * 100)}%`
                                : "—"
                            }
                            detail={
                              stages.length
                                ? "Average across your roadmap"
                                : "Awaiting baseline"
                            }
                            tone="green"
                            trend={
                              hasAssessmentHistory
                                ? "M2 28 C13 27 20 24 28 24 S41 14 49 18 S65 7 78 5"
                                : null
                            }
                          />
                          <MetricCard
                            icon="▣"
                            label="ASSESSMENTS"
                            value={assessmentCount}
                            detail="Completed diagnostic and stage checks"
                            tone="amber"
                            trend={
                              hasAssessmentHistory
                                ? "M2 27 C15 27 16 24 26 24 S39 14 48 16 S66 9 78 7"
                                : null
                            }
                          />
                        </div>

                        <section className="mission-hero">
                          <div className="mission-bg-grid" />
                          <div className="mission-copy">
                            <div className="mission-eyebrow">
                              <span className="pulse-dot" /> LEARNING AGENT /
                              WORKSPACE ONLINE
                            </div>
                            <h2>
                              {stages.length
                                ? "Your learning agent has a plan."
                                : "Your learning agent is ready."}
                            </h2>
                            <p>
                              {stages.length
                                ? `Working toward ${profile.goal}. ${Math.round(progress * 100)}% of roadmap stages mastered.`
                                : "Set a destination, diagnose your skills, and let the agent synthesize a learning route around your gaps."}
                            </p>
                            <div className="mission-task">
                              <div>
                                <span>✦</span> CURRENT FOCUS
                              </div>
                              <b>
                                {activeStage?.title ||
                                  (stages.length
                                    ? "Review your mastered roadmap"
                                    : "Waiting for your first diagnostic")}
                              </b>
                              <div className="mission-progress">
                                <Meter
                                  value={stages.length ? progress * 100 : 0}
                                />
                                <small>
                                  {stages.length
                                    ? `${Math.round(progress * 100)}%`
                                    : "NOT STARTED"}
                                </small>
                              </div>
                            </div>
                            <div className="mission-actions">
                              <button
                                className="hero-primary"
                                disabled={!!busy || !apiKey}
                                onClick={() =>
                                  stages.length
                                    ? askNext()
                                    : startDiagnostic(null)
                                }
                              >
                                {stages.length
                                  ? "Ask agent for next step"
                                  : "Start my diagnostic"}{" "}
                                <b>↗</b>
                              </button>
                              <button
                                className="hero-secondary"
                                onClick={() => setPage("roadmap")}
                              >
                                View roadmap
                              </button>
                              <button
                                className="hero-secondary"
                                onClick={() => setCopilotOpen(true)}
                              >
                                Open co-pilot
                              </button>
                            </div>
                            {!apiKey && (
                              <small className="hero-key-hint">
                                Connect Groq in Agent Config to run AI tasks.
                              </small>
                            )}
                          </div>
                          <div
                            className="mission-robot"
                            role="img"
                            aria-label="Pathway learning assistant robot"
                          />
                          <div className="thought-card">
                            <span>✳ AGENT NOTE</span>
                            <p>
                              {stages.length
                                ? `Next focus: ${activeStage?.title || "consolidate your skills"}.`
                                : "I will use your diagnostic answers to identify the highest-impact learning gaps."}
                            </p>
                          </div>
                        </section>

                        <section className="workflow-panel panel">
                          <div className="section-head">
                            <div>
                              <span className="eyebrow">
                                AGENT RUNTIME & WORKFLOW LOOP
                              </span>
                              <h2>From diagnosis to adaptation</h2>
                            </div>
                            <span className="state-pill">
                              <i /> {busy ? "PROCESSING" : "STANDBY"}
                            </span>
                          </div>
                          <Workflow />
                        </section>

                        <div className="dashboard-lower">
                          <section className="logs-panel panel">
                            <div className="section-head">
                              <div>
                                <span className="eyebrow">
                                  TRANSPARENT EXECUTION
                                </span>
                                <h2>Live agent logs</h2>
                              </div>
                              <button
                                className="plain-link"
                                onClick={() => setPage("logs")}
                              >
                                View all ↗
                              </button>
                            </div>
                            <LogList logs={logs} compact />
                          </section>
                          <section className="mission-control panel">
                            <div className="section-head">
                              <div>
                                <span className="eyebrow">
                                  LEARNING CONTROL
                                </span>
                                <h2>Active mission control</h2>
                              </div>
                              <span className="control-mark">✳</span>
                            </div>
                            {stages.length ? (
                              <div className="control-stage">
                                <div className="stage-meta">
                                  <span>MISSION 01</span>
                                  <b
                                    className={activeStage ? "running" : "done"}
                                  >
                                    {activeStage ? "IN PROGRESS" : "MASTERED"}
                                  </b>
                                </div>
                                <h3>{activeStage?.title || profile.goal}</h3>
                                <p>
                                  {activeStage?.why ||
                                    "Your current roadmap stages have been mastered."}
                                </p>
                                <Meter value={Math.round(overall * 100)} />
                                <div className="control-foot">
                                  <span>
                                    {completed}/{stages.length} stages mastered
                                  </span>
                                  <button onClick={() => setPage("roadmap")}>
                                    Inspect route ↗
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="control-empty">
                                <span>◎</span>
                                <b>No active mission</b>
                                <p>
                                  Your first diagnostic will create a mission
                                  and personalized roadmap.
                                </p>
                                <button
                                  onClick={() => startDiagnostic(null)}
                                  disabled={!apiKey || !!busy}
                                >
                                  Create mission ↗
                                </button>
                              </div>
                            )}
                          </section>
                        </div>
                      </>
                    )}
                  </>
                )}

                {page === "roadmap" && (
                  <>
                    {quiz ? (
                      <Questions
                        list={quiz.list}
                        onSubmit={submitQuiz}
                        busy={!!busy}
                      />
                    ) : !stages.length ? (
                      <div className="empty-state panel">
                        <div className="empty-icon">◇</div>
                        <h2>Your roadmap starts with a diagnostic.</h2>
                        <p>
                          Give the agent your target role and current skills to
                          generate a structured route.
                        </p>
                        <button
                          className="primary"
                          onClick={() => setPage("dashboard")}
                        >
                          Go to dashboard →
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="roadmap-banner panel">
                          <div>
                            <div className="eyebrow">
                              PERSONALIZED LEARNING MISSION
                            </div>
                            <h2>{profile.goal}</h2>
                            <p>
                              {stages.length} stages ·{" "}
                              {stages.reduce(
                                (n, x) => n + (Number(x.hours) || 0),
                                0,
                              )}{" "}
                              estimated learning hours ·{" "}
                              {Math.round(overall * 100)}% average mastery
                            </p>
                          </div>
                          <button
                            className="primary"
                            disabled={!apiKey || !!busy}
                            onClick={askNext}
                          >
                            Ask agent what's next ↗
                          </button>
                        </div>
                        <div className="roadmap-list">
                          {stages.map((stage, i) => {
                            const mastery = stage.mastery ?? 0;
                            const status =
                              mastery >= 0.7
                                ? "MASTERED"
                                : i === activeIndex
                                  ? "CURRENT FOCUS"
                                  : "UP NEXT";
                            return (
                              <article
                                className="stage-card panel"
                                key={`${stage.title}-${i}`}
                              >
                                <div className="stage-number">
                                  {String(i + 1).padStart(2, "0")}
                                </div>
                                <div className="stage-content">
                                  <div className="stage-top">
                                    <div>
                                      <span className="stage-status">
                                        {status}
                                      </span>
                                      <h3>{stage.title}</h3>
                                    </div>
                                    <ProgressRing value={mastery} />
                                  </div>
                                  <p>{stage.why}</p>
                                  <div className="topic-list">
                                    {(stage.topics || []).map((t) => (
                                      <span key={t}>{t}</span>
                                    ))}
                                  </div>
                                  {stage.resources?.length > 0 ? (
                                    <div className="stage-resources">
                                      <div className="resource-heading">
                                        <span>LEARNING RESOURCES</span>
                                        <small>
                                          {stage.resources.length} curated links
                                        </small>
                                      </div>
                                      <div className="resource-list">
                                        {stage.resources.map((resource) => (
                                          <a
                                            className="resource-link"
                                            href={resource.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            key={resource.id}
                                          >
                                            <span className="resource-kind">
                                              {resource.kind}
                                            </span>
                                            <b>{resource.title}</b>
                                            <small>
                                              {resource.provider} ·{" "}
                                              {resource.level}
                                              {resource.free ? " · Free" : ""}
                                            </small>
                                            <i>↗</i>
                                          </a>
                                        ))}
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="stage-resource-empty">
                                      <span>
                                        Learning materials aren't attached to
                                        this saved stage yet.
                                      </span>
                                      <button
                                        className="text-button"
                                        disabled={!!busy}
                                        onClick={() => loadStageResources(i)}
                                      >
                                        Find learning resources ↗
                                      </button>
                                    </div>
                                  )}
                                  <div className="stage-footer">
                                    <span>◷ {stage.hours} learning hours</span>
                                    <span>Project: {stage.project}</span>
                                    <button
                                      className="text-button"
                                      disabled={!apiKey || !!busy}
                                      onClick={() => startDiagnostic(i)}
                                    >
                                      Run mastery check →
                                    </button>
                                  </div>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </>
                )}

                {page === "logs" && (
                  <section className="panel full-logs">
                    <div className="section-head">
                      <div>
                        <span className="eyebrow">LOCAL EVENT HISTORY</span>
                        <h2>Execution history</h2>
                        <p>
                          Session-scoped events recorded when you trigger a
                          workflow or action. This is not a background process
                          monitor.
                        </p>
                      </div>
                      <button
                        className="secondary"
                        onClick={() =>
                          setLogs([
                            makeLog("Execution history cleared.", "info"),
                          ])
                        }
                      >
                        Clear log
                      </button>
                    </div>
                    <LogList logs={logs} />
                  </section>
                )}

                {page === "skills" && (
                  <section className="panel analysis-panel">
                    <div className="eyebrow">
                      LEARNER STATE / SKILL SYNTHESIS
                    </div>
                    <h2>What you know, what comes next.</h2>
                    {!stages.length ? (
                      <div className="empty-state">
                        <p>
                          Complete your starting diagnostic to generate skill
                          mastery and gap analysis.
                        </p>
                        <button
                          className="primary"
                          onClick={() => setPage("dashboard")}
                        >
                          Start diagnostic →
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="muted">
                          This synthesis is calculated from your diagnostic gaps
                          and stage mastery checks. It updates when an
                          assessment is submitted; it does not claim to monitor
                          study activity in the background.
                        </p>
                        <div className="skill-synthesis-summary">
                          <div>
                            <b>{stages.length}</b>
                            <small>ROADMAP STAGES</small>
                          </div>
                          <div>
                            <b>{Math.round(overall * 100)}%</b>
                            <small>MEAN STAGE MASTERY</small>
                          </div>
                          <div>
                            <b>{assessmentCount}</b>
                            <small>ASSESSMENTS</small>
                          </div>
                          <div>
                            <b>{profile.gaps?.length || 0}</b>
                            <small>IDENTIFIED GAPS</small>
                          </div>
                        </div>
                        <div className="skill-synthesis-list">
                          {stages.map((x, i) => (
                            <div className="skill-row" key={i}>
                              <div>
                                <b>{x.title}</b>
                                <small>
                                  {Math.round((x.mastery ?? 0) * 100)}% mastery
                                  · {x.attempts || 0} mastery checks
                                </small>
                              </div>
                              <div className="skill-track">
                                <i
                                  style={{
                                    width: `${(x.mastery ?? 0) * 100}%`,
                                  }}
                                />
                              </div>
                              <button
                                className="text-button"
                                onClick={() => {
                                  setPage("roadmap");
                                }}
                              >
                                View stage
                              </button>
                            </div>
                          ))}
                        </div>
                        {profile.gaps?.length > 0 && (
                          <div className="gap-box">
                            <b>Identified learning gaps</b>
                            <div className="topic-list">
                              {profile.gaps.map((g) => (
                                <span key={g}>{g}</span>
                              ))}
                            </div>
                          </div>
                        )}
                        <div className="skill-synthesis-footer">
                          <span>
                            Last updated from saved learner state ·{" "}
                            {assessmentCount} assessment events
                          </span>
                          <button
                            className="secondary"
                            onClick={() => setPage("roadmap")}
                          >
                            Review learning plan →
                          </button>
                        </div>
                      </>
                    )}
                  </section>
                )}

                {page === "tutor" && (
                  <div className="tutor-layout">
                    <div className="tutor-intro">
                      <div className="tutor-orb">✳</div>
                      <div className="eyebrow">PATHWAY AI CO-PILOT</div>
                      <h2>
                        A tutor that knows
                        <br />
                        what you're learning.
                      </h2>
                      <p>
                        Ask about a concept, get help with a topic in your
                        roadmap, or rehearse an interview answer. Responses use
                        retrieved knowledge when relevant.
                      </p>
                      <div className="tutor-capabilities">
                        <span>◈ Roadmap-aware answers</span>
                        <span>⌕ Retrieved source sections</span>
                        <span>✳ LangGraph workflow</span>
                      </div>
                      <div className="tutor-kb-status">
                        <i /> Curated learning knowledge base
                      </div>
                    </div>
                    <div className="chat-shell panel">
                      <div className="chat-head">
                        <div className="chat-avatar">✳</div>
                        <div>
                          <b>Pathway Co-pilot</b>
                          <small>
                            <i /> RAG knowledge assistant
                          </small>
                        </div>
                        <span className="beta-tag">CONNECTED UI</span>
                      </div>
                      <div className="chat-body">
                        {chatMessages.length === 0 ? (
                          <div className="chat-welcome">
                            <div className="chat-spark">✳</div>
                            <h3>What are you learning today?</h3>
                            <p>
                              Ask a question. I'll retrieve relevant material
                              and tailor the explanation to your learning route.
                            </p>
                            <div className="suggestions">
                              <button
                                onClick={() =>
                                  sendTutor(
                                    "Explain the bias-variance trade-off with a practical example.",
                                  )
                                }
                                disabled={!!busy}
                              >
                                Explain a concept <b>↗</b>
                              </button>
                              <button
                                onClick={() =>
                                  sendTutor(
                                    "Quiz me on Python data structures and time complexity.",
                                  )
                                }
                                disabled={!!busy}
                              >
                                Quiz me on a topic <b>↗</b>
                              </button>
                              <button
                                onClick={() =>
                                  sendTutor(
                                    activeStage?.title
                                      ? `Help me understand ${activeStage.title} and what I should focus on.`
                                      : "What foundations should I learn first for an AI/ML role?",
                                  )
                                }
                              >
                                Help with my current stage <b>↗</b>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <ChatTranscript />
                        )}
                      </div>
                      <div className="chat-compose">
                        <input
                          value={chatDraft}
                          onChange={(e) => setChatDraft(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault();
                              sendTutor();
                            }
                          }}
                          placeholder={
                            apiKey
                              ? "Ask your learning co-pilot..."
                              : "Connect Groq in Agent Config first..."
                          }
                          disabled={!apiKey || !!busy}
                        />
                        <button
                          onClick={() => sendTutor()}
                          disabled={!apiKey || !chatDraft.trim() || !!busy}
                        >
                          ↑
                        </button>
                      </div>
                      <div className="chat-foot">
                        Grounded answers show the retrieved document sections
                        used by the tutor.
                      </div>
                    </div>
                  </div>
                )}

                {page === "interview" && (
                  <div className="interview-layout">
                    <div className="interview-intro panel">
                      <div className="eyebrow">PRACTICE WITH PURPOSE</div>
                      <h2>
                        Get comfortable
                        <br />
                        being challenged.
                      </h2>
                      <p>
                        Practice role-specific questions, receive structured
                        feedback, and learn how to communicate your thinking.
                      </p>
                      <div className="interview-meta">
                        <span>✳ Adaptive follow-up questions</span>
                        <span>
                          ◈ Separate technical, depth and communication scores
                        </span>
                        <span>◎ End-of-session readiness report</span>
                      </div>
                      <div className="interview-config">
                        <label>
                          Question type
                          <select
                            value={interviewConfig.question_type}
                            onChange={(e) =>
                              setInterviewConfig((old) => ({
                                ...old,
                                question_type: e.target.value,
                              }))
                            }
                            disabled={!!interview && !interview.report}
                          >
                            <option value="technical">
                              Technical concepts
                            </option>
                            <option value="coding">Coding / DSA</option>
                            <option value="ml_systems">
                              ML systems design
                            </option>
                            <option value="behavioral">Behavioral</option>
                          </select>
                        </label>
                        <label>
                          Difficulty
                          <select
                            value={interviewConfig.difficulty}
                            onChange={(e) =>
                              setInterviewConfig((old) => ({
                                ...old,
                                difficulty: e.target.value,
                              }))
                            }
                            disabled={!!interview && !interview.report}
                          >
                            <option value="foundational">Foundational</option>
                            <option value="intermediate">Intermediate</option>
                            <option value="advanced">Advanced</option>
                          </select>
                        </label>
                        <label>
                          Focus area
                          <input
                            value={interviewConfig.focus}
                            onChange={(e) =>
                              setInterviewConfig((old) => ({
                                ...old,
                                focus: e.target.value,
                              }))
                            }
                            placeholder="e.g. ML evaluation, RAG, Python"
                            disabled={!!interview && !interview.report}
                          />
                        </label>
                      </div>
                      {!interview || interview.report ? (
                        <button
                          className="primary"
                          disabled={!apiKey || !!busy}
                          onClick={beginInterview}
                        >
                          {interview?.report
                            ? "Start another interview"
                            : "Start mock interview"}{" "}
                          →
                        </button>
                      ) : (
                        <div className="interview-session-actions">
                          <button
                            className="secondary"
                            onClick={startFreshInterview}
                            disabled={!!busy}
                          >
                            Discard session
                          </button>
                          <button
                            className="primary"
                            onClick={finishInterview}
                            disabled={!!busy || !interview.turns.length}
                          >
                            Finish & get report →
                          </button>
                        </div>
                      )}
                      {!apiKey && (
                        <small className="interview-key-hint">
                          Connect Groq in Agent Config before starting.
                        </small>
                      )}
                    </div>
                    <div className="interview-main panel">
                      {!interview ? (
                        <div className="empty-state">
                          <div className="empty-icon">◎</div>
                          <h3>Your interviewer is ready.</h3>
                          <p>
                            Choose a format and difficulty, then start a
                            session. Questions adapt to your previous answers.
                          </p>
                        </div>
                      ) : interview.report ? (
                        <div className="interview-report">
                          <div className="eyebrow">
                            INTERVIEW PERFORMANCE REPORT
                          </div>
                          <div className="report-score">
                            <strong>
                              {interview.report.average_score}
                              <small>/10</small>
                            </strong>
                            <span>
                              {interview.report.questions_answered} questions
                              answered
                            </span>
                          </div>
                          <div
                            className={`readiness-pill ${interview.report.overall_readiness}`}
                          >
                            {interview.report.overall_readiness
                              .replaceAll("_", " ")
                              .toUpperCase()}
                          </div>
                          <p>{interview.report.summary}</p>
                          <div className="report-columns">
                            <section>
                              <b>Strengths</b>
                              {interview.report.strengths.map((x, i) => (
                                <span key={i}>✓ {x}</span>
                              ))}
                            </section>
                            <section>
                              <b>Priority gaps</b>
                              {interview.report.priority_gaps.map((x, i) => (
                                <span key={i}>↗ {x}</span>
                              ))}
                            </section>
                          </div>
                          <div className="report-next">
                            <b>What to work on next</b>
                            {interview.report.recommended_topics.map((x, i) => (
                              <span key={i}>{x}</span>
                            ))}
                            {interview.report.next_steps.map((x, i) => (
                              <span key={`n${i}`}>• {x}</span>
                            ))}
                          </div>
                          <button
                            className="primary"
                            onClick={startFreshInterview}
                          >
                            Back to interview setup
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="interview-progress-head">
                            <div>
                              <div className="eyebrow">
                                LIVE INTERVIEW · QUESTION{" "}
                                {interview.turns.length + 1}
                              </div>
                              <span className="interview-question-meta">
                                {interview.config.question_type.replaceAll(
                                  "_",
                                  " ",
                                )}{" "}
                                · {interview.config.difficulty} ·{" "}
                                {interview.skill || profile.goal}
                              </span>
                            </div>
                            <span className="interview-count">
                              {interview.turns.length}/12 evaluated
                            </span>
                          </div>
                          <h3>{interview.question}</h3>
                          <textarea
                            className="interview-answer"
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                            placeholder={
                              interview.config.question_type === "coding"
                                ? "Write your approach, code, complexity and edge cases..."
                                : "Structure your answer. Explain your reasoning and use examples..."
                            }
                          />
                          <div className="interview-submit-row">
                            <small>
                              Be precise. If you are unsure, explain what you do
                              know.
                            </small>
                            <button
                              className="primary"
                              disabled={
                                !answer.trim() ||
                                !!busy ||
                                interview.turns.length >= 12
                              }
                              onClick={submitInterview}
                            >
                              {interview.turns.length >= 12
                                ? "Question limit reached"
                                : "Submit answer →"}
                            </button>
                          </div>
                          {interview.turns.length > 0 && (
                            <div className="interview-feedback-list">
                              {[...interview.turns].reverse().map((turn, i) => (
                                <div
                                  className="feedback-card"
                                  key={`${i}-${turn.question}`}
                                >
                                  <div className="score-line">
                                    <b>{turn.question}</b>
                                    <strong>{turn.score}/10</strong>
                                  </div>
                                  <div className="score-breakdown">
                                    <span>
                                      Accuracy{" "}
                                      <b>{turn.technical_accuracy}/10</b>
                                    </span>
                                    <span>
                                      Depth <b>{turn.depth}/10</b>
                                    </span>
                                    <span>
                                      Communication{" "}
                                      <b>{turn.communication}/10</b>
                                    </span>
                                  </div>
                                  <div className="feedback-points">
                                    <section>
                                      <b>What worked</b>
                                      {turn.strengths.map((x, j) => (
                                        <span key={j}>✓ {x}</span>
                                      ))}
                                    </section>
                                    <section>
                                      <b>Improve next</b>
                                      {turn.improvements.map((x, j) => (
                                        <span key={j}>↗ {x}</span>
                                      ))}
                                    </section>
                                  </div>
                                  <details>
                                    <summary>View a stronger answer</summary>
                                    <p>{turn.model_answer}</p>
                                  </details>
                                </div>
                              ))}
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                )}

                {page === "settings" && (
                  <div className="settings-grid">
                    <section className="panel settings-card">
                      <div className="eyebrow">MODEL PROVIDER</div>
                      <h2>Connect your agent runtime.</h2>
                      <p className="muted">
                        Your Groq key is kept in this browser session and sent
                        to the local API only when you trigger an AI task.
                      </p>
                      <label className="settings-field">
                        Groq API key
                        <div className="key-input">
                          <input
                            type={showKey ? "text" : "password"}
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="gsk_..."
                          />
                          <button onClick={() => setShowKey((v) => !v)}>
                            {showKey ? "Hide" : "Show"}
                          </button>
                        </div>
                      </label>
                      <div className="settings-note">
                        <span>●</span>{" "}
                        {apiKey
                          ? "API key entered for this session."
                          : "No API key entered."}
                      </div>
                    </section>
                    <section className="panel settings-card">
                      <div className="eyebrow">RETRIEVAL RUNTIME</div>
                      <h2>Curated knowledge base</h2>
                      <p className="muted">
                        Markdown sources are embedded with Sentence Transformers
                        and indexed in FAISS on the first tutor request.
                      </p>
                      <div className="kb-stats">
                        <div>
                          <b>{kbHealth?.documents ?? "4"}</b>
                          <small>DOCUMENTS</small>
                        </div>
                        <div>
                          <b>{kbHealth?.indexed_chunks ?? "—"}</b>
                          <small>INDEXED CHUNKS</small>
                        </div>
                        <div>
                          <b>{kbHealth?.index_ready ? "READY" : "ON DEMAND"}</b>
                          <small>FAISS INDEX</small>
                        </div>
                      </div>
                      <div className="kb-health">
                        {kbHealth
                          ? "API reachable · Knowledge index status received."
                          : "Start FastAPI to inspect live retrieval health."}
                      </div>
                    </section>
                    <section className="panel settings-card config-wide">
                      <div className="eyebrow">LEARNER PROFILE</div>
                      <h2>Mission configuration</h2>
                      <div className="profile-form">
                        <label>
                          Target role
                          <input
                            value={profile.goal}
                            onChange={(e) => patch({ goal: e.target.value })}
                            placeholder="e.g. AI / ML Engineer"
                          />
                        </label>
                        <label>
                          Current skills
                          <input
                            value={profile.skills}
                            onChange={(e) => patch({ skills: e.target.value })}
                            placeholder="Python, NumPy, PyTorch..."
                          />
                        </label>
                        <label>
                          Study hours per week
                          <select
                            value={profile.hours}
                            onChange={(e) => patch({ hours: e.target.value })}
                          >
                            <option value="5">5 hours</option>
                            <option value="10">10 hours</option>
                            <option value="15">15 hours</option>
                            <option value="20">20 hours</option>
                            <option value="30">30+ hours</option>
                          </select>
                        </label>
                      </div>
                      <button
                        className="primary"
                        onClick={() => {
                          addLog(
                            "Learner mission configuration updated.",
                            "success",
                          );
                          setNotice("Learner profile saved locally.");
                        }}
                      >
                        Save mission profile ↗
                      </button>
                    </section>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            <footer className="page-footer">
              <span>PATHWAY AGENT</span>
              <span>
                Build skills with intention. <b>✳</b>
              </span>
            </footer>
          </div>
        </main>

        <AnimatePresence>
          {commandOpen && (
            <motion.div
              className="command-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) setCommandOpen(false);
              }}
            >
              <motion.section
                className="command-palette panel"
                role="dialog"
                aria-modal="true"
                aria-label="Workspace command palette"
                initial={{ y: -12, scale: 0.98 }}
                animate={{ y: 0, scale: 1 }}
                exit={{ y: -8, scale: 0.98 }}
              >
                <div className="command-input-row">
                  <span>⌕</span>
                  <input
                    autoFocus
                    value={commandQuery}
                    onChange={(e) => setCommandQuery(e.target.value)}
                    placeholder="Search pages and actions..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && filteredCommands[0])
                        executeCommand(filteredCommands[0]);
                    }}
                  />
                  <kbd>ESC</kbd>
                </div>
                <div className="command-results">
                  <small>WORKSPACE COMMANDS</small>
                  {filteredCommands.length ? (
                    filteredCommands.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => executeCommand(item)}
                      >
                        <span className="command-result-icon">✳</span>
                        <span>
                          <b>{item.label}</b>
                          <small>{item.detail}</small>
                        </span>
                        <kbd>↵</kbd>
                      </button>
                    ))
                  ) : (
                    <div className="command-no-results">
                      No matching commands. Try “roadmap”, “interview” or
                      “diagnostic”.
                    </div>
                  )}
                </div>
                <div className="command-footer">
                  <span>Navigate with search</span>
                  <span>
                    <kbd>CTRL</kbd> + <kbd>K</kbd> to toggle
                  </span>
                </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {copilotOpen && (
            <motion.aside
              className="copilot-drawer"
              initial={{ x: 420, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 420, opacity: 0 }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="copilot-head">
                <div className="chat-avatar">✳</div>
                <div>
                  <b>Agent Co-pilot</b>
                  <small>
                    <i />{" "}
                    {busy ? "Working on your request" : "Ready when you are"}
                  </small>
                </div>
                <button onClick={() => setCopilotOpen(false)}>×</button>
              </div>
              <div className="copilot-context">
                <span>LEARNER CONTEXT</span>
                <b>{profile.goal}</b>
                <small>
                  {activeStage?.title || "No active roadmap stage"} ·{" "}
                  {stages.length
                    ? `${Math.round(overall * 100)}% average mastery`
                    : "No roadmap yet"}
                </small>
              </div>
              <div className="copilot-messages">
                {chatMessages.length ? (
                  <ChatTranscript />
                ) : (
                  <div className="copilot-empty">
                    <div>✳</div>
                    <b>Thinking alongside you.</b>
                    <p>
                      Ask for an explanation, a study suggestion or help with
                      your current learning stage.
                    </p>
                    <div className="copilot-prompts">
                      <button
                        onClick={() =>
                          sendTutor("What should I focus on next?", "copilot")
                        }
                      >
                        What should I focus on?
                      </button>
                      <button
                        onClick={() =>
                          sendTutor(
                            "Explain one important concept from my current learning stage.",
                            "copilot",
                          )
                        }
                      >
                        Explain my current topic
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <div className="copilot-compose">
                <input
                  value={chatDraft}
                  onChange={(e) => setChatDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendTutor(chatDraft, "copilot");
                    }
                  }}
                  placeholder="Message your co-pilot..."
                  disabled={!apiKey || !!busy}
                />
                <button
                  onClick={() => sendTutor(chatDraft, "copilot")}
                  disabled={!apiKey || !chatDraft.trim() || !!busy}
                >
                  ↑
                </button>
              </div>
              {!apiKey && (
                <div className="copilot-key-hint">
                  Add your Groq API key in Agent Config to chat.
                </div>
              )}
            </motion.aside>
          )}
        </AnimatePresence>
        {copilotOpen && (
          <button
            className="drawer-scrim"
            aria-label="Close co-pilot"
            onClick={() => setCopilotOpen(false)}
          />
        )}
      </div>
    </MotionConfig>
  );
}

createRoot(document.getElementById("root")).render(<App />);
