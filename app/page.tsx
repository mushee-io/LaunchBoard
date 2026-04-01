"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Command,
  FileText,
  Gauge,
  Globe2,
  Layers3,
  Lock,
  Monitor,
  Network,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Wand2,
} from "lucide-react";

const navItems = ["Prelanding", "Landing", "Scoreboard", "Dashboard", "Demos", "Reports", "Submitted"];

const statCards = [
  { label: "Launch score", value: "92", sub: "Operator-grade mainnet posture" },
  { label: "Mainnet passes", value: "28/31", sub: "Live launch checks" },
  { label: "Latency envelope", value: "118ms", sub: "Average across failover mesh" },
  { label: "Critical blockers", value: "02", sub: "Hard blockers remaining" },
];

const readiness = [
  { title: "Fallback RPC mesh", status: "ready", detail: "3 endpoints healthy / auto-rotation active" },
  { title: "Priority fee strategy", status: "review", detail: "Configured, but spike mode still conservative" },
  { title: "Tx expiry handling", status: "ready", detail: "Blockhash refresh and retry windows validated" },
  { title: "Alerting + failure thresholds", status: "blocked", detail: "Pager and webhook pipeline still disconnected" },
  { title: "Load simulation", status: "ready", detail: "10k synthetic operations executed successfully" },
  { title: "Grant evidence pack", status: "ready", detail: "Reviewer-ready export links generated" },
];

const landingPages = [
  "Signal",
  "Orbit",
  "Prime",
  "Vector",
  "Pilot",
  "Control",
  "Vault",
  "Mode",
  "Mesh",
  "Pulse",
  "Glassless",
  "Zero",
];

const demos = [
  "Mainnet score",
  "Health snapshot",
  "RPC comparison",
  "Failover testing",
  "Priority fee tuner",
  "Blockhash expiry simulator",
  "Load replay",
  "Alert manager",
  "Operator notes",
  "Grant export",
  "Reviewer room",
  "Submission state",
  "Proof bundle",
  "Incident playback",
  "SLA tracker",
  "Walletless demo mode",
  "Main app gateway",
  "Project routing",
  "Latency map",
  "Release checklist",
  "Role controls",
  "Executive mode",
  "Dark launch room",
  "Evidence timeline",
];

