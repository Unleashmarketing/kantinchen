declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// Google Ads Conversion: Kantinchen - Lead-Formular senden
export function gtagReportConversion(url?: string) {
  const callback = () => {
    if (typeof url !== "undefined") {
      window.location.href = url;
    }
  };
  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "AW-16711717313/WFIyCLuJ39ccEMGj4qA-",
      event_callback: callback,
    });
  }
  return false;
}

// Google Ads Conversion: Kantinchen - Kontakt (Telefon-/E-Mail-Klick)
export function gtagContactConversion() {
  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "AW-16711717313/DDnTCMPs4NccEMGj4qA-",
    });
  }
}
