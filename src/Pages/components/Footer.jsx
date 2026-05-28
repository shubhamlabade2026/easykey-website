import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="nav-logo" aria-label="EasyKey Home" style={{ display: "inline-flex", gap: 10, alignItems: "center" }}>
              <div className="nav-logo-icon">
                <svg viewBox="0 0 24 24" style={{ width: 20, height: 20, stroke: "white", fill: "none", strokeWidth: 2.5 }}>
                  <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 13h4M12 8h8M16 8V5a2 2 0 0 1 2-2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <span style={{ fontWeight: 800, fontSize: "1.1rem", color: "white" }}>
                Easy<span style={{ color: "var(--easykey)" }}>Key</span>
              </span>
            </Link>
            <p>AI-powered renewable software that transforms raw solar monitoring data into decisions, workflows, and intelligence. A SolarKey Technologies product.</p>

            <div className="footer-contact">
              <a href="mailto:info@solar-key.com" aria-label="Email EasyKey">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                </svg>
                info@solar-key.com
              </a>
              <a href="tel:+18005276753" aria-label="Call EasyKey">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" strokeLinecap="round"/>
                </svg>
                +1 (800) SOLAR-KEY
              </a>
              <span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                317, 3rd Floor, Mahalaxmi Industrial Estate, Gandhi Nagar, Lower Parel (W), Mumbai – 400 013
              </span>
            </div>

            <div className="footer-socials" role="list" aria-label="Social media links">
              <a href="https://www.linkedin.com/company/solarkey-ai/" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://twitter.com/solarkeytech" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Twitter / X">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <a href="https://youtube.com/@solarkeytech" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="YouTube">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><polygon points="10 15 15 12 10 9"/></svg>
              </a>
            </div>
          </div>

          {/* EasyKey modules */}
          <div className="footer-col green">
            <h4>EasyKey</h4>
            <ul>
              <li><Link to="/overview">Overview</Link></li>
              <li><Link to="/monitoring">Monitoring</Link></li>
              <li><Link to="/analytics">Analytics</Link></li>
              <li><Link to="/workflows">Workflows</Link></li>
              <li><Link to="/field-operations">Field Operations</Link></li>
              <li><Link to="/reporting">Reporting</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col white">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/about#mission">Mission</Link></li>
              <li><Link to="/about#values">Values</Link></li>
              <li><Link to="/about#history">History</Link></li>
              <li><a href="https://solar-key-web.vercel.app" target="_blank" rel="noopener noreferrer">Parent: SolarKey</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col white">
            <h4>Get in Touch</h4>
            <ul>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/contact#demo">Request Demo</Link></li>
              <li><a href="mailto:info@solar-key.com">Email Us</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} SolarKey Technologies, Inc. All rights reserved. EasyKey is a product of SolarKey.</p>
          <nav className="footer-legal" aria-label="Legal links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}