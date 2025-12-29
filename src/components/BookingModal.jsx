import React, { useState, useMemo, useEffect } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import { CreditCard, CheckCircle, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const BookingModal = ({ show, onHide, car, user, onBookingSuccess }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5076';

  // Reset state on open/close
  useEffect(() => {
    if (show) {
      setError('');
      setBooked(false);
      setLoading(false);
    } else {
      setStartDate('');
      setEndDate('');
    }
  }, [show]);

  // Calculate Total Amount
  const totalAmount = useMemo(() => {
    if (!startDate || !endDate || !car) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    // Safety check for invalid dates
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;

    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    // Minimum 1 day booking
    const days = diffDays > 0 ? diffDays : 1; 
    return days * (car.price || car.pricePerDay || 0);
  }, [startDate, endDate, car]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');

    // 1. Auth Guard
    if (!user) return setError("Authentication required to reserve.");

    // 2. Logic Guard: Wallet Check
    if (user.balance < totalAmount) {
      return setError(`Insufficient funds. Your balance: $${user.balance.toLocaleString()}`);
    }

    // 3. Logic Guard: Date Sequence
    if (new Date(endDate) <= new Date(startDate)) {
      return setError("Return date must be after pick-up date.");
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      
      const bookingData = {
        carId: car?._id, 
        startDate,
        endDate,
        totalPrice: totalAmount,
      };

      const res = await axios.post(`${API_URL}/api/bookings`, bookingData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (res.data.success) {
        setBooked(true);
        // Execute the refresh logic in App.js
        if (onBookingSuccess) await onBookingSuccess();

        // Auto-close after success
        setTimeout(() => {
          onHide();
        }, 3000);
      }
    } catch (err) {
      console.error("Booking error:", err);
      setError(err.response?.data?.message || "The reservation system is temporarily offline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered contentClassName="booking-modal-content" backdrop="static">
      <style>{`
        .booking-modal-content {
          background: linear-gradient(160deg, #0f172a 0%, #020617 100%);
          border: 1px solid rgba(251, 191, 36, 0.3);
          border-radius: 28px;
          color: #f8ead8;
          overflow: hidden;
        }
        .booking-input {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white !important;
          border-radius: 14px;
          padding: 12px;
        }
        .booking-input:focus {
          background: rgba(255, 255, 255, 0.08);
          border-color: #fbbf24;
          box-shadow: 0 0 0 0.25rem rgba(251, 191, 36, 0.1);
        }
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
          cursor: pointer;
        }
        .btn-luxury-action:disabled {
          background: #334155 !important;
          opacity: 0.5;
        }
      `}</style>

      <Modal.Header closeButton closeVariant="white" className="border-0 px-4 pt-4">
        <Modal.Title className="fw-bold letter-spacing-2">
          {booked ? "RESERVATION SECURED" : "RESERVE YOUR VOYAGE"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="px-4 pb-4">
        <AnimatePresence mode="wait">
          {booked ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              className="text-center py-5"
            >
              <CheckCircle size={80} className="text-warning mb-3" />
              <h3 className="fw-bold">Success, {user?.firstName}!</h3>
              <p className="opacity-75">Your transaction was processed successfully.</p>
              <div className="mt-4 p-3 rounded-4 bg-white bg-opacity-5">
                <p className="mb-1 small opacity-50">NEW WALLET BALANCE</p>
                <h4 className="text-warning fw-bold">${(user.balance - totalAmount).toLocaleString()}</h4>
              </div>
            </motion.div>
          ) : (
            <Form onSubmit={handleBooking}>
              <div className="d-flex align-items-center gap-3 mb-4 p-3 rounded-4 bg-white bg-opacity-5 border border-white border-opacity-10">
                <img src={car?.image} alt="" style={{ width: '100px', height: '70px', objectFit: 'cover', borderRadius: '12px' }} />
                <div>
                  <h6 className="mb-0 text-warning fw-bold fs-5">{car?.name}</h6>
                  <small className="opacity-50">{car?.brand} • ${car?.price || car?.pricePerDay}/day</small>
                </div>
              </div>

              {error && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="alert alert-danger bg-danger bg-opacity-10 border-danger border-opacity-20 text-danger small d-flex align-items-center gap-2 mb-4">
                  <AlertTriangle size={16} /> {error}
                </motion.div>
              )}

              <Row className="g-3 mb-4">
                <Col md={6}>
                  <Form.Label className="small text-uppercase opacity-50 fw-bold">Pick-up Date</Form.Label>
                  <Form.Control 
                    type="date" 
                    className="booking-input" 
                    required 
                    min={new Date().toISOString().split('T')[0]} 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </Col>
                <Col md={6}>
                  <Form.Label className="small text-uppercase opacity-50 fw-bold">Return Date</Form.Label>
                  <Form.Control 
                    type="date" 
                    className="booking-input" 
                    required 
                    min={startDate || new Date().toISOString().split('T')[0]}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </Col>
              </Row>

              <div className="bg-warning bg-opacity-10 p-3 rounded-4 mb-4 border border-warning border-opacity-20">
                 <div className="d-flex justify-content-between align-items-center">
                    <span className="small fw-bold opacity-75 text-uppercase">Sovereign Wallet:</span>
                    <span className="fw-bold text-white">${user?.balance?.toLocaleString()}</span>
                 </div>
              </div>

              <div className="d-flex justify-content-between align-items-center mt-4 pt-4 border-top border-white border-opacity-10">
                <div>
                  <div className="small opacity-50 fw-bold">TOTAL ESTIMATE</div>
                  <div className="fs-2 fw-bold text-warning">${totalAmount.toLocaleString()}</div>
                </div>
                <Button 
                  type="submit" 
                  disabled={loading || !startDate || !endDate || totalAmount <= 0}
                  className="px-5 py-3 border-0 transition-all shadow-lg"
                  style={{ 
                    background: '#fbbf24', 
                    color: '#000', 
                    fontWeight: '900', 
                    borderRadius: '16px',
                    letterSpacing: '1px'
                  }}
                >
                  {loading ? "PROCESSING..." : "CONFIRM & PAY"}
                </Button>
              </div>
            </Form>
          )}
        </AnimatePresence>
      </Modal.Body>
    </Modal>
  );
};

export default BookingModal;