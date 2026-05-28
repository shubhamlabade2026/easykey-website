import { Link } from "react-router-dom";

export default function Workflows() {
  return (
    <>
      <section className="page-hero" aria-label="Workflows hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-content">
            <div className="section-label" style={{ color: "var(--easykey)", marginBottom: 16 }}>Automated Workflows</div>
            <h1>Operations That <span>Run Themselves</span></h1>
            <p>
              Rule-based automation routes alerts, creates work orders, escalates to the right people,
              and closes the loop — all without a single manual click.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap" }}>
              <Link to="/contact" className="btn btn-primary">Request Demo</Link>
              <Link to="/field-operations" className="btn btn-outline">See Field Ops</Link>
            </div>
          </div>
        </div>
      </section>

      {/* HOW WORKFLOWS WORK */}
      <section className="section section-alt" aria-labelledby="workflow-steps-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Automation Flow</div>
            <h2 id="workflow-steps-heading">From Alert to Resolution — Automatically</h2>
            <p>EasyKey handles the entire operations loop so your team can focus on what can't be automated.</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
            {[
              { step: "01", title: "Detect", desc: "Sensor data triggers an anomaly — performance drop, over-temperature, or communication loss.", icon: "🔍" },
              { step: "02", title: "Classify", desc: "AI classifies the event severity and type. Critical faults skip the queue and escalate immediately.", icon: "🧠" },
              { step: "03", title: "Route", desc: "Work order is auto-created and routed to the right technician or team based on skill, location, and availability.", icon: "📋" },
              { step: "04", title: "Dispatch", desc: "Field technician receives a mobile notification with site details, history, and offline-capable instructions.", icon: "📍" },
              { step: "05", title: "Resolve", desc: "Technician closes the work order in-app. Photos, readings, and sign-off are captured digitally.", icon: "✅" },
              { step: "06", title: "Report", desc: "Resolution data flows into compliance reports and investor dashboards automatically.", icon: "📊" },
            ].map(({ step, title, desc, icon }) => (
              <article key={step} className="card" style={{ textAlign: "center" }}>
                <div style={{ fontSize: "2rem", marginBottom: 12 }} aria-hidden="true">{icon}</div>
                <div style={{ fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--easykey)", marginBottom: 8 }}>Step {step}</div>
                <h3 style={{ fontSize: "1rem", marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: "0.875rem" }}>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" aria-labelledby="workflow-features-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Workflow Features</div>
            <h2 id="workflow-features-heading">Everything You Need to Automate Operations</h2>
          </div>
          <div className="features-grid">
            {[
              { title: "Rule-Based Triggers", desc: "Define automation rules in plain language — no code required. Set thresholds, schedules, and escalation paths visually." },
              { title: "Smart Escalation", desc: "If a technician doesn't respond within the SLA window, the work order automatically escalates to the next person in the chain." },
              { title: "Preventive Maintenance Scheduling", desc: "Schedule recurring maintenance tasks based on calendar, runtime hours, or performance degradation triggers." },
              { title: "Vendor Coordination", desc: "Automatically include warranty claims, vendor tickets, and spare part requests as part of the workflow loop." },
              { title: "SLA Tracking", desc: "Every work order has an SLA clock. Management gets visibility into time-to-respond, time-to-resolve, and breach risk." },
              { title: "Audit Trail", desc: "Every action, escalation, and decision is logged with timestamps, user attribution, and context — fully auditable." },
            ].map(({ title, desc }) => (
              <article key={title} className="card feature-card">
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="workflows-cta-heading">
        <div className="container">
          <div className="section-label" style={{ color: "var(--solar-amber)", justifyContent: "center" }}>Automate Your Operations</div>
          <h2 id="workflows-cta-heading">45% More Crew Productivity. Zero Extra Headcount.</h2>
          <p>O&M providers using EasyKey workflows reduce technician travel time and increase sites-per-crew by 45%.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-amber">Request a Demo</Link>
            <Link to="/field-operations" className="btn btn-outline">Explore Field Ops</Link>
          </div>
        </div>
      </section>
    </>
  );
}