import React from "react";
import { Spinner } from "react-bootstrap";
import { motion } from "framer-motion"; 
import { useAuth } from "../context/AuthContext"; 
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, loading: isLoading } = useAuth(); 
  const navigate = useNavigate();

  // Full screen styles for Loading and Error states ONLY
  const overlayStyle = {
    background: "radial-gradient(circle at center, #0f172a 0%, #000000 100%)", 
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Inter', sans-serif",
    position: "fixed", // Keeps the backdrop locked during auth checks
    inset: 0,
    zIndex: 9999
  };

  const cardStyle = {
    background: "rgba(15, 23, 42, 0.9)",
    backdropFilter: "blur(12px)",
    borderRadius: "24px",
    padding: "3rem",
    boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
    border: "1px solid rgba(251, 191, 36, 0.2)",
    textAlign: "center",
    maxWidth: "450px",
    color: "#f8ead8"
  };

  // 1. LOADING STATE
  if (isLoading) {
    return (
      <div style={overlayStyle}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <Spinner animation="grow" size="sm" style={{ color: "#fbbf24" }} />
          <p style={{ letterSpacing: "2px", textTransform: "uppercase", fontSize: "0.75rem", marginTop: "1.5rem", color: "#fbbf24", opacity: 0.8 }}>
            Verifying Credentials...
          </p>
        </motion.div>
      </div>
    );
  }

  // 2. UNAUTHORIZED STATE
  if (!user) {
    return (
      <div style={overlayStyle}>
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={cardStyle}>
          <h2 style={{ fontFamily: "serif", fontStyle: "italic", marginBottom: "1rem", color: "#fbbf24" }}>
            Invitation Required
          </h2>
          <p style={{ color: "#f8ead8", opacity: 0.8, lineHeight: "1.6", fontWeight: "300" }}>
            This exclusive sanctuary is reserved for registered guests.
          </p>
          <button 
            onClick={() => window.location.reload()} 
            className="btn mt-4 px-5 py-2" 
            style={{ backgroundColor: "#fbbf24", color: "#0f172a", borderRadius: "50px", fontWeight: "bold" }}
          >
            Authenticate Now
          </button>
        </motion.div>
      </div>
    );
  }

  // 3. ADMIN RESTRICTION STATE
  if (requireAdmin && user.role !== "admin") {
    return (
      <div style={overlayStyle}>
        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={cardStyle}>
          <h2 style={{ fontFamily: "serif", marginBottom: "1rem" }}>Restricted Realm</h2>
          <p style={{ color: "#f8ead8", opacity: 0.7 }}>
            This chamber is reserved for Admin providence.
          </p>
          <button onClick={() => navigate('/')} className="btn btn-link text-warning mt-3 text-decoration-none">
            Return to Safety
          </button>
        </motion.div>
      </div>
    );
  }

  /**
   * 4. SUCCESS STATE (The Dashboard)
   * We remove 'fixed' and 'inset' here so the dashboard shows up 
   * exactly where it's supposed to in your App's layout.
   */
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ width: "100%" }}
    >
      {children}
    </motion.div>
  );
};

export default ProtectedRoute;