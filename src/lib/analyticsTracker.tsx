const FUNCTION_URL =
    "https://kzeqhqiczesvpbtbpxha.supabase.co/functions/v1/ingest-analytics";

const VISITOR_KEY = "tsd_visitor_id";
const SESSION_KEY = "tsd_session_id";
const LAST_SEEN_KEY = "tsd_last_seen";
const PAGE_ENTRY_KEY = "tsd_page_entry_time";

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
        const fullPayload = {
            ...payload,
            visitor_id: getOrCreate(VISITOR_KEY),
            session_id: getSessionId(),
            url: window.location.pathname,
            referrer: document.referrer || null,
            device: getDevice(),
            timestamp: new Date().toISOString(),
        };

        // Update last seen
        localStorage.setItem(LAST_SEEN_KEY, Date.now().toString());

        await fetch(FUNCTION_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "apikey": import.meta.env.VITE_SUPABASE_ANON_KEY,
            },
            body: JSON.stringify(fullPayload),
            keepalive: true // Important for page_exit
        });
    } catch (err) {
        console.error("Analytics error:", err);
    }
}

// ---------- page exit tracker ----------
function sendPageExit() {
    const entryTime = sessionStorage.getItem(PAGE_ENTRY_KEY);
    if (!entryTime) return;

    const duration = Math.round((Date.now() - Number(entryTime)) / 1000);
    if (duration > 0) {
        // Use navigator.sendBeacon for reliable exit tracking
        const payload = {
            event_type: "page_exit",
            time_spent: duration,
            visitor_id: getOrCreate(VISITOR_KEY),
            session_id: getSessionId(),
            url: window.location.pathname,
            device: getDevice(),
            timestamp: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        navigator.sendBeacon(FUNCTION_URL, blob);
    }
}

// ---------- exports ----------

export function initTimeTracking() {
    // Set entry time on load
    sessionStorage.setItem(PAGE_ENTRY_KEY, Date.now().toString());

    // Track exit on visibility change (tab switch/close)
    document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === 'hidden') {
            sendPageExit();
        } else {
            // Reset entry time when becoming visible again
            sessionStorage.setItem(PAGE_ENTRY_KEY, Date.now().toString());
        }
    });

    // Track before unload
    window.addEventListener("beforeunload", () => {
        sendPageExit();
    });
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
