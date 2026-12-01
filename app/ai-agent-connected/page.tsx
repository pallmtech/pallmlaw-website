import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import ScheduleCallButton from "@/components/site/ScheduleCallButton";

export const metadata: Metadata = {
  title: "AI Agent Connected Intelligence for Estate Planning Firms",
  description:
    "Ask estate planning operational questions through PallmLaw and, where configured, authorize selected record updates with scoped, audited access.",
  alternates: {
    canonical: "/ai-agent-connected",
  },
};

const aiQuestions = [
  "Which retained matters have had no recent activity?",
  "Which team member has the most overdue tasks?",
  "What matters are blocked before signing?",
  "What automation runs failed or are waiting?",
  "Which matters need leadership attention today?",
];

const aiGuardrails = [
  "Scoped MCP tools for approved AI clients; access can remain read-only",
  "Tool-based answers instead of unrestricted database access",
  "User-attributed authorization and audit visibility",
  "Matter, task, deadline, note, communication, and Firm Intelligence context",
  "Selected record updates require configured write access and the connected user’s permissions",
];

const aiIconCards = [
  {
    label: "AI Agent Connected",
    mark: "AI",
    body: "Approved assistants can ask operational questions through governed tools.",
  },
  {
    label: "MCP Tools",
    mark: "MCP",
    body: "Tool schemas define what context an agent can request.",
  },
  {
    label: "Read-Only Access",
    mark: "RO",
    body: "Read-only access lets an assistant retrieve operational context without changing records.",
  },
  {
    label: "Audit Log",
    mark: "LOG",
    body: "Tool calls, users, clients, status, timing, and errors stay visible.",
  },
  {
    label: "Firm Intelligence",
    mark: "FI",
    body: "Matter, workload, deadline, bottleneck, and performance context.",
  },
  {
    label: "Controlled Updates",
    mark: "OK",
    body: "With configured write access, an authorized assistant can update supported matters, tasks, contacts, and notes.",
  },
];

export default function AiAgentConnectedPage() {
  return (
    <div className="site-shell">
      <SiteHeader />
      <main>
        <section className="section platform-hero">
          <div className="container platform-hero-grid">
            <div className="frame frame-dark">
              <div className="frame-meta">
                <span>MCP Access</span>
                <span>Firm-Controlled Operational Access</span>
              </div>
              <Image
                src="/app-images/ai_agent_connected_mcp_hero.png"
                alt="PallmLaw AI Agent Connected MCP operational intelligence graphic"
                width={1376}
                height={768}
                className="screenshot"
                priority
              />
            </div>
            <div className="section-head compact">
              <p className="section-tag">AI Agent Connected</p>
              <h1 className="page-title">Ask your firm's data a real question. Get a real answer.</h1>
              <p>
                Approved AI assistants can answer practical questions about
                retained matters, workload, deadlines, bottlenecks,
                communication history, and firm performance in plain English.
                Access can stay read-only. Where configured, the firm can
                authorize supported updates to matters, tasks, contacts, or notes.
                Activity is audited, and assistants never get direct database access.
              </p>
              <div className="inline-cta-row">
                <ScheduleCallButton
                  className="button button-primary"
                  label="Book a 15-minute intro"
                />
                <Link className="button button-secondary" href="/intelligence">
                  See Firm Intelligence
                </Link>
                <Link className="button button-secondary" href="/dedicated-firm-infrastructure">
                  See Infrastructure And Governance
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section surface-grid">
          <div className="container estate-grid">
            <div className="estate-copy">
              <p className="section-tag">Operational Intelligence</p>
              <h2>Operational answers, not generic AI chat.</h2>
              <p>
                Approved assistants can look up what triggers a configured client
                email and check the recorded send status for a matter. An
                assistant with the right access can prepare a workflow draft;
                publishing stays in PallmLaw. Assistants do not send email directly
                or provide legal advice. Supported edits may trigger the firm’s
                existing automation.
              </p>
              <ul className="detail-list">
                {aiQuestions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
            </div>
            <div className="visual-column">
              <div className="frame">
                <div className="frame-meta">
                  <span>Agent Activity</span>
                  <span>Client + User + Tool</span>
                </div>
                <Image
                  src="/app-images/MCP_agent_activity.png"
                  alt="PallmLaw MCP agent activity"
                  width={1443}
                  height={324}
                  className="screenshot"
                />
              </div>
              <div className="frame">
                <div className="frame-meta">
                  <span>Admin Controls</span>
                  <span>Advanced Options</span>
                </div>
                <Image
                  src="/app-images/MCP_advanced_options_admin.png"
                  alt="PallmLaw MCP advanced options"
                  width={1419}
                  height={908}
                  className="screenshot"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section home-manifesto">
          <div className="container section-stack">
            <div className="section-head">
              <p className="section-tag">Guardrails</p>
              <h2>Scoped tools, not database access.</h2>
              <p>
                The strongest AI story is operational: workload, deadlines,
                bottlenecks, status, communication context, and performance
                visibility. PallmLaw keeps that access controlled and auditable.
              </p>
            </div>
            <div className="proof-grid">
              {aiGuardrails.map((guardrail) => (
                <div className="proof-card" key={guardrail}>
                  {guardrail}
                </div>
              ))}
            </div>
            <div className="platform-story-grid">
              <div className="frame brand-collateral-frame">
                <div className="frame-meta">
                  <span>MCP Governance</span>
                  <span>Read-Only Access Example</span>
                </div>
                <Image
                  src="/app-images/mcp_read_only_governance_diagram.png"
                  alt="Read-only MCP governance diagram for PallmLaw"
                  width={1376}
                  height={768}
                  className="screenshot"
                />
              </div>
              <div className="ai-icon-panel">
                <div className="frame-meta">
                  <span>AI Tool Model</span>
                  <span>Operational Guardrails</span>
                </div>
                <div className="ai-icon-grid">
                  {aiIconCards.map((item) => (
                    <article className="ai-icon-card" key={item.label}>
                      <span className="ai-icon-mark">{item.mark}</span>
                      <h3>{item.label}</h3>
                      <p>{item.body}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
