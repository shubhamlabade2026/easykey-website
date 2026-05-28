import { Link } from "react-router-dom";

export default function Analytics() {
  return (
    <>
      <section className="page-hero" aria-label="Analytics hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-content">
            <div className="section-label" style={{ color: "var(--easykey)", marginBottom: 16 }}>Predictive Analytics</div>
            <h1>Know What's Going to <span>Break Before It Does</span></h1>
            <p>
              Machine-learning models trained on millions of operational hours surface fault signatures
              up to 48 hours before failure — eliminating costly reactive dispatches.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap" }}>
              <Link to="/contact" className="btn btn-primary">Request Demo</Link>
              <Link to="/workflows" className="btn btn-outline">See Workflows</Link>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-bar" aria-label="Analytics statistics">
        <div className="container">
          <div className="stats-grid">
            {[
              { value: "48 hrs", label: "Avg. Prediction Lead Time" },
              { value: "73%", label: "Reduction in Unplanned Downtime" },
              { value: "$180K", label: "Revenue Saved (Single Alert)" },
              { value: "98.2%", label: "Prediction Accuracy" },
            ].map(({ value, label }) => (
              <div key={label}><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section" aria-labelledby="analytics-intro-heading">
        <div className="container">
          <div className="module-intro">
            <div className="module-intro-text">
              <div className="section-label">AI-Driven Intelligence</div>
              <h2 id="analytics-intro-heading">From Raw Data to Predictive Insight</h2>
              <p>
                EasyKey's analytics engine ingests data from every sensor on every site, runs it through
                ML models built specifically for solar and wind operations, and surfaces the insights
                that matter to your team in real time.
              </p>
              <ul aria-label="Analytics capabilities">
                {[
                  "Inverter fault prediction with 48-hour lead time",
                  "Performance ratio analysis and benchmarking",
                  "Energy yield forecasting with weather integration",
                  "Loss waterfall breakdowns (soiling, shading, downtime)",
                  "Exportable to Excel, PDF, or your existing BI stack",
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
                  <svg viewBox="0 0 24 24"><path d="M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3" strokeLinecap="round"/></svg>
                </div>
                <h3>Analytics Dashboard</h3>
                <p>Predictive insights powered by ML models trained on 500+ MW of real operational data</p>
                <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
                  {[
                    { label: "Inverter INV-07A", status: "Fault predicted in 32h", color: "var(--solar-amber)" },
                    { label: "String 4B Underperformance", status: "−8.2% vs expected", color: "var(--easykey)" },
                    { label: "Soiling Loss", status: "3.4% · Clean schedule triggered", color: "var(--easykey)" },
                  ].map(({ label, status, color }) => (
                    <div key={label} style={{ background: "rgba(255,255,255,.08)", borderRadius: 8, padding: "10px 14px", textAlign: "left" }}>
                      <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,.5)", marginBottom: 2 }}>{label}</div>
                      <div style={{ fontSize: "0.8rem", fontWeight: 600, color }}>{status}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FEATURES */}
          <div className="section-header" style={{ marginTop: 0 }}>
            <div className="section-label">Analytics Modules</div>
            <h2>Full-Spectrum Performance Intelligence</h2>
          </div>
          <div className="features-grid">
            {[
              { title: "Fault Prediction", desc: "ML models flag inverter anomalies up to 48 hours before failure, enabling planned repairs instead of emergency dispatches." },
              { title: "Performance Ratio Analysis", desc: "Continuously benchmark actual vs. modelled output, accounting for irradiance, temperature, and grid curtailment." },
              { title: "Energy Yield Forecasting", desc: "Day-ahead and week-ahead generation forecasts using satellite weather data and historical site performance." },
              { title: "Loss Waterfall", desc: "Breakdown of every percentage point of lost generation: soiling, shading, downtime, degradation, and more." },
              { title: "Portfolio Benchmarking", desc: "Compare sites across your portfolio by PR, specific yield, availability, and O&M cost per MW." },
              { title: "BI Integration", desc: "Push analytics data directly to Power BI, Tableau, Looker, or any SQL-compatible data warehouse." },
            ].map(({ title, desc }) => (
              <article key={title} className="card feature-card">
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="analytics-cta-heading">
        <div className="container">
          <div className="section-label" style={{ color: "var(--solar-amber)", justifyContent: "center" }}>See EasyKey Analytics</div>
          <h2 id="analytics-cta-heading">Stop Flying Blind on Your Renewable Portfolio</h2>
          <p>Get a demo using data from a real representative solar site — see predictions in action.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-amber">Request a Demo</Link>
            <Link to="/workflows" className="btn btn-outline">Explore Workflows</Link>
          </div>
        </div>
      </section>
    </>
  );
}