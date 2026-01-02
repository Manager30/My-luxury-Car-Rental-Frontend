import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

import { useAuth } from "./context/AuthContext";

// Components
import NavbarComponent from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import CarList from "./components/CarList";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminBookingModal from "./components/AdminBookingsModal";

// New Content Components
import Experience from "./components/Experience";
import Support from "./components/Support";

// Pages
import SignUp from "./pages/signup";
import SignIn from "./pages/signin";

const INITIAL_FLEET = [
  {
    _id: "fallback",
    name: "Phantom Serenity",
    price: 1500,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1631214524020-5e18410f5e2a?auto=format&fit=crop&q=80",
    description: "The pinnacle of silent luxury.",
  },
];

function App() {
  const { user, logout, loading: authLoading, fetchUser } = useAuth();
  const [view, setView] = useState("home");
  const [cars, setCars] = useState([]);
  const [carsLoading, setCarsLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showAdminBookingModal, setShowAdminBookingModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5076";

  // LOGIC FIX: Refined Navigation & Auth Auto-Redirect
  useEffect(() => {
    if (!authLoading && user) {
      // Close any open auth modals upon successful login
      setShowSignInModal(false);
      setShowSignUpModal(false);

      // Auto-redirect to dashboard ONLY if the user is on the landing page
      // This prevents the app from pulling the user away from 'Experience' or 'Support' if they refresh
      if (view === "home") {
        setView(user.role === "admin" ? "admin-dashboard" : "user-dashboard");
      }
    }
  }, [user, authLoading]); // 'view' removed from dependency to prevent infinite loops

  // Unified Fetch Fleet Logic
  const fetchFleet = useCallback(async () => {
    try {
      setCarsLoading(true);
      const res = await axios.get(`${API_URL}/api/cars`, { withCredentials: true });
      if (res.data && res.data.length > 0) {
        setCars(res.data);
      } else {
        setCars(INITIAL_FLEET);
      }
    } catch (err) {
      console.error("Fleet fetch error:", err);
      setCars(INITIAL_FLEET);
    } finally {
      setCarsLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchFleet();
  }, [fetchFleet]);

  // Event Handlers
  const handleOpenBooking = (car) => {
    if (!user) {
      setShowSignInModal(true);
      return;
    }
    setSelectedCar(car);
    setShowBookingModal(true);
  };

  const handleNavBookings = () => {
    if (user?.role === "admin") {
      setShowAdminBookingModal(true);
    } else if (user) {
      setView("user-dashboard");
    } else {
      setShowSignInModal(true);
    }
  };

  const handleSignUpSuccess = () => {
    setShowSignUpModal(false);
    setTimeout(() => {
      setShowSignInModal(true);
    }, 500);
  };

  // Main Content Router Logic
  const renderContent = () => {
    switch (view) {
      case "experience":
        return <Experience />;
      case "support":
        return <Support />;
      case "user-dashboard":
        return (
          <ProtectedRoute user={user} onRedirect={() => setShowSignInModal(true)}>
            <UserDashboard user={user} onSignOut={logout} onBookCar={handleOpenBooking} />
          </ProtectedRoute>
        );
      case "admin-dashboard":
        return (
          <ProtectedRoute user={user} requireAdmin onRedirect={() => setShowSignInModal(true)}>
            <AdminDashboard user={user} onSignOut={logout} />
          </ProtectedRoute>
        );
      case "home":
      default:
        return (
          <>
            <HeroSection onGetStarted={() => setShowSignUpModal(true)} />
            <CarList cars={cars} onBookCar={handleOpenBooking} loading={carsLoading} />
            <WhyChooseUs />
          </>
        );
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "#f8ead8", overflowX: "hidden" }}>
      <style>{`
        /* ENCHANTING DUAL-RING SPINNER */
        .luxury-loader-container {
          height: 100vh;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          background: #020617;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 9999;
        }

        .luxury-spinner {
          width: 80px;
          height: 80px;
          border: 2px solid rgba(251, 191, 36, 0.1);
          border-top: 2px solid #fbbf24;
          border-radius: 50%;
          animation: spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
          position: relative;
        }

        .luxury-spinner::before {
          content: "";
          position: absolute;
          top: 10px; left: 10px; right: 10px; bottom: 10px;
          border: 1px solid rgba(251, 191, 36, 0.1);
          border-top: 1px solid #d97706;
          border-radius: 50%;
          animation: spin 2s linear infinite reverse;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .loading-text {
          margin-top: 25px;
          font-family: 'Garamond', serif;
          letter-spacing: 6px;
          color: #fbbf24;
          font-size: 0.75rem;
          text-transform: uppercase;
          animation: luxuryPulse 2s ease-in-out infinite;
        }

        @keyframes luxuryPulse {
          0%, 100% { opacity: 0.4; transform: scale(0.95); }
          50% { opacity: 1; transform: scale(1); }
        }
      `}</style>

      {/* Navbar UI - Logic ensured to handle view changes */}
      <NavbarComponent
        user={user}
        onLogoClick={() => setView("home")}
        onExperienceClick={() => setView("experience")}
        onSupportClick={() => setView("support")}
        onSignInClick={() => setShowSignInModal(true)}
        onSignUpClick={() => setShowSignUpModal(true)}
        onSignOut={() => {
          logout();
          setView("home");
        }}
        onBookingsClick={handleNavBookings}
      />

      <main style={{ minHeight: "85vh" }}>
        <AnimatePresence mode="wait">
          {authLoading ? (
            <motion.div 
              key="loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="luxury-loader-container"
            >
              <div className="luxury-spinner"></div>
              <div className="loading-text">Authenticating Excellence</div>
            </motion.div>
          ) : (
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              {renderContent()}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      {/* Auth Modals - Logic tied to AnimatePresence for smooth transitions */}
      <AnimatePresence>
        {showSignUpModal && (
          <SignUp 
            onClose={() => setShowSignUpModal(false)} 
            onSwitchToSignIn={handleSignUpSuccess} 
          />
        )}
        {showSignInModal && (
          <SignIn 
            onClose={() => setShowSignInModal(false)} 
          />
        )}
      </AnimatePresence>

      {/* Booking Logic */}
      {selectedCar && (
        <BookingModal
          show={showBookingModal}
          onHide={() => setShowBookingModal(false)}
          car={selectedCar}
          user={user}
          onBookingSuccess={async () => {
            await fetchUser();
            setView("user-dashboard");
            setShowBookingModal(false);
          }}
        />
      )}

      <AdminBookingModal 
        show={showAdminBookingModal} 
        onHide={() => setShowAdminBookingModal(false)} 
      />
    </div>
  );
}

export default App;