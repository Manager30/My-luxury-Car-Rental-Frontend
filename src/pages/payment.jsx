import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import { Wallet, CreditCard, CheckCircle, AlertCircle } from "lucide-react";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking, car } = location.state || {};
  
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("idle"); 

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5076";

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get(`${API_URL}/api/auth/profile`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(res.data.user);
      } catch (err) {
        console.error("Auth failed");
      }
    };
    fetchProfile();
  }, []);

  const handleWalletPayment = async () => {
    setLoading(true);
    setStatus("processing");
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`${API_URL}/api/bookings/pay-wallet`, 
        { bookingId: booking._id },
        { headers: { Authorization: `Bearer ${token}` }}
      );

      if (res.data.success) {
        setStatus("success");
        setTimeout(() => navigate("/dashboard"), 3000);
      }
    } catch (err) {
      setStatus("error");
      alert(err.response?.data?.message || "Payment Failed");
    } finally {
      setLoading(false);
    }
  };

  if (!booking || !car) return <div className="text-white mt-5 pt-5 text-center">No active session found.</div>;

  return (
    <div className="container py-5 mt-5" style={{ color: "#f8ead8" }}>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-4 rounded-4" style={{ background: "rgba(15, 23, 42, 0.9)", border: "1px solid #fbbf24" }}>
            
            <h2 className="text-warning mb-4 text-center font-monospace">SOVEREIGN CHECKOUT</h2>

            <div className="p-3 mb-4 rounded-3" style={{ background: "rgba(251, 191, 36, 0.1)", border: "1px dashed #fbbf24" }}>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="small mb-0 text-muted text-uppercase">Digital Account</p>
                  <h5 className="mb-0">{user?.accountNumber || "Generating..."}</h5>
                </div>
                <Wallet className="text-warning" size={30} />
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <span>Available Balance:</span>
                <span className="fw-bold text-success">${user?.balance?.toLocaleString()}</span>
              </div>
            </div>

            <div className="mb-4">
              <h6>Order Summary: {car.name}</h6>
              <div className="d-flex justify-content-between small text-muted">
                <span>Total Rental Days:</span>
                <span>{booking.totalPrice / car.price} Days</span>
              </div>
              <div className="d-flex justify-content-between fw-bold text-white mt-2">
                <span>Amount Due:</span>
                <span>${booking.totalPrice}</span>
              </div>
            </div>

            {status === "processing" ? (
              <div className="text-center py-3">
                <div className="spinner-border text-warning" role="status"></div>
                <p className="mt-2">Authorizing Sovereign Funds...</p>
              </div>
            ) : status === "success" ? (
              <div className="text-center py-3 text-success">
                <CheckCircle size={50} />
                <h4 className="mt-2">Transaction Confirmed!</h4>
              </div>
            ) : (
              <button 
                onClick={handleWalletPayment} 
                disabled={loading || user?.balance < booking.totalPrice}
                className="btn btn-warning w-100 py-3 fw-bold rounded-pill"
              >
                {user?.balance < booking.totalPrice ? "INSUFFICIENT FUNDS" : "PAY FROM WALLET"}
              </button>
            )}

            <button onClick={() => navigate(-1)} className="btn btn-link text-muted w-100 mt-3 text-decoration-none small">
              Cancel Transaction
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
