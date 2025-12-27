import React, { useState } from 'react';
import { Modal, Button, Form, Row, Col } from 'react-bootstrap';
import { Calendar, CreditCard, Clock, CheckCircle } from 'lucide-react';
import axios from 'axios';

const BookingModal = ({ show, onHide, car, user }) => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [booked, setBooked] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5076';

  const calculateTotal = () => {
    if (!startDate || !endDate || !car) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
    return diffDays * car.price;
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please sign in to reserve.");
    
    setLoading(true);
    try {
      const bookingData = {
        userId: user._id,
        carId: car._id,
        carName: car.name,
        startDate,
        endDate,
        totalPrice: calculateTotal(),
        status: 'pending'
      };

      const res = await axios.post(`${API_URL}/api/bookings`, bookingData);
      
      if (res.data.success) {
        setBooked(true);
        setTimeout(() => {
          setBooked(false);
          onHide();
        }, 2500);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Reservation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered contentClassName="booking-modal-content">
      <style>{`
        .booking-modal-content {
          background: linear-gradient(160deg, #0f172a 0%, #020617 100%);
          border: 1px solid rgba(251, 191, 36, 0.3);
          border-radius: 24px;
          color: #f8ead8;
        }
        .booking-input {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: white !important;
          border-radius: 12px;
          padding: 12px;
        }
        .booking-input:focus {
          background: rgba(255, 255, 255, 0.08);
          border-color: #fbbf24;
          box-shadow: none;
        }
        .price-badge {
          background: rgba(251, 191, 36, 0.1);
          border: 1px solid #fbbf24;
          color: #fbbf24;
          padding: 10px 20px;
          border-radius: 12px;
          font-weight: 700;
        }
      `}</style>

      <Modal.Header closeButton closeVariant="white" className="border-0 pb-0">
        <Modal.Title className="fw-bold tracking-tight">
          {booked ? "RESERVATION SECURED" : "RESERVE YOUR VOYAGE"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="pt-4">
        {booked ? (
          <div className="text-center py-5">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
              <CheckCircle size={80} className="text-warning mb-3" />
            </motion.div>
            <h4>Confirmed, {user?.fullName?.split(' ')[0]}!</h4>
            <p className="opacity-75">Your {car?.name} is being prepared.</p>
          </div>
        ) : (
          <Form onSubmit={handleBooking}>
            <div className="d-flex align-items-center gap-3 mb-4 p-3 rounded-4 bg-white bg-opacity-5">
              <img src={car?.image} alt="" style={{ width: '80px', height: '60px', objectFit: 'cover', borderRadius: '8px' }} />
              <div>
                <h6 className="mb-0 text-warning">{car?.name}</h6>
                <small className="opacity-50">{car?.category} Selection</small>
              </div>
            </div>

            <Row className="g-3 mb-4">
              <Col md={6}>
                <Form.Label className="small text-uppercase opacity-50 fw-bold">Pick-up Date</Form.Label>
                <Form.Control 
                  type="date" 
                  className="booking-input" 
                  required 
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </Col>
              <Col md={6}>
                <Form.Label className="small text-uppercase opacity-50 fw-bold">Return Date</Form.Label>
                <Form.Control 
                  type="date" 
                  className="booking-input" 
                  required 
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </Col>
            </Row>

            <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top border-white border-opacity-10">
              <div>
                <div className="small opacity-50">ESTIMATED TOTAL</div>
                <div className="fs-4 fw-bold text-warning">${calculateTotal()}</div>
              </div>
              <Button 
                type="submit" 
                disabled={loading || !startDate || !endDate}
                className="btn-luxury-action px-5 py-3 border-0"
                style={{ background: '#fbbf24', color: '#000', fontWeight: '800', borderRadius: '12px' }}
              >
                {loading ? "PROCESSING..." : "CONFIRM BOOKING"}
              </Button>
            </div>
          </Form>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default BookingModal;