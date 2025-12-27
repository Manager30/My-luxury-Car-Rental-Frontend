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

import SignUp from "./pages/signup";
import SignIn from "./pages/signin";

const INITIAL_FLEET = [
  {
    _id: "fallback",
    name: "Phantom Serenity",
    price: 1200,
    category: "Luxury",
    image:
      "https://images.unsplash.com/photo-1631214524020-5e18410f5e2a?auto=format&fit=crop&q=80",
    description: "The pinnacle of silent luxury."
  }
];

function App() {
  const { user, logout, loading: authLoading } = useAuth();

  const [cars, setCars] = useState([]);
  const [carsLoading, setCarsLoading] = useState(true);
  const [view, setView] = useState("home");
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5076";

 
  const fetchFleet = useCallback(async () => {
    try {
      setCarsLoading(true);
      const res = await axios.get(`${API_URL}/api/cars`);
      setCars(res.data);
    } catch {
      console.warn("Sovereign Offline: Local Fleet Engaged.");
      setCars(INITIAL_FLEET);
    } finally {
      setCarsLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchFleet();
  }, [fetchFleet]);

  useEffect(() => {
    if (!authLoading && user) {
      setShowSignUpModal(false);
      setShowSignInModal(false);
      setView(user.role === "admin" ? "admin-dashboard" : "user-dashboard");
    }
  }, [authLoading, user]);

 
  const isLoading = authLoading || carsLoading;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "#f8ead8",
        overflowX: "hidden"
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&display=swap');

        .showroom-loader {
          position: fixed;
          inset: 0;
          background: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 99999;
        }

        .spinner-container {
          position: relative;
          width: 120px;
          height: 120px;
        }

        .spinner-outer {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 2px solid rgba(251,191,36,0.15);
          border-top-color: #fbbf24;
          animation: spin 2s linear infinite;
        }

        .spinner-inner {
          position: absolute;
          inset: 18%;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.1);
          border-bottom-color: white;
          animation: spin-reverse 1.4s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @keyframes spin-reverse {
          to { transform: rotate(-360deg); }
        }

        .loader-brand {
          font-family: 'Cinzel Decorative', serif;
          letter-spacing: 10px;
          color: #fbbf24;
          margin-top: 36px;
        }
      `}</style>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            className="showroom-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center">
              <div className="spinner-container mx-auto">
                <div className="spinner-outer" />
                <div className="spinner-inner" />
              </div>
              <h2 className="loader-brand mt-4">DRIVELUXE</h2>
              <p className="text-muted mt-2">Authenticating access…</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <NavbarComponent
              user={user}
              onLogoClick={() => setView("home")}
              onSignInClick={() => {
                setShowSignInModal(true);
                setShowSignUpModal(false);
              }}
              onSignUpClick={() => {
                setShowSignUpModal(true);
                setShowSignInModal(false);
              }}
              onGetStarted={() => setView("reserve")}
              onAdminClick={() => setView("admin-dashboard")}
              onBookingsClick={() => setView("user-dashboard")}
              onSignOut={() => {
                logout();
                setView("home");
              }}
            />

            <main style={{ minHeight: "85vh" }}>
              {view === "home" && (
                <>
                  <HeroSection onGetStarted={() => setShowSignUpModal(true)} />
                  <CarList
                    cars={cars}
                    onBookCar={(car) => {
                      if (!user) {
                        setShowSignInModal(true);
                        return;
                      }
                      setSelectedCar(car);
                      setShowBookingModal(true);
                    }}
                  />
                  <WhyChooseUs />
                </>
              )}

              {view === "user-dashboard" && (
                <ProtectedRoute onRedirect={() => setShowSignInModal(true)}>
                  <UserDashboard user={user} onSignOut={logout} />
                </ProtectedRoute>
              )}

              {view === "admin-dashboard" && (
                <ProtectedRoute requireAdmin onRedirect={() => setShowSignInModal(true)}>
                  <AdminDashboard user={user} onSignOut={logout} />
                </ProtectedRoute>
              )}
            </main>

            <Footer />

            <BookingModal
              show={showBookingModal}
              onHide={() => setShowBookingModal(false)}
              car={selectedCar}
              user={user}
            />

            {showSignUpModal && <SignUp onClose={() => setShowSignUpModal(false)} />}
            {showSignInModal && <SignIn onClose={() => setShowSignInModal(false)} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
