import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import PublicRoute from "@/components/PublicRoute";
import PublicLayout from "@/layouts/PublicLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import ScrollToTop from "@/components/ScrollToTop";

// Public Pages
import Home from "@/pages/public/Home";
import Contact from "@/pages/public/Contact";
import Login from "@/pages/auth/Login";

// Dashboard Pages
import Dashboard from "@/pages/dashboard/Dashboard";
import Analytics from "@/pages/dashboard/Analytics";
import Users from "@/pages/dashboard/Users";
import Settings from "@/pages/dashboard/Settings";
import LeadManagement from "@/pages/dashboard/LeadManagement";
import LeadDetail from "@/pages/dashboard/LeadManagement/LeadDetail";
import DemoSubmissions from "@/pages/dashboard/DemoSubmissions";
import Appointments from "@/pages/dashboard/Appointments";
import FileManagement from "@/pages/dashboard/FileManagement";

// Utility Pages
import Unauthorized from "@/pages/Unauthorized";
import NotFound from "@/pages/NotFound";
import About from "./pages/public/about/About.jsx";
import MusicMain from "./pages/public/music/Music.jsx";
import OmgTeam from "./pages/public/omgteam/OmgTeam.jsx";
import OmgMentor from "./pages/public/omgmentor/OmgMentor.jsx";
import OmgLabels from "./pages/public/OmgLabels.jsx";
import DistributeMusic from "./pages/public/distributeMusic.jsx";
import MarketingPromotions from "./pages/public/Marketing&Promotions.jsx";
import RoyalAdvances from "./pages/public/RoyalAdvances.jsx";
import React, { useRef, useEffect } from "react";

function App() {
  const audioRef = useRef(null);
  const mouseTimeout = useRef();
  const hasStarted = useRef(false);

  useEffect(() => {
    const handleMouseMove = () => {
      if (audioRef.current) {
        // Set volume to 10% for soft ambient sound
        audioRef.current.volume = 0.1;

        if (!hasStarted.current) {
          audioRef.current.currentTime = 0;
          audioRef.current.play();
          hasStarted.current = true;
        } else if (audioRef.current.paused) {
          audioRef.current.play();
        }
        clearTimeout(mouseTimeout.current);
        mouseTimeout.current = setTimeout(() => {
          if (audioRef.current) audioRef.current.pause();
        }, 300);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(mouseTimeout.current);
    };
  }, []);

  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <audio
          ref={audioRef}
          src="https://www.bensound.com/bensound-music/bensound-romantic.mp3"
          preload="auto"
          style={{ display: "none" }}
          volume="0.1"
        />
        <Routes>
          {/* Public Routes */}
          <Route
            path="/"
            element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            }
          />
          <Route
            path="/about"
            element={
              <PublicLayout>
                <About />
              </PublicLayout>
            }
          />
          <Route
            path="/music-production"
            element={
              <PublicLayout>
                <MusicMain />
              </PublicLayout>
            }
          />
          <Route
            path="/team"
            element={
              <PublicLayout>
                <OmgTeam />
              </PublicLayout>
            }
          />
          <Route
            path="/mentors"
            element={
              <PublicLayout>
                <OmgMentor />
              </PublicLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <PublicLayout>
                <Contact />
              </PublicLayout>
            }
          />
          <Route
            path="/marketing-promotions"
            element={
              <PublicLayout>
                <MarketingPromotions />
              </PublicLayout>
            }
          />
          <Route
            path="/omg-labels"
            element={
              <PublicLayout>
                <OmgLabels />
              </PublicLayout>
            }
          />
          <Route
            path="/distribute-music"
            element={
              <PublicLayout>
                <DistributeMusic />
              </PublicLayout>
            }
          />
          <Route
            path="/royal-advances"
            element={
              <PublicLayout>
                <RoyalAdvances />
              </PublicLayout>
            }
          />

          {/* Auth Routes */}
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />

          {/* Dashboard Routes */}
          <Route
            path="/dashboard"
            element={
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/analytics"
            element={
              <DashboardLayout>
                <Analytics />
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/users"
            element={
              <DashboardLayout>
                <Users />
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/LeadManagement"
            element={
              <DashboardLayout>
                <LeadManagement />
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/LeadManagement/:leadId"
            element={
              <DashboardLayout>
                <LeadDetail />
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/DemoSubmissions"
            element={
              <DashboardLayout>
                <DemoSubmissions />
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/Appointments"
            element={
              <DashboardLayout>
                <Appointments />
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/FileManagement"
            element={
              <DashboardLayout>
                <FileManagement />
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/reports"
            element={
              <DashboardLayout>
                <div className="text-center py-12">
                  <h1 className="text-3xl font-bold text-primary-500/70 mb-4">
                    Reports
                  </h1>
                  <p className="text-white/70">
                    Reports functionality coming soon...
                  </p>
                </div>
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/admin"
            element={
              <DashboardLayout>
                <div className="text-center py-12">
                  <h1 className="text-3xl font-bold text-primary-500/70 mb-4">
                    Admin Panel
                  </h1>
                  <p className="text-white/70">
                    Admin panel functionality coming soon...
                  </p>
                </div>
              </DashboardLayout>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <DashboardLayout>
                <Settings />
              </DashboardLayout>
            }
          />

          {/* Utility Routes */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