const demoDetails: Record<string, { summary: string; metrics: string[] }> = {
  "Mainnet score": {
    summary: "A weighted launch score combining transaction landing, RPC discipline, rollback posture, and monitoring readiness.",
    metrics: ["92 overall score", "4 weighted categories", "2 blockers", "7 evidence links"],
  },
  "Health snapshot": {
    summary: "One-click overview of the project's live readiness state with monitored warnings and blockers.",
    metrics: ["97.8% RPC reliability", "94.2% tx landing", "118ms average latency", "31 checks tracked"],
  },
  "RPC comparison": {
    summary: "Operator-style comparison surface for primary and fallback RPC routes under controlled traffic conditions.",
    metrics: ["3 providers tracked", "2 failover paths", "11ms jitter delta", "0 timeout bursts"],
  },
  "Failover testing": {
    summary: "Interactive failover preview showing continuity when one route degrades or fully drops.",
    metrics: ["3 endpoint mesh", "automatic rotation", "0 dropped sessions", "sub-second recovery"],
  },
  "Priority fee tuner": {
    summary: "Simple tuning rail for baseline and stress-path fee strategies before mainnet events.",
    metrics: ["low / normal / surge profiles", "peak mode preview", "recommended floor", "simulation notes"],
  },
  "Blockhash expiry simulator": {
    summary: "Simulates stale blockhash conditions and visualizes retry handling under degraded confirmation windows.",
    metrics: ["retry loops tracked", "refresh cadence preview", "expiry detection on", "recovery safe"],
  },
  "Load replay": {
    summary: "Replays synthetic transaction traffic to see where the app starts to drift from launch-safe behaviour.",
    metrics: ["10k ops simulated", "5 stress bands", "2 alert thresholds", "pass/fail summary"],
  },
  "Alert manager": {
    summary: "Black-and-white operator alert center showing delivery channels and missing incident automation.",
    metrics: ["3 alert classes", "pager offline", "webhook partial", "email fallback enabled"],
  },
  "Operator notes": {
    summary: "Review room for internal launch notes, risks, and final approver comments.",
    metrics: ["8 notes", "2 unresolved", "1 owner missing", "final review pending"],
  },
  "Grant export": {
    summary: "Produces a clean launch-readiness report for grant submissions and reviewer calls.",
    metrics: ["PDF export", "public link", "evidence appendix", "summary score"],
  },
  "Reviewer room": {
    summary: "A polished reviewer-facing panel with proofs, changes, comments, and approval controls.",
    metrics: ["4 reviewers", "6 proof blocks", "status log", "approval flow"],
  },
  "Submission state": {
    summary: "Shows whether the project is still drafting, in review, or fully submitted with proof attached.",
    metrics: ["submitted: live", "2 revisions", "proof locked", "review link active"],
  },
  "Proof bundle": {
    summary: "Collects screenshots, benchmark snapshots, route checks, and exported launch proofs in one place.",
    metrics: ["12 items attached", "3 categories", "1 missing screenshot", "checksum listed"],
  },
  "Incident playback": {
    summary: "Timeline playback for simulated incidents so teams can see where their response posture breaks down.",
    metrics: ["6-minute playback", "2 weak transitions", "1 red zone", "follow-up tasks"],
  },
  "SLA tracker": {
    summary: "Clean reliability bar system for internal performance promises across RPC, tx landing, and reviewer response.",
    metrics: ["99% target", "97.8% achieved", "2 breaches", "trend stable"],
  },
  "Walletless demo mode": {
    summary: "Lets people explore the product without connecting a wallet, so the experience feels frictionless.",
    metrics: ["guest mode active", "read-only dashboard", "guided preview", "demo seed data"],
  },
  "Main app gateway": {
    summary: "A premium gate into the core app surface so the preview can hand off into the main product cleanly.",
    metrics: ["main app linked", "secure handoff", "role-aware access", "launch room unlock"],
  },
  "Project routing": {
    summary: "Switches between multiple launch projects with preserved score history and route-level context.",
    metrics: ["4 projects", "team views", "archived states", "fast routing"],
  },
  "Latency map": {
    summary: "Region-style performance summary without overcomplicating the product with noisy infrastructure visuals.",
    metrics: ["4 regions", "best path highlighted", "drift warnings", "fallback notes"],
  },
  "Release checklist": {
    summary: "Operator checklist with hard gates for launch day, evidence completion, and final sign-off.",
    metrics: ["31 checks", "28 passed", "2 blocked", "1 review"],
  },
  "Role controls": {
    summary: "Shows how founders, engineers, reviewers, and operators see different parts of the system.",
    metrics: ["4 roles", "granular visibility", "approval rights", "report access"],
  },
  "Executive mode": {
    summary: "Quiet, polished overview for non-technical reviewers who only need risk, confidence, and proof summaries.",
    metrics: ["topline only", "issue digest", "confidence band", "export shortcut"],
  },
  "Dark launch room": {
    summary: "The final locked-in launch room with preflight actions, toggles, and status rail before cutover.",
    metrics: ["preflight active", "go/no-go rail", "2 blockers", "final note"],
  },
  "Evidence timeline": {
    summary: "Chronological view of reliability proofs, configuration changes, and submission updates.",
    metrics: ["9 events", "3 milestones", "2 reviewer actions", "latest synced"],
  },
};

function StatusPill({ status }: { status: string }) {
  const map = {
    ready: "status-ready",
    review: "status-review",
    blocked: "status-blocked",
  } as const;
  return (
    <span className={`status-pill ${map[status as keyof typeof map]}`}>
      <span className="status-dot" />
      {status}
    </span>
  );
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="progress-track">
      <div className="progress-fill" style={{ width: `${value}%` }} />
    </div>
  );
}

