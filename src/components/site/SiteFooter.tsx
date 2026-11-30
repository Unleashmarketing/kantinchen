import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer>
      <div className="footer-inner">
        <Link to="/" className="footer-logo">
          <img
            src="/img/LK_Logo_ohne_black_lang.png"
            alt="Laras Kantinchen"
            style={{ height: 52, width: "auto", filter: "invert(1)" }}
          />
        </Link>
        <ul className="footer-links">
          <li>
            <Link to="/" hash="about">
              Über uns
            </Link>
          </li>
          <li>
            <Link to="/" hash="services">
              Services
            </Link>
          </li>
          <li>
            <Link to="/" hash="speisen">
              Speisen
            </Link>
          </li>
          <li>
            <Link to="/" hash="events">
              Events
            </Link>
          </li>
          <li>
            <Link to="/blog">Blog</Link>
          </li>
          <li>
            <Link to="/" hash="kontakt">
              Kontakt
            </Link>
          </li>
          <li>
            <Link to="/impressum">Impressum</Link>
          </li>
          <li>
            <Link to="/datenschutz">Datenschutz</Link>
          </li>
        </ul>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Laras Kantinchen. Alle Rechte vorbehalten.</span>
        <span>Powered by LB.Graphics</span>
      </div>
    </footer>
  );
}
