import { Link } from "react-router-dom";

export default function Reporting() {
  return (
    <>
      <section className="page-hero" aria-label="Reporting hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-content">
            <div className="section-label" style={{ color: "var(--easykey)", marginBottom: 16 }}>Compliance Reporting</div>
            <h1>Reports That Write <span>Themselves</span></h1>
            <p>
              Regulatory submissions, investor-grade reports, and white-label client decks generated
              on a schedule — no copy-pasting from dashboards into PowerPoint.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap" }}>
              <Link to="/contact" className="btn btn-primary">Request Demo</Link>
              <Link to="/analytics" className="btn btn-outline">See Analytics</Link>
            </div>
          </div>
        </div>
      </section>

      {/* REPORT TYPES */}
      <section className="section section-alt" aria-labelledby="report-types-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Report Types</div>
            <h2 id="report-types-heading">Every Report Your Stakeholders Need</h2>
            <p>Automated, scheduled, and white-labeled. Your logo. Your data. Zero manual work.</p>
          </div>
          <div className="features-grid">
            {[
              {
                title: "Investor Reports",
                badge: "Monthly / Quarterly",
                desc: "Portfolio-level generation, PR trends, O&M cost breakdown, and IRR impact analysis. Formatted for PE, VC, and IPP investors.",
              },
              {
                title: "Regulatory Submissions",
                badge: "As Required",
                desc: "Pre-formatted compliance reports for grid operators, regulators, and certification bodies — submitted on your schedule.",
              },
              {
                title: "Client Decks",
                badge: "White-Label",
                desc: "White-label reports under your O&M brand. Clients see your logo, your formatting — powered by EasyKey's data engine.",
              },
              {
                title: "O&M Performance Reports",
                badge: "Weekly",
                desc: "Crew productivity, SLA adherence, work order closure rates, and mean time to repair — all in one weekly ops summary.",
              },
              {
                title: "ESG & Sustainability Reports",
                badge: "Annual",
                desc: "CO₂ offset calculations, renewable generation certificates, and ESG KPIs for sustainability-linked financing and reporting.",
              },
              {
                title: "Site Commissioning Reports",
                badge: "On-Demand",
                desc: "Capture, format, and export all commissioning data — inverter strings, acceptance tests, and baseline performance.",
              },
            ].map(({ title, badge, desc }) => (
              <article key={title} className="card feature-card">
                <span className="badge badge-green" style={{ marginBottom: 16 }}>{badge}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section" aria-labelledby="reporting-how-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">How It Works</div>
            <h2 id="reporting-how-heading">Set It Once. Never Think About It Again.</h2>
          </div>
          <div className="steps-grid">
            {[
              {
                num: "01", title: "Configure",
                desc: "Choose report type, recipient list, branding, and delivery schedule. Drag-and-drop sections to match your stakeholder's preferences.",
              },
              {
                num: "02", title: "Automate",
                desc: "EasyKey pulls live data, runs calculations, formats the report, and delivers it on schedule — via email, portal, or API.",
              },
              {
                num: "03", title: "Distribute",
                desc: "Recipients get reports on time, every time. Full audit trail of delivery, opens, and downloads for compliance purposes.",
              },
            ].map(({ num, title, desc }) => (
              <article key={num} className="card step-card">
                <span className="step-number" aria-hidden="true">{num}</span>
                <h3 style={{ marginBottom: 12 }}>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="reporting-cta-heading">
        <div className="container">
          <div className="section-label" style={{ color: "var(--solar-amber)", justifyContent: "center" }}>Automate Your Reporting</div>
          <h2 id="reporting-cta-heading">Stop Spending Fridays on Investor Reports</h2>
          <p>EasyKey customers save an average of 8 hours per week on reporting. See it live.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-amber">Request a Demo</Link>
            <Link to="/field-operations" className="btn btn-outline">Explore Field Ops</Link>
          </div>
        </div>
      </section>
    </>
  );
}