import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Star, Settings, Fuel, ArrowUpRight } from 'lucide-react';

const CarCard = ({ car, onBook }) => {
  return (
    <Card className="luxury-car-card h-100 border-0 overflow-hidden position-relative">
      <style>{`
        .luxury-car-card {
          background: rgba(15, 23, 42, 0.75);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(251, 191, 36, 0.15);
          border-radius: 20px;
          transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
        }

        .luxury-car-card:hover {
          transform: translateY(-10px);
          border-color: rgba(251, 191, 36, 0.4);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.7);
        }

        .car-image-wrapper {
          position: relative;
          height: 180px;
          overflow: hidden;
        }

        .car-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s ease;
        }

        .luxury-car-card:hover .car-image {
          transform: scale(1.1);
        }

        .price-tag {
          position: absolute;
          bottom: 12px;
          right: 12px;
          background: linear-gradient(135deg, #fbbf24, #f59e0b);
          color: #000;
          font-weight: 800;
          padding: 6px 14px;
          border-radius: 12px;
          z-index: 2;
        }

        .book-btn {
          border: 2px solid #fbbf24;
          color: #fbbf24;
          background: transparent;
          font-weight: 700;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .book-btn:hover:not(:disabled) {
          background: #fbbf24;
          color: #000;
        }
      `}</style>

      <div className="car-image-wrapper">
        <img src={car.image} alt={car.name} className="car-image" />
        <div className="price-tag">${car.pricePerDay}/day</div>
      </div>

      <div className="p-4 d-flex flex-column flex-grow-1">
        <p className="text-warning small mb-1 fw-bold text-uppercase">{car.brand}</p>
        <h4 className="text-white mb-2">{car.name}</h4>
        
        <div className="d-flex align-items-center gap-2 text-warning mb-3">
          <Star size={16} fill="currentColor" />
          <span>{car.rating || '5.0'}</span>
        </div>

        <div className="d-flex gap-3 text-secondary small mb-4">
          <span className="d-flex align-items-center gap-1"><Settings size={14} /> {car.transmission}</span>
          <span className="d-flex align-items-center gap-1"><Fuel size={14} /> {car.fuelType}</span>
        </div>

        <Button 
          className="book-btn w-100 mt-auto"
          onClick={() => onBook(car)}
          disabled={car.available === false}
        >
          {car.available === false ? 'Reserved' : 'Book Now'} <ArrowUpRight size={18} />
        </Button>
      </div>
    </Card>
  );
};

export default CarCard;
