import { useEffect } from "react";
import { Compass } from "lucide-react";
import { Button } from "../components/ui/button";

const NotFound = () => {
  useEffect(() => {
    console.error(
      "404 Error: Accessing non-existent route:",
      window.location.pathname
    );
  }, []);

  return (
    <div className="d-flex min-vh-100 align-items-center justify-content-center bg-light position-relative overflow-hidden">
      <div className="position-absolute top-50 start-50 rounded-circle blur" style={{
        width: '600px',
        height: '600px',
        backgroundColor: 'rgba(var(--bs-primary-rgb), 0.05)',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none'
      }} />

      <div className="container position-relative px-3">
        <div className="text-center" style={{maxWidth: '672px', margin: '0 auto'}}>
          <div className="mb-3 d-inline-flex align-items-center justify-content-center bg-light border shadow rounded" style={{width: '96px', height: '96px'}}>
            <Compass className="text-primary" style={{width: '48px', height: '48px'}} />
          </div>

          <h1 className="display-1 fw-bold text-dark mb-3" style={{fontSize: '8rem', letterSpacing: '-0.02em'}}>
            404
          </h1>

          <div>
            <h2 className="h2 fw-bold text-dark mb-3">
              Lost your <span className="text-primary">way?</span>
            </h2>
            <p className="text-muted lead mb-4" style={{maxWidth: '496px', margin: '0 auto'}}>
              It seems the road you're looking for doesn't exist. Even the finest drivers take a wrong turn sometimes.
            </p>
          </div>

          <div className="d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3">
            <Button className="btn-primary rounded px-3 fw-bold d-flex align-items-center gap-2" style={{height: '56px'}}>
              Back to Showroom
            </Button>

            <Button variant="outline-secondary" className="btn-outline-secondary rounded px-3 fw-bold" style={{height: '56px'}}>
              Contact Concierge
            </Button>
          </div>
        </div>
      </div>

      <div className="position-absolute bottom-0 start-0 w-100 text-center">
        <p className="small fw-bold text-uppercase text-muted" style={{letterSpacing: '0.4em', opacity: 0.3}}>
          DriveLuxe Navigation System
        </p>
      </div>
    </div>
  );
};

export default NotFound;
