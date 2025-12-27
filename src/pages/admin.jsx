// src/pages/Admin.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Row, Col, Table, Button, Badge } from 'react-bootstrap';
import { Car, Calendar, DollarSign, Users, Plus, Edit2, Trash2, ShieldCheck } from 'lucide-react';

import AdminModal from '../components/AdminModal';
import AdminBookingModal from '../components/AdminBookingModal';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AdminDashboard from '../components/AdminDashboard'; // Integrated as part of admin page if needed

const Admin = ({ cars, fetchFleet, user, onSignOut }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBookingsModal, setShowBookingsModal] = useState(false);
  const [bookings, setBookings] = useState([]);

  const stats = [
    { label: 'Fleet Size', value: cars.length, icon: Car, color: '#ffd700', growth: '+12%' },
    { label: 'Active Rents', value: '12', icon: Calendar, color: '#60a5fa', growth: '+28%' },
    { label: 'Revenue', value: '$42.5k', icon: DollarSign, color: '#34d399', growth: '+18%' },
    { label: 'Clients', value: '842', icon: Users, color: '#a78bfa', growth: '+9%' },
  ];

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/bookings');
        setBookings(res.data);
      } catch (err) {
        console.log('Error fetching bookings', err);
      }
    };
    fetchBookings();
  }, []);

  const handleAddCar = async (newCar) => {
    try {
      await axios.post('http://localhost:5076/api/cars', newCar);
      fetchFleet();
    } catch (err) {
      console.log('Error adding car', err);
    }
  };

  const handleMarkReturned = async (bookingId) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${bookingId}`, { returned: true });
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, returned: true } : b));
    } catch (err) {
      console.log('Error marking returned', err);
    }
  };

  return (
    <div className="admin-command-full">
      <style jsx global>{`
        .elite-status-tag {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 12px 28px;
  border-radius: 50px;
  font-weight: 800;
  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  overflow: hidden;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  transition: all 0.6s ease;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
}

.status-active { /* Rented Out - Golden Amber Glow */
  background: rgba(251, 191, 36, 0.15);
  border: 1px solid rgba(251, 191, 36, 0.5);
  color: #ffd700;
}

.status-returned { /* Returned / Available - Emerald Luxury Glow */
  background: rgba(52, 211, 153, 0.15);
  border: 1px solid rgba(52, 211, 153, 0.5);
  color: #34d399;
}

.status-glow {
  position: absolute;
  inset: 0;
  border-radius: 50px;
  background: inherit;
  filter: blur(20px);
  opacity: 0.6;
  z-index: -1;
  animation: gentlePulse 4s infinite ease-in-out;
}

.status-text {
  position: relative;
  z-index: 2;
  text-shadow: 0 0 20px currentColor;
}

@keyframes gentlePulse {
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
}

