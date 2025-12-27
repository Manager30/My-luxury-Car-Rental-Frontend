import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Filter from './Filter';
import CarGrid from './CarGrid';
import { Sparkles } from 'lucide-react';

const CarList = ({ cars, onBookCar }) => {
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    type: '',
    budget: [0, 1000]
  });

  const getFilteredCars = () => {
    let filtered = cars;
    if (filters.type) {
      filtered = filtered.filter(car => car.type.toLowerCase() === filters.type.toLowerCase());
    }
    if (filters.budget && filters.budget.length === 2) {
      filtered = filtered.filter(car => car.pricePerDay >= filters.budget[0] && car.pricePerDay <= filters.budget[1]);
    }
    return filtered;
  };

  const handleFilterChange = (newFilters) => setFilters(newFilters);
  const handleClearFilters = () => {
    setFilters({ startDate: '', endDate: '', type: '', budget: [0, 1000] });
  };

  const filteredCars = getFilteredCars();

  return (
    <section id="cars" className="car-list-section">
      <style>
        {`
          .car-list-section {
            padding: 100px 0;
            background: #020617; /* Deep midnight */
            position: relative;
            overflow: hidden;
          }

          /* Enchanted Background Glow */
          .car-list-section::before {
            content: '';
            position: absolute;
            top: 0%;
            left: 50%;
            transform: translateX(-50%);
            width: 80%;
            height: 600px;
            background: radial-gradient(circle, rgba(251, 191, 36, 0.05) 0%, transparent 70%);
            pointer-events: none;
          }

          .section-title-wrapper {
            margin-bottom: 60px;
            position: relative;
            z-index: 2;
          }

          .luxury-subtitle {
            color: #fbbf24;
            letter-spacing: 0.4em;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            display: block;
            margin-bottom: 10px;
          }

          .luxury-title {
            color: #ffffff;
            font-size: clamp(2.5rem, 5vw, 3.5rem);
            font-weight: 800;
            letter-spacing: -0.02em;
          }

          .results-pill {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 8px 20px;
            border-radius: 50px;
            color: #94a3b8;
            font-size: 0.85rem;
            margin-top: 20px;
            backdrop-filter: blur(10px);
          }

          .filter-container-glass {
            background: rgba(15, 23, 42, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 30px;
            padding: 30px;
            margin-bottom: 50px;
            backdrop-filter: blur(20px);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
          }

          .no-results-box {
            padding: 80px 0;
            text-align: center;
            color: #64748b;
          }

          /* Subtle entry animation for the grid */
          .grid-entry {
            animation: slideUpFade 0.8s ease forwards;
          }

          @keyframes slideUpFade {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      <Container>
        <div className="section-title-wrapper text-center">
          <span className="luxury-subtitle">Private Collection</span>
          <h2 className="luxury-title">The World's Finest Fleet</h2>
          
          <div className="results-pill">
            <Sparkles size={14} className="text-warning" />
            <span>Showing {filteredCars.length} Prestigious Vehicles</span>
          </div>
        </div>

        <div className="filter-container-glass">
          <Filter
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </div>

        {filteredCars.length > 0 ? (
          <div className="grid-entry">
            <CarGrid cars={filteredCars} onBook={onBookCar} />
          </div>
        ) : (
          <div className="no-results-box">
            <div className="mb-4">
               <Sparkles size={48} className="opacity-20 mb-3" />
               <h3 className="text-white fw-light">No vehicles match your refined taste.</h3>
               <p>Consider adjusting your filters for more exclusive options.</p>
            </div>
            <button 
              onClick={handleClearFilters}
              className="btn btn-outline-warning rounded-pill px-4"
            >
              Reset Selection
            </button>
          </div>
        )}
      </Container>
    </section>
  );
};

export default CarList;