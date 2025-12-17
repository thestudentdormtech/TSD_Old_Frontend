// src/lib/session.ts

/**
 * Generate or retrieve a persistent session ID for analytics.
 * Stored in localStorage as "tsd_session".
 */
export function getSessionId(): string {
  const KEY = "tsd_session";

  // 🔹 Already exists → return it
  let existing = localStorage.getItem(KEY);
  if (existing) return existing;

  // 🔹 Generate new random session ID
  const newId =
    "sess_" +
    Math.random().toString(36).substring(2, 10) +
    Date.now().toString(36);

  // 🔹 Save to browser
  localStorage.setItem(KEY, newId);

  return newId;
}

/**
 * Optionally generate a unique visitor ID:
 * This persists FOREVER unless user clears storage.
 */
export function getVisitorId(): string {
  const KEY = "tsd_visitor";

  let v = localStorage.getItem(KEY);
  if (v) return v;

  const newVisitor =
    "vis_" +
    Math.random().toString(36).substring(2, 10) +
    Date.now().toString(36);

  localStorage.setItem(KEY, newVisitor);
  return newVisitor;
}