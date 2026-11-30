import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Truck,
  PartyPopper,
  Heart,
  Building2,
  MapPin,
  Utensils,
  ArrowRight,
  Eye,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { events } from "@/data/events";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ContactSection } from "@/components/site/ContactSection";

const TITLE = "Foodtruck mieten Mannheim & Heidelberg | Laras Kantinchen";
const DESCRIPTION =
  "Foodtruck mieten in Mannheim, Heidelberg und der Rhein-Neckar-Region: Catering für Hochzeiten, Firmenevents und Festivals. Seit 2016 mit Oldtimer-Foodtrucks unterwegs.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://laras-kantinchen.de/" }],
  }),
  component: Index,
});

const galleryImages: [string, string][] = [
  ["/img/Kantinchen1.jpg", "Truck bei Nacht"],
  ["/img/erdbeer-cupcakes.jpeg", "Erdbeer-Cupcakes mit Vanillecreme"],
  ["/img/Kantinchen56.jpeg", "Truck im Weinberg"],
  ["/img/Kantinchen59.jpeg", "Truck am See"],
  ["/img/foodtruck-weinberg.jpeg", "Foodtruck im Weinberg"],
  ["/img/Kantinchen22.jpeg", "Truck tagsüber"],
  ["/img/Kantinchen66.jpeg", "Truck Guitar Summit"],
  ["/img/Kantinchen8.jpeg", "Sandwich auf dem Grill"],
  ["/img/Kantinchen11.jpeg", "Koch mit Sandwich"],
  ["/img/Kantinchen10.jpeg", "Abends am Truck"],
  ["/img/Kantinchen35.jpeg", "Abend Atmosphäre"],
  ["/img/Kantinchen34.jpeg", "Weinbergstisch"],
  ["/img/Kantinchen73.jpg", "Burrata Salat"],
  ["/img/Kantinchen75.jpg", "Risotto"],
  ["/img/fruechte-cupcakes.jpeg", "Cupcakes mit Aprikosen und Johannisbeeren"],
];

const menuItems: [string, string][] = [
  ["/img/Kantinchen2.jpg", "Pastrami Harry"],
  ["/img/Kantinchen5.jpg", "Pastrami Sally"],
  ["/img/Kantinchen3.jpg", "Pastrami Maxi"],
  ["/img/Kantinchen4.jpg", "Raclette"],
  ["/img/Kantinchen38.jpeg", "Cupcakes"],
  ["/img/Kantinchen68.jpeg", "Curry"],
  ["/img/salsicia-kartoffelsalat.jpg", "Salsicia mit Kartoffelsalat"],
];

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="2" width="20" height="20" rx="4" ry="4" stroke="currentColor" strokeWidth="2" fill="none" />
      <path
        d="M13 8h-1.5A1.5 1.5 0 0 0 10 9.5V11H8.5v2.5H10V21h2.5v-7.5H14L14.5 11H12.5V9.75c0-.414.336-.75.75-.75H14V8h-1z"
        fill="currentColor"
      />
    </svg>
  );
}

