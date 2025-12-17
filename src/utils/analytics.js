console.log("🔥 analytics.js loaded");

// ALWAYS use production URL — NEVER localhost in build
const API_BASE =
  import.meta?.env?.VITE_BACKEND_URL ||
  "https://tsd-backend-wxzv.onrender.com/api/analytics";

// Create a persistent session ID
if (!localStorage.getItem("session_id")) {
  localStorage.setItem("session_id", crypto.randomUUID());
}

const session_id = localStorage.getItem("session_id");

// ================
// TRACK PAGE VIEW
// ================
export async function trackPageView(page_url = window.location.pathname) {
  try {
    await fetch(`${API_BASE}/view`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        page_url,
        referrer: document.referrer || null,
        device: navigator.userAgent,
        session_id,
      }),
    });

    console.log("📡 Page view sent:", page_url);
  } catch (err) {
    console.error("❌ Error sending page view:", err);
  }
}

// =====================
// TRACK PAGE DURATION
// =====================
export async function trackPageDuration(entryTime, exitTime, page_url = window.location.pathname) {
  const duration = Math.floor((exitTime - entryTime) / 1000);

  try {
    await fetch(`${API_BASE}/duration`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        session_id,
        page_url,
        entry_time: entryTime,
        exit_time: exitTime,
        duration_seconds: duration,
      }),
    });

    console.log("⏱ Duration sent:", page_url, duration + "s");
  } catch (err) {
    console.error("❌ Error sending duration:", err);
  }
}

// =====================
// TRACK CUSTOM EVENT
// =====================
export async function trackEvent(
  event_name,
  event_data = {},
  page_url = window.location.pathname
) {
  try {
    await fetch(`${API_BASE}/event`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_name,
        event_data,
        page_url,
        session_id,
      }),
    });

    console.log("🎯 Event sent:", event_name);
  } catch (err) {
    console.error("❌ Error sending event:", err);
  }
}
