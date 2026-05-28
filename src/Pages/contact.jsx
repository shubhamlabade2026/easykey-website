import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "", email: "", company: "", phone: "", interest: "", message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production this would POST to a backend
    setSubmitted(true);
  };

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-label="Contact page hero">
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-glow-1" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-content">
            <div className="section-label" style={{ color: "var(--easykey)", marginBottom: 16 }}>Get in Touch</div>
            <h1>Let's Talk About <span>Your Renewable Portfolio</span></h1>
            <p>
              Whether you're managing 1 MW or 500 MW, we'd love to show you what EasyKey can do.
              Fill in the form and our team will be in touch within one business day.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section" aria-labelledby="contact-form-heading" id="demo">
        <div className="container">
          <div className="contact-layout">
            {/* INFO PANEL */}
            <aside className="contact-info">
              <div className="section-label">Contact Details</div>
              <h2 id="contact-form-heading">We'd Love to Hear From You</h2>
              <p>
                Reach us by email, phone, or just fill in the form. Our sales team responds within
                one business day during IST business hours.
              </p>

              <div className="contact-detail">
                <div className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" strokeLinecap="round" strokeLinejoin="round"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>
                </div>
                <div className="contact-detail-text">
                  <strong>Email</strong>
                  <a href="mailto:info@solar-key.com" style={{ color: "var(--easykey)" }}>info@solar-key.com</a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" strokeLinecap="round"/></svg>
                </div>
                <div className="contact-detail-text">
                  <strong>Phone</strong>
                  <a href="tel:+18005276753" style={{ color: "var(--easykey)" }}>+1 (800) SOLAR-KEY</a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div className="contact-detail-text">
                  <strong>Office</strong>
                  <span>317, 3rd Floor, Mahalaxmi Industrial Estate, Drainage Channel Road, Gandhi Nagar, Lower Parel (W), Mumbai – 400 013, India</span>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2" strokeLinecap="round"/></svg>
                </div>
                <div className="contact-detail-text">
                  <strong>Business Hours</strong>
                  <span>Mon – Fri, 9:00 AM – 6:00 PM IST</span>
                </div>
              </div>

              {/* WHY EASYKEY */}
              <div style={{ background: "var(--brand-muted)", borderRadius: "var(--radius-lg)", padding: 24, marginTop: 16 }}>
                <h3 style={{ fontSize: "1rem", marginBottom: 16 }}>Why 120+ enterprises chose EasyKey</h3>
                {[
                  "SOC 2 Type II and ISO 27001 certified",
                  "99.95% platform uptime SLA",
                  "Onboard in under 90 days",
                  "Dedicated customer success manager",
                ].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10 }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--easykey)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <span style={{ fontSize: "0.875rem", color: "var(--gray-600)" }}>{item}</span>
                  </div>
                ))}
              </div>
            </aside>

            {/* FORM */}
            <div>
              {submitted ? (
                <div className="form-card" role="alert" aria-live="polite" style={{ textAlign: "center", padding: 64 }}>
                  <div style={{ width: 72, height: 72, background: "rgba(16,185,129,.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--easykey)" strokeWidth="2.5" aria-hidden="true">
                      <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h2 style={{ marginBottom: 12 }}>Message Sent!</h2>
                  <p style={{ maxWidth: 380, margin: "0 auto 32px" }}>
                    Thank you for reaching out. A member of our team will get back to you within one business day.
                  </p>
                  <button className="btn btn-primary" onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", company: "", phone: "", interest: "", message: "" }); }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="form-card" onSubmit={handleSubmit} noValidate aria-label="Contact form">
                  <h3 style={{ marginBottom: 8 }}>Request a Demo or Get in Touch</h3>
                  <p style={{ marginBottom: 32, fontSize: "0.875rem" }}>Fill in the form below and we'll get back to you within one business day.</p>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name">Full Name *</label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        required
                        autoComplete="name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email">Work Email *</label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@company.com"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-company">Company Name *</label>
                      <input
                        id="contact-company"
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="GreenPower Capital"
                        required
                        autoComplete="organization"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-phone">Phone Number</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (800) 000-0000"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-interest">I'm interested in…</label>
                    <select
                      id="contact-interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                    >
                      <option value="">Select an option</option>
                      <option value="demo">Requesting a Product Demo</option>
                      <option value="monitoring">Real-Time Monitoring</option>
                      <option value="analytics">Predictive Analytics</option>
                      <option value="workflows">Automated Workflows</option>
                      <option value="field-ops">Field Operations</option>
                      <option value="reporting">Compliance Reporting</option>
                      <option value="general">General Enquiry</option>
                      <option value="partnership">Partnership / Integration</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">Message *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your portfolio size, current challenges, or anything you'd like to know about EasyKey…"
                      required
                      rows={5}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    Send Message
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>

                  <p style={{ fontSize: "0.75rem", color: "var(--gray-500)", marginTop: 16, textAlign: "center" }}>
                    By submitting this form, you agree to our{" "}
                    <a href="#" style={{ color: "var(--easykey)" }}>Privacy Policy</a>.
                    We'll never share your information with third parties.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MAP-STYLE LOCATION CARD */}
      <section className="section section-alt" aria-labelledby="location-heading">
        <div className="container" style={{ textAlign: "center" }}>
          <div className="section-label">Our Location</div>
          <h2 id="location-heading">Headquartered in Mumbai, India</h2>
          <p style={{ marginTop: 8, marginBottom: 40, maxWidth: 520, margin: "8px auto 40px" }}>
            317, 3rd Floor, Mahalaxmi Industrial Estate, Drainage Channel Road,<br />
            Gandhi Nagar, Lower Parel (W), Mumbai – 400 013
          </p>
          <div
            style={{
              background: "linear-gradient(135deg, var(--brand), #063318)",
              borderRadius: "var(--radius-xl)", padding: 64, display: "flex",
              alignItems: "center", justifyContent: "center", gap: 24,
              flexWrap: "wrap", maxWidth: 700, margin: "0 auto",
            }}
            role="img" aria-label="Mumbai office location card"
          >
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--easykey)" strokeWidth="1.5" aria-hidden="true">
              <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <div style={{ color: "white", textAlign: "left" }}>
              <p style={{ fontWeight: 700, fontSize: "1.1rem", color: "white", marginBottom: 4 }}>SolarKey Technologies, Inc.</p>
              <p style={{ color: "rgba(255,255,255,.65)", fontSize: "0.9rem" }}>Lower Parel, Mumbai, Maharashtra 400 013</p>
              <p style={{ color: "var(--easykey)", fontSize: "0.85rem", marginTop: 8 }}>Near Mahalaxmi Industrial Estate</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}