function Index() {
  useScrollReveal();
  const [cookieHidden, setCookieHidden] = useState(true);
  const [visits, setVisits] = useState<number | null>(null);

  useEffect(() => {
    setCookieHidden(Boolean(localStorage.getItem("cookieConsent")));
  }, []);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const counted = sessionStorage.getItem("visitCounted");
      if (counted) {
        const { data } = await supabase
          .from("visitor_counter")
          .select("count")
          .eq("id", 1)
          .maybeSingle();
        if (active && data) setVisits(Number(data.count));
        return;
      }
      const { data, error } = await supabase.rpc("increment_visitor_count");
      if (!error && active) {
        sessionStorage.setItem("visitCounted", "1");
        setVisits(Number(data));
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);


  const dismissCookie = (value: string) => {
    localStorage.setItem("cookieConsent", value);
    setCookieHidden(true);
  };

  return (
    <>
      <SiteNav />

      {/* HERO */}
      <section className="hero">
        <div className="hero-image-wrap">
          <img src="/img/Kantinchen12.jpeg" alt="Laras Kantinchen Foodtruck" />
          <div className="hero-image-overlay"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-h1">Foodtruck Catering für Events<br />in der Rhein-Neckar-Region</h1>
          <p className="hero-sub">
            Liebe ist die wichtigste Zutat – wir bringen Leidenschaft, Stil und ehrlichen Geschmack zu deiner
            Hochzeit, deinem Firmenevent oder Geburtstag. Überall in der Region.
          </p>
          <div className="hero-buttons">
            <a href="#kontakt" className="btn-primary">Jetzt anfragen</a>
            <a href="#about" className="btn-outline">Mehr erfahren</a>
          </div>
        </div>
        <a href="#about" className="hero-scroll">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
          Mehr entdecken
        </a>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div className="trust-item"><Truck size={14} /> Foodtruck Catering <span className="sep">·</span></div>
        <div className="trust-item"><PartyPopper size={14} /> Events &amp; Festivals <span className="sep">·</span></div>
        <div className="trust-item"><Heart size={14} /> Hochzeiten <span className="sep">·</span></div>
        <div className="trust-item"><Building2 size={14} /> Firmenevents <span className="sep">·</span></div>
        <div className="trust-item"><MapPin size={14} /> Region Rhein-Main &amp; Rhein-Neckar</div>
      </div>

      {/* ABOUT */}
      <section className="about" id="about">
        <div className="about-grid">
          <div className="about-images anim fade-up">
            <img className="about-img-main" src="/img/Kantinchen7.jpeg" alt="Lara vor dem Foodtruck" />
            <img className="about-img-secondary" src="/img/Kantinchen1.jpg" alt="Foodtruck bei Nacht" />
            <div className="about-accent"></div>
          </div>
          <div className="about-text anim fade-up">
            <span className="section-label">Wer wir sind</span>
            <h2 className="section-title">Nostalgie, Kult und geiler Geschmack.</h2>
            <p className="section-sub">
              Seit 2016 sind wir mit unseren Oldtimer-Foodtrucks „Laras Kantinchen" für euch unterwegs. Nachdem wir 11
              Jahre lang in der Oststadt in Mannheim „Laras Café-Bar" betrieben haben, haben wir uns entschlossen, uns
              von alten Ketten loszureißen und kulinarische Erlebnisse mobil zu euch zu bringen.
            </p>
            <p className="section-sub" style={{ marginTop: "1rem" }}>
              Egal ob Geburtstag, Firmenevent, Hochzeit oder Weihnachtsfeier – wir kommen mit vollem Engagement und
              bestem Equipment zu dir.
            </p>
            <div className="about-stats">
              <div className="stat-item"><div className="stat-num">2016</div><div className="stat-label">Seit diesem Jahr mobil unterwegs</div></div>
              <div className="stat-item"><div className="stat-num">11</div><div className="stat-label">Jahre Café-Bar in Mannheim</div></div>
              <div className="stat-item"><div className="stat-num">100%</div><div className="stat-label">Leidenschaft für gutes Essen</div></div>
              <div className="stat-item"><div className="stat-num">2</div><div className="stat-label">Oldtimer-Foodtrucks</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="services-header anim fade-up">
          <span className="section-label">Was wir bieten</span>
          <h2 className="section-title">
            Von Privatveranstaltungen bis Streetfood Festivals – wir machen alles.
          </h2>
        </div>
        <div className="services-grid stagger-wrap">
          <div className="service-card anim fade-up">
            <img className="service-card-img" src="/img/Kantinchen71.jpg" alt="Hochzeit Catering" />
            <div className="service-card-body">
              <div className="service-icon"><Heart size={20} /></div>
              <div className="service-card-title">Hochzeiten &amp; Privatfeiern</div>
              <p className="service-card-text">
                Wir treten immer mit vollem Engagement und bestem Equipment auf, um deine nächste Veranstaltung zu einem
                unvergesslichen Erlebnis zu machen.
              </p>
            </div>
          </div>
          <div className="service-card anim fade-up">
            <img className="service-card-img" src="/img/Kantinchen49.jpeg" alt="Firmenevent Catering" />
            <div className="service-card-body">
              <div className="service-icon"><Building2 size={20} /></div>
              <div className="service-card-title">Firmenevents</div>
              <p className="service-card-text">
                Du planst dein nächstes Firmenevent? Bei uns bekommst du alles aus einer Hand – vom Foodtruck bis zum
                Getränke- und Kühlwagen.
              </p>
            </div>
          </div>
          <div className="service-card anim fade-up">
            <img className="service-card-img" src="/img/Kantinchen16.jpeg" alt="Streetfood Festival" />
            <div className="service-card-body">
              <div className="service-icon"><Utensils size={20} /></div>
              <div className="service-card-title">Streetfood &amp; Festivals</div>
              <p className="service-card-text">
                Ob Tattoo-Convention, Verköstigung bei Weingütern oder lokale Feste – wir sind immer unterwegs, um euch
                das beste kulinarische Erlebnis zu bieten.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="menu" id="speisen">
        <div className="menu-header anim fade-up">
          <span className="section-label">Was wir anbieten</span>
          <h2 className="section-title">Gegrilltes Pastrami –<br />unsere Spezialität.</h2>
        </div>
        <div className="menu-grid stagger-wrap">
          {menuItems.map(([src, label]) => (
            <div className="menu-card anim fade-up" key={label}>
              <img src={src} alt={label} />
              <div className="menu-card-overlay"></div>
              <div className="menu-card-label">{label}</div>
            </div>
          ))}
        </div>
        <div className="menu-booking">
          <a href="#kontakt" className="btn-primary">Uns buchen</a>
        </div>
      </section>

      {/* EVENTS */}
      <section className="events" id="events">
        <div className="events-header anim fade-up">
          <div>
            <span className="section-label">Wo wir als nächstes sind</span>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Kommende Termine</h2>
          </div>
        </div>
        <div className="events-list stagger-wrap" id="events-list">
          {events.map((ev) => (
            <div className="event-card anim fade-up" key={ev.id}>
              <img className="event-card-img" src={ev.img} alt={ev.title} />
              <div className="event-card-body">
                <span className="event-date">{ev.date}{ev.time ? ` · ${ev.time}` : ""}</span>
                <div className="event-title">{ev.title}</div>
                <p className="event-desc">{ev.location}</p>
                <Link to="/event/$id" params={{ id: String(ev.id) }} className="event-more">
                  Mehr erfahren <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery" id="galerie">
        <div className="gallery-header anim fade-up">
          <span className="section-label">Ein kleiner Vorgeschmack</span>
          <h2 className="section-title">Bilder sagen mehr als Worte.</h2>
        </div>
        <div className="gallery-grid-extended stagger-wrap">
          {galleryImages.map(([src, alt]) => (
            <div className="gallery-item" key={src}>
              <img src={src} alt={alt} />
            </div>
          ))}
        </div>
      </section>

      {/* QUOTE */}
      <div className="quote-section">
        <p className="quote-text">Es schmeckt so lecker, wie es aussieht</p>
      </div>

      {/* SOCIAL */}
      <div className="social-section">
        <span className="section-label" style={{ display: "block" }}>Bleib auf dem Laufenden</span>
        <p>Folg uns auf Instagram und Facebook für aktuelle Events, Eindrücke und Neuigkeiten.</p>
        <div className="social-buttons">
          <a href="https://www.instagram.com/laras_kantinchen/" target="_blank" rel="noreferrer" className="social-btn">
            <InstagramIcon /> Instagram
          </a>
          <a href="https://de-de.facebook.com/laraskantinchen/" target="_blank" rel="noreferrer" className="social-btn">
            <FacebookIcon /> Facebook
          </a>
        </div>
      </div>

      <ContactSection subjectSource="laras-kantinchen.de" />

      <SiteFooter />

      {/* VISITOR BADGE */}
      <div className="social-badges">
        <div className="ig-badge">
          <span style={{ color: "#EDDC9A", display: "flex" }}><Eye size={18} /></span>
          <span className="ig-badge-num">{visits !== null ? visits.toLocaleString("de-DE") : "–"}</span>
          <span className="ig-badge-label">Besuche</span>
        </div>
      </div>


      {/* COOKIE BANNER */}
      <div className={`cookie-banner${cookieHidden ? " hidden" : ""}`}>
        <p>
          Wir verwenden technisch notwendige Cookies, um dir die beste Erfahrung auf unserer Website zu bieten. Mehr
          dazu in unserer <Link to="/datenschutz">Datenschutzerklärung</Link>.
        </p>
        <div className="cookie-banner-btns">
          <button className="cookie-decline" onClick={() => dismissCookie("declined")}>Ablehnen</button>
          <button className="cookie-accept" onClick={() => dismissCookie("accepted")}>Alles klar</button>
        </div>
      </div>
    </>
  );
}
