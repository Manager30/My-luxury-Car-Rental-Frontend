import React from 'react';
import { Row, Col } from 'react-bootstrap';
import CarCard from './CarCard';

const CarGrid = ({ cars, onBook }) => {
  if (!cars || cars.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="text-muted fs-5">No luxury vehicles available at this time.</p>
      </div>
    );
  }

  return (
    <Row className="g-4">
      {cars.map((car) => (
        <Col key={car._id || car.id} lg={4} md={6}>
          <CarCard car={car} onBook={onBook} />
        </Col>
      ))}
    </Row>
  );
};

export default CarGrid;
