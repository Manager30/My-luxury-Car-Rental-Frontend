import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button, Collapse } from 'react-bootstrap';
import { Menu, X, Settings, Calendar, User, Car, LogOut, ChevronRight, UserPlus } from 'lucide-react';

const NavbarComponent = ({
  user,
  onSignInClick,
  onSignUpClick,
  onSignOut,
  onAdminClick,
  onBookingsClick,
  onLogoClick,
  onGetStarted,
  onExperienceClick, // Added for Experience component view
  onSupportClick     // Added for Support component view
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // LOGIC: High-level handler to ensure Admin stays in Management View
  const handleAdminBookingAction = () => {
    if (user?.role === 'admin') {
      onBookingsClick(); 
      if (isOpen) setIsOpen(false);
    }
  };

  // Helper to close mobile menu after clicking a link
  const handleMobileNav = (action) => {
    action();
    setIsOpen(false);
  };

  return (
    <Navbar expand="lg" className={`fixed-top transition-all duration-500`} variant="dark">
      <style>{`
        .nav-glass {
          background: ${isScrolled 
            ? 'rgba(15, 23, 42, 0.88)' 
            : 'rgba(15, 23, 42, 0.45)'};
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid ${isScrolled ? 'rgba(255,255,255,0.09)' : 'rgba(255,255,255,0.06)'};
          border-radius: 999px;
          margin: ${isScrolled ? '10px 1rem' : '20px 1.5rem'};
          padding: 0.55rem 1.5rem;
          box-shadow: ${isScrolled ? '0 10px 30px rgba(0,0,0,0.4)' : 'none'};
          transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .nav-link-custom { color: white !important; font-size: 0.875rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; padding: 0.55rem 1.1rem !important; position: relative; transition: all 0.3s ease; cursor: pointer; border: none; background: transparent; }
        .nav-link-custom:hover { color: #fbbf24 !important; }
        .nav-link-custom::after { content: ''; position: absolute; bottom: 4px; left: 50%; width: 0; height: 2px; background: #fbbf24; transition: all 0.35s ease; transform: translateX(-50%); border-radius: 2px; }
        .nav-link-custom:hover::after { width: 24px; }
        .btn-auth-signin { color: white; border: 1px solid rgba(255,255,255,0.18); background: transparent; border-radius: 999px; padding: 0.5rem 1.3rem; font-size: 0.82rem; font-weight: 700; text-transform: uppercase; transition: all 0.3s ease; display: flex; align-items: center; gap: 6px; }
        .btn-auth-signin:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.4); }
        .btn-auth-signup { background: rgba(251,191,36,0.08); color: #fbbf24; border: 1px solid rgba(251,191,36,0.35); border-radius: 999px; padding: 0.5rem 1.3rem; font-size: 0.82rem; font-weight: 700; text-transform: uppercase; transition: all 0.3s ease; display: flex; align-items: center; gap: 6px; }
        .btn-auth-signup:hover { background: rgba(251,191,36,0.22); border-color: #fbbf24; }
        .btn-luxury-action { background: linear-gradient(135deg, #fbbf24, #f59e0b); color: #0f172a !important; border: none; border-radius: 999px; padding: 0.6rem 1.6rem; font-size: 0.85rem; font-weight: 800; text-transform: uppercase; box-shadow: 0 4px 20px rgba(251,191,36,0.35); transition: all 0.32s ease; }
        .btn-luxury-action:hover { transform: translateY(-1px) scale(1.03); box-shadow: 0 10px 30px rgba(251,191,36,0.5); }
        .user-badge { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.09); padding: 0.4rem 1rem; border-radius: 999px; color: white; font-size: 0.85rem; font-weight: 600; }
        .admin-pill { background: rgba(251,191,36,0.09); color: #fbbf24; border: 1px solid rgba(251,191,36,0.25); font-size: 0.72rem; padding: 0.25rem 0.9rem; border-radius: 999px; font-weight: 700; transition: all 0.3s ease; cursor: pointer; }
        .admin-pill:hover { background: rgba(251,191,36,0.25); transform: translateY(-1px); }
        @media (max-width: 991px) { .nav-glass { border-radius: 16px; margin: 12px 1rem; } }
      `}</style>

      <Container fluid className="px-3 px-lg-4">
        <div className="nav-glass d-flex align-items-center justify-content-between w-100">
          <div onClick={onLogoClick} className="d-flex align-items-center" style={{ cursor: 'pointer' }}>
            <div className="bg-warning rounded-circle d-flex align-items-center justify-content-center" style={{ width: '42px', height: '42px' }}>
              <Car className="text-dark" size={22} />
            </div>
            <span className="ms-2 fw-bold text-white fs-5 tracking-tight">DRIVE<span className="text-warning">LUXE</span></span>
          </div>

          <Navbar.Collapse id="navbar-nav" className="flex-grow-1">
            <Nav className="mx-auto d-none d-lg-flex gap-1">
              <Nav.Link onClick={onLogoClick} className="nav-link-custom">Fleet</Nav.Link>
              
              {user?.role === 'admin' ? (
                <Nav.Link onClick={handleAdminBookingAction} className="nav-link-custom text-warning">Reservations</Nav.Link>
              ) : (
                <Nav.Link onClick={onExperienceClick} className="nav-link-custom">Experience</Nav.Link>
              )}
              
              <Nav.Link onClick={onSupportClick} className="nav-link-custom">Support</Nav.Link>
            </Nav>

            <div className="d-flex align-items-center gap-3 ms-lg-auto">
              {user?.role === 'admin' && (
                <div className="d-none d-xl-flex gap-2">
                  <span className="admin-pill d-flex align-items-center gap-1" onClick={onAdminClick}><Settings size={13} /> Admin</span>
                  <span className="admin-pill d-flex align-items-center gap-1" onClick={handleAdminBookingAction}><Calendar size={13} /> Bookings</span>
                </div>
              )}

              {user ? (
                <div className="d-flex align-items-center gap-3">
                  <div className="user-badge d-flex align-items-center gap-2"><User size={15} className="text-warning" /> {user.fullName?.split(' ')[0]}</div>
                  <Button variant="link" onClick={onSignOut} className="p-0 text-white opacity-60 hover-opacity-100 border-0"><LogOut size={18} /></Button>
                </div>
              ) : (
                <div className="d-flex align-items-center gap-2">
                  <Button className="btn-auth-signin d-none d-md-flex" onClick={onSignInClick}><User size={15} /> Sign In</Button>
                  <Button className="btn-auth-signup d-none d-lg-flex" onClick={onSignUpClick}><UserPlus size={15} /> Sign Up</Button>
                  <Button className="btn-luxury-action d-flex align-items-center gap-2" onClick={onGetStarted}>Reserve <ChevronRight size={16} /></Button>
                </div>
              )}
            </div>
          </Navbar.Collapse>

          <Navbar.Toggle as="div" className="border-0 p-0 d-lg-none">
            <Button variant="link" className="text-white p-1" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X size={26} /> : <Menu size={26} />}</Button>
          </Navbar.Toggle>
        </div>
      </Container>

      <Collapse in={isOpen}>
        <div className="d-lg-none px-4 pb-4">
          <div className="bg-dark bg-opacity-90 border border-white border-opacity-10 rounded-4 p-4 shadow-lg" style={{ backdropFilter: 'blur(20px)' }}>
            <Nav className="flex-column gap-3 mb-4 text-center">
              <Nav.Link onClick={() => handleMobileNav(onLogoClick)} className="text-white fs-5 fw-bold py-2">Fleet</Nav.Link>
              
              {user?.role === 'admin' ? (
                <>
                  <Nav.Link onClick={() => handleMobileNav(onAdminClick)} className="text-warning fs-5 fw-bold py-2">Admin Panel</Nav.Link>
                  <Nav.Link onClick={() => handleMobileNav(handleAdminBookingAction)} className="text-warning fs-5 fw-bold py-2">Manage Bookings</Nav.Link>
                </>
              ) : (
                <>
                  <Nav.Link onClick={() => handleMobileNav(onExperienceClick)} className="text-white fs-5 fw-bold py-2">Experience</Nav.Link>
                  <Nav.Link onClick={() => handleMobileNav(onSupportClick)} className="text-white fs-5 fw-bold py-2">Support</Nav.Link>
                </>
              )}
            </Nav>

            {user ? (
              <div className="d-grid gap-3">
                <div className="user-badge text-center mb-2 py-3">{user.fullName}</div>
                <Button variant="outline-light" className="rounded-pill py-3 fw-bold" onClick={onSignOut}>Sign Out</Button>
              </div>
            ) : (
              <div className="d-grid gap-3">
                <Button className="btn-auth-signin rounded-pill py-3 fw-bold justify-content-center" onClick={onSignInClick}>Sign In</Button>
                <Button className="btn-auth-signup rounded-pill py-3 fw-bold justify-content-center" onClick={onSignUpClick}>Sign Up</Button>
                <Button className="btn-luxury-action rounded-pill py-3 fw-bold mt-2" onClick={onGetStarted}>Reserve Now</Button>
              </div>
            )}
          </div>
        </div>
      </Collapse>
    </Navbar>
  );
};

export default NavbarComponent;