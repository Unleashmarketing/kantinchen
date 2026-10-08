import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { gtagContactConversion, gtagReportConversion } from "@/lib/gtag";

type ContactSectionProps = {
  id?: string;
  eyebrow?: string;
  heading?: string;
  description?: string;
  subjectSource?: string;
};

export function ContactSection({
  id = "kontakt",
  eyebrow = "Kontakt",
  heading = "Bereit für dein kulinarisches Abenteuer?",
  description = "Schreib uns! Wir beißen nicht, versprochen. Für Anfragen rund um dein Event – wir melden uns schnell zurück.",
  subjectSource = "laras-kantinchen.de",
}: ContactSectionProps) {
  const [sent, setSent] = useState(false);
  const [btnLabel, setBtnLabel] = useState("Anfrage absenden");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setBtnLabel("Wird gesendet...");

    const formData = new FormData(form);
    const rawDate = formData.get("wunschdatum");
    if (typeof rawDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rawDate)) {
      const [y, m, d] = rawDate.split("-");
      formData.set("wunschdatum", `${d}.${m}.${y}`);
    }

    try {
      const res = await fetch("https://formspree.io/f/mzdlloey", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        gtagReportConversion();
        form.reset();
        setSent(true);
      } else {
        setBtnLabel("Fehler – bitte erneut versuchen");
        setSending(false);
      }
    } catch {
      setBtnLabel("Fehler – bitte erneut versuchen");
      setSending(false);
    }
  };

  return (
    <section className="contact" id={id}>
      <div className="contact-grid">
        <div className="contact-info anim fade-up">
          <span className="section-label">{eyebrow}</span>
          <h2 className="section-title">{heading}</h2>
          <p className="section-sub">{description}</p>
          <div style={{ marginTop: "2rem" }}>
            <div className="contact-detail">
              <div className="contact-detail-icon">
                <MapPin size={18} />
              </div>
              <div className="contact-detail-text">
                <strong>Adresse</strong>Christoph-Kröwerath-Straße 132
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Phone size={18} />
              </div>
              <div className="contact-detail-text">
                <strong>Telefon</strong>
                <a
                  href="tel:+491726676787"
                  onClick={gtagContactConversion}
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  +49 172 6676787
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={18} />
              </div>
              <div className="contact-detail-text">
                <strong>E-Mail</strong>
                <a
                  href="mailto:laras-kantinchen@email.de"
                  onClick={gtagContactConversion}
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  laras-kantinchen@email.de
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-form anim fade-up">
          {!sent && (
            <form onSubmit={handleSubmit}>
              <input type="hidden" name="_subject" value={`Neue Anfrage von ${subjectSource}`} />
              <input type="text" name="_gotcha" style={{ display: "none" }} />
              <div className="form-row row-uneven">
                <div className="form-group">
                  <label>Vorname *</label>
                  <input type="text" name="vorname" placeholder="Max" required />
                </div>
                <div className="form-group">
                  <label>Nachname *</label>
                  <input type="text" name="nachname" placeholder="Mustermann" required />
                </div>
              </div>
              <div className="form-group">
                <label>Firmenname</label>
                <input type="text" name="firma" placeholder="Optional" />
              </div>
              <div className="form-row row-uneven">
                <div className="form-group">
                  <label>Wunschdatum *</label>
                  <input type="date" name="wunschdatum" required />
                </div>
                <div className="form-group">
                  <label>Personenanzahl (min. 45) *</label>
                  <input type="number" name="personenanzahl" placeholder="80" min={45} required />
                </div>
              </div>
              <div className="form-group">
                <label>Ort / PLZ *</label>
                <input type="text" name="ort" placeholder="z. B. Mannheim, 68159" required />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>E-Mail *</label>
                  <input type="email" name="email" placeholder="max@mail.de" required />
                </div>
                <div className="form-group">
                  <label>Telefon *</label>
                  <input type="tel" name="telefon" placeholder="+49 ..." required />
                </div>
              </div>
              <div className="form-group">
                <label>Deine Nachricht *</label>
                <textarea
                  name="nachricht"
                  placeholder="Was planst du? Erzähl uns von deinem Event..."
                  required
                />
              </div>
              <button type="submit" className="form-submit" disabled={sending}>
                {btnLabel} <Send size={16} />
              </button>
            </form>
          )}
          {sent && (
            <div
              style={{
                marginTop: "1.2rem",
                padding: "1rem 1.2rem",
                background: "#f0fdf4",
                borderRadius: 12,
                border: "1.5px solid #86efac",
                color: "#166534",
                fontSize: "0.92rem",
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              Vielen Dank! Deine Anfrage wurde gesendet. Wir melden uns bald.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
