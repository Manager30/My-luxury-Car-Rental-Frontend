import React from "react";
import { Spinner } from "react-bootstrap";
import { motion } from "framer-motion"; 
import { useAuth } from "../context/AuthContext"; 
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, loading: isLoading } = useAuth(); 
  const navigate = useNavigate();

  const wrapperStyle = {
    background: "radial-gradient(circle at center, #0f172a 0%, #000000 100%)", 
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Inter', sans-serif",
    position: "fixed",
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

  if (isLoading) {
    return (
      <div style={wrapperStyle}>
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <Spinner animation="grow" size="sm" style={{ color: "#fbbf24" }} />
          <p style={{ letterSpacing: "2px", textTransform: "uppercase", fontSize: "0.75rem", marginTop: "1.5rem", color: "#fbbf24", opacity: 0.8 }}>
            Unveiling the path...
          </p>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={wrapperStyle}>
        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }}
          style={cardStyle}
        >
          <h2 style={{ fontFamily: "serif", fontStyle: "italic", marginBottom: "1rem", color: "#fbbf24" }}>
            Invitation Required
          </h2>
          <p style={{ color: "#f8ead8", opacity: 0.8, lineHeight: "1.6", fontWeight: "300" }}>
            To witness what lies beyond, please identify yourself through our secure portal.
          </p>
          <button 
            onClick={() => window.location.reload()} // Triggers the sign-in modal logic in App.jsx
            className="btn mt-4 px-5 py-2" 
            style={{ 
              backgroundColor: "#fbbf24", 
              color: "#0f172a", 
              borderRadius: "50px", 
              fontSize: "0.9rem",
              fontWeight: "bold",
              transition: "transform 0.2s"
            }}
          >
            Enter the Sanctuary
          </button>
        </motion.div>
      </div>
    );
  }

  if (requireAdmin && user.role !== "admin") {
    return (
      <div style={wrapperStyle}>
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          style={cardStyle}
        >
          <div style={{ fontSize: "2rem", marginBottom: "1rem", color: "#fbbf24" }}>✧</div>
          <h2 style={{ fontFamily: "serif", marginBottom: "1rem" }}>Restricted Realm</h2>
          <p style={{ color: "#f8ead8", opacity: 0.7 }}>
            This chamber is reserved for those with higher providence (Admin Access Required). 
          </p>
          <div className="mt-4 pt-3 border-top border-secondary">
            <button 
              onClick={() => navigate('/')}
              className="btn btn-link text-warning text-decoration-none"
            >
              Return to Safety
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {children}
    </motion.div>
  );
};

export default ProtectedRoute;