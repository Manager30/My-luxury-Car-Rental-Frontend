import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Globe, MessageSquare, ArrowUpRight, Clock } from 'lucide-react';

const Support = () => {
  const contacts = [
    { label: "Private Line", val: "+234 813 646 8012", icon: <Phone />, sub: "Available 24/7" },
    { label: "Email Liaison", val: "cybmanager.dev @gmail.com", icon: <Mail />, sub: "60min Response" },
    { label: "Global Hub", val: "London / Monaco / Dubai/ Nigerian", icon: <Globe />, sub: "World-wide Dispatch" },
    { label: "Secure Chat", val: "Encrypted Portal", icon: <MessageSquare />, sub: "Instant Connectivity" }
  ];

  return (
    <div className="min-h-screen" style={{ background: "#020617", width: "100%" }}>
      {/* Clearance for Fixed Navbar */}
      <div className="pt-5 mt-5"></div>
      <div className="pt-lg-5 mt-lg-5"></div>

      <style>{`
        .support-card-wide {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(251, 191, 36, 0.1);
          border-radius: 20px;
          padding: 2.5rem;
          transition: all 0.4s ease;
          height: 100%;
        }
        .support-card-wide:hover {
          border-color: #fbbf24;
          background: rgba(251, 191, 36, 0.05);
          transform: translateY(-8px);
        }
      `}</style>

      <div className="container-fluid px-4 px-md-5 pb-5">
        <div className="row align-items-center mb-5 mb-lg-12">
          <div className="col-lg-8">
            <motion.h1 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="display-2 font-serif italic text-white"
            >
              Concierge <span className="text-warning">Manager</span>
            </motion.h1>
            <p className="text-secondary fs-4 font-light">Bespoke assistance for the modern elite.</p>
          </div>
          <div className="col-lg-4 text-lg-end d-none d-lg-block">
            <div className="d-inline-flex align-items-center gap-3 py-2 px-4 rounded-pill border border-warning border-opacity-20 text-warning">
              <Clock size={18} /> <span className="small fw-bold uppercase tracking-widest">Always Active</span>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {contacts.map((c, i) => (
            <div key={i} className="col-12 col-sm-6 col-xl-3">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="support-card-wide d-flex flex-column"
              >
                <div className="text-warning mb-4 bg-warning bg-opacity-10 p-3 rounded-circle w-fit">
                  {c.icon}
                </div>
                <p className="small text-secondary tracking-widest uppercase mb-1">{c.label}</p>
                <h4 className="text-white mb-3 fw-bold">{c.val}</h4>
                <div className="mt-auto pt-4 border-top border-white border-opacity-5 d-flex justify-content-between align-items-center">
                  <span className="text-warning small italic opacity-75">{c.sub}</span>
                  <ArrowUpRight size={18} className="text-warning" />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Support;