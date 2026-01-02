import React from 'react';
import { motion } from 'framer-motion';
import { Crown, ShieldCheck, Gem, ArrowUpRight } from 'lucide-react';

const Experience = () => {
  const cards = [
    { title: "The Fleet", icon: <Crown />, text: "Access the world's most exclusive marques, from Phantom to Aventador." },
    { title: "The Security", icon: <ShieldCheck />, text: "Total discretion and white-glove security for every high-profile journey." },
    { title: "The Standard", icon: <Gem />, text: "Every vehicle is master-tuned and detailed to showroom perfection." }
  ];

  return (
    <div className="min-h-screen" style={{ background: "#020617", width: "100%" }}>
      {/* Dynamic Spacer for Navbar clearance */}
      <div className="pt-5 mt-5"></div> 
      <div className="pt-lg-5 mt-lg-5"></div>

      <style>{`
        .glass-card-full {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(25px);
          -webkit-backdrop-filter: blur(25px);
          border: 1px solid rgba(251, 191, 36, 0.15);
          border-radius: 24px;
          transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          color: #f8ead8;
          height: 100%;
          overflow: hidden;
        }
        .glass-card-full:hover {
          transform: translateY(-12px);
          border-color: rgba(251, 191, 36, 0.5);
          box-shadow: 0 40px 80px rgba(0, 0, 0, 0.8);
        }
      `}</style>

      <div className="container-fluid px-4 px-md-5 pb-5">
        <header className="mb-5 mb-lg-10 text-center py-4">
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="display-1 font-serif italic text-white mb-3"
          >
            Unrivalled <span className="text-warning">Prestige</span>
          </motion.h1>
          <div className="h-px w-25 bg-warning mx-auto opacity-30 mb-4" />
          <p className="text-secondary tracking-[0.6em] uppercase small">The Global Standard for Discerning Individuals</p>
        </header>

        <div className="row g-4 justify-content-center">
          {cards.map((card, i) => (
            <div key={i} className="col-12 col-md-6 col-xl-4">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card-full p-5"
              >
                <div className="mb-4 p-3 rounded-circle bg-warning text-dark d-inline-block">
                  {card.icon}
                </div>
                <h3 className="text-white display-6 mb-3 font-serif">{card.title}</h3>
                <p className="fs-5 text-secondary font-light leading-relaxed mb-5">{card.text}</p>
                <div className="mt-auto d-flex align-items-center justify-content-between">
                   <span className="text-warning small fw-bold tracking-widest uppercase">Explore Excellence</span>
                   <ArrowUpRight className="text-warning" size={24} />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;