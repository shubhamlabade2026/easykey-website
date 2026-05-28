import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const links = [
    { to: "/", label: "Home" },
    { to: "/overview", label: "Overview" },
    { to: "/monitoring", label: "Monitoring" },
    { to: "/analytics", label: "Analytics" },
    { to: "/workflows", label: "Workflows" },
    { to: "/field-operations", label: "Field Ops" },
    { to: "/reporting", label: "Reporting" },
    { to: "/about", label: "Company" },
  ];

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}`} aria-label="Main navigation">
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo" aria-label="EasyKey Home">
            <div className="nav-logo-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9 13a4.5 4.5 0 0 0 3-4" strokeLinecap="round"/>
                <path d="M12 13h4M12 8h8M16 8V5a2 2 0 0 1 2-2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="16" cy="13" r=".5" fill="currentColor" stroke="none"/>
              </svg>
            </div>
            <span className="nav-logo-text">Easy<span>Key</span></span>
          </Link>

          {/* Desktop links */}
          <div className="nav-links" role="list">
            {links.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                role="listitem"
                className={`nav-link${location.pathname === to ? " active" : ""}`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="nav-cta">
            <Link to="/contact" className="btn btn-primary" style={{ padding: "10px 22px", fontSize: "0.875rem" }}>
              Contact Us
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            id="nav-menu-toggle"
            className="nav-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`} role="navigation" aria-label="Mobile navigation">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={`mobile-nav-link${location.pathname === to ? " active" : ""}`}
          >
            {label}
          </Link>
        ))}
        <Link to="/contact" className="btn btn-primary" style={{ marginTop: 8 }}>
          Contact Us
        </Link>
      </div>
    </>
  );
}
