import {
  Navigate,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";

/* =======================
   AUTH (FRONTEND)
======================= */
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

/* =======================
   ADMIN UI
======================= */
import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import AdminLayout from "./admin/AdminLayout";
import Analytics from "./admin/Analytics";

/* =======================
   GENERAL WEBSITE
======================= */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTopn";

/* =======================
   PROVIDER
======================= */
import ProviderDashboard from "./provider/ProviderDashboard";
import ProviderRoute from "./components/ProviderRoute";
import ProviderLayout from "./provider/ProviderLayout";
import ProviderAnalyticsDashboard from "./provider/ProviderAnalyticsDashboard";
import ProviderListings from "./provider/ProviderListings";

/* =======================
   STUDENT / PUBLIC PAGES
======================= */
import Home from "./pages/Home";
import About from "./pages/About";
import Students from "./pages/Students";
import Providers from "./pages/Providers";
import Blog from "./pages/Blog";
import BlogCvGuide from "./pages/BlogCvGuide";
import BlogInterviewTips from "./pages/BlogInterviewTips";
import Contact from "./pages/Contact";
import Accommodation from "./pages/students/Accommodation";
import BlogIndex from "./pages/Blog/Index";
import InternshipReady from "./pages/Blog/InternshipReady";
import GreatCV from "./pages/Blog/GreatCV";
import Visa from "./pages/students/Visa";
import Transport from "./pages/students/Transport";
import Careers from "./pages/students/Career";
import CareerPage from "./pages/students/CareerPage";
import CareersInterestForm from "./pages/students/CareersInterestForm";
import Discounts from "./pages/students/Discounts";
import EventsPage from "./pages/students/Events";
import Emergency from "./pages/students/Emergency";
import Attractions from "./pages/students/UAEAttractions";
import Academics from "./pages/students/Academics";
import ProviderInterestForm from "./pages/ProvidersInterestForm";
import FunZone from "./pages/FunZone";

/* =======================
   TRACKING
======================= */
import { Toaster } from "react-hot-toast";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import { tsdTrack } from "./lib/analytics";
import { getSessionId, getVisitorId } from "./lib/session";

function TrackRouteChanges() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.startsWith("/accommodations/")) return;
    tsdTrack("page_view", { path: location.pathname + location.search });
  }, [location]);

  return null;
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    getSessionId();
    getVisitorId();
  }, []);

  useEffect(() => {
    if (location.pathname.startsWith("/admin")) return;

    const ws = new WebSocket("wss://tsd-backend-wxzv.onrender.com");

    ws.onopen = () => {
      console.log("🌍 Public user connected");
      ws.send("user");
    };

    ws.onerror = (err) => {
      console.log("WS error:", err);
    };

    return () => {
      ws.close();
    };
  }, [location.pathname]);

  const hideNav =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/provider");

  return (
    <div className="flex flex-col min-h-screen">
      {!hideNav && <Navbar />}
      <ScrollToTop />
      <TrackRouteChanges />

      <main className="flex-grow">
        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/students" element={<Students />} />
          <Route path="/students/accommodation" element={<Accommodation />} />
          <Route path="/students/academics" element={<Academics />} />
          <Route path="/students/visa" element={<Visa />} />
          <Route path="/students/transport" element={<Transport />} />
          <Route path="/students/discounts" element={<Discounts />} />
          <Route path="/students/careers" element={<Careers />} />
          <Route path="/students/CareerPage" element={<CareerPage />} />
          <Route
            path="/students/CareersInterestForm"
            element={<CareersInterestForm />}
          />
          <Route path="/students/events" element={<EventsPage />} />
          <Route path="/students/emergency" element={<Emergency />} />
          <Route path="/students/attractions" element={<Attractions />} />
          <Route path="/providers" element={<Providers />} />
          <Route
            path="/pages/ProviderInterestForm"
            element={<ProviderInterestForm />}
          />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/cv-guide" element={<BlogCvGuide />} />
          <Route path="/blog/interview-tips" element={<BlogInterviewTips />} />
          <Route path="/blog/index" element={<BlogIndex />} />
          <Route path="/blog/internship-ready" element={<InternshipReady />} />
          <Route path="/blog/great-cv" element={<GreatCV />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/pages/FunZone" element={<FunZone />} />

          {/* AUTH */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ADMIN */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>

          {/* PROVIDER (PROTECTED) */}

{/* PROVIDER (PROTECTED) */}
<Route
  path="/provider"
  element={
    <ProviderRoute>
      <ProviderLayout />
    </ProviderRoute>
  }
>
  <Route path="dashboard" element={<ProviderDashboard />} />
  <Route path="analytics" element={<ProviderAnalyticsDashboard />} />
  <Route path="listings" element={<ProviderListings />} />
</Route>



          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Toaster position="top-center" />
      </main>

      {!hideNav && <Footer />}
      <VercelAnalytics />
    </div>
  );
}
