import { Link } from "react-router-dom";

export default function FieldOperations() {
  return (
    <>
      <section className="page-hero" aria-label="Field Operations hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-content">
            <div className="section-label" style={{ color: "var(--easykey)", marginBottom: 16 }}>Field Operations</div>
            <h1>Built for the People <span>Who Work in the Sun</span></h1>
            <p>
              Mobile-first tools for field technicians: offline-capable checklists, GPS dispatch,
              photo documentation, and digital customer sign-off — all in one app.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 32, flexWrap: "wrap" }}>
              <Link to="/contact" className="btn btn-primary">Request Demo</Link>
              <Link to="/workflows" className="btn btn-outline">See Workflows</Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section" aria-labelledby="field-intro-heading">
        <div className="container">
          <div className="module-intro">
            <div className="module-intro-text">
              <div className="section-label">Mobile-First Operations</div>
              <h2 id="field-intro-heading">Empower Your Field Teams with the Right Tools</h2>
              <p>
                We've spent time on real sites, in real weather, with real crews. EasyKey Field Ops
                is designed by people who understand what it's like to diagnose a fault 40 metres up
                a tracker pylon in 42°C heat with no internet.
              </p>
              <ul aria-label="Field operations capabilities">
                {[
                  "Offline-capable: works without internet connection",
                  "GPS dispatch: route technicians to the nearest unresolved fault",
                  "Structured inspection checklists and digital forms",
                  "Photo and video documentation with site tagging",
                  "Digital customer sign-off and service records",
                  "Sync when back online — zero data loss",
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
                  <svg viewBox="0 0 24 24"><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5M14 6a6 6 0 0 1 6 6v3M4 15v-3a6 6 0 0 1 6-6" strokeLinecap="round"/><rect x="2" y="15" width="20" height="4" rx="1"/></svg>
                </div>
                <h3>Field Technician App</h3>
                <p>Works offline. Syncs automatically. Built for real field conditions.</p>
                <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { label: "Work Order #WO-2847", status: "In Progress · ETA 14 min", color: "var(--solar-amber)" },
                    { label: "INV-07A Inspection", status: "Checklist: 8/12 complete", color: "var(--easykey)" },
                    { label: "Offline Mode", status: "✓ Active · 3 items queued", color: "var(--easykey)" },
                  ].map(({ label, status, color }) => (
                    <div key={label} style={{ background: "rgba(255,255,255,.08)", borderRadius: 8, padding: "10px 14px", textAlign: "left" }}>
                      <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,.5)", marginBottom: 2 }}>{label}</div>
                      <div style={{ fontSize: "0.8rem", fontWeight: 600, color }}>{status}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* FEATURES */}
          <div className="section-header" style={{ marginTop: 0 }}>
            <div className="section-label">Field Ops Features</div>
            <h2>Every Tool Your Crew Needs On-Site</h2>
          </div>
          <div className="features-grid">
            {[
              { title: "Offline-First Design", desc: "Checklists, work orders, and documentation work without internet. Data syncs automatically when connectivity is restored." },
              { title: "GPS Dispatch", desc: "Automatically route the nearest available technician to any fault. Factor in skills, certifications, and site access permissions." },
              { title: "Digital Checklists", desc: "Structured inspection forms with mandatory fields, photo prompts, and pass/fail logic — eliminating paper and ambiguity." },
              { title: "Photo Documentation", desc: "Capture geotagged, timestamped photos and videos directly in the work order. Automatically attached to the asset's history." },
              { title: "Digital Sign-Off", desc: "Customers review and sign maintenance completion on-screen. Records are auto-stored in the audit trail." },
              { title: "Fleet & Asset Tracking", desc: "Track technician locations in real time. Plan preventive maintenance routes to maximise site visits per day." },
            ].map(({ title, desc }) => (
              <article key={title} className="card feature-card">
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="field-ops-cta-heading">
        <div className="container">
          <div className="section-label" style={{ color: "var(--solar-amber)", justifyContent: "center" }}>Equip Your Crews</div>
          <h2 id="field-ops-cta-heading">Give Your Field Teams the Tools They Deserve</h2>
          <p>Field Ops is included in every EasyKey plan. No extra cost. No extra app.</p>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-amber">Request a Demo</Link>
            <Link to="/reporting" className="btn btn-outline">Explore Reporting</Link>
          </div>
        </div>
      </section>
    </>
  );
}