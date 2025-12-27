import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { Container, Row, Col } from "react-bootstrap";
import { Gauge, Fuel, Zap, ChevronRight, Sparkles, Car } from "lucide-react";

const FleetPage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  // Enhanced animation variants for a more luxurious reveal
  const containerVars = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.4 }
    }
  };

  const cardVars = {
    hidden: { opacity: 0, y: 80, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  useEffect(() => {
    const fetchFleet = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/cars");
        setCars(response.data);
      } catch (error) {
        console.error("Showroom connection failed:", error);
      } finally {
        setTimeout(() => setLoading(false), 1000);
      }
    };
    fetchFleet();
  }, []);

  return (
    <section className="luxury-showroom">
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Playfair+Display:wght@400;600&family=Inter:wght@300;400;500&display=swap');

        .luxury-showroom {
          background: linear-gradient(to bottom, #000000, #0a0a0f);
          min-height: 100vh;
          padding: 120px 0 140px;
          color: #e5e5e5;
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
        }

        .section-header {
          text-align: center;
          margin-bottom: 100px;
          position: relative;
        }

        .section-header::after {
          content: '';
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #d4af37, transparent);
        }

        .subtitle {
          font-family: 'Playfair Display', serif;
          font-size: 1.2rem;
          letter-spacing: 4px;
          text-transform: uppercase;
          color: #d4af37;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .luxe-title {
          font-family: 'Cinzel Decorative', cursive;
          font-size: clamp(3rem, 8vw, 6rem);
          background: linear-gradient(135deg, #ffffff 0%, #d4af37 50%, #ffffff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
          margin: 0;
        }

        .car-card {
          background: linear-gradient(145deg, rgba(20, 20, 30, 0.6), rgba(10, 10, 20, 0.8));
          backdrop-filter: blur(20px);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 24px;
          overflow: hidden;
          position: relative;
          transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
          height: 100%;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }

        .car-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          border-radius: 24px;
          padding: 2px;
          background: linear-gradient(45deg, transparent, rgba(212, 175, 55, 0.1), transparent);
          -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.6s;
        }

        .car-card:hover::before {
          opacity: 1;
        }

        .car-card:hover {
          transform: translateY(-20px) scale(1.02);
          border-color: #d4af37;
          box-shadow: 0 30px 60px rgba(212, 175, 55, 0.15);
        }

        .image-container {
          position: relative;
          height: 300px;
          overflow: hidden;
        }

        .car-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 1s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .car-card:hover .car-image {
          transform: scale(1.15);
        }

        .overlay-badge {
          position: absolute;
          top: 24px;
          left: 24px;
          background: rgba(212, 175, 55, 0.15);
          backdrop-filter: blur(10px);
          border: 1px solid #d4af37;
          color: #d4af37;
          padding: 8px 16px;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 1px;
        }

        .price-tag {
          position: absolute;
          bottom: 24px;
          right: 24px;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(12px);
          border: 1px solid #d4af37;
          padding: 12px 20px;
          border-radius: 50px;
          font-family: 'Playfair Display', serif;
          color: #d4af37;
          font-size: 1.4rem;
          font-weight: 600;
        }

        .car-info {
          padding: 40px;
        }

        .car-name {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          margin-bottom: 20px;
          color: #ffffff;
        }

        .spec-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          margin-bottom: 30px;
        }

        .spec-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 0.95rem;
          opacity: 0.8;
        }

        .spec-item svg {
          color: #d4af37;
          flex-shrink: 0;
        }

        .btn-reserve {
          width: 100%;
          background: transparent;
          border: 2px solid #d4af37;
          color: #d4af37;
          padding: 16px;
          font-family: 'Playfair Display', serif;
          font-size: 1rem;
          letter-spacing: 2px;
          border-radius: 50px;
          transition: all 0.5s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-weight: 600;
        }

        .btn-reserve:hover {
          background: #d4af37;
          color: #000000;
          transform: scale(1.05);
        }

        .loader-wrap {
          height: 80vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 30px;
        }

        .loader-spinner {
          width: 80px;
          height: 80px;
          border: 4px solid rgba(212, 175, 55, 0.2);
          border-top-color: #d4af37;
          border-radius: 50%;
        }

        @media (max-width: 768px) {
          .image-container {
            height: 220px;
          }
          .car-info {
            padding: 30px;
          }
          .car-name {
            font-size: 1.6rem;
          }
          .spec-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 576px) {
          .luxury-showroom {
            padding: 100px 0 80px;
          }
          .section-header {
            margin-bottom: 60px;
          }
        }
      `}</style>

      <Container fluid="xl">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="subtitle"
          >
            <Sparkles size={20} />
            EXCLUSIVE CURATED COLLECTION
            <Sparkles size={20} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="luxe-title"
          >
            AVAILABLE VELOCITY
          </motion.h1>
        </div>

        {loading ? (
          <div className="loader-wrap">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="loader-spinner"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{ fontFamily: 'Playfair Display', fontSize: '1.4rem', color: '#d4af37', letterSpacing: '3px' }}
            >
              PREPARING THE SHOWROOM...
            </motion.p>
          </div>
        ) : (
          <motion.div
            variants={containerVars}
            initial="hidden"
            animate="visible"
          >
            <Row className="g-5">
              {cars.map((car) => (
                <Col key={car._id} xl={4} lg={6} md={6} sm={12}>
                  <motion.div variants={cardVars} className="car-card">
                    <div className="image-container">
                      <img src={car.image || "/placeholder-luxury-car.jpg"} alt={car.name} className="car-image" />
                      <div className="overlay-badge">
                        <Car size={16} /> LUXURY
                      </div>
                      <div className="price-tag">
                        ${car.pricePerDay} <span style={{ fontSize: '0.9rem' }}>/ DAY</span>
                      </div>
                    </div>

                    <div className="car-info">
                      <h3 className="car-name">{car.name}</h3>
                      <div className="spec-grid">
                        <div className="spec-item">
                          <Zap size={18} />
                          <span>{car.type || "Electric / Hybrid"}</span>
                        </div>
                        <div className="spec-item">
                          <Fuel size={18} />
                          <span>Premium Unleaded</span>
                        </div>
                        <div className="spec-item">
                          <Gauge size={18} />
                          <span>0-60 in 3.2s</span>
                        </div>
                        <div className="spec-item">
                          <Car size={18} />
                          <span>Automatic Transmission</span>
                        </div>
                      </div>

                      <button
                        className="btn-reserve"
                        onClick={() => (window.location.href = `/book/${car._id}`)}
                      >
                        RESERVE EXPERIENCE <ChevronRight size={18} />
                      </button>
                    </div>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </motion.div>
        )}
      </Container>
    </section>
  );
};

export default FleetPage;