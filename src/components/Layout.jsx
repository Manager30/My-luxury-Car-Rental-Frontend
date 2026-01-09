import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';

const Layout = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="d-flex min-vh-100 flex-column flex-md-row">
      {!isMobile && (
        <aside className="d-none d-md-block bg-light border-end" style={{ width: '250px' }}>
          <div className="p-3">
            <h5 className="fw-bold">Menu</h5>
          </div>
        </aside>
      )}

      <main className="flex-grow-1 p-3 p-md-4">
        <Container fluid>
          {children}
        </Container>
      </main>

      {isMobile && (
        <nav className="d-md-none fixed-bottom bg-white border-top">
          <div className="d-flex justify-content-around p-2">
            <span>Home</span>
            <span>Cars</span>
            <span>Profile</span>
          </div>
        </nav>
      )}
    </div>
  );
};

export default Layout;
