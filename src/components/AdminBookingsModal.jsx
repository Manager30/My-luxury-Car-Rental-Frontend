import React, { useEffect, useState } from 'react';
import { Modal, Table, Badge, Button, Spinner } from 'react-bootstrap';
import { X, ShieldCheck, Trash2, CheckCircle, Clock, Car, User } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const AdminBookingModal = ({ show, onHide }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5076";

  const fetchAllBookings = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await axios.get(`${API_URL}/api/bookings`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(res.data);
    } catch (err) {
      console.error("Failed to fetch all bookings", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (show) fetchAllBookings();
  }, [show]);

  return (
    <Modal 
      show={show} 
      onHide={onHide} 
      centered 
      size="xl" 
      contentClassName="admin-modal-content"
    >
      <style>{`
        .admin-modal-content {
          background: #020617 !important;
          border: 1px solid rgba(251, 191, 36, 0.2) !important;
          border-radius: 30px !important;
          color: #f1f5f9;
          overflow: hidden;
        }
        .admin-modal-header {
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding: 2rem;
          background: linear-gradient(to right, rgba(251, 191, 36, 0.05), transparent);
        }
        .booking-table {
          color: #f1f5f9 !important;
          vertical-align: middle;
        }
        .booking-table thead th {
          background: rgba(15, 23, 42, 0.8) !important;
          color: #fbbf24 !important;
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 1.5px;
          border-bottom: 2px solid rgba(251, 191, 36, 0.2);
          padding: 1.2rem;
        }
        .booking-table tbody td {
          padding: 1.2rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .admin-row:hover {
          background: rgba(255, 255, 255, 0.02);
        }
        .status-badge-pending {
          background: rgba(251, 191, 36, 0.1);
          color: #fbbf24;
          border: 1px solid rgba(251, 191, 36, 0.3);
        }
        .status-badge-confirmed {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }
      `}</style>

      <div className="admin-modal-header d-flex justify-content-between align-items-center">
        <div>
          <h3 className="fw-bold m-0 d-flex align-items-center gap-3">
            <ShieldCheck className="text-warning" size={32} />
            Command Center: <span className="text-warning text-uppercase">Bookings</span>
          </h3>
          <p className="text-muted small mb-0 mt-1">Real-time global fleet reservations</p>
        </div>
        <button onClick={onHide} className="btn border-0 text-white opacity-50 hover-opacity-100">
          <X size={28} />
        </button>
      </div>

      <Modal.Body className="p-0" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
        {loading ? (
          <div className="p-5 text-center">
            <Spinner animation="border" variant="warning" />
            <p className="mt-3 text-muted">Accessing Secure Records...</p>
          </div>
        ) : (
          <Table responsive hover className="booking-table m-0">
            <thead>
              <tr>
                <th><User size={14} className="me-2"/> Client</th>
                <th><Car size={14} className="me-2"/> Elite Car</th>
                <th><Clock size={14} className="me-2"/> Period</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id} className="admin-row">
                  <td>
                    <div className="fw-bold text-white">{b.user?.fullName || 'Guest'}</div>
                    <div className="small text-muted">{b.user?.email || 'N/A'}</div>
                  </td>
                  <td className="text-warning fw-semibold">{b.car?.name || 'Unknown model'}</td>
                  <td className="small">
                    {new Date(b.startDate).toLocaleDateString()} — {new Date(b.endDate).toLocaleDateString()}
                  </td>
                  <td>
                    <Badge className={b.status === 'confirmed' ? 'status-badge-confirmed' : 'status-badge-pending'}>
                      {b.status?.toUpperCase() || 'ACTIVE'}
                    </Badge>
                  </td>
                  <td>
                    <button className="btn btn-sm btn-outline-danger border-0 opacity-50 hover-opacity-100">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default AdminBookingModal;
