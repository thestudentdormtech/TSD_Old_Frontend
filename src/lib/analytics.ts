// src/lib/analytics.ts
import supabase from "./../supabaseClient";

/* ---------------------------------------------------------
   GET VISITOR ID (Local fingerprint)
--------------------------------------------------------- */
export async function getVisitorId() {
  let vid = localStorage.getItem("tsd_vid");
  if (vid) return vid;

  const fpSource = [
    navigator.userAgent,
    navigator.language,
    screen.width + "x" + screen.height,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    Math.random().toString(36).substring(2),
  ].join("|");

  const hashBuffer = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(fpSource)
  );

  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hash = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");

  const finalId = hash.substring(0, 16);
  localStorage.setItem("tsd_vid", finalId);

  return finalId;
}

/* ---------------------------------------------------------
   SEND ANALYTICS EVENT (Main function)
--------------------------------------------------------- */
export async function tsdTrack(name: string, data: any = {}) {
  try {
    const backendUrl =
      window.location.hostname === "localhost"
        ? "http://localhost:5001"
        : import.meta.env.VITE_BACKEND_URL ||
        "https://tsd-backend-wxzv.onrender.com";

    const payload = {
      event_name: name,
      event_data: data,
      page_url: window.location.pathname,
      session_id: localStorage.getItem("tsd_session"),
    };

    if (name === "page_view") {
      await fetch(`${backendUrl}/api/analytics/view`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page_url: window.location.pathname,
          session_id: localStorage.getItem("tsd_session"),
          device: /Mobi|Android/i.test(navigator.userAgent)
            ? "mobile"
            : "desktop",
          referrer: document.referrer,
        }),
      });
    } else {
      await fetch(`${backendUrl}/api/analytics/event`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
  } catch (err) {
    console.error("TSD Analytics failed:", err);
  }
}

/* ---------------------------------------------------------
   LISTING EVENTS (ADDED – NO UI IMPACT)
--------------------------------------------------------- */
export function trackListingEvent(
  event_name: string,
  listing: { id: string; provider_id: string },
  extra: Record<string, any> = {}
) {
  if (!listing?.id || !listing?.provider_id) return;

  tsdTrack(event_name, {
    listing_id: listing.id,
    provider_id: listing.provider_id,
    ...extra,
  });
}

/* ---------------------------------------------------------
   INIT ANALYTICS
--------------------------------------------------------- */
export function initAnalytics() {
  if (window.location.pathname.startsWith("/admin")) return;

  tsdTrack("page_view", {});

  document.addEventListener("click", (e) => {
    const target = e.target as HTMLElement | null;
    const el = target?.closest?.("[data-track]");
    if (!el) return;

    let info = {};
    try {
      info = el.getAttribute("data-track-info")
        ? JSON.parse(el.getAttribute("data-track-info")!)
        : {};
    } catch { }

    tsdTrack(el.getAttribute("data-track") || "interaction", info);
  });

  let q25 = false,
    q50 = false,
    q75 = false;

  window.addEventListener("scroll", () => {
    const max = document.body.scrollHeight - window.innerHeight;
    if (max <= 0) return;

    const percent = (window.scrollY / max) * 100;

    if (!q25 && percent > 25) {
      tsdTrack("scroll_25");
      q25 = true;
    }
    if (!q50 && percent > 50) {
      tsdTrack("scroll_50");
      q50 = true;
    }
    if (!q75 && percent > 75) {
      tsdTrack("scroll_75");
      q75 = true;
    }
  });
}