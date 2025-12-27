import React, { useState } from 'react';
import { 
  User, 
  Car, 
  Calendar, 
  Settings, 
  LogOut, 
  ChevronRight,
  ShieldCheck,
  CreditCard
} from 'lucide-react';

const NavBtn = ({ id, label, icon: IconComponent, activeTab, onClick }) => (
  <button
    onClick={() => onClick(id)}
    className={`w-100 d-flex align-items-center border-0 p-3 rounded-3 mb-2 transition-all ${
      activeTab === id 
        ? 'bg-dark text-white shadow' 
        : 'bg-transparent text-secondary hover-bg-light'
    }`}
  >
    {IconComponent && <IconComponent size={20} className="me-3" />}
    <span className="fw-medium">{label}</span>
    {activeTab === id && <ChevronRight size={16} className="ms-auto" />}
  </button>
);

const UserDashboard = ({ user, onSignOut }) => {
  const [activeTab, setActiveTab] = useState('bookings');

  return (
    <>
      <style>
        {`
          .transition-all { transition: all 0.3s ease; }
          .hover-bg-light:hover { background-color: #f8f9fa !important; cursor: pointer; }
          .min-vh-50 { min-height: 50vh; }
        `}
      </style>

      <div className="container-fluid bg-light min-vh-100 py-4">
        <div className="container">
          <div className="row g-4">
            
            <div className="col-lg-3">
              <div className="card border-0 shadow-sm rounded-4 p-3">
                <div className="text-center py-4">
                  <div className="bg-dark text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px' }}>
                    <User size={40} />
                  </div>
                  <h5 className="mb-0 fw-bold">{user?.name || 'Guest User'}</h5>
                  <p className="text-muted small">{user?.email}</p>
                </div>
                
                <hr className="text-muted opacity-25" />
                
                <nav>
                  <NavBtn 
                    id="bookings" 
                    label="My Bookings" 
                    icon={Calendar} 
                    activeTab={activeTab} 
                    onClick={setActiveTab} 
                  />
                  <NavBtn 
                    id="profile" 
                    label="Profile Settings" 
                    icon={Settings} 
                    activeTab={activeTab} 
                    onClick={setActiveTab} 
                  />
                  <NavBtn 
                    id="payment" 
                    label="Payment Methods" 
                    icon={CreditCard} 
                    activeTab={activeTab} 
                    onClick={setActiveTab} 
                  />
                </nav>

                <button 
                  onClick={onSignOut}
                  className="btn btn-outline-danger w-100 mt-4 d-flex align-items-center justify-content-center gap-2 border-0"
                >
                  <LogOut size={18} /> Logout
                </button>
              </div>
            </div>

            <div className="col-lg-9">
              <div className="card border-0 shadow-sm rounded-4 p-4 min-vh-50">
                {activeTab === 'bookings' && (
                  <div>
                    <h4 className="fw-bold mb-4">Current Bookings</h4>
                    <div className="text-center py-5">
                      <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '60px', height: '60px' }}>
                        <Car size={30} className="text-muted" />
                      </div>
                      <p className="text-secondary">You don't have any active bookings yet.</p>
                      <button className="btn btn-dark px-4 rounded-pill mt-2" onClick={() => window.location.reload()}>
                        Browse Cars
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'profile' && (
                  <div>
                    <h4 className="fw-bold mb-4">Account Security</h4>
                    <div className="p-3 bg-light rounded-3 d-flex align-items-center gap-3">
                      <ShieldCheck className="text-success" />
                      <div>
                        <div className="fw-bold">Identity Verified</div>
                        <div className="small text-muted">Your account is secured with 2FA</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default UserDashboard;