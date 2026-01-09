import { useState, useMemo } from 'react';
import Filter from '../components/Filter';
import CarGrid from '../components/CarGrid';
import BookingModal from '../components/BookingModal';
import { carsData } from '../data/cars';
import { Sparkles, SlidersHorizontal, Info } from 'lucide-react';
import { Button } from '../components/ui/button';

const Cars = () => {
  const [filters, setFilters] = useState({
    type: '',
    budget: [0, 1000],
    startDate: '',
    endDate: ''
  });
  const [selectedCar, setSelectedCar] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredCars = useMemo(() => {
    return carsData.filter((car) => {
      const matchesType = !filters.type || car.type === filters.type;
      const matchesPrice = car.pricePerDay >= filters.budget[0] && car.pricePerDay <= filters.budget[1];
      return matchesType && matchesPrice;
    });
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      type: '',
      budget: [0, 1000],
      startDate: '',
      endDate: ''
    });
  };

  const handleBook = (car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  return (
    <div className="min-vh-100 bg-light">
      <main className="pt-5 pb-5 position-relative overflow-hidden">
        <div className="position-absolute top-0 end-0 rounded-circle blur" style={{
          width: '500px',
          height: '500px',
          backgroundColor: 'rgba(var(--bs-primary-rgb), 0.05)',
          transform: 'translateY(-50%) translateX(25%)',
          pointerEvents: 'none'
        }} />
        <div className="position-absolute bottom-0 start-0 rounded-circle blur" style={{
          width: '400px',
          height: '400px',
          backgroundColor: 'rgba(13, 110, 253, 0.05)',
          transform: 'translateY(25%) translateX(-25%)',
          pointerEvents: 'none'
        }} />

        <div className="container px-3 position-relative">

          <div className="mb-4" style={{maxWidth: '720px'}}>
            <div className="d-inline-flex align-items-center gap-2 px-2 py-1 rounded-pill bg-light border mb-3">
              <Sparkles className="text-primary" style={{width: '14px', height: '14px'}} />
              <span className="small fw-bold text-uppercase text-muted" style={{letterSpacing: '0.2em'}}>Premium Selection</span>
            </div>

            <h1 className="display-1 fw-bold text-dark mb-3" style={{letterSpacing: '-0.02em', lineHeight: '0.9'}}>
              The Modern <br />
              <span className="text-primary">Luxury Fleet</span>
            </h1>

            <p className="text-muted lead" style={{maxWidth: '560px'}}>
              From silent electric powerhouses to roaring masterpieces, find the vehicle that matches your ambition.
            </p>
          </div>

          <div className="mb-4">
            <div className="card p-2 rounded border shadow">
              <Filter
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
              />
            </div>
          </div>

          <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 mb-4 px-2">
            <div className="d-flex align-items-center gap-3">
              <div className="rounded-circle bg-success" style={{width: '8px', height: '8px', animation: 'pulse 2s infinite'}} />
              <p className="small fw-bold text-dark text-uppercase mb-0">
                Currently Showing: <span className="text-primary">{filteredCars.length} Exclusive Vehicles</span>
              </p>
            </div>

            <div className="d-flex align-items-center gap-2 small fw-bold text-muted bg-light px-3 py-2 rounded-pill border">
              <Info style={{width: '14px', height: '14px'}} />
              Prices include premium insurance and concierge delivery
            </div>
          </div>

          <div className="position-relative" style={{minHeight: '400px'}}>
            {filteredCars.length > 0 ? (
              <div>
                <CarGrid cars={filteredCars} onBook={handleBook} />
              </div>
            ) : (
              <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
                <div className="p-3 rounded-circle bg-light mb-3">
                  <SlidersHorizontal className="text-muted opacity-25" style={{width: '40px', height: '40px'}} />
                </div>
                <h3 className="h4 fw-bold">No matches found</h3>
                <p className="text-muted mt-2" style={{maxWidth: '300px'}}>
                  Try adjusting your filters or price range to discover more from our collection.
                </p>
                <Button
                  variant="link"
                  onClick={handleClearFilters}
                  className="mt-3 fw-bold text-primary text-decoration-none"
                >
                  Reset all filters
                </Button>
              </div>
            )}
          </div>

        </div>
      </main>

      <BookingModal
        car={selectedCar}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Cars;
