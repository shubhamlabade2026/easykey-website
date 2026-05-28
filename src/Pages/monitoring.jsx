import { Link } from "react-router-dom";

const barHeights = [65, 80, 72, 88, 91, 78, 94, 85, 90, 76, 82, 95, 88, 70, 84, 92, 87, 79, 93, 86];

export default function Monitoring() {
  return (
    <>
      <section className="page-hero" aria-label="Monitoring hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-content">
            <div className="section-label" style={{ color: "var(--easykey)", marginBottom: 16 }}>Real-Time Monitoring</div>
            <h1>Catch Problems <span>Before They Cost You</span></h1>
            <p>
              Sub-second data ingestion from every inverter, meter, and sensor on site.
              Catch performance deviations the moment they happen, not at the end of the day.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap" }}>
              <Link to="/contact" className="btn btn-primary">Request Demo</Link>
              <Link to="/analytics" className="btn btn-outline">See Analytics</Link>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE MONITORING WIDGET */}
      <section className="section section-alt" aria-label="Monitoring dashboard preview">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Live Dashboard</div>
            <h2>Your Entire Portfolio at a Glance</h2>
            <p>Real-time KPIs, live charts, and instant alerts — all from one unified view.</p>
          </div>

          <div className="monitor-widget" role="region" aria-label="Monitoring dashboard widget">
            <div className="monitor-header">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--easykey)" }} aria-hidden="true" />
                <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>EasyKey Live Monitor</span>
                <span className="badge badge-green">● LIVE</span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {["1D", "7D", "30D", "1Y"].map((t) => (
                  <button key={t} style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid var(--gray-200)", background: t === "7D" ? "var(--easykey)" : "white", color: t === "7D" ? "white" : "var(--gray-600)", fontSize: "0.75rem", fontWeight: 600, cursor: "pointer" }}>{t}</button>
                ))}
              </div>
            </div>

            <div className="monitor-kpis" role="list" aria-label="Key performance indicators">
              {[
                { label: "Current Output", value: "4.2 MW", sub: "↑ 3.1% vs baseline", cls: "green" },
                { label: "Performance Ratio", value: "87.4%", sub: "↑ 1.2% this week", cls: "green" },
                { label: "Active Alerts", value: "2", sub: "1 critical, 1 warning", cls: "amber" },
                { label: "Uptime Today", value: "99.8%", sub: "All sites nominal", cls: "blue" },
              ].map(({ label, value, sub, cls }) => (
                <div key={label} className={`monitor-kpi ${cls}`} role="listitem">
                  <div className="kpi-label">{label}</div>
                  <div className="kpi-value">{value}</div>
                  <div className="kpi-sub">{sub}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "white", border: "1px solid var(--gray-200)", borderRadius: 12, padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9rem" }}>Energy Output — Last 7 Days</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--gray-500)" }}>MW · All sites</div>
                </div>
              </div>
              <div className="chart-bars" aria-label="Energy output bar chart (decorative)">
                {barHeights.map((h, i) => (
                  <div key={i} className={`bar${i === 12 ? " active" : ""}`} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" aria-labelledby="monitoring-features-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Monitoring Capabilities</div>
            <h2 id="monitoring-features-heading">What You Get Out of the Box</h2>
          </div>
          <div className="features-grid">
            {[
              { title: "Sub-Second Data Ingestion", desc: "Data from every inverter, meter, and weather sensor is processed in under 1 second. No buffering, no averaging — raw truth." },
              { title: "Multi-Site Portfolio View", desc: "Manage hundreds of sites in a single dashboard. Drill down from portfolio → site → string → module." },
              { title: "Smart Alert Engine", desc: "Configurable alert thresholds with noise suppression. Get notified only for events that actually matter — not false positives." },
              { title: "200+ Inverter Integrations", desc: "Native support for every major inverter brand. No custom middleware required." },
              { title: "Weather-Corrected Analysis", desc: "Compare actual vs. expected output accounting for irradiance, temperature, and soiling — automatically." },
              { title: "Offline Resilience", desc: "Edge caching means data continues flowing even during internet outages. No gaps in your monitoring history." },
            ].map(({ title, desc }) => (
              <article key={title} className="card feature-card">
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="monitoring-cta-heading">
        <div className="container">
          <div className="section-label" style={{ color: "var(--solar-amber)", justifyContent: "center" }}>See It Live</div>
          <h2 id="monitoring-cta-heading">Experience Real-Time Monitoring with Your Own Data</h2>
          <p>Bring your inverter credentials. We'll set up a live dashboard in under 15 minutes.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-amber">Request a Demo</Link>
            <Link to="/analytics" className="btn btn-outline">Explore Analytics</Link>
          </div>
        </div>
      </section>
    </>
  );
}