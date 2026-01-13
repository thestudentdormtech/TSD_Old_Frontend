import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { trackPageView, initTimeTracking, startHeartbeat } from "./lib/analyticsTracker";
import RouteTracker from "./lib/RouterTracker";
import supabase from "./supabaseClient";
import { AuthProvider } from "./context/AuthContext";

import "./index.css";
import App from "./App";

(window as any).supabase = supabase;

// Track initial page load and setup timers
trackPageView();
initTimeTracking();
startHeartbeat();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <RouteTracker />
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
