import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { 
  User, Car, Calendar, LogOut, ChevronRight, Wallet, 
  ShieldCheck, Gem, Zap, Filter, ArrowUpRight
} from 'lucide-react';
import { Badge, Row, Col, Container } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';

const UserDashboard = ({ user, onSignOut, onBookCar }) => {
  const [activeTab, setActiveTab] = useState('fleet'); // Defaulting to fleet for "Enchanting" entrance
  const [myBookings, setMyBookings] = useState([]);
  const [fleet, setFleet] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5076";

  const fetchUserData = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;
      const [bookRes, fleetRes] = await Promise.all([
        axios.get(`${API_URL}/api/bookings/my-bookings`, { 
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${API_URL}/api/cars`)
      ]);
      setMyBookings(bookRes.data);
      setFleet(fleetRes.data);
    } catch (err) { console.error("Dashboard Sync Error", err); }
  }, [API_URL]);

  useEffect(() => { fetchUserData(); }, [fetchUserData]);

  return (
    <div className="dashboard-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');

        .dashboard-root {
          background: #020617;
          min-height: 100vh;
          padding-top: 120px;
          color: #f1f5f9;
          font-family: 'Inter', sans-serif;
        }

        .glass-sidebar {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 24px;
          position: sticky;
          top: 120px;
        }

        .avatar-box {
          position: relative;
          width: 90px;
          height: 90px;
          margin: 0 auto;
        }

        .status-dot {
          position: absolute;
          bottom: 4px;
          right: 4px;
          width: 14px;
          height: 14px;
          background: #10b981;
          border: 3px solid #020617;
          border-radius: 50%;
          box-shadow: 0 0 15px rgba(16, 185, 129, 0.6);
        }

        .nav-link-lux {
          display: flex;
          align-items: center;
          padding: 14px 20px;
          margin-bottom: 8px;
          border-radius: 16px;
          border: none;
          background: transparent;
          color: #94a3b8;
          font-weight: 500;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .nav-link-lux.active {
          background: #fbbf24;
          color: #000;
          box-shadow: 0 10px 20px -5px rgba(251, 191, 36, 0.3);
        }

        .sovereign-card {
          background: linear-gradient(145deg, #1e293b, #020617);
          border: 1px solid rgba(251, 191, 36, 0.15);
          border-radius: 30px;
          padding: 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
        }

        .balance-text {
          font-size: 3.5rem;
          font-weight: 800;
          letter-spacing: -2px;
          background: linear-gradient(to right, #fff, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .car-card-lux {
          background: #0f172a;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.03);
          overflow: hidden;
          transition: all 0.4s ease;
        }

        .car-card-lux:hover {
          border-color: rgba(251, 191, 36, 0.4);
          transform: translateY(-8px);
        }

        .img-overlay-price {
          position: absolute;
          bottom: 20px;
          left: 20px;
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(8px);
          padding: 8px 16px;
          border-radius: 12px;
          border: 1px solid rgba(251, 191, 36, 0.3);
        }

        .price-val {
          font-family: 'Playfair Display', serif;
          color: #fbbf24;
          font-size: 1.25rem;
          font-weight: bold;
        }

        .btn-book-lux {
          background: #fbbf24;
          color: #000;
          font-weight: 700;
          border-radius: 12px;
          padding: 12px;
          width: 100%;
          border: none;
          transition: 0.3s;
        }

        .btn-book-lux:hover {
          background: #f59e0b;
          transform: scale(1.02);
        }
      `}</style>

      <Container>
        <Row className="g-4">
          {/* SIDEBAR NAVIGATION */}
          <Col lg={3}>
            <div className="glass-sidebar p-4 shadow-lg">
              <div className="text-center mb-5">
                <div className="avatar-box mb-3">
                  <div className="bg-dark rounded-circle h-100 w-100 d-flex align-items-center justify-content-center border border-secondary">
                    <User size={38} className="text-warning" />
                  </div>
                  <div className="status-dot" />
                </div>
                <h5 className="fw-bold m-0">{user?.fullName || 'Client'}</h5>
                <small className="text-warning opacity-75 fw-bold">ELITE ACCESS</small>
              </div>

              <nav>
                <button onClick={() => setActiveTab('fleet')} className={`nav-link-lux w-100 ${activeTab === 'fleet' ? 'active' : ''}`}>
                  <Car size={20} className="me-3" /> Elite Fleet
                </button>
                <button onClick={() => setActiveTab('bookings')} className={`nav-link-lux w-100 ${activeTab === 'bookings' ? 'active' : ''}`}>
                  <Calendar size={20} className="me-3" />My Voyages
                </button>
                <button onClick={() => setActiveTab('wallet')} className={`nav-link-lux w-100 ${activeTab === 'wallet' ? 'active' : ''}`}>
                  <Wallet size={20} className="me-3" /> Treasury
                </button>
                
                <div className="my-4 border-bottom border-secondary opacity-25" />
                
                <button onClick={onSignOut} className="nav-link-lux w-100 text-danger opacity-75 border-0 bg-transparent">
                  <LogOut size={20} className="me-3" /> Sign Out
                </button>
              </nav>
            </div>
          </Col>

          {/* MAIN CONTENT AREA */}
          <Col lg={9}>
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
              
              {/* TREASURY OVERVIEW */}
              <div className="sovereign-card shadow-2xl">
                <div>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <ShieldCheck size={18} className="text-warning" />
                    <small className="text-warning fw-bold letter-spacing-1">SOVEREIGN BALANCE</small>
                  </div>
                  <h1 className="balance-text">${user?.balance?.toLocaleString() || '50,000'}</h1>
                </div>
                <div className="text-end">
                  <Gem size={45} className="text-warning opacity-40 mb-3" />
                  <div className="bg-success bg-opacity-10 text-success px-3 py-1 rounded-pill small fw-bold">
                    <Zap size={12} className="me-1" /> VERIFIED ACCOUNT
                  </div>
                </div>
              </div>

              {/* DYNAMIC VIEW CONTENT */}
              <AnimatePresence mode="wait">
                {activeTab === 'fleet' && (
                  <motion.div key="f" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="d-flex justify-content-between align-items-center mb-4 px-2">
                      <h3 className="fw-bold m-0">The Elite Fleet</h3>
                      <Filter size={20} className="text-muted cursor-pointer" />
                    </div>
                    <Row xs={1} md={2} className="g-4">
                      {fleet.map((car, idx) => (
                        <Col key={car._id}>
                          <motion.div 
                            initial={{ opacity: 0, y: 20 }} 
                            animate={{ opacity: 1, y: 0 }} 
                            transition={{ delay: idx * 0.05 }}
                            className="car-card-lux h-100 shadow-sm"
                          >
                            <div className="position-relative">
                              <img src={car.image} className="w-100" style={{ height: '240px', objectFit: 'cover' }} alt={car.name} />
                              <div className="img-overlay-price">
                                <span className="price-val">${car.price}</span>
                                <span className="text-white opacity-50 small"> / day</span>
                              </div>
                            </div>
                            <div className="p-4">
                              <div className="d-flex justify-content-between align-items-start mb-3">
                                <div>
                                  <h5 className="fw-bold text-white mb-0">{car.name}</h5>
                                  <small className="text-muted">{car.category} Excellence</small>
                                </div>
                                <ArrowUpRight size={20} className="text-warning" />
                              </div>
                              <button className="btn-book-lux shadow-lg" onClick={() => onBookCar(car)}>
                                Secure Reservation
                              </button>
                            </div>
                          </motion.div>
                        </Col>
                      ))}
                    </Row>
                  </motion.div>
                )}

                {activeTab === 'bookings' && (
                  <motion.div key="b" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h3 className="fw-bold mb-4">Current Voyages</h3>
                    {myBookings.length === 0 ? (
                      <div className="text-center py-5 glass-sidebar">
                        <Car size={50} className="opacity-20 mb-3" />
                        <p className="text-muted">No reservations found in your history.</p>
                      </div>
                    ) : (
                      myBookings.map(b => (
                        <div key={b._id} className="d-flex align-items-center p-4 mb-3 glass-sidebar hover-border-warning">
                          <div className="flex-grow-1">
                            <h5 className="text-warning fw-bold mb-1">{b.car?.name}</h5>
                            <span className="text-muted small">
                              {new Date(b.startDate).toLocaleDateString()} — {new Date(b.endDate).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="text-end">
                            <Badge bg="success" className="rounded-pill px-3 py-2">Confirmed</Badge>
                          </div>
                        </div>
                      ))
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default UserDashboard;