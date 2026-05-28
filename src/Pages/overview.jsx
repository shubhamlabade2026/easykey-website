import { Link } from "react-router-dom";

const modules = [
  { to: "/monitoring", title: "Real-Time Monitoring", desc: "Sub-second data ingestion from every inverter, meter, and sensor." },
  { to: "/analytics", title: "Predictive Maintenance", desc: "ML models surface fault signatures up to 48 hours before failure." },
  { to: "/workflows", title: "Automated Workflows", desc: "Rule-based automation routes alerts and creates work orders." },
  { to: "/field-operations", title: "Field Operations", desc: "Mobile-first tools for GPS dispatch and offline checklists." },
  { to: "/analytics", title: "Advanced Analytics", desc: "Performance ratio analysis and energy yield forecasting." },
  { to: "/reporting", title: "Compliance Reporting", desc: "Regulatory submissions and investor-grade reports on a schedule." },
];

export default function Overview() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-label="Overview hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-content">
            <div className="section-label" style={{ color: "var(--easykey)", marginBottom: 16 }}>EasyKey Platform Overview</div>
            <h1>The AI Software Layer for <span>Renewable Operations</span></h1>
            <p>
              Intelligent monitoring, predictive analytics, and automated workflows that transform raw
              renewable data into actionable intelligence — all in one unified platform.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap" }}>
              <Link to="/contact" className="btn btn-primary">Request Demo</Link>
              <Link to="/monitoring" className="btn btn-outline">See Monitoring</Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-bar" aria-label="Platform statistics">
        <div className="container">
          <div className="stats-grid">
            {[
              { value: "500+ MW", label: "Assets Under Management" },
              { value: "48 hrs", label: "Avg. Fault Prediction Lead Time" },
              { value: "73%", label: "Reduction in Unplanned Downtime" },
              { value: "200+", label: "Supported Inverter Brands" },
            ].map(({ value, label }) => (
              <div key={label}><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT IS EASYKEY */}
      <section className="section" aria-labelledby="what-is-heading">
        <div className="container">
          <div className="module-intro">
            <div className="module-intro-text">
              <div className="section-label">What is EasyKey?</div>
              <h2 id="what-is-heading">Renewable Intelligence, Automated</h2>
              <p>
                EasyKey is the AI-powered software layer in the SolarKey technology stack. It sits between
                industrial-grade hardware at the edge and strategic decision-making in the cloud — transforming
                raw data into autonomous actions.
              </p>
              <ul aria-label="EasyKey key capabilities">
                {[
                  "AI-powered anomaly detection and fault prediction",
                  "Automated work order creation and field dispatch",
                  "Real-time portfolio-wide performance visibility",
                  "White-label reporting for investors and regulators",
                  "Integrates with 200+ inverter brands out of the box",
                ].map((item) => (
                  <li key={item}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="module-visual" aria-hidden="true">
              <div className="module-visual-inner">
                <div className="module-visual-icon">
                  <svg viewBox="0 0 24 24"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" strokeLinecap="round"/><path d="M12 13h4M12 8h8M16 8V5a2 2 0 0 1 2-2" strokeLinecap="round"/></svg>
                </div>
                <h3>EasyKey AI Platform</h3>
                <p style={{ fontSize: "0.85rem", color: "rgba(255,255,255,.6)", marginTop: 8 }}>
                  The intelligence layer connecting SolarKey hardware to BOSSHOSS operations
                </p>
                <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center" }}>
                  {["AI-Powered", "99.95% SLA", "200+ Integrations"].map((t) => (
                    <span key={t} className="badge badge-green">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* MODULES */}
          <div className="section-header" style={{ marginTop: 0 }}>
            <div className="section-label">Platform Modules</div>
            <h2>Six Integrated Capabilities</h2>
            <p>Every module is built to work together — eliminating the fragmented point-solution mess.</p>
          </div>
          <div className="features-grid">
            {modules.map(({ to, title, desc }) => (
              <article key={title} className="card feature-card">
                <h3>{title}</h3>
                <p>{desc}</p>
                <Link to={to} className="arrow-link">
                  Learn more
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" aria-labelledby="overview-cta-heading">
        <div className="container">
          <div className="section-label" style={{ color: "var(--solar-amber)", justifyContent: "center" }}>Get Started</div>
          <h2 id="overview-cta-heading">Join 120+ enterprises managing renewable assets with EasyKey</h2>
          <p>From 1 MW to 500 MW — EasyKey scales with your portfolio.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-amber">Request a Demo</Link>
            <Link to="/monitoring" className="btn btn-outline">Explore Monitoring</Link>
          </div>
        </div>
      </section>
    </>
  );
}