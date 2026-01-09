import { useState, useMemo } from 'react';
import HeroSection from '../components/HeroSection';
import Filter from '../components/Filter';
import CarGrid from '../components/CarGrid';
import BookingModal from '../components/BookingModal';
import { carsData } from '../data/cars';
import { ShieldCheck, Headphones, MapPin, Sparkles } from 'lucide-react';

const Index = () => {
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

  const handleSearch = (searchFilters) => {
    console.log('Search filters:', searchFilters);
    setFilters({
      type: searchFilters.carType || '',
      budget: searchFilters.budget || [0, 1000],
      startDate: searchFilters.startDate || '',
      endDate: searchFilters.endDate || ''
    });

    const element = document.getElementById('cars-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBook = (car) => {
    setSelectedCar(car);
    setIsModalOpen(true);
  };

  return (
    <div className="min-vh-100 bg-light text-dark">
      <main>
        <HeroSection onSearch={handleSearch} />

        <section id="cars-section" className="py-5 position-relative" style={{
          background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)'
        }}>
          <div className="container px-3">
            <div className="text-center mb-5">
              <div className="d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill bg-warning bg-opacity-10 border border-warning border-opacity-25 mb-4">
                <Sparkles className="text-warning" style={{width: '16px', height: '16px'}} />
                <span className="small fw-bold text-uppercase text-warning">✨ Curated Excellence</span>
              </div>
              <h2 className="display-2 fw-bold text-dark mb-3" style={{fontFamily: 'serif'}}>
                Our Premium <span className="text-warning" style={{
                  background: 'linear-gradient(45deg, #ffd700, #ffed4e)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>Fleet</span>
              </h2>
              <p className="text-muted lead mx-auto" style={{
                maxWidth: '672px',
                fontSize: '1.2rem',
                lineHeight: '1.6'
              }}>
                Immerse yourself in automotive perfection. From heart-pounding supercars to serene luxury sedans,
                discover vehicles that redefine excellence and prestige.
              </p>
            </div>

            <div className="card p-3 rounded-4 mb-4 border-0 shadow-lg" style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)'
            }}>
              <Filter
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
              />
            </div>

            <div className="mt-4">
              <CarGrid cars={filteredCars} onBook={handleBook} />
            </div>
          </div>
        </section>

        <section className="py-5 position-relative overflow-hidden" style={{
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f0f23 100%)',
          color: 'white'
        }}>
          <div className="position-absolute top-0 start-0 w-100" style={{
            height: '1px',
            background: 'linear-gradient(to right, transparent, rgba(255,215,0,0.5), transparent)'
          }} />

          <div className="position-absolute top-10 end-10 opacity-5">
            <div style={{
              backgroundImage: 'url(/images/rolls-royce-ghost.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              width: '200px',
              height: '120px',
              borderRadius: '10px',
              transform: 'rotate(15deg)',
              filter: 'blur(2px)'
            }}></div>
          </div>
          <div className="position-absolute bottom-10 start-10 opacity-5">
            <div style={{
              backgroundImage: 'url(/images/bentley-continental-gt.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              width: '180px',
              height: '100px',
              borderRadius: '10px',
              transform: 'rotate(-10deg)',
              filter: 'blur(2px)'
            }}></div>
          </div>

          <div className="container px-3 position-relative">
            <div className="text-center mb-5">
              <h2 className="display-3 fw-bold text-white mb-3" style={{fontFamily: 'serif'}}>
                Why Choose <span className="text-warning" style={{
                  background: 'linear-gradient(45deg, #ffd700, #ffed4e)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: '0 0 20px rgba(255,215,0,0.3)'
                }}>DriveLuxe</span>
              </h2>
              <div className="bg-warning mx-auto rounded-pill" style={{height: '6px', width: '80px'}} />
            </div>

            <div className="row g-4">
              {[
                {
                  title: "Best Price Guarantee",
                  desc: "We ensure luxury remains accessible with competitive daily rates and zero hidden commissions.",
                  icon: ShieldCheck,
                },
                {
                  title: "White-Glove Support",
                  desc: "Our dedicated concierge team is available 24/7 to ensure your journey is flawless from start to finish.",
                  icon: Headphones,
                },
                {
                  title: "National Coverage",
                  desc: "Seamless pickup and drop-off at over 100+ premium locations across the country.",
                  icon: MapPin,
                }
              ].map((feature, idx) => (
                <div key={idx} className="col-12 col-md-4">
                  <div className="card p-4 rounded-4 text-center h-100 border-0" style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <div className="bg-warning d-flex align-items-center justify-content-center mx-auto mb-4 rounded-3" style={{
                      width: '72px',
                      height: '72px',
                      background: 'linear-gradient(45deg, #ffd700, #ffed4e)',
                      boxShadow: '0 8px 25px rgba(255, 215, 0, 0.3)'
                    }}>
                      <feature.icon className="text-dark" style={{width: '36px', height: '36px'}} />
                    </div>
                    <h3 className="h4 fw-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-white-50" style={{lineHeight: '1.6'}}>
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <BookingModal
        car={selectedCar}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Index;
