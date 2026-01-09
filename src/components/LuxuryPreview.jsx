import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const LuxurySections = () => {
  const sections = [
    {
      id: 'fleet',
      title: 'FLEET',
      subtitle: 'Curated Excellence',
      bg: 'https://cdn.freepixel.com/preview/free-photos-luxury-car-showroom---a-spacious-showroom-with-a-variety-of-luxury-cars-on-display-the-room-is-fille-preview-1004212764.jpg', // Elegant showroom
    },
    {
      id: 'concierge',
      title: 'CONCIERGE',
      subtitle: 'Personalized Perfection',
      bg: 'https://www.italiaconcierge.com/wp-content/uploads/2025/02/reasons-to-choose-a-luxury-concierge-service.png', // Luxury service
    },
    {
      id: 'experience',
      title: 'EXPERIENCE',
      subtitle: 'Unforgettable Journeys',
      bg: 'https://www.thextremexperience.com/wp-content/uploads/2024/03/NOLA-FEB-2024-66-scaled.jpg.webp', // Supercar drive
    },
    {
      id: 'support',
      title: 'SUPPORT',
      subtitle: 'Elite Assistance',
      bg: 'https://www.insignia.com/wp-content/uploads/2024/05/Insignia-Luxury-Concierge-Service-Hero-scaled.jpg', // Premium support
    },
  ];

  return (
    <section className="luxury-sections py-5">
      <style jsx global>{`
        .luxury-sections {
          background: #020617;
          padding: 100px 0;
        }

        .section-card {
          position: relative;
          height: 500px;
          border-radius: 32px;
          overflow: hidden;
          background-size: cover;
          background-position: center;
          cursor: pointer;
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8);
        }

        .section-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(180deg, rgba(2,6,23,0.4) 0%, rgba(2,6,23,0.85) 100%);
          transition: all 0.6s ease;
        }

        .section-card:hover::before {
          background: linear-gradient(180deg, rgba(2,6,23,0.3) 0%, rgba(251,191,36,0.15) 100%);
        }

        .section-card:hover {
          transform: translateY(-20px) scale(1.03);
          box-shadow: 0 40px 100px rgba(251, 191, 36, 0.3);
        }

        .card-content {
          position: absolute;
          bottom: 60px;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          color: white;
          z-index: 2;
          width: 100%;
          padding: 0 40px;
        }

        .section-title {
          font-size: clamp(3rem, 6vw, 5rem);
          font-weight: 900;
          letter-spacing: -0.03em;
          background: linear-gradient(180deg, #ffffff 0%, #fbbf24 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 12px;
        }

        .section-subtitle {
          font-size: 1.4rem;
          font-weight: 300;
          color: #cbd5e1;
          letter-spacing: 0.05em;
        }

        @media (max-width: 768px) {
          .section-card { height: 400px; margin-bottom: 30px; }
          .card-content { bottom: 40px; }
        }
      `}</style>

      <Container>
        <Row className="g-4 g-lg-5">
          {sections.map((sec) => (
            <Col key={sec.id} md={6} lg={3}>
              <Card className="section-card border-0" style={{ backgroundImage: `url(${sec.bg})` }}>
                <a href={`#${sec.id}`} className="stretched-link" aria-label={`Go to ${sec.title} section`} />
                <div className="card-content">
                  <h2 className="section-title">{sec.title}</h2>
                  <p className="section-subtitle">{sec.subtitle}</p>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default LuxurySections;
