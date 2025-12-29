import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';
import { X, User, Mail, Lock } from 'lucide-react';

const SignUp = ({ onClose, onSwitchToSignIn }) => {
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5076';
  const [serverError, setServerError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 2000,
      background: 'rgba(2, 6, 23, 0.85)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <style>{`
        .glass-card {
          background: linear-gradient(145deg, rgba(13, 17, 41, 0.9), rgba(2, 6, 23, 0.95));
          border: 1px solid rgba(251, 191, 36, 0.3);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 20px rgba(251, 191, 36, 0.1);
          border-radius: 32px;
          width: 100%;
          max-width: 450px;
          position: relative;
          overflow: hidden;
        }
        .luxury-input {
          background: rgba(255, 255, 255, 0.03) !important;
          border: 1px solid rgba(255, 255, 255, 0.1) !important;
          border-radius: 14px !important;
          color: white !important;
          padding: 12px 16px 12px 45px !important;
          transition: all 0.3s ease;
        }
        .luxury-input:focus {
          background: rgba(251, 191, 36, 0.05) !important;
          border-color: #fbbf24 !important;
          box-shadow: 0 0 15px rgba(251, 191, 36, 0.2) !important;
          outline: none;
        }
        .luxury-input::placeholder {
          color: rgba(255, 255, 255, 0.4) !important;
          font-weight: 300;
        }
        .input-icon {
          position: absolute;
          left: 15px;
          top: 50%;
          transform: translateY(-50%);
          color: rgba(251, 191, 36, 0.6);
          pointer-events: none;
        }
        .role-btn {
          padding: 10px;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 1px;
          transition: all 0.3s ease;
        }
        .luxury-header {
          font-family: 'Playfair Display', serif;
          background: linear-gradient(to right, #fbbf24, #d97706);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: 2px;
          font-weight: 800;
        }
      `}</style>

      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="glass-card p-5"
      >
        <button onClick={onClose} style={{ position: 'absolute', right: '20px', top: '20px', background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)' }}>
          <X size={24} />
        </button>

        <div className="text-center mb-5 mt-3">
          <h2 className="luxury-header text-uppercase">
            {isSuccess ? "Request Received" : "The Elite Circle"}
          </h2>
          <p className="small text-muted">
            {isSuccess ? "Your membership is ready for activation" : "Join the world's most exclusive fleet"}
          </p>
        </div>

        {!isSuccess ? (
          <Formik
            initialValues={{ firstname: '', lastname: '', email: '', password: '', role: 'user' }}
            onSubmit={async (values, { setSubmitting }) => {
              setServerError('');
              try {
                const payload = {
                  fullName: `${values.firstname} ${values.lastname}`.trim(),
                  email: values.email,
                  password: values.password,
                  role: values.role
                };

                const res = await axios.post(`${API_URL}/api/auth/register`, payload);

                if (res.data.success) {
                  // Trigger Success View
                  setIsSuccess(true);
                  // Wait 2 seconds then switch to Sign In
                  setTimeout(() => {
                    onSwitchToSignIn();
                  }, 2500);
                }
              } catch (err) {
                setServerError(err.response?.data?.message || 'Membership could not be granted.');
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ isSubmitting, setFieldValue, values }) => (
              <Form>
                <div className="d-flex mb-4 gap-3 bg-black bg-opacity-30 p-1 rounded-3">
                  <button 
                    type="button" 
                    className={`role-btn border-0 w-100 ${values.role === 'user' ? 'bg-warning text-dark' : 'bg-transparent text-white opacity-50'}`} 
                    onClick={() => setFieldValue('role', 'user')}
                  >
                    MEMBER
                  </button>
                  <button 
                    type="button" 
                    className={`role-btn border-0 w-100 ${values.role === 'admin' ? 'bg-warning text-dark' : 'bg-transparent text-white opacity-50'}`} 
                    onClick={() => setFieldValue('role', 'admin')}
                  >
                    ADMIN
                  </button>
                </div>

                <div className="position-relative mb-3">
                  <User className="input-icon" size={18} />
                  <Field name="firstname" placeholder="First Name" className="form-control luxury-input" required />
                </div>

                <div className="position-relative mb-3">
                  <User className="input-icon" size={18} />
                  <Field name="lastname" placeholder="Last Name" className="form-control luxury-input" required />
                </div>

                <div className="position-relative mb-3">
                  <Mail className="input-icon" size={18} />
                  <Field name="email" type="email" placeholder="Email Address" className="form-control luxury-input" required />
                </div>

                <div className="position-relative mb-4">
                  <Lock className="input-icon" size={18} />
                  <Field name="password" type="password" placeholder="Secure Password" className="form-control luxury-input" required />
                </div>

                {serverError && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-danger small text-center mb-3">
                    {serverError}
                  </motion.div>
                )}

                <Button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="w-100 mb-3 rounded-pill py-4 border-0"
                  style={{ background: 'linear-gradient(to right, #fbbf24, #d97706)', color: '#000', fontWeight: 'bold', letterSpacing: '1px' }}
                >
                  {isSubmitting ? 'VERIFYING...' : 'INITIATE MEMBERSHIP'}
                </Button>

                <p className="text-center small text-muted">
                  Already a member? <span className="text-warning cursor-pointer" onClick={onSwitchToSignIn}>Sign In</span>
                </p>
              </Form>
            )}
          </Formik>
        ) : (
          <div className="text-center py-4">
            <motion.div 
              initial={{ scale: 0 }} 
              animate={{ scale: 1 }} 
              className="text-warning mb-3"
            >
              <Lock size={48} className="mx-auto" />
            </motion.div>
            <p className="text-white">Registration successful.</p>
            <p className="text-muted small">Redirecting you to the vault for secure access...</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default SignUp;