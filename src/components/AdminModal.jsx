import React, { useState } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap';
import { Sparkles, X } from 'lucide-react';

const AdminModal = ({ show, onHide, onAddCar }) => {
  // FIXED: Initialized fields to match Backend Zod Schema
  const [formData, setFormData] = useState({
    name: '', 
    brand: '', 
    description: '', 
    pricePerDay: '',
    type: 'Supercar', // Default set to match dropdown
    image: '', 
    rating: '5.0', 
    seats: '2',
    transmission: 'Automatic', 
    fuelType: 'Petrol', 
    year: new Date().getFullYear(), // Added year as backend requires it
    available: true
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.brand || !formData.pricePerDay || !formData.image) {
      setError('Please fill in the essential prestige details (Name, Brand, Price, and Image URL).');
      return;
    }

    // FIXED: Ensure numbers are actually numbers before sending
    const submissionData = {
      ...formData,
      pricePerDay: Number(formData.pricePerDay),
      seats: Number(formData.seats),
      year: Number(formData.year),
      rating: Number(formData.rating)
    };

    onAddCar(submissionData);
    
    // Reset form
    setFormData({ 
      name: '', brand: '', description: '', pricePerDay: '', 
      type: 'Supercar', image: '', rating: '5.0', seats: '2', 
      transmission: 'Automatic', fuelType: 'Petrol', 
      year: new Date().getFullYear(), available: true 
    });
    setError('');
    onHide();
  };

  return (
    <Modal 
      show={show} 
      onHide={onHide} 
      size="lg" 
      centered 
      backdrop="static"
      style={{ zIndex: 10000 }} 
      contentClassName="elite-acquisition-content"
    >
      <style>
        {`
          .elite-acquisition-content {
            background: #020617 !important;
            border: 1px solid rgba(251, 191, 36, 0.3) !important;
            border-radius: 40px !important;
            overflow: hidden;
            box-shadow: 0 0 80px rgba(0,0,0,0.9);
          }

          .acquisition-header {
            background: linear-gradient(to bottom, #0f172a, #020617);
            border-bottom: 1px solid rgba(251, 191, 36, 0.2) !important;
            padding: 40px !important;
          }

          .acquisition-title {
            font-family: 'Playfair Display', serif;
            font-weight: 900;
            font-size: 2.5rem;
            text-align: center;
            width: 100%;
            background: linear-gradient(180deg, #FFFFFF 0%, #fbbf24 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            letter-spacing: -1px;
          }

          .acquisition-body {
            padding: 40px !important;
            background: radial-gradient(circle at center, rgba(251, 191, 36, 0.03) 0%, transparent 70%);
          }

          .prestige-input {
            background: rgba(255, 255, 255, 0.03) !important;
            border: 1px solid rgba(255, 255, 255, 0.1) !important;
            color: white !important;
            border-radius: 15px !important;
            padding: 12px 20px !important;
            transition: all 0.3s ease !important;
          }

          .prestige-input:focus {
            border-color: #fbbf24 !important;
            background: rgba(251, 191, 36, 0.05) !important;
            box-shadow: 0 0 20px rgba(251, 191, 36, 0.2) !important;
            transform: translateY(-2px);
          }

          .prestige-label {
            color: #fbbf24 !important;
            font-weight: 700;
            text-transform: uppercase;
            font-size: 0.75rem;
            letter-spacing: 1.5px;
            margin-bottom: 8px;
            display: flex;
            align-items: center;
            gap: 8px;
          }

          .acquisition-footer {
            border-top: 1px solid rgba(255,255,255,0.05) !important;
            padding: 30px 40px !important;
            background: #020617;
          }

          .btn-acquire {
            background: linear-gradient(135deg, #fbbf24, #d97706);
            color: black;
            font-weight: 900;
            text-transform: uppercase;
            letter-spacing: 1px;
            border: none;
            padding: 15px 40px;
            border-radius: 50px;
            box-shadow: 0 10px 30px rgba(251, 191, 36, 0.3);
            transition: all 0.3s ease;
          }

          .btn-acquire:hover {
            transform: translateY(-3px) scale(1.02);
            box-shadow: 0 15px 40px rgba(251, 191, 36, 0.5);
            background: #fbbf24;
          }

          .custom-close {
            background: rgba(255,255,255,0.1);
            border: none;
            color: white;
            padding: 8px;
            border-radius: 50%;
            transition: all 0.3s;
          }

          .custom-close:hover {
            background: #ef4444;
            transform: rotate(90deg);
          }
        `}
      </style>

      <Modal.Header className="acquisition-header d-flex justify-content-between align-items-center">
        <div className="acquisition-title">FLEET ACQUISITION</div>
        <button className="custom-close" onClick={onHide}><X size={20}/></button>
      </Modal.Header>

      <Modal.Body className="acquisition-body">
        {error && <Alert variant="danger" className="bg-danger text-white border-0 rounded-4 mb-4">{error}</Alert>}
        
        <Form onSubmit={handleSubmit}>
          <div className="row g-4">
            <div className="col-md-6">
              <Form.Label className="prestige-label"><Sparkles size={14}/> Vehicle Model</Form.Label>
              <Form.Control className="prestige-input" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Aventador SVJ" required />
            </div>
            
            <div className="col-md-6">
              <Form.Label className="prestige-label">Manufacturer</Form.Label>
              <Form.Control className="prestige-input" name="brand" value={formData.brand} onChange={handleChange} placeholder="e.g. Lamborghini" required />
            </div>

            <div className="col-12">
              <Form.Label className="prestige-label">Curated Description</Form.Label>
              <Form.Control as="textarea" rows={3} className="prestige-input" name="description" value={formData.description} onChange={handleChange} placeholder="Describe the driving experience..." />
            </div>

            <div className="col-md-4">
              <Form.Label className="prestige-label">Daily Rate ($)</Form.Label>
              <Form.Control type="number" className="prestige-input" name="pricePerDay" value={formData.pricePerDay} onChange={handleChange} required />
            </div>

            <div className="col-md-4">
              <Form.Label className="prestige-label">Class</Form.Label>
              <Form.Select className="prestige-input" name="type" value={formData.type} onChange={handleChange}>
                <option value="Supercar">Supercar</option>
                <option value="Luxury Sedan">Luxury Sedan</option>
                <option value="Grand Tourer">Grand Tourer</option>
                <option value="Executive SUV">Executive SUV</option>
              </Form.Select>
            </div>

            <div className="col-md-4">
              <Form.Label className="prestige-label">Image URL</Form.Label>
              <Form.Control className="prestige-input" name="image" value={formData.image} onChange={handleChange} placeholder="https://..." required />
            </div>

            <div className="col-md-4">
              <Form.Label className="prestige-label">Transmission</Form.Label>
              <Form.Select className="prestige-input" name="transmission" value={formData.transmission} onChange={handleChange}>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
                <option value="F1 Dual-Clutch">F1 Dual-Clutch</option>
              </Form.Select>
            </div>

            <div className="col-md-4">
              <Form.Label className="prestige-label">Propulsion</Form.Label>
              <Form.Select className="prestige-input" name="fuelType" value={formData.fuelType} onChange={handleChange}>
                <option value="Petrol">Petrol</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </Form.Select>
            </div>

            <div className="col-md-4">
              <Form.Label className="prestige-label">Seats</Form.Label>
              <Form.Control type="number" className="prestige-input" name="seats" value={formData.seats} onChange={handleChange} />
            </div>

            <div className="col-md-4">
              <Form.Label className="prestige-label">Model Year</Form.Label>
              <Form.Control type="number" className="prestige-input" name="year" value={formData.year} onChange={handleChange} />
            </div>
          </div>
        </Form>
      </Modal.Body>

      <Modal.Footer className="acquisition-footer d-flex justify-content-between">
        <Button variant="link" className="text-white text-decoration-none opacity-50" onClick={onHide}>
          ABORT MISSION
        </Button>
        <button className="btn-acquire" onClick={handleSubmit}>
          CONFIRM ACQUISITION
        </button>
      </Modal.Footer>
    </Modal>
  );
};

export default AdminModal;