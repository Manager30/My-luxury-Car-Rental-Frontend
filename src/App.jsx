import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";

import { useAuth } from "./context/AuthContext";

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

import SignUp from "./pages/signup";
import SignIn from "./pages/signin";

const INITIAL_FLEET = [
  {
    _id: "fallback",
    name: "Phantom Serenity",
    price: 1200,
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

  useEffect(() => {
    if (!authLoading) {
      if (user) {
        setShowSignInModal(false);
        setShowSignUpModal(false);
        if (view === "home") {
          setView(user.role === "admin" ? "admin-dashboard" : "user-dashboard");
        }
      } else {
        setView("home");
      }
    }
  }, [user, authLoading, view]);

  const fetchFleet = useCallback(async () => {
    try {
      setCarsLoading(true);
      const fetchFleet = useCallback(async () => {
    try {
      setCarsLoading(true);
      // ADD { withCredentials: true } HERE
      const res = await axios.get(`${API_URL}/api/cars`, { withCredentials: true });
      setCars(res.data);
    } catch {
      setCars(INITIAL_FLEET);
    } finally {
      setCarsLoading(false);
    }
  }, [API_URL]);
      // const res = await axios.get(`${API_URL}/api/cars`);
      setCars(res.data);
    } catch {
      setCars(INITIAL_FLEET);
    } finally {
      setCarsLoading(false);
    }
  }, [API_URL]);

  useEffect(() => { fetchFleet(); }, [fetchFleet]);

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
    } else {
      setView("user-dashboard");
    }
  };

  const handleSignUpSuccess = () => {
    setShowSignUpModal(false);
    setTimeout(() => {
      setShowSignInModal(true);
    }, 500);
  };

  const renderContent = () => {
    if (view === "user-dashboard") {
      return (
        <ProtectedRoute user={user} onRedirect={() => setShowSignInModal(true)}>
          <UserDashboard user={user} onSignOut={logout} onBookCar={handleOpenBooking} />
        </ProtectedRoute>
      );
    }
    if (view === "admin-dashboard") {
      return (
        <ProtectedRoute user={user} requireAdmin onRedirect={() => setShowSignInModal(true)}>
          <AdminDashboard user={user} onSignOut={logout} />
        </ProtectedRoute>
      );
    }
    return (
      <>
        <HeroSection onGetStarted={() => setShowSignUpModal(true)} />
        {/* Pass the loading state here so CarList can show its own inner spinner if needed */}
        <CarList cars={cars} onBookCar={handleOpenBooking} loading={carsLoading} />
        <WhyChooseUs />
      </>
    );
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
          box-shadow: 0 0 30px rgba(251, 191, 36, 0.1);
        }

        /* The second internal ring */
        .luxury-spinner::before {
          content: "";
          position: absolute;
          top: 10px; 
          left: 10px; 
          right: 10px; 
          bottom: 10px;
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
          font-family: 'Playfair Display', serif;
          letter-spacing: 5px;
          color: #fbbf24;
          font-size: 0.8rem;
          text-transform: uppercase;
          font-weight: 700;
          opacity: 0.8;
          animation: luxuryPulse 2s ease-in-out infinite;
        }

        @keyframes luxuryPulse {
          0%, 100% { opacity: 0.3; transform: scale(0.98); }
          50% { opacity: 0.9; transform: scale(1); }
        }
      `}</style>

      <NavbarComponent
        user={user}
        onLogoClick={() => setView("home")}
        onSignInClick={() => setShowSignInModal(true)}
        onSignUpClick={() => setShowSignUpModal(true)}
        onSignOut={logout}
        onBookingsClick={handleNavBookings}
      />

      <main style={{ minHeight: "85vh" }}>
        {/* Full screen loader shows during initial Auth check */}
        <AnimatePresence>
          {authLoading && (
            <motion.div 
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="luxury-loader-container"
            >
              <div className="luxury-spinner"></div>
              <div className="loading-text">Authenticating Excellence</div>
            </motion.div>
          )}
        </AnimatePresence>

        {!authLoading && renderContent()}
      </main>

      <Footer />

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