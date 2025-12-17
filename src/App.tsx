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
import Register from "./api/Register";

/* =======================
   ADMIN UI
======================= */
import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import AdminLayout from "./admin/AdminLayout";
/* import FormsProviders from "./admin/FormsProviders";
import FormsCareers from "./admin/FormsCareers";
import Questions from "./admin/Questions";
import Logs from "./admin/Logs";
import Guard from "./admin/Guard"; */


/* =======================
   PARTNER ADMIN
======================= */
/* import PartnersHome from "./admin/partners/PartnersHome";
import CreatePartner from "./admin/partners/CreatePartnerPage";
import ManagePartners from "./admin/partners/ManagePartners";
import EditPartner from "./admin/partners/EditPartner";
import ManagePartnerTypes from "./admin/partners/ManagePartnerTypes";
import ViewPartner from "./admin/partners/ViewPartner";
 */
/* =======================
   GENERAL WEBSITE
======================= */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTopn";

/* =======================
   FINANCE MOCK PAGES
======================= */
/* import FinanceMasterSetup from "./admin/finance/FinanceMasterSetup";
import SubscriptionPlansPage from "./admin/finance/SubscriptionPlansPage";
import AddonServicesPage from "./admin/finance/AddonServicesPage";
import PricingBundlesPage from "./admin/finance/PricingBundlesPage";
import JobPostingPricingPage from "./admin/finance/JobPostingPricingPage";
import TermsPage from "./admin/finance/TermsPage";
 */
/* =======================
   PROVIDER MOCK PAGES
======================= */
/* import ProviderHome from "./Provider/ProviderHome";
import CreateListingPage from "./Provider/CreateListingPage";
import ManageListings from "./Provider/ManageListings";
import EditListingPage from "./Provider/EditListingPage";
import ProviderGuard from "./Provider/ProviderGuard";
import ProviderLayout from "./Provider/ProviderLayout";
import ProviderDashboard from "./Provider/ProviderDashboard";
import ProviderAnalyticsDashboard from "./Provider/ProviderAnalyticsDashboard";
 */

/* =======================
   SALES MOCK PAGES
/* ======================= */
/* import SalesHome from "./admin/sales/SalesHome";
import CreateSalesOrderPage from "./admin/sales/CreateSalesOrderPage";
import SalesOrdersPage from "./admin/sales/SalesOrdersPage";
import EditSalesOrderPage from "./admin/sales/EditSalesOrderPage";
import ViewSalesOrderPage from "./admin/sales/ViewSalesOrderPage";
 */ 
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
// import Accommodation1 from "./pages/students/Accomodation1";
import BlogIndex from "./pages/Blog/Index";
import InternshipReady from "./pages/Blog/InternshipReady";
import GreatCV from "./pages/Blog/GreatCV";
import Visa from "./pages/students/Visa";
import Transport from "./pages/students/Transport";
import Careers from "./pages/students/Career";
import CareerPage from "./pages/students/CareerPage";
import CareersInterestForm from "./pages/students/CareersInterestForm";
import Discounts from "./pages/students/Discounts";
// import Discounts_New from "./pages/students/Discounts_New";
import EventsPage from "./pages/students/Events";
import Emergency from "./pages/students/Emergency";
import Attractions from "./pages/students/UAEAttractions";
import Academics from "./pages/students/Academics";
import ProviderInterestForm from "./pages/ProvidersInterestForm";
import FunZone from "./pages/FunZone";
/* import Careers_New from "./pages/students/Career_New";
import AccommodationsPage from "./accommodation/AccommodationsPage";
import AccommodationDetailPage from "./accommodation/AccommodationDetailPage"; */
import { BrowserRouter } from "react-router-dom";

/* =======================
   TRACKING
======================= */
import { Toaster } from "react-hot-toast";
import { Analytics as VercelAnalytics } from "@vercel/analytics/react";
import { tsdTrack } from "./lib/analytics";
import { getSessionId, getVisitorId } from "./lib/session"; 
import Analytics from "./admin/Analytics";

function TrackRouteChanges() {
  const location = useLocation();

  useEffect(() => {
    // Skip generic page_view for listing details as we track listing_view there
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

  // =========================
  // LIVE USERS — PUBLIC SITE
  // =========================
  useEffect(() => {
    // Do NOT count admin pages as users
    if (location.pathname.startsWith("/admin")) return;

    const wsUrl =
      window.location.hostname === "localhost"
        ? "ws://localhost:5001"
        : "wss://tsd-backend-wxzv.onrender.com";

    const ws = new WebSocket(wsUrl);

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
          <Route path="/students/CareersInterestForm" element={<CareersInterestForm />} />
          <Route path="/students/events" element={<EventsPage />} />
          <Route path="/students/emergency" element={<Emergency />} />
          <Route path="/students/attractions" element={<Attractions />} />
         
          <Route path="/providers" element={<Providers />} />
          <Route path="/pages/ProviderInterestForm" element={<ProviderInterestForm />} />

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

          {/* ADMIN LOGIN */}
          <Route path="/admin/login" element={<AdminLogin />} />
           <Route path="dashboard" element={<Dashboard />} />
            <Route path="analytics" element={<Analytics />} />
            {/* <Route index element={<Navigate to="/admin/dashboard" replace />} /> */}
                 
        </Routes>

        <Toaster position="top-center" />
      </main>

      {!hideNav && <Footer />}
      <VercelAnalytics />
    </div>
  );
}
