import { Link } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkStyle = menuOpen
    ? ({
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        top: 72,
        left: 0,
        right: 0,
        background: "#fff",
        padding: "2rem",
        gap: "1.5rem",
        borderBottom: "1px solid #eee",
        zIndex: 99,
      } as CSSProperties)
    : undefined;

  return (
    <nav id="main-nav">
      <Link to="/" className="nav-logo">
        <img
          src="/img/LK_Logo_ohne_black_lang.png"
          alt="Laras Kantinchen"
          className="nav-logo-img"
        />
      </Link>
      <ul className="nav-links" style={navLinkStyle} onClick={() => setMenuOpen(false)}>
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
          <Link to="/" hash="galerie">
            Galerie
          </Link>
        </li>
        <li>
          <Link to="/blog">Blog</Link>
        </li>
        <li>
          <Link to="/" hash="kontakt" className="nav-cta">
            Jetzt anfragen
          </Link>
        </li>
      </ul>
      <div className="nav-burger" onClick={() => setMenuOpen((o) => !o)}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
