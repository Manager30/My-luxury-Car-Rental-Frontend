import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, Trash2, DollarSign, Tag, Image, 
  FileText, Car as CarIcon, Calendar, Users, Briefcase, CheckCircle, XCircle, RotateCcw
} from "lucide-react";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("fleet");
  const [fleet, setFleet] = useState([]);
  const [bookings, setBookings] = useState([]);
  
  // State synchronized with Backend Schema
  const [newCar, setNewCar] = useState({ 
    name: "", 
    brand: "", 
    type: "", 
    pricePerDay: "", 
    image: "", 
    year: new Date().getFullYear(),
    description: "" 
  });
  
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5076";

  // Improved Auth Config
  const getAuthConfig = () => {
    const token = localStorage.getItem("token");
    return {
      headers: { Authorization: `Bearer ${token}` },
    };
  };

  const fetchData = async () => {
    try {
      // Get Cars (Public)
      const fleetRes = await axios.get(`${API_URL}/api/cars`);
      setFleet(Array.isArray(fleetRes.data) ? fleetRes.data : fleetRes.data.cars || []);

      // Get Bookings (Admin Only)
      const bookingRes = await axios.get(`${API_URL}/api/bookings/all`, getAuthConfig());
      // Backend returns { success: true, bookings: [...] }
      setBookings(bookingRes.data.bookings || bookingRes.data || []);
    } catch (err) {
      console.error("Dashboard Sync Error:", err);
      if (err.response?.status === 401) alert("Session expired. Please login again.");
    }
  };

  useEffect(() => { fetchData(); }, []);

  // --- LOGIC: HANDLE BOOKING STATUS UPDATES ---
  const handleUpdateStatus = async (bookingId, newStatus) => {
    try {
      const res = await axios.put(
        `${API_URL}/api/bookings/${bookingId}/status`, 
        { status: newStatus }, 
        getAuthConfig()
      );
      if (res.data.success) {
        alert(`Reservation marked as ${newStatus}`);
        fetchData(); // Refresh both fleet and bookings to update car availability
      }
    } catch (err) {
      console.error("Status Update Error:", err);
      alert("Failed to update status.");
    }
  };

  const handleAddCar = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Ensure numeric values are sent as numbers
      const carData = {
        ...newCar,
        pricePerDay: Number(newCar.pricePerDay),
        year: Number(newCar.year)
      };

      const res = await axios.post(`${API_URL}/api/cars`, carData, getAuthConfig());
      
      if (res.data.success || res.status === 201) {
        const addedCar = res.data.car || res.data;
        setFleet(prev => [...prev, addedCar]);
        setNewCar({ name: "", brand: "", type: "", pricePerDay: "", image: "", year: 2024, description: "" });
        alert("Vehicle successfully commissioned!");
      }
    } catch (err) { 
      const msg = err.response?.data?.errors?.[0] || err.response?.data?.message || "Action failed.";
      alert(`Error: ${msg}`); 
    } finally { 
      setLoading(false); 
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Decommission this vehicle permanently?")) {
      try {
        await axios.delete(`${API_URL}/api/cars/${id}`, getAuthConfig());
        setFleet(fleet.filter((car) => car._id !== id));
      } catch (err) { 
        alert("Delete failed. Unauthorized or server error."); 
      }
    }
  };

  return (
    <div className="container py-5" style={{ marginTop: "80px" }}>
      <style>{`
        .admin-card { background: rgba(15, 23, 42, 0.95); border: 1px solid rgba(251, 191, 36, 0.3); border-radius: 15px; color: #f8ead8; padding: 25px; }
        .admin-input { background: #0f172a !important; border: 1px solid #334155 !important; color: white !important; border-radius: 8px; margin-bottom: 12px; }
        .tab-btn { background: transparent; border: none; color: #64748b; padding: 12px 24px; font-weight: 700; transition: 0.3s; border-bottom: 3px solid transparent; letter-spacing: 1px; }
        .tab-btn.active { color: #fbbf24; border-bottom: 3px solid #fbbf24; }
        .status-badge { font-size: 0.75rem; padding: 5px 12px; border-radius: 50px; text-transform: uppercase; font-weight: bold; }
        .cursor-pointer { cursor: pointer; transition: 0.2s; }
        .cursor-pointer:hover { transform: scale(1.1); }
        .action-btn { border: none; border-radius: 6px; padding: 5px 10px; font-size: 0.7rem; font-weight: bold; transition: 0.2s; }
        .action-btn:hover { opacity: 0.8; transform: translateY(-1px); }
      `}</style>

      {/* Header & Tabs */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mb-4 gap-3">
        <h2 className="text-warning fw-bold m-0" style={{ letterSpacing: '2px' }}>FLEET COMMAND</h2>
        <div className="d-flex gap-2">
          <button className={`tab-btn ${activeTab === "fleet" ? "active" : ""}`} onClick={() => setActiveTab("fleet")}>
            <Briefcase size={18} className="me-2" /> MANAGEMENT
          </button>
          <button className={`tab-btn ${activeTab === "bookings" ? "active" : ""}`} onClick={() => setActiveTab("bookings")}>
            <Calendar size={18} className="me-2" /> RESERVATIONS
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "fleet" ? (
          <motion.div key="fleet" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="row g-4">
            {/* Form Column */}
            <div className="col-lg-5">
              <div className="admin-card shadow-lg">
                <h4 className="text-warning mb-4 d-flex align-items-center">
                  <Plus className="me-2" /> New Acquisition
                </h4>
                <form onSubmit={handleAddCar}>
                  <div className="row g-2">
                    <div className="col-12">
                      <input className="form-control admin-input" placeholder="Vehicle Name" value={newCar.name} onChange={e => setNewCar({...newCar, name: e.target.value})} required />
                    </div>
                    <div className="col-6">
                      <input className="form-control admin-input" placeholder="Brand" value={newCar.brand} onChange={e => setNewCar({...newCar, brand: e.target.value})} required />
                    </div>
                    <div className="col-6">
                      <input className="form-control admin-input" placeholder="Type" value={newCar.type} onChange={e => setNewCar({...newCar, type: e.target.value})} required />
                    </div>
                    <div className="col-6">
                      <input className="form-control admin-input" type="number" placeholder="Price/Day ($)" value={newCar.pricePerDay} onChange={e => setNewCar({...newCar, pricePerDay: e.target.value})} required />
                    </div>
                    <div className="col-6">
                      <input className="form-control admin-input" type="number" placeholder="Year" value={newCar.year} onChange={e => setNewCar({...newCar, year: e.target.value})} required />
                    </div>
                    <div className="col-12">
                      <input className="form-control admin-input" placeholder="Image URL" value={newCar.image} onChange={e => setNewCar({...newCar, image: e.target.value})} required />
                    </div>
                    <div className="col-12">
                      <textarea className="form-control admin-input" rows="3" placeholder="Specifications..." value={newCar.description} onChange={e => setNewCar({...newCar, description: e.target.value})} required />
                    </div>
                  </div>
                  <button className="btn btn-warning w-100 fw-bold py-3 mt-2 shadow" disabled={loading}>
                    {loading ? "PROCESSING..." : "REGISTER VEHICLE"}
                  </button>
                </form>
              </div>
            </div>

            {/* Inventory Column */}
            <div className="col-lg-7">
              <div className="admin-card h-100 shadow-lg">
                <h4 className="text-warning mb-4 d-flex align-items-center">
                  <CarIcon className="me-2" /> Active Fleet ({fleet.length})
                </h4>
                <div className="table-responsive" style={{ maxHeight: '500px' }}>
                  <table className="table table-dark table-borderless align-middle">
                    <thead>
                      <tr className="border-bottom border-secondary text-muted small">
                        <th>MODEL</th>
                        <th>BRAND</th>
                        <th>DAILY RATE</th>
                        <th className="text-end">ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fleet.map(car => (
                        <tr key={car._id} className="border-bottom border-secondary">
                          <td className="fw-bold">{car.name}</td>
                          <td><span className="badge bg-secondary">{car.brand}</span></td>
                          <td className="text-success fw-bold">${car.pricePerDay}</td>
                          <td className="text-end">
                            <button onClick={() => handleDelete(car._id)} className="btn btn-outline-danger btn-sm border-0">
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Bookings Tab */
          <motion.div key="bookings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="admin-card shadow-lg">
            <h3 className="text-warning mb-4 d-flex align-items-center">
              <Users className="me-2" /> Master Reservation Log
            </h3>
            <div className="table-responsive">
              <table className="table table-dark table-hover align-middle">
                <thead>
                  <tr className="text-warning border-bottom border-secondary">
                    <th>CLIENT</th>
                    <th>VEHICLE</th>
                    <th>RESERVATION DATES</th>
                    <th>TOTAL</th>
                    <th>STATUS</th>
                    <th className="text-center">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b._id} className="border-bottom border-secondary">
                      <td>
                        <div className="fw-bold">{b.user?.firstName} {b.user?.lastName}</div>
                        <div className="text-muted x-small">{b.user?.email}</div>
                      </td>
                      <td>{b.car?.name || "Decommissioned"}</td>
                      <td className="small">
                        {new Date(b.startDate).toLocaleDateString()} → {new Date(b.endDate).toLocaleDateString()}
                      </td>
                      <td className="text-success fw-bold">${b.totalPrice}</td>
                      <td>
                        <span className={`status-badge bg-${b.status === 'confirmed' ? 'success' : b.status === 'pending' ? 'warning' : 'danger'}`}>
                          {b.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2 justify-content-center">
                          {b.status === 'pending' && (
                            <>
                              <button 
                                onClick={() => handleUpdateStatus(b._id, 'confirmed')} 
                                className="action-btn bg-success text-white d-flex align-items-center gap-1"
                              >
                                <CheckCircle size={14} /> APPROVE
                              </button>
                              <button 
                                onClick={() => handleUpdateStatus(b._id, 'rejected')} 
                                className="action-btn bg-danger text-white d-flex align-items-center gap-1"
                              >
                                <XCircle size={14} /> REJECT
                              </button>
                            </>
                          )}
                          {b.status === 'confirmed' && (
                            <button 
                              onClick={() => handleUpdateStatus(b._id, 'completed')} 
                              className="action-btn bg-info text-white d-flex align-items-center gap-1"
                            >
                              <RotateCcw size={14} /> RETURNED
                            </button>
                          )}
                          {b.status === 'completed' && <span className="text-muted small italic">Archived</span>}
                          {b.status === 'rejected' && <span className="text-danger small italic">Cancelled</span>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {bookings.length === 0 && (
                <div className="text-center py-5 opacity-50">
                  <Calendar size={48} className="mb-2" />
                  <p>No active reservations found.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;