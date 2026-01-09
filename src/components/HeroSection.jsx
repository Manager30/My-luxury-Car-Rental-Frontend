import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { MapPin, Car, Search, Sparkles, ArrowRight } from 'lucide-react';

const HeroSection = ({ onSearch }) => {
  const [searchData, setSearchData] = useState({
    location: '',
    startDate: '',
    endDate: '',
    carType: '',
  });

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({ ...prev, [field]: value }));
  };

  const carTypes = [
    { value: '', label: 'All Categories' },
    { value: 'luxury', label: 'Luxury Sedan' },
    { value: 'sports', label: 'Hypercar' },
    { value: 'suv', label: 'Prestige SUV' },
    { value: 'electric', label: 'Electric Elite' },
  ];

  return (
    <section className="hero-fullscreen position-relative overflow-hidden">
      <style>
        {`
          .hero-fullscreen {
            min-height: 100dvh;
            width: 100vw;
            background: linear-gradient(rgba(2, 6, 23, 0.75), rgba(2, 6, 23, 0.85)), 
                        url('https://thumbs.dreamstime.com/b/futuristic-luxury-sports-car-lights-trails-moving-high-speed-over-night-city-background-powerful-acceleration-310539350.jpg');
            background-size: cover;
            background-position: center;
            background-attachment: fixed;
            padding-top: 90px; /* Space for fixed navbar */
            display: flex;
            align-items: center;
            position: relative;
          }

          /* Enchanting subtle particle animation */
          .hero-particles {
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: radial-gradient(circle at 30% 20%, rgba(251, 191, 36, 0.08) 0%, transparent 30%),
                        radial-gradient(circle at 70% 80%, rgba(251, 191, 36, 0.06) 0%, transparent 40%);
            pointer-events: none;
            animation: float 20s infinite linear;
            opacity: 0.6;
          }

          @keyframes float {
            0% { transform: translate(0, 0) rotate(0deg); }
            100% { transform: translate(30px, -30px) rotate(5deg); }
          }

          .hero-content {
            position: relative;
            z-index: 3;
            padding: 40px 20px;
          }

          .badge {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            background: rgba(251, 191, 36, 0.12);
            border: 1px solid rgba(251, 191, 36, 0.3);
            border-radius: 50px;
            padding: 14px 28px;
            color: #fbbf24;
            font-size: 0.9rem;
            font-weight: 700;
            letter-spacing: 0.15em;
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            margin-bottom: 32px;
          }

          .main-headline {
            font-size: clamp(3.5rem, 8vw, 6.5rem);
            line-height: 1.05;
            font-weight: 800;
            letter-spacing: -0.03em;
            background: linear-gradient(180deg, #ffffff 0%, #fbbf24 70%, #d97706 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 16px;
          }

          .subtitle {
            font-size: 1.4rem;
            font-weight: 300;
            color: #cbd5e1;
            max-width: 800px;
            margin: 0 auto 60px;
            letter-spacing: 0.02em;
            opacity: 0.9;
          }

          .glass-panel {
            background: rgba(15, 23, 42, 0.75);
            backdrop-filter: blur(32px);
            -webkit-backdrop-filter: blur(32px);
            border: 1px solid rgba(251, 191, 36, 0.2);
            border-radius: 32px;
            padding: 48px 40px;
            box-shadow: 0 40px 100px rgba(0, 0, 0, 0.9),
                        inset 0 0 60px rgba(251, 191, 36, 0.05);
            max-width: 1300px;
            margin: 0 auto;
          }

          .search-input-group {
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 20px;
            padding: 20px 24px;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          }

          .search-input-group:focus-within {
            border-color: #fbbf24;
            background: rgba(255, 255, 255, 0.08);
            box-shadow: 0 0 40px rgba(251, 191, 36, 0.3);
            transform: translateY(-4px);
          }

          .input-label {
            font-size: 0.75rem;
            letter-spacing: 0.12em;
            color: #94a3b8;
            margin-bottom: 8px;
            font-weight: 700;
            text-transform: uppercase;
          }

          .custom-field {
            background: transparent !important;
            border: none !important;
            color: #ffffff !important;
            font-size: 1.1rem;
            font-weight: 500;
          }

          .custom-field::placeholder { color: #64748b; }

          .search-btn {
            background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%);
            color: #000;
            border: none;
            border-radius: 20px;
            padding: 24px;
            font-weight: 700;
            font-size: 1.1rem;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            box-shadow: 0 15px 40px rgba(251, 191, 36, 0.4);
            transition: all 0.4s ease;
          }

          .search-btn:hover {
            transform: translateY(-6px) scale(1.03);
            box-shadow: 0 25px 60px rgba(251, 191, 36, 0.6);
          }

          .brands {
            gap: 40px;
            margin-top: 48px;
          }

          .brand-tag {
            color: #94a3b8;
            font-size: 0.9rem;
            font-weight: 800;
            letter-spacing: 0.2em;
            transition: color 0.3s ease;
          }

          .brand-tag:hover {
            color: #fbbf24;
          }

          @media (max-width: 991px) {
            .glass-panel { padding: 40px 24px; border-radius: 24px; }
            .hero-fullscreen { padding-top: 80px; }
          }

          @media (max-width: 576px) {
            .main-headline { font-size: clamp(2.8rem, 10vw, 4.5rem); }
            .glass-panel { padding: 32px 20px; }
          }
        `}
      </style>

      <div className="hero-particles"></div>

      <Container className="hero-content">
        <Row className="justify-content-center text-center">
          <Col lg={12}>
            <div className="badge mx-auto">
              <Sparkles size={18} />
              <span>ESTABLISHED 2025 • PREMIER CAR RENTALS</span>
            </div>

            <h1 className="main-headline">
              ManagerDriveLuxe
              <br />
              <span style={{ fontWeight: 300, fontSize: '0.65em', display: 'block', marginTop: '8px', background: 'linear-gradient(180deg, #cbd5e1 0%, #64748b 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Elevate Your Journey
              </span>
            </h1>

            <p className="subtitle">
              Curated excellence. Unmatched performance. Experience the world's most exclusive automotive fleet tailored to your destination.
            </p>

            <div className="glass-panel">
              <Row className="g-4 align-items-end">
                <Col lg={3} md={6}>
                  <div className="search-input-group">
                    <span className="input-label">Destination</span>
                    <div className="d-flex align-items-center gap-3">
                      <MapPin size={20} className="text-warning" />
                      <Form.Control
                        type="text"
                        placeholder="City or airport"
                        className="custom-field"
                        value={searchData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                      />
                    </div>
                  </div>
                </Col>

                <Col lg={4} md={6}>
                  <div className="search-input-group h-100">
                    <Row className="g-3">
                      <Col xs={5}>
                        <span className="input-label">Pick Up</span>
                        <Form.Control
                          type="date"
                          className="custom-field"
                          value={searchData.startDate}
                          onChange={(e) => handleInputChange('startDate', e.target.value)}
                        />
                      </Col>
                      <Col xs={2} className="d-flex align-items-end justify-content-center pb-3">
                        <ArrowRight size={18} className="text-muted" />
                      </Col>
                      <Col xs={5}>
                        <span className="input-label">Return</span>
                        <Form.Control
                          type="date"
                          className="custom-field"
                          value={searchData.endDate}
                          onChange={(e) => handleInputChange('endDate', e.target.value)}
                        />
                      </Col>
                    </Row>
                  </div>
                </Col>

                <Col lg={2} md={6}>
                  <div className="search-input-group">
                    <span className="input-label">Fleet</span>
                    <div className="d-flex align-items-center gap-3">
                      <Car size={20} className="text-warning" />
                      <Form.Select className="custom-field" value={searchData.carType} onChange={(e) => handleInputChange('carType', e.target.value)}>
                        {carTypes.map(type => (
                          <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                      </Form.Select>
                    </div>
                  </div>
                </Col>

                <Col lg={3} md={6}>
                  <Button className="search-btn w-100 h-100" onClick={() => onSearch(searchData)}>
                    <Search size={22} />
                    Discover Availability
                  </Button>
                </Col>
              </Row>

              <div className="brands d-flex justify-content-center">
                {['BENTLEY', 'LAMBORGHINI', 'FERRARI', 'ROLLS ROYCE', 'PORSCHE'].map(brand => (
                  <span key={brand} className="brand-tag">{brand}</span>
                ))}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;
