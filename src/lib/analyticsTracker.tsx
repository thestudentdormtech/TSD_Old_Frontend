const FUNCTION_URL =
    "https://kzeqhqiczesvpbtbpxha.supabase.co/functions/v1/ingest-analytics";


const VISITOR_KEY = "tsd_visitor_id";
const SESSION_KEY = "tsd_session_id";
const LAST_SEEN_KEY = "tsd_last_seen";

// ---------- helpers ----------

function uuid() {
    return crypto.randomUUID();
}

function getOrCreate(key: string) {
    const existing = localStorage.getItem(key);
    if (existing) return existing;

    const id = uuid();
    localStorage.setItem(key, id);
    return id;
}

function getDevice() {
    const w = window.innerWidth;
    if (w < 768) return "mobile";
    if (w < 1024) return "tablet";
    return "desktop";
}

function getSessionId() {
    const now = Date.now();
    const lastSeen = Number(localStorage.getItem(LAST_SEEN_KEY) || 0);

    // New session if inactive for 30 minutes
    if (!lastSeen || now - lastSeen > 30 * 60 * 1000) {
        const newSession = uuid();
        localStorage.setItem(SESSION_KEY, newSession);
        return newSession;
    }

    return getOrCreate(SESSION_KEY);
}

// ---------- core sender ----------

async function sendEvent(payload: any) {
    try {
        await fetch(FUNCTION_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": import.meta.env.VITE_SUPABASE_ANON_KEY,
            },
            body: JSON.stringify(payload),
        });
    } catch (err) {
        console.error("Analytics error:", err);
    }
}

// ---------- public API ----------

export function trackEvent(
    eventType: string,
    props: Record<string, any> = {}
) {
    const visitor_id = getOrCreate(VISITOR_KEY);
    const session_id = getSessionId();

    localStorage.setItem(LAST_SEEN_KEY, Date.now().toString());

    sendEvent({
        visitor_id,
        session_id,
        event_type: eventType,
        page_url: window.location.pathname,
        referrer: document.referrer || null,
        device: getDevice(),
        props,
    });
}

// --- HEARTBEAT (keeps users "active") ---
let heartbeatStarted = false;

export function startHeartbeat() {
    if (heartbeatStarted) return;
    heartbeatStarted = true;

    setInterval(() => {
        trackEvent('heartbeat');
    }, 60_000); // every 60 seconds
}


export function trackPageView() {
    trackEvent("page_view");
}