/* Hover Enchantment */
.elite-status-tag:hover {
  transform: translateY(-4px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.8),
              0 0 60px currentColor opacity 0.3;
}
        .admin-command-full {
          min-height: 100vh;
          width: 100vw;
          background: linear-gradient(rgba(2, 6, 23, 0.92), rgba(2, 6, 23, 0.97)),
                      url('https://t3.ftcdn.net/jpg/14/44/03/56/360_F_1444035630_LBcyc4sohWOedeCz2iAm2qPFi7Xu1xVj.jpg');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          padding: 140px 0 120px;
          color: #f8fafc;
          position: relative;
          overflow-x: hidden;
        }

        .admin-command-full::before {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(2, 6, 23, 0.85);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          z-index: 0;
        }

        .full-dashboard {
          position: relative;
          z-index: 1;
          max-width: 1600px;
          margin: 0 auto;
          padding: 0 40px;
        }

        @media (max-width: 1200px) {
          .full-dashboard { padding: 0 30px; }
        }

        @media (max-width: 768px) {
          .full-dashboard { padding: 0 20px; }
        }

        .command-header {
          margin-bottom: 60px;
        }

        .command-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(3.5rem, 9vw, 7rem);
          font-weight: 900;
          background: linear-gradient(135deg, #ffd700 0%, #ffffff 50%, #ffd700 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -3px;
          line-height: 0.9;
          text-shadow: 0 0 80px rgba(255, 215, 0, 0.3);
        }

        .access-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 215, 0, 0.1);
          border: 1px solid rgba(255, 215, 0, 0.3);
          padding: 10px 20px;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          color: #ffd700;
        }

        .acquire-btn {
          background: linear-gradient(135deg, #ffd700, #f59e0b);
          color: #000;
          border: none;
          padding: 18px 40px;
          border-radius: 50px;
          font-weight: 800;
          font-size: 1.1rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          box-shadow: 0 15px 40px rgba(255, 215, 0, 0.4);
          transition: all 0.5s ease;
        }

        .acquire-btn:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 30px 70px rgba(255, 215, 0, 0.6);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
          margin-bottom: 80px;
        }

        .stat-card {
          background: rgba(15, 23, 42, 0.7);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 215, 0, 0.2);
          border-radius: 32px;
          padding: 40px;
          transition: all 0.6s ease;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
        }

        .stat-card:hover {
          transform: translateY(-15px);
          border-color: rgba(255, 215, 0, 0.5);
          box-shadow: 0 40px 80px rgba(0, 0, 0, 0.8),
                      0 0 60px rgba(255, 215, 0, 0.2);
        }

        .stat-icon {
          width: 70px;
          height: 70px;
          background: rgba(255, 215, 0, 0.1);
          border: 1px solid rgba(255, 215, 0, 0.3);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 24px;
        }

        .growth-badge {
          background: rgba(52, 211, 153, 0.15);
          color: #34d399;
          border: 1px solid rgba(52, 211, 153, 0.3);
          padding: 8px 16px;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 700;
        }

        .fleet-table-card {
          background: rgba(10, 15, 30, 0.85);
          backdrop-filter: blur(30px);
          border: 1px solid rgba(255, 215, 0, 0.2);
          border-radius: 40px;
          overflow: hidden;
          box-shadow: 0 50px 120px rgba(0, 0, 0, 0.7);
        }

        .tab-bar {
          padding: 30px 50px;
          background: rgba(255, 255, 255, 0.03);
          border-bottom: 1px solid rgba(255, 215, 0, 0.1);
          display: flex;
          gap: 30px;
        }

        .tab-button {
          background: transparent;
          border: none;
          color: #94a3b8;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.9rem;
          padding: 12px 30px;
          border-radius: 50px;
          transition: all 0.4s ease;
          position: relative;
        }

        .tab-button.active {
          background: #ffd700;
          color: #000;
          box-shadow: 0 0 40px rgba(255, 215, 0, 0.5);
        }

        .tab-button:hover:not(.active) {
          color: #ffd700;
          background: rgba(255, 215, 0, 0.1);
        }

        .luxury-table th {
          background: transparent !important;
          color: #64748b !important;
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          padding: 30px 25px !important;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
        }

        .luxury-table td {
          padding: 30px 25px !important;
          vertical-align: middle;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03) !important;
          color: #f1f5f9;
          font-size: 1.1rem;
        }

        .luxury-table tr:hover td {
          background: rgba(255, 215, 0, 0.05) !important;
        }

        .status-indicator {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 10px 24px;
          border-radius: 50px;
          font-weight: 800;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .status-available {
          background: rgba(52, 211, 153, 0.15);
          color: #34d399;
          border: 1px solid rgba(52, 211, 153, 0.4);
        }

        .status-rented {
          background: rgba(248, 113, 113, 0.15);
          color: #f87171;
          border: 1px solid rgba(248, 113, 113, 0.4);
        }

        .pulse {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.4); }
          70% { box-shadow: 0 0 0 15px rgba(255, 215, 0, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 215, 0, 0); }
        }

        .action-icons button {
          transition: all 0.3s ease;
        }

        .action-icons button:hover {
          transform: scale(1.3) rotate(15deg);
        }

        @media (max-width: 992px) {
          .tab-bar { padding: 20px 30px; gap: 20px; flex-wrap: wrap; }
          .stats-grid { grid-template-columns: 1fr 1fr; }
        }

        @media (max-width: 576px) {
          .stats-grid { grid-template-columns: 1fr; }
          .command-title { font-size: 3.5rem; }
          .tab-bar { padding: 15px 20px; }
        }
      `}</style>

      <div className="full-dashboard">
        <div className="command-header d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-5 mb-5">
          <div>
            <div className="access-badge mb-4">
              <ShieldCheck size={22} />
              Elite Administrator Access
            </div>
            <h1 className="command-title mb-0">
              FLEET<br />COMMAND
            </h1>
          </div>

          <div>
            <Button className="acquire-btn d-flex align-items-center gap-3 me-3" onClick={() => setShowAddModal(true)}>
              <Plus size={24} strokeWidth={3} />
              Acquire New Asset
            </Button>
            <Button className="acquire-btn d-flex align-items-center gap-3" onClick={() => setShowBookingsModal(true)}>
              <Calendar size={24} strokeWidth={3} />
              View Bookings
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card">
              <div className="d-flex justify-content-between align-items-start mb-4">
                <div className="stat-icon" style={{ color: stat.color }}>
                  <stat.icon size={32} />
                </div>
                <span className="growth-badge">{stat.growth}</span>
              </div>
              <p className="text-muted small fw-bold text-uppercase mb-2">{stat.label}</p>
              <h2 className="display-4 fw-black mb-0" style={{ color: '#ffffff' }}>{stat.value}</h2>
            </div>
          ))}
        </div>

        <div className="fleet-table-card">
          <div className="tab-bar">
            {['overview', 'active inventory', 'financials', 'maintenance'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-button ${activeTab === tab ? 'active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <Table responsive borderless className="luxury-table">
            <thead>
              <tr>
                <th>Vehicle Designation</th>
                <th>Asset Class</th>
                <th>Current Status</th>
                <th>Gross Yield</th>
                <th className="text-end">Management</th>
              </tr>
            </thead>
            <tbody>
              {cars.map((car, i) => (
                <tr key={i}>
                  <td className="fw-bold" style={{ fontSize: '1.3rem' }}>{car.name}</td>
                  <td className="opacity-80">{car.category}</td>
                  <td>
                    <div className={`status-indicator ${car.available ? 'status-available' : 'status-rented'}`}>
                      <div className="pulse" style={{ backgroundColor: car.available ? '#34d399' : '#f87171' }}></div>
                      {car.available ? 'AVAILABLE' : 'RENTED'}
                    </div>
                  </td>
                  <td className="fw-bold text-warning" style={{ fontSize: '1.4rem' }}>${car.price * 30}</td> {/* Example yield */}
                  <td className="text-end action-icons">
                    <Button variant="link" className="text-white p-2">
                      <Edit2 size={20} />
                    </Button>
                    <Button variant="link" className="text-danger p-2">
                      <Trash2 size={20} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>

      <AdminModal show={showAddModal} onHide={() => setShowAddModal(false)} onAddCar={handleAddCar} />
      <AdminBookingModal show={showBookingsModal} onHide={() => setShowBookingsModal(false)} bookings={bookings} cars={cars} onMarkReturned={handleMarkReturned} />
    </div>
  );
};

export default Admin;