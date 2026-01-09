import React, { useState } from 'react';
import { Row, Col, Form, Button, Collapse } from 'react-bootstrap';
import { Filter as FilterIcon, X, SlidersHorizontal, Calendar, Crown, Zap, Flame, Compass, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Filter = ({ filters, onFilterChange, onClearFilters }) => {
  const [isOpen, setIsOpen] = useState(false);

  const carTypes = [
    { value: '', label: 'All', icon: <Compass size={16} />, color: '#fff' },
    { value: 'luxury', label: 'Luxury', icon: <Crown size={16} />, color: '#fbbf24' },
    { value: 'sports', label: 'Sports', icon: <Flame size={16} />, color: '#ef4444' },
    { value: 'suv', label: 'SUV', icon: <ShieldCheck size={16} />, color: '#10b981' },
    { value: 'electric', label: 'Electric', icon: <Zap size={16} />, color: '#06b6d4' },
  ];

  const hasActiveFilters = filters.type || (filters.budget && (filters.budget[0] > 0 || filters.budget[1] < 1000));

  return (
    <div className="filter-wrapper">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;500;700&display=swap');

          .filter-wrapper {
            font-family: 'Space Grotesk', sans-serif;
            position: relative;
            padding: 2px;
            background: linear-gradient(135deg, rgba(251, 191, 36, 0.3) 0%, transparent 50%, rgba(251, 191, 36, 0.1) 100%);
            border-radius: 32px;
            overflow: hidden;
          }

          .filter-glass-panel {
            background: radial-gradient(circle at top left, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.98));
            backdrop-filter: blur(40px);
            border-radius: 30px;
            padding: 30px;
            color: white;
            position: relative;
            z-index: 1;
          }

          /* Extraordinary animated beam border */
          .filter-wrapper::after {
            content: "";
            position: absolute;
            top: -50%; left: -50%; width: 200%; height: 200%;
            background: conic-gradient(from 0deg, transparent, #fbbf24, transparent 30%);
            animation: rotateBeam 6s linear infinite;
            z-index: 0;
          }

          @keyframes rotateBeam {
            100% { transform: rotate(360deg); }
          }

          .luxury-input {
            background: rgba(255, 255, 255, 0.03) !important;
            border: 1px solid rgba(255, 255, 255, 0.08) !important;
            color: #fff !important;
            border-radius: 16px !important;
            padding: 14px !important;
            font-size: 0.9rem;
            transition: 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .luxury-input:focus {
            background: rgba(251, 191, 36, 0.05) !important;
            border-color: #fbbf24 !important;
            box-shadow: 0 0 20px rgba(251, 191, 36, 0.15) !important;
          }

          .type-pill {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.05);
            color: #94a3b8;
            border-radius: 16px;
            padding: 12px 24px;
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: 0.4s all;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 10px;
          }

          .type-pill:hover {
            background: rgba(255, 255, 255, 0.08);
            transform: translateY(-2px);
            color: #fff;
          }

          .type-pill.active {
            background: #fff;
            color: #000;
            font-weight: 700;
            box-shadow: 0 10px 25px rgba(255, 255, 255, 0.2);
          }

          .budget-display {
            font-size: 1.8rem;
            font-weight: 300;
            background: linear-gradient(to right, #fff, #fbbf24);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }

          .range-slider {
            -webkit-appearance: none;
            width: 100%;
            background: transparent;
          }

          .range-slider::-webkit-slider-runnable-track {
            background: rgba(255, 255, 255, 0.05);
            height: 4px;
            border-radius: 2px;
          }

          .range-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            height: 20px; width: 20px;
            background: #fbbf24;
            border-radius: 50%;
            cursor: pointer;
            margin-top: -8px;
            box-shadow: 0 0 15px #fbbf24;
          }

          .floating-icon {
            animation: float 3s ease-in-out infinite;
          }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
        `}
      </style>

      <div className="filter-glass-panel">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <div className="d-flex align-items-center gap-4">
            <div className="floating-icon" style={{ color: '#fbbf24' }}>
              <SlidersHorizontal size={28} strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="mb-0 fw-bold" style={{ letterSpacing: '-1px' }}>Selection Portal</h4>
              <p className="mb-0 text-muted small uppercase tracking-widest">Filter by Excellence</p>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <AnimatePresence>
              {hasActiveFilters && (
                <motion.button 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="btn btn-link text-warning text-decoration-none small fw-bold"
                  onClick={onClearFilters}
                >
                  CLEAR SESSION
                </motion.button>
              )}
            </AnimatePresence>
            <Button 
              variant="outline-warning" 
              className="rounded-pill px-4 py-2 border-opacity-25"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={18}/> : <FilterIcon size={18}/>}
              <span className="ms-2 d-none d-md-inline">ADJUST</span>
            </Button>
          </div>
        </div>

        <Collapse in={isOpen}>
          <div>
            <Row className="g-5">
              <Col lg={3} md={6}>
                <div className="group-container">
                  <Form.Label className="text-warning small fw-bold mb-3 tracking-widest">
                    <Calendar size={14} className="me-2"/> COMMENCEMENT
                  </Form.Label>
                  <Form.Control
                    type="date"
                    value={filters.startDate}
                    onChange={(e) => onFilterChange({ ...filters, startDate: e.target.value })}
                    className="luxury-input"
                  />
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="group-container">
                  <Form.Label className="text-warning small fw-bold mb-3 tracking-widest">
                    <Calendar size={14} className="me-2"/> CONCLUSION
                  </Form.Label>
                  <Form.Control
                    type="date"
                    value={filters.endDate}
                    onChange={(e) => onFilterChange({ ...filters, endDate: e.target.value })}
                    className="luxury-input"
                  />
                </div>
              </Col>

              <Col lg={6}>
                <Form.Label className="text-warning small fw-bold mb-3 tracking-widest">VIRTUAL GARAGE</Form.Label>
                <div className="d-flex flex-wrap gap-3">
                  {carTypes.map((type) => (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      key={type.value}
                      onClick={() => onFilterChange({ ...filters, type: type.value })}
                      className={`type-pill ${filters.type === type.value ? 'active' : ''}`}
                    >
                      <span style={{ color: filters.type === type.value ? '#000' : type.color }}>
                        {type.icon}
                      </span>
                      {type.label}
                    </motion.div>
                  ))}
                </div>
              </Col>

              <Col lg={12}>
                <div className="mt-4 p-4 rounded-4" style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)' }}>
                  <div className="d-flex justify-content-between align-items-end mb-4">
                    <div>
                      <Form.Label className="text-warning small fw-bold mb-1 tracking-widest">DAILY VALUATION</Form.Label>
                      <div className="budget-display">
                        ${filters.budget[0]} <span style={{ fontSize: '1rem', color: '#475569' }}>to</span> ${filters.budget[1]}
                      </div>
                    </div>
                    <div className="text-end text-muted small">
                      Limit: $1,000 / Day
                    </div>
                  </div>
                  <Form.Range
                    min="0"
                    max="1000"
                    step="50"
                    value={filters.budget[1]}
                    onChange={(e) => onFilterChange({ ...filters, budget: [filters.budget[0], parseInt(e.target.value)] })}
                    className="range-slider"
                  />
                </div>
              </Col>
            </Row>
          </div>
        </Collapse>
      </div>
    </div>
  );
};

export default Filter;
