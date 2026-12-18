/**
 * Centralized GA4 conversion and engagement event helpers.
 * Safe in SSR, prerender, and unit tests where window.gtag may not exist.
 */
function fireEvent(eventName, params = {}) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      page_path: window.location ? window.location.pathname : "/",
      ...params,
    });
  }
}

export function trackWhatsAppClick(source = "unknown") {
  fireEvent("whatsapp_click", {
    event_category: "conversion",
    event_label: source,
    contact_method: "whatsapp",
  });
}

export function trackPhoneClick(source = "unknown") {
  fireEvent("phone_click", {
    event_category: "conversion",
    event_label: source,
    contact_method: "phone",
  });
}

export function trackMapsClick(source = "unknown") {
  fireEvent("maps_click", {
    event_category: "engagement",
    event_label: source,
    contact_method: "google_maps",
  });
}