export default function Page() {
  const [activeNav, setActiveNav] = useState("Prelanding");
  const [activeLanding, setActiveLanding] = useState("Signal");
  const [selectedDemo, setSelectedDemo] = useState("Mainnet score");
  const [opsMode, setOpsMode] = useState(true);
  const [submitted, setSubmitted] = useState(true);

  const currentDemo = useMemo(() => demoDetails[selectedDemo], [selectedDemo]);
  const selectedIndex = demos.indexOf(selectedDemo);

  return (
    <main className="shell">
      <div className="grid-bg" />
      <div className="beam beam-top" />
      <div className="beam beam-left" />
      <div className="beam beam-right" />
      <div className="beam beam-bottom" />

      <div className="container">
        <header className="topbar">
          <div className="brand">
            <div className="logo-wrap">
              <Image src="/mushee-logo.jpeg" alt="Mushee logo" width={38} height={38} className="logo-img" />
            </div>
            <div>
              <p className="eyebrow">Mushee presents</p>
              <h1>LaunchScore</h1>
            </div>
          </div>

          <nav className="nav">
            {navItems.map((item) => (
              <button
                key={item}
                className={`nav-btn ${activeNav === item ? "nav-btn-active" : ""}`}
                onClick={() => setActiveNav(item)}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="top-actions">
            <button className="ghost-btn">Docs</button>
            <button className="solid-btn">
              Open main app
              <ArrowRight size={16} />
            </button>
          </div>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <span className="tag">
              <Sparkles size={14} />
              Solana launch reliability scoreboard + readiness copilot
            </span>
            <h2>
              Ship on mainnet with
              <br />
              black-and-white precision.
            </h2>
            <p>
              A premium YC-style demo surface with scorecards, working toggles, performance rails, operator views,
              report exports, and direct access into the core product. Clean. Sharp. Serious.
            </p>

            <div className="hero-actions">
              <button className="solid-btn large">
                View demo dashboard
                <ChevronRight size={16} />
              </button>
              <button className="ghost-btn large">
                <Play size={16} />
                Demo report
              </button>
            </div>

            <div className="hero-mini-grid">
              <div className="mini-card">
                <p>Prelanding</p>
                <strong>Black and white only</strong>
                <span>Quiet gradients / edge beams / no noisy crypto visuals</span>
              </div>
              <div className="mini-card">
                <p>Landing system</p>
                <strong>12 switchable routes</strong>
                <span>Over 10 landing directions inside one deployable surface</span>
              </div>
              <div className="mini-card">
                <p>Demo count</p>
                <strong>24 working modules</strong>
                <span>Toggle dashboard, reports, reviewer and launch room states</span>
              </div>
            </div>
          </div>

          <div className="hero-panel panel">
            <div className="panel-topline">
              <span className="panel-kicker">Main preview</span>
              <span className="live-chip">Live demo surface</span>
            </div>

            <div className="app-window">
              <aside className="sidebar">
                <div className="sidebar-brand">
                  <div className="small-logo">
                    <Image src="/mushee-logo.jpeg" alt="Mushee logo" width={20} height={20} className="logo-img" />
                  </div>
                  <div>
                    <p>LaunchScore</p>
                    <span>Operator mode</span>
                  </div>
                </div>

                <div className="menu-group">
                  {[
                    ["Overview", Gauge],
                    ["Readiness", ShieldCheck],
                    ["Reliability", BarChart3],
                    ["Transactions", Monitor],
                    ["RPC Health", Network],
                    ["Reports", FileText],
                    ["Launch Room", Rocket],
                  ].map(([label, Icon]) => (
                    <button key={label} className={`menu-item ${label === "Overview" ? "menu-item-active" : ""}`}>
                      <Icon size={16} />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>

                <div className="sidebar-footer">
                  <span>Submitted state</span>
                  <strong>{submitted ? "Submitted" : "Drafting"}</strong>
                </div>
              </aside>

              <div className="window-content">
                <div className="card-grid">
                  {statCards.map((card) => (
                    <div className="metric-card" key={card.label}>
                      <span>{card.label}</span>
                      <strong>{card.value}</strong>
                      <p>{card.sub}</p>
                    </div>
                  ))}
                </div>

                <div className="content-grid">
                  <div className="panel readiness-panel">
                    <div className="section-head">
                      <div>
                        <p className="eyebrow">Launch readiness overview</p>
                        <h3>Critical launch posture</h3>
                      </div>
                      <div className="score-badge">
                        <strong>92</strong>
                        <span>score</span>
                      </div>
                    </div>

                    <div className="readiness-list">
                      {readiness.map((item) => (
                        <div className="readiness-row" key={item.title}>
                          <div>
                            <h4>{item.title}</h4>
                            <p>{item.detail}</p>
                          </div>
                          <StatusPill status={item.status} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="stack-col">
                    <div className="panel copilot-panel">
                      <div className="section-head compact">
                        <div>
                          <p className="eyebrow">Readiness copilot</p>
                          <h3>Recommended next moves</h3>
                        </div>
                        <Wand2 size={18} />
                      </div>

                      <div className="copilot-list">
                        {[
                          "Connect pager and webhook incident routing",
                          "Raise surge priority fee profile before launch week",
                          "Attach final benchmark screenshot to submission report",
                          "Run one final failover test under partial degradation",
                        ].map((line) => (
                          <div className="copilot-item" key={line}>
                            <CheckCircle2 size={16} />
                            <span>{line}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="panel toggle-panel">
                      <div className="toggle-row">
                        <div>
                          <p className="eyebrow">Toggle dashboard</p>
                          <h3>Working live states</h3>
                        </div>
                      </div>

                      <button className="toggle-button" onClick={() => setOpsMode((v) => !v)}>
                        {opsMode ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                        <span>{opsMode ? "Ops mode on" : "Ops mode off"}</span>
                      </button>

                      <button className="toggle-button" onClick={() => setSubmitted((v) => !v)}>
                        {submitted ? <ToggleRight size={22} /> : <ToggleLeft size={22} />}
                        <span>{submitted ? "Submitted state on" : "Submitted state off"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-row">
          {[
            {
              icon: Layers3,
              title: "12 landing directions",
              text: "A prelanding page plus over ten route styles inside a single premium demo shell.",
            },
            {
              icon: Command,
              title: "24 working demos",
              text: "Heavy productized interactions, scoreboard switches, report states, and launch rooms.",
            },
            {
              icon: Lock,
              title: "Main app access",
              text: "A polished gateway into the core product so the demo still feels serious and controlled.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <div className="feature-card panel" key={title}>
              <Icon size={20} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </section>

        <section className="landing-system panel">
          <div className="section-head">
            <div>
              <p className="eyebrow">Landing system</p>
              <h3>Switch between over 10 landing page directions</h3>
            </div>
            <span className="panel-note">{activeLanding} route live</span>
          </div>

          <div className="landing-tabs">
            {landingPages.map((item) => (
              <button
                key={item}
                className={`pill-btn ${activeLanding === item ? "pill-btn-active" : ""}`}
                onClick={() => setActiveLanding(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="landing-preview">
            <div className="landing-copy">
              <span className="tag subtle">Prelanding + landing + dashboard handoff</span>
              <h4>{activeLanding} edition</h4>
              <p>
                A glassless, black-and-white route with edge beams, disciplined typography, live stats, performance
                rails, and sharp transitions into the main product surface.
              </p>
            </div>

            <div className="landing-wire">
              <div className="wire-top">
                <span>Hero rail</span>
                <span>Performance bars</span>
                <span>Launch access</span>
              </div>
              <div className="wire-panels">
                <div className="wire-card large">
                  <strong>Prelanding hero</strong>
                  <p>Quiet, premium, investor-ready, no extra noise.</p>
                </div>
                <div className="wire-card">
                  <strong>Stats strip</strong>
                  <ProgressBar value={82} />
                </div>
                <div className="wire-card">
                  <strong>Main app gate</strong>
                  <ProgressBar value={66} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="demo-system">
          <div className="demo-list panel">
            <div className="section-head compact">
              <div>
                <p className="eyebrow">Demo grid</p>
                <h3>More than 20 working demos</h3>
              </div>
              <span className="panel-note">24 modules</span>
            </div>

            <div className="demo-grid">
              {demos.map((demo, index) => (
                <button
                  key={demo}
                  className={`demo-chip ${selectedDemo === demo ? "demo-chip-active" : ""}`}
                  onClick={() => setSelectedDemo(demo)}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{demo}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="demo-preview panel">
            <div className="section-head">
              <div>
                <p className="eyebrow">Selected module</p>
                <h3>{selectedDemo}</h3>
              </div>
              <span className="panel-note">Demo {String(selectedIndex + 1).padStart(2, "0")}</span>
            </div>

            <p className="demo-summary">{currentDemo.summary}</p>

            <div className="demo-metrics">
              {currentDemo.metrics.map((metric, index) => (
                <div className="demo-metric" key={metric}>
                  <span>{index + 1}</span>
                  <p>{metric}</p>
                </div>
              ))}
            </div>

            <div className="demo-bars">
              <div>
                <div className="bar-head">
                  <span>Confidence</span>
                  <strong>91%</strong>
                </div>
                <ProgressBar value={91} />
              </div>
              <div>
                <div className="bar-head">
                  <span>Performance</span>
                  <strong>88%</strong>
                </div>
                <ProgressBar value={88} />
              </div>
              <div>
                <div className="bar-head">
                  <span>Proof coverage</span>
                  <strong>84%</strong>
                </div>
                <ProgressBar value={84} />
              </div>
            </div>
          </div>
        </section>

        <section className="lower-grid">
          <div className="panel report-card">
            <div className="section-head compact">
              <div>
                <p className="eyebrow">Grant-ready output</p>
                <h3>Readiness report export</h3>
              </div>
              <FileText size={18} />
            </div>
            <p>
              Export a submission-quality PDF, reviewer link, or evidence appendix for calls, grants, and internal
              launch reviews.
            </p>
            <div className="action-row">
              <button className="solid-btn">Export report</button>
              <button className="ghost-btn">Share link</button>
            </div>
          </div>

          <div className="panel status-card">
            <div className="section-head compact">
              <div>
                <p className="eyebrow">Submission rail</p>
                <h3>Submitted state</h3>
              </div>
              <Globe2 size={18} />
            </div>
            <div className="submission-rail">
              <div className={`rail-node ${submitted ? "rail-node-active" : ""}`}>
                <span />
                Draft
              </div>
              <div className={`rail-node ${submitted ? "rail-node-active" : ""}`}>
                <span />
                Review
              </div>
              <div className={`rail-node ${submitted ? "rail-node-active" : ""}`}>
                <span />
                Submitted
              </div>
            </div>
            <p>{submitted ? "Project is in submitted mode with reviewer links active." : "Project is still being prepared."}</p>
          </div>

          <div className="panel app-gate-card">
            <div className="section-head compact">
              <div>
                <p className="eyebrow">Core product access</p>
                <h3>Main app gateway</h3>
              </div>
              <Rocket size={18} />
            </div>
            <p>
              The demo hands off into the core app surface with a clean black-and-white gate so it feels frictionless,
              fast, and premium.
            </p>
            <button className="solid-btn large">
              Enter launch room
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

        <footer className="footer">
          <div className="footer-brand">
            <div className="logo-wrap small">
              <Image src="/mushee-logo.jpeg" alt="Mushee logo" width={26} height={26} className="logo-img" />
            </div>
            <div>
              <strong>Mushee</strong>
              <span>Black-and-white premium demo surface</span>
            </div>
          </div>

          <div className="footer-links">
            <span>Prelanding</span>
            <span>10+ landing routes</span>
            <span>24 working demos</span>
            <span>Main app access</span>
            <span>Submitted rail</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
