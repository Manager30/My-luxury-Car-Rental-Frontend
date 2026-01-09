import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="luxury-footer">
      <style >{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@300;400;600&display=swap');

        .luxury-footer {
          --gold: #d4af37;
          --gold-light: #f9f4e8;
          --platinum: #f1f5f9;
          --deep-navy: #0f172a;
          --glass-bg: rgba(15, 23, 42, 0.65);

          font-family: 'Inter', sans-serif;
          background: linear-gradient(var(--glass-bg), var(--glass-bg)),
                      url('https://images.pexels.com/photos/3807688/pexels-photo-3807688.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          padding: 120px 0 50px;
          color: var(--platinum);
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(212, 175, 55, 0.15);
        }

        .luxury-footer::before {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.12), transparent 50%),
                      radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.08), transparent 50%);
          backdrop-filter: blur(12px);
          z-index: 1;
          pointer-events: none;
        }

        .footer-content {
          position: relative;
          z-index: 2;
        }

        .brand-logo {
          font-family: 'Playfair Display', serif;
          font-size: 2.8rem;
          font-weight: 700;
          color: #ffffff;
          letter-spacing: -0.03em;
          margin-bottom: 1.5rem;
          display: inline-block;
          background: linear-gradient(to right, #ffffff, var(--gold));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .brand-logo span {
          font-style: italic;
          font-weight: 400;
        }

        .brand-subtitle {
          font-weight: 300;
          line-height: 1.9;
          color: #cbd5e1;
          font-size: 1rem;
          max-width: 420px;
          margin-bottom: 2rem;
        }

        .footer-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          color: #ffffff;
          margin-bottom: 2rem;
          letter-spacing: 0.08em;
          position: relative;
          display: inline-block;
        }

        .footer-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 60px;
          height: 2px;
          background: var(--gold);
        }

        .footer-link {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.98rem;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
          opacity: 0.9;
        }

        .footer-link:hover {
          color: var(--gold);
          transform: translateX(10px);
          opacity: 1;
        }

        .social-icon {
          width: 48px;
          height: 48px;
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--platinum);
          transition: all 0.5s ease;
          background: rgba(212, 175, 55, 0.05);
          backdrop-filter: blur(4px);
        }

        .social-icon:hover {
          border-color: var(--gold);
          color: var(--gold);
          background: rgba(212, 175, 55, 0.15);
          box-shadow: 0 10px 25px rgba(212, 175, 55, 0.25);
          transform: translateY(-6px) scale(1.05);
        }

        .contact-card {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(212, 175, 55, 0.15);
          padding: 32px;
          border-radius: 24px;
          backdrop-filter: blur(12px);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }

        .contact-item {
          display: flex;
          gap: 20px;
          margin-bottom: 24px;
          align-items: flex-start;
        }

        .contact-icon {
          color: var(--gold);
          flex-shrink: 0;
        }

        .contact-text {
          color: #cbd5e1;
          line-height: 1.7;
        }

        .footer-divider {
          border-top: 1px solid rgba(212, 175, 55, 0.2);
          margin: 80px 0 40px;
          position: relative;
        }

        .footer-divider::before {
          content: '';
          position: absolute;
          top: -1px;
          left: 50%;
          transform: translateX(-50%);
          width: 120px;
          height: 2px;
          background: var(--gold);
        }

        .copyright-text {
          font-size: 0.85rem;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          font-weight: 400;
        }

        .bottom-link {
          font-size: 0.8rem;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          transition: color 0.3s ease;
        }

        .bottom-link:hover {
          color: var(--gold);
        }

        @media (max-width: 768px) {
          .brand-logo {
            font-size: 2.2rem;
          }
          .contact-card {
            padding: 24px;
          }
        }
      `}</style>

      <Container className="footer-content">
        <Row className="g-5 align-items-start">
          <Col lg={4} md={12}>
            <div className="pe-lg-5">
              <h2 className="brand-logo">Drive<span>Luxe</span></h2>
              <p className="brand-subtitle">
                Curating the world's most prestigious automotive experiences. 
                Beyond mere rental, we unlock a lifestyle of unparalleled elegance, 
                exquisite craftsmanship, and absolute performance.
              </p>
              <div className="d-flex gap-4">
                <a href="#" className="social-icon" aria-label="Facebook"><Facebook size={20} /></a>
                <a href="#" className="social-icon" aria-label="Twitter"><Twitter size={20} /></a>
                <a href="#" className="social-icon" aria-label="Instagram"><Instagram size={20} /></a>
                <a href="#" className="social-icon" aria-label="Youtube"><Youtube size={20} /></a>
              </div>
            </div>
          </Col>

          <Col lg={2} md={4} sm={6}>
            <h5 className="footer-title">Navigation</h5>
            <div className="d-flex flex-column">
              <a href="#home" className="footer-link">The Gallery</a>
              <a href="#cars" className="footer-link">The Fleet</a>
              <a href="#about" className="footer-link">Our Heritage</a>
              <a href="#contact" className="footer-link">Concierge</a>
            </div>
          </Col>

          <Col lg={2} md={4} sm={6}>
            <h5 className="footer-title">Privileges</h5>
            <div className="d-flex flex-column">
              <a href="#" className="footer-link">VIP Chauffeur</a>
              <a href="#" className="footer-link">Luxury Leasing</a>
              <a href="#" className="footer-link">Corporate Club</a>
              <a href="#" className="footer-link">Airport Meet</a>
            </div>
          </Col>

          <Col lg={4} md={4}>
            <div className="contact-card">
              <h5 className="footer-title">Global Presence</h5>
              <div className="contact-item">
                <MapPin size={24} className="contact-icon" />
                <div className="contact-text">
                  123 Elysian Way<br />
                  Beverly Hills, CA 90210<br />
                  United States
                </div>
              </div>
              <div className="contact-item">
                <Mail size={24} className="contact-icon" />
                <div className="contact-text">cybmanager.dev@gmail.com</div>
              </div>
              <div className="contact-item">
                <Phone size={24} className="contact-icon" />
                <div className="contact-text">+234 (8136468012) LUXE-001</div>
              </div>
            </div>
          </Col>
        </Row>

        <div className="footer-divider"></div>

        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <p className="copyright-text mb-0">
              © {currentYear} DRIVELUXE PRIVATE COLLECTIONS. ALL RIGHTS RESERVED.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end mt-4 mt-md-0">
            <div className="d-flex justify-content-center justify-content-md-end gap-5">
              <a href="#" className="bottom-link">Privacy Policy</a>
              <a href="#" className="bottom-link">Terms of Service</a>
              <a href="#" className="bottom-link">Cookie Policy</a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
