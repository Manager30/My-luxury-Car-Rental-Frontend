import React from 'react';
import { Container, Row, Col, Button, Card, Badge } from 'react-bootstrap';
import { Star, Users, Fuel, Settings, ShieldCheck, ArrowLeft, Zap, CheckCircle } from 'lucide-react';

const CarDetails = ({ car, onBack, onReserve }) => {
  if (!car) {
    return (
      <div className="vh-100 d-flex flex-column align-items-center justify-content-center bg-dark text-white">
        <h2 className="display-4 fw-bold">Vehicle Not Found</h2>
        <Button onClick={onBack} className="btn-luxury mt-4 px-5">Back to Fleet</Button>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-dark text-white pb-5">
      <style>
        {`
          .details-hero-img {
            height: 60vh;
            width: 100%;
            object-fit: cover;
            mask-image: linear-gradient(to bottom, black 70%, transparent 100%);
            -webkit-mask-image: linear-gradient(to bottom, black 70%, transparent 100%);
          }

          .glass-sticky-card {
            background: rgba(30, 41, 59, 0.7);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(251, 191, 36, 0.2);
            border-radius: 28px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          }

          .spec-card-luxury {
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 20px;
            transition: all 0.3s ease;
          }

          .spec-card-luxury:hover {
            background: rgba(251, 191, 36, 0.05);
            border-color: rgba(251, 191, 36, 0.3);
            transform: translateY(-5px);
          }

          .btn-reserve-ultra {
            background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%);
            border: none;
            color: black;
            font-weight: 800;
            letter-spacing: 1px;
            padding: 18px;
            border-radius: 16px;
            transition: all 0.3s ease;
          }

          .btn-reserve-ultra:hover {
            transform: scale(1.02);
            box-shadow: 0 0 30px rgba(251, 191, 36, 0.4);
          }

          .feature-item-luxury {
            background: rgba(255, 255, 255, 0.02);
            border-radius: 12px;
            padding: 12px 20px;
            margin-bottom: 10px;
            border-left: 3px solid #fbbf24;
          }

          .text-gradient-gold {
            background: linear-gradient(180deg, #ffffff 0%, #fbbf24 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
        `}
      </style>

      {/* Parallax-style Image Header */}
      <div className="position-relative">
        <img src={car.image} alt={car.name} className="details-hero-img" />
        <Container className="position-absolute top-0 start-50 translate-middle-x pt-5">
           <Button variant="link" onClick={onBack} className="text-white d-flex align-items-center gap-2 text-decoration-none opacity-75 hover-opacity-100">
            <ArrowLeft size={20} />
            <span className="fw-bold text-uppercase small">Back to Collection</span>
          </Button>
        </Container>
      </div>

      <Container style={{ marginTop: '-120px' }} className="position-relative z-index-3">
        <Row className="g-5">
          <Col lg={8}>
            <div className="mb-5">
              <Badge bg="warning" text="dark" className="mb-3 px-3 py-2 rounded-pill fw-bold">
                PREMIER SELECTION
              </Badge>
              <h1 className="display-3 fw-bold mb-2">{car.brand}</h1>
              <h2 className="display-5 fw-light text-gradient-gold mb-4">{car.name}</h2>
              
              <div className="d-flex align-items-center gap-4 mb-5">
                <div className="d-flex align-items-center gap-2">
                  <Star fill="#fbbf24" className="text-warning" size={24} />
                  <span className="fs-4 fw-bold">{car.rating} <small className="text-muted fw-normal">/ 5.0</small></span>
                </div>
                <div className="vr opacity-25"></div>
                <div className="text-muted fw-medium">Year: {car.year || 2025}</div>
                <div className="vr opacity-25"></div>
                <div className="text-muted fw-medium text-capitalize">{car.type}</div>
              </div>

              <p className="fs-5 text-muted mb-5 leading-relaxed" style={{ maxWidth: '700px' }}>
                Indulge in an unparalleled driving experience. The {car.name} is engineered for those 
                who demand nothing less than perfection. From its hand-stitched interior to its 
                formidable {car.fuelType} engine, every detail is a testament to automotive excellence.
              </p>

              <h4 className="fw-bold mb-4 text-uppercase small tracking-widest text-warning">Specifications</h4>
              <Row className="g-3 mb-5">
                {[
                  { icon: <Users size={24} />, label: 'Capacity', value: `${car.seats} Seats` },
                  { icon: <Fuel size={24} />, label: 'Energy', value: car.fuelType },
                  { icon: <Settings size={24} />, label: 'Gearbox', value: car.transmission },
                  { icon: <Zap size={24} />, label: 'Power', value: 'High Performance' },
                ].map((spec, i) => (
                  <Col md={3} sm={6} key={i}>
                    <div className="spec-card-luxury p-4 text-center">
                      <div className="text-warning mb-3 d-flex justify-content-center">{spec.icon}</div>
                      <p className="small text-uppercase text-muted fw-bold mb-1">{spec.label}</p>
                      <p className="fw-bold mb-0 text-white">{spec.value}</p>
                    </div>
                  </Col>
                ))}
              </Row>

              <h4 className="fw-bold mb-4 text-uppercase small tracking-widest text-warning">Included Luxuries</h4>
              <Row className="g-3">
                {(car.features || ['Bespoke Sound System', 'Adaptive Cruise Control', 'Natural Grain Leather', 'Ambient Lighting']).map((feature, index) => (
                  <Col md={6} key={index}>
                    <div className="feature-item-luxury d-flex align-items-center gap-3">
                      <CheckCircle className="text-warning" size={18} />
                      <span className="fw-medium">{feature}</span>
                    </div>
                  </Col>
                ))}
              </Row>
            </div>
          </Col>

          <Col lg={4}>
            <div className="sticky-top" style={{ top: '100px' }}>
              <div className="glass-sticky-card p-4 p-xl-5">
                <div className="mb-4">
                  <p className="small fw-bold text-uppercase text-warning mb-1">Standard Rate</p>
                  <div className="d-flex align-items-baseline gap-2">
                    <h2 className="display-4 fw-bold mb-0">${car.pricePerDay || car.price}</h2>
                    <span className="text-muted">/ day</span>
                  </div>
                </div>

                <hr className="opacity-10 my-4" />

                <div className="space-y-3 mb-4">
                  <div className="d-flex align-items-center gap-3 text-muted small mb-3">
                    <ShieldCheck className="text-success" size={20} />
                    <span>Complimentary Platinum Insurance</span>
                  </div>
                  <div className="d-flex align-items-center gap-3 text-muted small mb-3">
                    <CheckCircle className="text-success" size={20} />
                    <span>Flexible 24h Cancellation</span>
                  </div>
                  <div className="d-flex align-items-center gap-3 text-muted small">
                    <Zap className="text-success" size={20} />
                    <span>Instant Reservation Confirmation</span>
                  </div>
                </div>

                <Button className="btn-reserve-ultra w-100 mb-3" onClick={() => onReserve(car)}>
                  CONFIRM RESERVATION
                </Button>

                <p className="text-center text-muted x-small mb-0 px-3">
                  Price includes all local taxes and service fees. 
                  Secure encrypted checkout.
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CarDetails;