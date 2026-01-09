import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { ShieldCheck, Headset, MapPin, Sparkles } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <ShieldCheck size={32} />,
      title: "Best Price Guarantee",
      description: "We guarantee the best rates on all our premium vehicles with no hidden fees or surprises.",
      accent: "#fbbf24"
    },
    {
      icon: <Headset size={32} />,
      title: "24/7 Concierge Support",
      description: "Round-the-clock white-glove support to assist you with every detail of your journey.",
      accent: "#fbbf24"
    },
    {
      icon: <MapPin size={32} />,
      title: "100+ Global Locations",
      description: "Seamless pick-up and drop-off at prestigious locations and private terminals nationwide.",
      accent: "#fbbf24"
    }
  ];

  return (
    <section className="why-choose-luxe py-5">
      <style>
        {`
          .why-choose-luxe {
            background: #020617;
            position: relative;
            padding: 100px 0;
            overflow: hidden;
          }

          /* Subtle background light effect */
          .why-choose-luxe::after {
            content: '';
            position: absolute;
            bottom: -10%;
            right: -5%;
            width: 500px;
            height: 500px;
            background: radial-gradient(circle, rgba(251, 191, 36, 0.03) 0%, transparent 70%);
            z-index: 1;
          }

          .feature-card-luxury {
            background: rgba(255, 255, 255, 0.02);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 30px;
            padding: 40px;
            height: 100%;
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            z-index: 2;
          }

          .feature-card-luxury:hover {
            transform: translateY(-15px);
            background: rgba(255, 255, 255, 0.04);
            border-color: rgba(251, 191, 36, 0.3);
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
          }

          .icon-circle {
            width: 70px;
            height: 70px;
            background: linear-gradient(135deg, rgba(251, 191, 36, 0.1) 0%, rgba(251, 191, 36, 0.05) 100%);
            border: 1px solid rgba(251, 191, 36, 0.2);
            border-radius: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #fbbf24;
            margin-bottom: 25px;
            transition: all 0.5s ease;
          }

          .feature-card-luxury:hover .icon-circle {
            background: #fbbf24;
            color: #000;
            transform: scale(1.1) rotate(5deg);
            box-shadow: 0 0 20px rgba(251, 191, 36, 0.4);
          }

          .luxury-heading {
            font-size: 2.5rem;
            font-weight: 800;
            color: #fff;
            letter-spacing: -1px;
            margin-bottom: 15px;
          }

          .gold-text-gradient {
            background: linear-gradient(180deg, #fff 30%, #fbbf24 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 900;
          }

          .feature-title {
            color: #f8fafc;
            font-weight: 700;
            font-size: 1.25rem;
            margin-bottom: 15px;
          }

          .feature-desc {
            color: #94a3b8;
            line-height: 1.7;
            font-size: 0.95rem;
          }
        `}
      </style>

      <Container>
        <div className="text-center mb-5 pb-4 position-relative z-index-2">
          <span className="text-warning fw-bold small text-uppercase tracking-widest d-block mb-2">
            The DriveLuxe Advantage
          </span>
          <h2 className="luxury-heading">
            Why Choose <span className="gold-text-gradient">DriveLuxe</span>
          </h2>
          <div className="d-flex justify-content-center mt-3">
            <div style={{ width: '50px', height: '2px', background: '#fbbf24' }}></div>
          </div>
        </div>

        <Row className="g-4">
          {features.map((item, index) => (
            <Col lg={4} md={6} key={index}>
              <div className="feature-card-luxury">
                <div className="icon-circle">
                  {item.icon}
                </div>
                <h3 className="feature-title">{item.title}</h3>
                <p className="feature-desc">
                  {item.description}
                </p>
                
                <div className="position-absolute bottom-0 end-0 p-4 opacity-10">
                   <Sparkles size={40} className="text-warning" />
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
