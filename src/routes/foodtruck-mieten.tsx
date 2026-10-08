import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Building2, PartyPopper, Phone, Check } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ContactSection } from "@/components/site/ContactSection";
import { gtagContactConversion } from "@/lib/gtag";

const TITLE = "Foodtruck mieten Mannheim & Heidelberg | Laras Kantinchen";
const DESCRIPTION =
  "Foodtruck mieten in Mannheim, Heidelberg und der Rhein-Neckar-Region. Festpreis pro Person, ab 45 Gästen, seit 2016 im Einsatz. Jetzt unverbindlich anfragen.";

export const Route = createFileRoute("/foodtruck-mieten")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://laras-kantinchen.de/foodtruck-mieten" }],
  }),
  component: FoodtruckMieten,
});

function FoodtruckMieten() {
  useScrollReveal();

  return (
    <>
      {/* MINIMAL NAV – bewusst ohne Menü, um vom Call-to-Action abzulenken */}
      <nav id="main-nav" className="lp-nav">
        <img
          src="/img/LK_Logo_ohne_black_lang.png"
          alt="Laras Kantinchen"
          className="nav-logo-img"
        />
        <a href="tel:+491726676787" onClick={gtagContactConversion} className="lp-nav-phone">
          <Phone size={16} /> <span className="lp-nav-phone-text">+49 172 6676787</span>
        </a>
      </nav>

      {/* HERO – CTA, Leistungen & Vertrauenssignale sofort sichtbar */}
      <section className="hero lp-hero">
        <div className="hero-image-wrap">
          <img src="/img/Kantinchen12.jpeg" alt="Foodtruck von Laras Kantinchen" />
          <div className="hero-image-overlay"></div>
        </div>
        <div className="hero-content">
          <span className="lp-eyebrow">Foodtruck Catering · Mannheim &amp; Heidelberg</span>
          <h1 className="hero-h1">
            Foodtruck mieten für
            <br />
            dein Event – ab 45 Gästen
          </h1>
          <p className="hero-sub">
            Festpreis pro Person · erfahren seit 2016 · für Hochzeiten, Firmenevents und Geburtstage in
            der Rhein-Neckar-Region.
          </p>
          <div className="hero-buttons">
            <a href="#kontakt" className="btn-primary">
              Jetzt unverbindlich anfragen
            </a>
            <a href="tel:+491726676787" onClick={gtagContactConversion} className="btn-outline">
              <Phone size={16} style={{ marginRight: 8, verticalAlign: "-2px" }} />
              Anrufen
            </a>
          </div>
        </div>
      </section>

      {/* TRUST BAR – direkt unter dem Hero, ohne Scrollen sichtbar */}
      <div className="trust-bar">
        <div className="trust-item">
          Seit 2016 im Einsatz <span className="sep">·</span>
        </div>
        <div className="trust-item">
          2 Oldtimer-Foodtrucks <span className="sep">·</span>
        </div>
        <div className="trust-item">
          Ab 45 Personen <span className="sep">·</span>
        </div>
        <div className="trust-item">Festpreis pro Person</div>
      </div>

      {/* LEISTUNGEN */}
      <section className="services" id="leistungen">
        <div className="services-header anim fade-up">
          <span className="section-label">Unsere Leistungen</span>
          <h2 className="section-title">Ein Foodtruck für jeden Anlass.</h2>
        </div>
        <div className="services-grid stagger-wrap">
          <div className="service-card anim fade-up">
            <img
              className="service-card-img"
              src="/img/Kantinchen71.jpg"
              alt="Foodtruck Catering bei einer Hochzeit"
            />
            <div className="service-card-body">
              <div className="service-icon">
                <Heart size={20} />
              </div>
              <div className="service-card-title">Hochzeiten</div>
              <p className="service-card-text">
                Stilvolles Catering direkt vom Foodtruck – inklusive individueller Menüplanung für
                eure Hochzeit.
              </p>
            </div>
          </div>
          <div className="service-card anim fade-up">
            <img
              className="service-card-img"
              src="/img/Kantinchen49.jpeg"
              alt="Foodtruck Catering bei einem Firmenevent"
            />
            <div className="service-card-body">
              <div className="service-icon">
                <Building2 size={20} />
              </div>
              <div className="service-card-title">Firmenevents</div>
              <p className="service-card-text">
                Foodtruck, Getränke- und Kühlwagen aus einer Hand – unkompliziert für dein nächstes
                Firmenevent.
              </p>
            </div>
          </div>
          <div className="service-card anim fade-up">
            <img
              className="service-card-img"
              src="/img/Kantinchen16.jpeg"
              alt="Foodtruck Catering auf einem Festival"
            />
            <div className="service-card-body">
              <div className="service-icon">
                <PartyPopper size={20} />
              </div>
              <div className="service-card-title">Geburtstage &amp; Festivals</div>
              <p className="service-card-text">
                Ob private Feier oder Streetfood-Festival – wir sind mit vollem Engagement für euch
                unterwegs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WARUM LARAS KANTINCHEN – Fakten statt Floskeln */}
      <section className="about">
        <div className="about-grid">
          <div className="about-images anim fade-up">
            <img
              className="about-img-main"
              src="/img/Kantinchen7.jpeg"
              alt="Lara vor dem Foodtruck"
            />
            <img
              className="about-img-secondary"
              src="/img/Kantinchen1.jpg"
              alt="Foodtruck bei Nacht"
            />
            <div className="about-accent"></div>
          </div>
          <div className="about-text anim fade-up">
            <span className="section-label">Warum Laras Kantinchen</span>
            <h2 className="section-title">Erfahrung, die man schmeckt.</h2>
            <ul style={{ display: "grid", gap: "0.9rem" }}>
              {[
                "Seit 2016 mit Oldtimer-Foodtrucks unterwegs",
                "11 Jahre Erfahrung aus dem eigenen Café-Bar-Betrieb in Mannheim",
                "Transparenter Festpreis pro Person – keine versteckten Kosten",
                "Foodtruck, Getränke- und Kühlwagen aus einer Hand",
              ].map((item) => (
                <li
                  key={item}
                  style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}
                >
                  <Check
                    size={18}
                    style={{ color: "var(--yellow-dark)", flexShrink: 0, marginTop: 2 }}
                  />
                  <span style={{ color: "#555", fontSize: "0.95rem", lineHeight: 1.6 }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactSection
        eyebrow="Jetzt anfragen"
        heading="Hol dir dein Angebot – unverbindlich & kostenlos."
        description="Datum, Ort und ungefähre Gästezahl reichen für den Anfang. Wir melden uns schnell mit deinem individuellen Angebot zurück."
        subjectSource="laras-kantinchen.de/foodtruck-mieten"
      />

      {/* MINIMALES FOOTER – nur Pflichtangaben, kein Ablenken vom Formular */}
      <footer className="lp-footer">
        <span>© 2026 Laras Kantinchen · Michaela Breyer</span>
        <span className="lp-footer-links">
          <Link to="/impressum">Impressum</Link>
          <Link to="/datenschutz">Datenschutz</Link>
        </span>
      </footer>
    </>
  );
}
