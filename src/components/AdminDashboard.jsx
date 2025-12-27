import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Plus, Trash2, DollarSign, Tag, Image, 
  FileText, Car as CarIcon, Calendar, Users, Briefcase 
} from "lucide-react";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("fleet"); // "fleet" or "bookings"
  const [fleet, setFleet] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [newCar, setNewCar] = useState({ name: "", price: "", category: "", image: "", description: "" });
  const [loading, setLoading] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5076";

  const getAuthConfig = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });

  const fetchData = async () => {
    try {
      const fleetRes = await axios.get(`${API_URL}/api/cars`);
      setFleet(fleetRes.data.cars || fleetRes.data);

      const bookingRes = await axios.get(`${API_URL}/api/bookings/all`, getAuthConfig());
      setBookings(bookingRes.data.bookings);
    } catch (err) {
      console.error("Dashboard Sync Error:", err);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleAddCar = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/api/cars`, newCar, getAuthConfig());
      if (res.data.success) {
        setFleet([...fleet, res.data.car]);
        setNewCar({ name: "", price: "", category: "", image: "", description: "" });
      }
    } catch (err) { alert("Action failed. Admin authorization required."); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Decommission this vehicle?")) {
      try {
        await axios.delete(`${API_URL}/api/cars/${id}`, getAuthConfig());
        setFleet(fleet.filter((car) => car._id !== id));
      } catch (err) { alert("Delete failed."); }
    }
  };

  return (
    <div className="container py-5" style={{ marginTop: "80px" }}>
      <style>{`
        .admin-card { background: rgba(15, 23, 42, 0.85); border: 1px solid rgba(251, 191, 36, 0.2); border-radius: 20px; backdrop-filter: blur(15px); color: #f8ead8; padding: 25px; }
        .tab-btn { background: transparent; border: none; color: #888; padding: 10px 20px; font-weight: bold; transition: 0.3s; border-bottom: 2px solid transparent; }
        .tab-btn.active { color: #fbbf24; border-bottom: 2px solid #fbbf24; }
        .booking-row { background: rgba(255,255,255,0.03); border-radius: 10px; margin-bottom: 10px; padding: 15px; border: 1px solid rgba(255,255,255,0.05); }
        .status-badge { font-size: 0.7rem; padding: 4px 10px; border-radius: 20px; text-transform: uppercase; }
      `}</style>

      {/* Tab Navigation */}
      <div className="d-flex gap-4 mb-4 border-bottom border-secondary">
        <button className={`tab-btn ${activeTab === "fleet" ? "active" : ""}`} onClick={() => setActiveTab("fleet")}>
          <Briefcase size={18} className="me-2" /> FLEET MANAGEMENT
        </button>
        <button className={`tab-btn ${activeTab === "bookings" ? "active" : ""}`} onClick={() => setActiveTab("bookings")}>
          <Calendar size={18} className="me-2" /> RESERVATIONS
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "fleet" ? (
          <motion.div key="fleet" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="row g-4">
            <div className="col-lg-4">
               <div className="admin-card">
                 <h4 className="text-warning mb-3">Add Vehicle</h4>
                 <form onSubmit={handleAddCar}>
                    <input className="admin-input bg-dark text-white w-100 mb-2 p-2" placeholder="Name" value={newCar.name} onChange={e => setNewCar({...newCar, name: e.target.value})} required />
                    <input className="admin-input bg-dark text-white w-100 mb-2 p-2" type="number" placeholder="Price" value={newCar.price} onChange={e => setNewCar({...newCar, price: e.target.value})} required />
                    <input className="admin-input bg-dark text-white w-100 mb-2 p-2" placeholder="Category" value={newCar.category} onChange={e => setNewCar({...newCar, category: e.target.value})} required />
                    <input className="admin-input bg-dark text-white w-100 mb-2 p-2" placeholder="Image URL" value={newCar.image} onChange={e => setNewCar({...newCar, image: e.target.value})} required />
                    <textarea className="admin-input bg-dark text-white w-100 mb-2 p-2" placeholder="Description" value={newCar.description} onChange={e => setNewCar({...newCar, description: e.target.value})} required />
                    <button className="btn btn-warning w-100 fw-bold">ADD TO FLEET</button>
                 </form>
               </div>
            </div>
            <div className="col-lg-8">
               <div className="admin-card">
                 <h4 className="text-warning mb-3">Inventory</h4>
                 <div className="row g-2">
                    {fleet.map(car => (
                      <div key={car._id} className="col-md-6 p-2 border border-secondary rounded d-flex align-items-center justify-content-between">
                        <span>{car.name} - ${car.price}</span>
                        <Trash2 size={18} className="text-danger cursor-pointer" onClick={() => handleDelete(car._id)} />
                      </div>
                    ))}
                 </div>
               </div>
            </div>
          </motion.div>
        ) : (
          <motion.div key="bookings" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="admin-card">
            <h3 className="text-warning mb-4">Master Reservation Log</h3>
            <div className="table-responsive">
              <table className="table table-dark table-hover">
                <thead>
                  <tr className="text-warning">
                    <th>Client</th>
                    <th>Vehicle</th>
                    <th>Dates</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b._id}>
                      <td>
                        <div className="small fw-bold">{b.user?.firstName} {b.user?.lastName}</div>
                        <div className="text-muted small">{b.user?.email}</div>
                      </td>
                      <td>{b.car?.name || "Deleted Vehicle"}</td>
                      <td className="small">
                        {new Date(b.startDate).toLocaleDateString()} - {new Date(b.endDate).toLocaleDateString()}
                      </td>
                      <td className="text-success fw-bold">${b.totalPrice}</td>
                      <td>
                        <span className={`status-badge bg-${b.status === 'confirmed' ? 'success' : b.status === 'pending' ? 'warning' : 'danger'}`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {bookings.length === 0 && <p className="text-center text-muted py-5">No reservations found.</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;