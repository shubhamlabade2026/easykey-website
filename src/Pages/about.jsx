import { Link } from "react-router-dom";

const timeline = [
  { date: "Oct 2025", title: "The idea takes shape", desc: "A frustration with fragmented renewable operations crystallises into a concept — a single stack that ties industrial hardware, AI software, and operational intelligence together." },
  { date: "Nov 2025", title: "Refining the thesis", desc: "Conversations with O&M leads, asset managers, and grid engineers sharpen the architecture. What gets built — and what gets deliberately left out — becomes clear." },
  { date: "Dec 2025", title: "The founding team comes together", desc: "Engineers, domain experts, and operators with deep field experience assemble around the mission. The first sprints begin." },
  { date: "Jan 2026", title: "Hardware BOM and vendor RFQs", desc: "The bill of materials is finalised for the SolarKey edge gateway and sensor suite. RFQs go out to qualified vendors across India and East Asia." },
  { date: "Feb 2026", title: "Monitoring layer development begins", desc: "Engineering kicks off the EasyKey monitoring foundation — data ingestion, anomaly detection, and the first live integrations with inverter brands." },
  { date: "Mar 2026", title: "SolarKey is incorporated", desc: "The company is officially founded — a renewable operations platform built from first principles, with the team, hardware roadmap, and software architecture all in place." },
];

const values = [
  {
    icon: (<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>),
    title: "Outcome-Obsessed",
    desc: "Every feature we build traces back to a measurable improvement for our clients. We don't ship vanity metrics.",
  },
  {
    icon: (<svg viewBox="0 0 24 24"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>),
    title: "Radical Transparency",
    desc: "We tell clients when our predictions are uncertain, when data is missing, and when something isn't working. No dashboard theatre.",
  },
  {
    icon: (<svg viewBox="0 0 24 24"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/></svg>),
    title: "Built for the Field",
    desc: "We've spent time on real sites, in real weather, with real field crews. Our software is designed for people who work in the sun.",
  },
];

export default function About() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-label="About page hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-content">
            <div className="section-label" style={{ color: "var(--easykey)", marginBottom: 16 }}>Our Story</div>
            <h1>We Built What We Couldn't <span>Find Anywhere Else</span></h1>
            <p>
              SolarKey started with a frustration: brilliant renewable developers were making expensive decisions
              based on fragmented, unreliable data. We set out to fix that.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="section" id="mission" aria-labelledby="mission-heading">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48, alignItems: "center" }}>
            <div>
              <div className="section-label">Mission</div>
              <h2 id="mission-heading">Accelerate the transition to a renewable-powered world</h2>
              <p style={{ marginTop: 16, marginBottom: 24 }}>
                The world needs to deploy renewable energy 10× faster than it does today. That won't happen if
                operators are buried in spreadsheets, chasing false alarms, and flying technicians to sites that
                could have been diagnosed remotely.
              </p>
              <p>
                We built SolarKey to give every participant in the renewable value chain — from the asset manager
                in London to the technician in rural India — the same quality of intelligence, the same speed of
                decision-making, and the same operational leverage that only the largest utilities once had.
              </p>
            </div>
            <blockquote style={{ background: "var(--brand)", borderRadius: "var(--radius-xl)", padding: 48, color: "white" }}>
              <p style={{ fontSize: "1.4rem", fontWeight: 700, lineHeight: 1.4, color: "white", marginBottom: 20 }}>
                "If we can help 120 clients manage 500 MW better, imagine what we can do at 50 GW."
              </p>
              <cite style={{ display: "block", color: "var(--solar-amber)", fontWeight: 600, fontStyle: "normal", fontSize: "0.9rem" }}>
                Vikram Shetty, CEO — SolarKey Technologies
              </cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section section-alt" id="values" aria-labelledby="values-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Values</div>
            <h2 id="values-heading">What We Stand For</h2>
          </div>
          <div className="values-grid" role="list">
            {values.map(({ icon, title, desc }) => (
              <article key={title} className="value-card" role="listitem">
                <div className="value-icon" aria-hidden="true">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-bar" aria-label="Company statistics">
        <div className="container">
          <div className="stats-grid">
            {[
              { value: "500+ MW", label: "Managed Globally" },
              { value: "120+", label: "Enterprise Clients" },
              { value: "99.9%", label: "Platform Uptime" },
              { value: "15+", label: "Countries Served" },
            ].map(({ value, label }) => (
              <div key={label}><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section" id="history" aria-labelledby="history-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-label">History</div>
            <h2 id="history-heading">How We Got Here</h2>
          </div>
          <div className="timeline" role="list">
            {timeline.map(({ date, title, desc }, i) => (
              <div
                key={date}
                className="timeline-item"
                role="listitem"
                style={{ position: "relative" }}
              >
                {i % 2 === 0 ? (
                  <>
                    <div className="timeline-content">
                      <div className="timeline-date">{date}</div>
                      <h3>{title}</h3>
                      <p>{desc}</p>
                    </div>
                    <div className="timeline-dot-wrap"><div className="timeline-dot" aria-hidden="true" /></div>
                    <div style={{ flex: 1 }} />
                  </>
                ) : (
                  <>
                    <div style={{ flex: 1 }} />
                    <div className="timeline-dot-wrap"><div className="timeline-dot" aria-hidden="true" /></div>
                    <div className="timeline-content">
                      <div className="timeline-date">{date}</div>
                      <h3>{title}</h3>
                      <p>{desc}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARENT COMPANY */}
      <section className="section section-alt" aria-labelledby="parent-company-heading">
        <div className="container" style={{ textAlign: "center", maxWidth: 700, margin: "0 auto" }}>
          <div className="section-label">Part of a Bigger Stack</div>
          <h2 id="parent-company-heading">EasyKey is a SolarKey Technologies Product</h2>
          <p style={{ marginTop: 16, marginBottom: 32 }}>
            SolarKey is the complete renewable technology ecosystem — combining industrial-grade hardware,
            EasyKey AI software, and the BOSSHOSS full-stack operations platform into a single, unified stack.
          </p>
          <a
            href="https://solar-key-web.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ display: "inline-flex" }}
          >
            Visit SolarKey.com
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" aria-labelledby="about-cta-heading">
        <div className="container">
          <div className="section-label" style={{ color: "var(--solar-amber)", justifyContent: "center" }}>Join the Mission</div>
          <h2 id="about-cta-heading">Join us in powering the energy transition</h2>
          <p>We're building the infrastructure layer for the renewable economy. Come work with us.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-amber">Get in Touch</Link>
            <Link to="/overview" className="btn btn-outline">Explore EasyKey</Link>
          </div>
        </div>
      </section>
    </>
  );
}