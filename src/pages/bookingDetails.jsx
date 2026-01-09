import {
  Calendar,
  MapPin,
  CreditCard,
  User,
  ChevronLeft,
  CheckCircle2,
  Clock,
  Car as CarIcon
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { carsData } from '../data/cars';

const BookingDetails = () => {
  const booking = {
    id: "BK-77291",
    status: "Confirmed",
    startDate: "Dec 24, 2025",
    endDate: "Dec 28, 2025",
    pickupLocation: "Lekki Phase 1, Lagos",
    totalPrice: 1800,
    carId: "v1-porsche-911"
  };

  const car = carsData.find(c => c.id === booking.carId);

  return (
    <div className="min-vh-100 bg-light pb-5 pt-5">
      <div className="container px-3" style={{maxWidth: '1140px'}}>

        <button className="btn btn-link text-muted p-0 mb-4 d-inline-flex align-items-center text-decoration-none hover-text-primary transition">
          <ChevronLeft className="me-1" style={{width: '20px', height: '20px'}} />
          Back to Dashboard
        </button>

        <div className="row g-3">

          <div className="col-12 col-lg-8">
            <div className="d-flex flex-column gap-3">
              <div className="card p-4 rounded position-relative overflow-hidden">
                <div className="position-absolute top-0 end-0 p-3">
                  <div className="d-flex align-items-center gap-2 bg-success-subtle text-success px-3 py-2 rounded-pill border border-success-subtle">
                    <CheckCircle2 style={{width: '16px', height: '16px'}} />
                    <span className="small fw-bold text-uppercase">{booking.status}</span>
                  </div>
                </div>

                <h1 className="small fw-bold text-uppercase text-muted mb-2" style={{letterSpacing: '0.3em'}}>Reservation Ticket</h1>
                <h2 className="display-5 fw-bold mb-4">#{booking.id}</h2>

                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <DetailItem
                      icon={Calendar}
                      label="Rental Period"
                      value={`${booking.startDate} — ${booking.endDate}`}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <DetailItem
                      icon={MapPin}
                      label="Pickup Point"
                      value={booking.pickupLocation}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <DetailItem
                      icon={User}
                      label="Renter"
                      value="Alex Johnson"
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <DetailItem
                      icon={Clock}
                      label="Check-in Time"
                      value="10:00 AM"
                    />
                  </div>
                </div>
              </div>

              <div className="card p-3 rounded d-flex align-items-center gap-3 border border-primary-subtle">
                <div className="rounded overflow-hidden bg-light" style={{width: '128px', height: '96px'}}>
                  <img src={car?.image} alt={car?.name} className="img-fluid w-100 h-100" style={{objectFit: 'cover'}} />
                </div>
                <div className="flex-fill">
                  <p className="small fw-bold text-primary text-uppercase mb-0" style={{letterSpacing: '0.1em'}}>{car?.brand}</p>
                  <h3 className="h5 fw-bold mb-0">{car?.name}</h3>
                  <div className="d-flex align-items-center gap-3 mt-2 text-muted small">
                    <span className="d-flex align-items-center gap-1"><CarIcon style={{width: '14px', height: '14px'}} /> {car?.type}</span>
                    <span className="d-flex align-items-center gap-1"><User style={{width: '14px', height: '14px'}} /> {car?.seats} Seats</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="card p-4 rounded sticky-top bg-primary-subtle border border-primary-subtle" style={{top: '2rem'}}>
              <h3 className="h5 fw-bold mb-3">Fare Summary</h3>

              <div className="mb-3">
                <div className="d-flex justify-content-between text-muted mb-2">
                  <span>Daily Rate</span>
                  <span>${car?.pricePerDay}</span>
                </div>
                <div className="d-flex justify-content-between text-muted mb-2">
                  <span>Days</span>
                  <span>4 Days</span>
                </div>
                <div className="d-flex justify-content-between text-muted mb-3">
                  <span>Insurance (Gold)</span>
                  <span>$120.00</span>
                </div>
                <div className="pt-3 border-top d-flex justify-content-between align-items-center">
                  <span className="fw-bold">Total Amount</span>
                  <span className="display-6 fw-bold text-primary">${booking.totalPrice}</span>
                </div>
              </div>

              <Button variant="warning" className="w-100 d-flex align-items-center justify-content-center gap-2 shadow" style={{height: '48px'}}>
                <CreditCard style={{width: '16px', height: '16px'}} /> Download Invoice
              </Button>

              <p className="small text-center text-muted mt-3 mb-0 text-uppercase" style={{letterSpacing: '0.05em'}}>
                Secure payment processed by DriveLuxe Financial
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const DetailItem = ({ icon:  label, value }) => (
  <div className="d-flex align-items-start gap-3">
    <div className="rounded bg-light d-flex align-items-center justify-content-center flex-shrink-0" style={{width: '40px', height: '40px'}}>
      <Icon className="text-primary" style={{width: '20px', height: '20px'}} />
    </div>
    <div>
      <p className="small fw-bold text-uppercase text-muted mb-1" style={{letterSpacing: '0.1em'}}>{label}</p>
      <p className="fw-semibold text-dark mb-0">{value}</p>
    </div>
  </div>
);

export default BookingDetails;
