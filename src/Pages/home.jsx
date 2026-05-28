import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero" aria-label="Hero section">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-glow-2" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="hero-content fade-in">
            <div className="hero-eyebrow">
              <span className="section-label" style={{ color: "var(--easykey)" }}>EasyKey AI Platform</span>
            </div>
            <h1>
              Renewable Intelligence,{" "}
              <span>Automated.</span>
            </h1>
            <p>
              EasyKey transforms raw solar monitoring data into decisions, work orders, and outcomes — autonomously.
              Stop reacting to problems. Start preventing them.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Request a Demo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <Link to="/overview" className="btn btn-outline">
                Explore Platform
              </Link>
            </div>
            <div className="hero-trust" role="list" aria-label="Trust indicators">
              {["AI-Powered", "200+ Inverter Brands", "99.95% Uptime SLA", "SOC 2 Type II"].map((item) => (
                <span key={item} className="hero-trust-item" role="listitem">
                  <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: 14, height: 14, stroke: "var(--easykey)", fill: "none", strokeWidth: 2.5 }}>
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <section className="stats-bar" aria-label="Key statistics">
        <div className="container">
          <div className="stats-grid">
            {[
              { value: "500+", label: "MW Managed" },
              { value: "48 hrs", label: "Avg. Fault Prediction" },
              { value: "73%", label: "Downtime Reduction" },
              { value: "200+", label: "Inverter Brands" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM CAPABILITIES */}
      <section className="section" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Platform Capabilities</div>
            <h2 id="capabilities-heading">Everything Your Portfolio Needs</h2>
            <p>Six integrated modules — one unified platform. No stitching together point solutions.</p>
          </div>
          <div className="features-grid">
            {[
              {
                to: "/monitoring",
                icon: (
                  <svg viewBox="0 0 24 24"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                ),
                title: "Real-Time Monitoring",
                desc: "Sub-second data ingestion from every inverter, meter, and sensor on site. Catch deviations the moment they happen.",
              },
              {
                to: "/analytics",
                icon: (
                  <svg viewBox="0 0 24 24"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 13a4.5 4.5 0 0 0 3-4M12 13h4M12 8h8M16 8V5a2 2 0 0 1 2-2" strokeLinecap="round"/></svg>
                ),
                title: "Predictive Maintenance",
                desc: "ML models trained on millions of operational hours surface fault signatures up to 48 hours before failure.",
              },
              {
                to: "/workflows",
                icon: (
                  <svg viewBox="0 0 24 24"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4" strokeLinecap="round"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>
                ),
                title: "Automated Workflows",
                desc: "Rule-based automation routes alerts, creates work orders, escalates to the right people — no manual clicks.",
              },
              {
                to: "/field-operations",
                icon: (
                  <svg viewBox="0 0 24 24"><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5M14 6a6 6 0 0 1 6 6v3M4 15v-3a6 6 0 0 1 6-6" strokeLinecap="round"/><rect x="2" y="15" width="20" height="4" rx="1"/></svg>
                ),
                title: "Field Operations",
                desc: "Mobile-first tools for field technicians: offline-capable checklists, GPS dispatch, and digital sign-off.",
              },
              {
                to: "/analytics",
                icon: (
                  <svg viewBox="0 0 24 24"><path d="M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3" strokeLinecap="round"/></svg>
                ),
                title: "Advanced Analytics",
                desc: "Performance ratio analysis, energy yield forecasting, loss waterfall breakdowns — exportable to Excel, PDF, or your BI stack.",
              },
              {
                to: "/reporting",
                icon: (
                  <svg viewBox="0 0 24 24"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" strokeLinecap="round"/><path d="m9 14 2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                ),
                title: "Compliance Reporting",
                desc: "Regulatory submissions, investor-grade reports, and white-label client decks generated on a schedule.",
              },
            ].map(({ to, icon, title, desc }) => (
              <article key={title} className="card feature-card">
                <div className="card-icon" aria-hidden="true">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <Link to={to} className="arrow-link" aria-label={`Learn more about ${title}`}>
                  Learn more
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10M7 17 17 7" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section-alt" aria-labelledby="how-it-works-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">How It Works</div>
            <h2 id="how-it-works-heading">Hardware to Intelligence in Three Layers</h2>
            <p>SolarKey hardware captures real-world data. EasyKey software processes and analyzes it. BOSSHOSS orchestrates operations.</p>
          </div>
          <div className="steps-grid">
            {[
              {
                num: "01", color: "var(--solar-amber)", title: "SolarKey Hardware",
                desc: "Edge gateways and precision sensors collect irradiance, temperature, power, and grid data at sub-second intervals — even in remote, off-grid sites.",
                icon: (<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2" strokeLinecap="round"/></svg>),
              },
              {
                num: "02", color: "var(--easykey)", title: "EasyKey Software",
                desc: "AI models process the data stream in real time: detecting anomalies, predicting faults, automating workflows, and surfacing insights through a unified dashboard.",
                icon: (<svg viewBox="0 0 24 24"><path d="M3 3v16a2 2 0 0 0 2 2h16M18 17V9M13 17V5M8 17v-3" strokeLinecap="round"/></svg>),
              },
              {
                num: "03", color: "#6366f1", title: "BOSSHOSS Platform",
                desc: "BOSSHOSS closes the loop — dispatching field crews, coordinating unmanned responses, generating compliance reports, and proving ROI to stakeholders.",
                icon: (<svg viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.1-3.1c.3-.3.9-.2 1 .2a6 6 0 0 1-8.3 7.1l-7.9 7.9a1 1 0 0 1-3-3l7.9-7.9a6 6 0 0 1 7.1-8.3c.4.1.5.7.2 1z" strokeLinecap="round" strokeLinejoin="round"/></svg>),
              },
            ].map(({ num, color, title, desc, icon }) => (
              <article key={num} className="card step-card">
                <span className="step-number" aria-hidden="true">{num}</span>
                <div className="card-icon" style={{ background: `linear-gradient(135deg, ${color}, ${color}99)`, boxShadow: `0 8px 24px ${color}40` }} aria-hidden="true">{icon}</div>
                <p style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.14em", color, marginBottom: 8 }}>Step {num}</p>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" aria-labelledby="testimonials-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Trusted by Renewable Leaders</div>
            <h2 id="testimonials-heading">What Our Clients Say</h2>
          </div>
          <div className="testimonials-grid">
            <figure className="testimonial-card">
              <svg className="quote-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>
                <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>
              </svg>
              <blockquote>"SolarKey unified 340 MW of assets across four countries into a single dashboard in under 90 days. We cut O&M costs by 40% in the first year."</blockquote>
              <figcaption className="testimonial-meta">
                <div className="testimonial-avatar" aria-hidden="true">GC</div>
                <div>
                  <p className="testimonial-name">Head of Asset Management</p>
                  <p className="testimonial-role">GreenPower Capital</p>
                </div>
                <div className="testimonial-outcome">
                  <p className="testimonial-outcome-label">Outcome</p>
                  <p className="testimonial-outcome-value">340 MW · 40% cost reduction</p>
                </div>
              </figcaption>
            </figure>
            <figure className="testimonial-card">
              <svg className="quote-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>
                <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>
              </svg>
              <blockquote>"EasyKey predicted an inverter failure 48 hours before it happened. That one alert alone saved us $180,000 in lost generation revenue."</blockquote>
              <figcaption className="testimonial-meta">
                <div className="testimonial-avatar" aria-hidden="true">SU</div>
                <div>
                  <p className="testimonial-name">VP of Operations</p>
                  <p className="testimonial-role">Solaris Utility Partners</p>
                </div>
                <div className="testimonial-outcome">
                  <p className="testimonial-outcome-label">Outcome</p>
                  <p className="testimonial-outcome-value">$180K revenue saved</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" aria-labelledby="cta-heading">
        <div className="container">
          <div className="section-label" style={{ color: "var(--solar-amber)", justifyContent: "center" }}>Ready to begin?</div>
          <h2 id="cta-heading">Ready to put your renewable data to work?</h2>
          <p>See EasyKey in action with a live demo on a representative renewable portfolio.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-amber">
              Request a Demo
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link to="/monitoring" className="btn btn-outline">Explore Monitoring</Link>
          </div>
        </div>
      </section>
    </>
  );
}