import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";

export const metadata: Metadata = {
  title: "Legal Operations Platform for Trusts and Estates Firms",
  description:
    "See the PallmLaw operating and intelligence system for Estate Planning, Probate, and Trust Administration firms.",
  alternates: {
    canonical: "/platform",
  },
};

const layers = [
  {
    id: "01",
    title: "Configurable Practice-Area Engine",
    body: "Configure stages, critical dates, and task templates independently by practice area and matter subtype, with Estate Planning as the current market focus.",
  },
  {
    id: "02",
    title: "Automated Workflows",
    body: "Trigger matter-stage tasks, deadline-aware reminders, wait steps, and operational handoffs from the firm's actual process.",
  },
  {
    id: "03",
    title: "Client Communication Automation",
    body: "Use firm-branded email templates and automation flows to send stage-aware updates and matter-aware reminders.",
  },
  {
    id: "04",
    title: "Firm Intelligence",
    body: "Derive retention, cycle time, stalled retained matters, workload, and team reliability from structured Matters and Tasks.",
  },
  {
    id: "05",
    title: "Per-Firm Administration",
    body: "Manage firm settings, branding, workflow configuration, and operational controls at the instance level.",
  },
  {
    id: "06",
    title: "AI Agent Connected",
    body: "Connect approved assistants for operational questions and, where configured, explicitly authorized updates to supported records.",
  },
];

const trustPoints = [
  {
    title: "Dedicated firm infrastructure",
    body: "Each firm operates on dedicated application infrastructure and a dedicated PostgreSQL database rather than a shared product-data database.",
  },
  {
    title: "Governed operational access",
    body: "Firm-controlled administration, a read-only REST API, scoped AI tools, and durable audit history keep access bounded and attributable.",
  },
  {
    title: "Designed to work alongside the legal stack",
    body: "PallmLaw provides the workflow-control and intelligence layer without requiring the firm to replace every practice-management, drafting, or intake system.",
  },
];

export default function PlatformPage() {
  return (
    <div className="site-shell">
      <SiteHeader current="platform" />
      <main>
        <section className="section platform-hero">
          <div className="container platform-hero-grid">
            <div className="platform-blueprint">
              <span className="platform-blueprint-label">Operating Model</span>
              <div className="platform-blueprint-line">Practice Area</div>
              <div className="platform-blueprint-line">Stage</div>
              <div className="platform-blueprint-line">Notes + Deadlines</div>
              <div className="platform-blueprint-line">Communication + Reporting</div>
            </div>
            <div className="section-head compact">
              <p className="section-tag">Platform</p>
              <h1 className="page-title">One operating and intelligence system for trusts and estates delivery.</h1>
              <p>
                PallmLaw combines execution and intelligence in the same model:
                Matters move through configured stages, critical dates, and
                task templates, while the work itself produces the answers
                leadership needs. It works alongside the firm's existing
                practice management, drafting, and intake tools.
              </p>
              <div className="inline-cta-row">
                <Link
                  className="button button-secondary"
                  href="/insights/pallmlaw-v1-5-matter-operations-workflow-control"
                >
                  Read The v1.5 Update
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section surface-grid">
          <div className="container platform-map-layout">
            <div className="frame">
              <div className="frame-meta">
                <span>Automation Monitor</span>
                <span>Upcoming + Needs Attention</span>
              </div>
              <Image
                src="/app-images/pallmlaw_automation_monitor.png"
                alt="PallmLaw automation monitor showing upcoming and attention-needed work"
                width={779}
                height={688}
                className="screenshot"
              />
            </div>
            <div className="platform-layer-stack">
              {layers.map((layer) => (
                <article className="platform-layer-card" key={layer.id}>
                  <span>{layer.id}</span>
                  <div>
                    <h3>{layer.title}</h3>
                    <p>{layer.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section home-manifesto">
          <div className="container section-stack">
            <div className="section-head">
              <p className="section-tag">Implementation And Control</p>
              <h2>Operational infrastructure the firm can govern.</h2>
              <p>
                PallmLaw is implemented around the firm&apos;s actual workflow and
                operates as a controlled layer alongside the systems already in
                use.
              </p>
            </div>
            <div className="pillar-grid">
              {trustPoints.map((point) => (
                <article className="pillar-card" key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </article>
              ))}
            </div>
            <div className="frame brand-collateral-frame">
              <div className="frame-meta">
                <span>Dedicated Firm Infrastructure</span>
                <span>Governed Operational Access</span>
              </div>
              <Image
                src="/app-images/pallmlaw_dedicated_firm_infrastructure.png"
                alt="PallmLaw dedicated firm infrastructure with governed application, database, administration, audit, and read-only AI access"
                width={1672}
                height={941}
                className="screenshot"
              />
            </div>
            <div className="inline-cta-row">
              <Link className="button button-secondary" href="/dedicated-firm-infrastructure">
                Explore Dedicated Infrastructure
              </Link>
            </div>
          </div>
        </section>

        <section className="section surface-plain">
          <div className="container platform-story-grid">
            <div className="frame">
              <div className="frame-meta">
                <span>Email Templates</span>
                <span>Client-Facing Content</span>
              </div>
              <Image
                src="/app-images/email_template_list.png"
                alt="Email template list"
                width={1484}
                height={719}
                className="screenshot"
              />
            </div>
            <div className="frame">
              <div className="frame-meta">
                <span>Firm Admin</span>
                <span>Brand Controls</span>
              </div>
              <Image
                src="/app-images/firm_settings_admin.png"
                alt="Firm brand control admin"
                width={1449}
                height={848}
                className="screenshot"
              />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
