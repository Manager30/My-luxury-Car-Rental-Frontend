import React from 'react';
import { Modal, Button, Table, Badge } from 'react-bootstrap';

const AdminBookingModal = ({ show, onHide, bookings, cars, onMarkReturned }) => {
  const getCarName = (carId) => {
    const car = cars.find(c => c.id === carId);
    return car ? car.name : 'Unknown';
  };

  return (
    <Modal show={show} onHide={onHide} size="xl" centered backdrop="static">
      <style jsx global>{`
        /* Ultimate Luxury Modal Styling */
        .elite-admin-modal .modal-content {
          background: transparent;
          border: none;
          border-radius: 36px;
          overflow: hidden;
          box-shadow: 0 80px 200px rgba(0, 0, 0, 0.95);
        }

        .elite-admin-modal .modal-header {
          background: rgba(15, 23, 42, 0.92);
          backdrop-filter: blur(48px);
          -webkit-backdrop-filter: blur(48px);
          border-bottom: 1px solid rgba(251, 191, 36, 0.5);
          padding: 40px 56px;
          text-align: center;
        }

        .elite-admin-modal .modal-title {
          font-size: 3rem;
          font-weight: 900;
          letter-spacing: -0.04em;
          background: linear-gradient(90deg, #fbbf24 0%, #ffffff 30%, #fbbf24 60%, #d97706 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 0 0 40px rgba(251, 191, 36, 0.6);
          position: relative;
        }

        .elite-admin-modal .modal-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 150px;
          height: 3px;
          background: linear-gradient(90deg, transparent, #fbbf24, transparent);
          box-shadow: 0 0 20px #fbbf24;
        }

        .elite-admin-modal .btn-close {
          filter: brightness(3);
          opacity: 0.8;
          transition: all 0.5s ease;
        }

        .elite-admin-modal .btn-close:hover {
          opacity: 1;
          transform: rotate(180deg) scale(1.3);
        }

        .elite-admin-modal .modal-body {
          background: linear-gradient(rgba(2, 6, 23, 0.94), rgba(2, 6, 23, 0.98)),
                      url('https://encyclopedia.pub/media/common/202212/mceclip2-638d6b07f094f.png'); /* Top Rolls-Royce Phantom interior */
          background-size: cover;
          background-position: center center;
          background-attachment: fixed;
          padding: 48px;
          position: relative;
          color: #ffffff !important;
        }

        .elite-admin-modal .modal-body::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(15, 23, 42, 0.65);
          backdrop-filter: blur(16px);
          pointer-events: none;
          z-index: 0;
        }

        /* Enhanced gold shimmer */
        .elite-shimmer {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: 
            radial-gradient(circle at 10% 20%, rgba(251, 191, 36, 0.15) 0%, transparent 30%),
            radial-gradient(circle at 90% 80%, rgba(251, 191, 36, 0.12) 0%, transparent 35%),
            radial-gradient(circle at 50% 50%, rgba(251, 191, 36, 0.08) 0%, transparent 40%);
          animation: eliteFloat 35s infinite linear;
          pointer-events: none;
          z-index: 1;
          opacity: 0.9;
        }

        @keyframes eliteFloat {
          0% { transform: translate(0, 0) rotate(0deg); }
          100% { transform: translate(60px, -60px) rotate(12deg); }
        }

        .elite-admin-modal table {
          position: relative;
          z-index: 2;
          background: transparent;
        }

        .elite-admin-modal th {
          background: rgba(15, 23, 42, 0.9) !important;
          color: #fbbf24 !important;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          font-size: 0.95rem;
          padding: 28px 24px;
          border-bottom: 4px solid #fbbf24;
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .elite-admin-modal td {
          background: rgba(15, 23, 42, 0.65) !important;
          color: #f1f5f9 !important;
          padding: 28px 24px;
          border: none;
          transition: all 0.6s ease;
        }

        .elite-admin-modal tr:hover td {
          background: rgba(251, 191, 36, 0.25) !important;
          color: #ffffff !important;
          box-shadow: 0 0 50px rgba(251, 191, 36, 0.4);
          transform: translateY(-4px);
        }

        .elite-badge {
          padding: 12px 24px;
          border-radius: 50px;
          font-weight: 800;
          font-size: 1rem;
          box-shadow: 0 12px 40px rgba(0,0,0,0.5);
        }

        .elite-badge-success {
          background: linear-gradient(135deg, #10b981, #059669);
        }

        .elite-badge-warning {
          background: linear-gradient(135deg, #f59e0b, #d97706);
          color: #000;
        }

        .elite-mark-btn {
          background: linear-gradient(135deg, #fbbf24, #f59e0b, #d97706);
          border: none;
          border-radius: 24px;
          padding: 14px 32px;
          font-weight: 800;
          color: #000;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          box-shadow: 0 15px 50px rgba(251, 191, 36, 0.7);
          transition: all 0.5s ease;
        }

        .elite-mark-btn:hover {
          transform: translateY(-10px) scale(1.1);
          box-shadow: 0 30px 80px rgba(251, 191, 36, 0.9);
        }

        .elite-admin-modal .modal-footer {
          background: rgba(15, 23, 42, 0.92);
          backdrop-filter: blur(48px);
          border-top: 1px solid rgba(251, 191, 36, 0.5);
          padding: 32px 56px;
        }

        .elite-close-btn {
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(251, 191, 36, 0.4);
          color: white;
          padding: 16px 48px;
          border-radius: 24px;
          font-weight: 700;
          letter-spacing: 0.06em;
          transition: all 0.5s ease;
        }

        .elite-close-btn:hover {
          background: #fbbf24;
          color: #000;
          transform: translateY(-6px);
          box-shadow: 0 20px 50px rgba(251, 191, 36, 0.6);
        }
      `}</style>

      <Modal.Header closeButton className="border-0 elite-admin-modal">
        <Modal.Title className="mx-auto">Elite Booking Command Center</Modal.Title>
      </Modal.Header>

      <Modal.Body className="position-relative elite-admin-modal">
        <div className="elite-shimmer"></div>
        <Table responsive hover className="text-center">
          <thead>
            <tr>
              <th>ID</th>
              <th>Fleet</th>
              <th>Client</th>
              <th>Email</th>
              <th>Start</th>
              <th>End</th>
              <th>Duration</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr>
                <td colSpan="10" className="text-center py-5 opacity-80" style={{fontSize: '1.2rem'}}>
                  No elite bookings active at this moment.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking.id}>
                  <td><strong>#MDL{booking.id.toString().padStart(4, '0')}</strong></td>
                  <td><strong>{getCarName(booking.carId)}</strong></td>
                  <td>{booking.name}</td>
                  <td>{booking.email}</td>
                  <td>{booking.startDate}</td>
                  <td>{booking.endDate}</td>
                  <td>{booking.days} days</td>
                  <td><strong>${booking.totalPrice.toLocaleString()}</strong></td>
                  <td>
                    <Badge className={`elite-badge ${booking.returned ? 'elite-badge-success' : 'elite-badge-warning'}`}>
                      {booking.returned ? 'Returned' : 'Active'}
                    </Badge>
                  </td>
                  <td>
                    {!booking.returned && (
                      <Button className="elite-mark-btn" onClick={() => onMarkReturned(booking.id)}>
                        Mark Returned
                      </Button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </Modal.Body>

      <Modal.Footer className="elite-admin-modal">
        <Button className="elite-close-btn mx-auto" onClick={onHide}>
          Close Command Center
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AdminBookingModal;