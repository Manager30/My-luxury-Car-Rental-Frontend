import React from 'react';
import { Formik, Form, Field } from 'formik';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import * as Yup from 'yup';
import { motion } from 'framer-motion';
import { X, Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useAuth } from '../context/AuthContext'; // Essential for state sync

const loginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email required'),
  password: Yup.string().required('Password required'),
});

const SignIn = ({ onClose }) => {
  const navigate = useNavigate();
  const { setUser } = useAuth(); // Hook into your AuthContext
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5076';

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
          max-width: 420px;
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
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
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
          <h2 className="luxury-header text-uppercase">Welcome Back</h2>
          <p className="small text-muted">Re-enter the world of luxury</p>
        </div>

        <Formik
          initialValues={{ email: '', password: '', role: 'user' }}
          validationSchema={loginSchema}
          onSubmit={async (values, { setSubmitting, setFieldError }) => {
            try {
              const res = await axios.post(`${API_URL}/api/auth/login`, {
                email: values.email,
                password: values.password,
              });

              if (res.data.success) {
                const { token, user } = res.data;

                // 1. Store Token (for AuthContext fetchUser on refresh)
                localStorage.setItem('token', token);

                // 2. Configure Axios for immediate subsequent requests
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

                // 3. Update Global State (This triggers App.jsx view change)
                setUser(user);

                // 4. Close Modal and Navigate
                onClose?.();
                navigate(user.role === 'admin' ? '/admin-dashboard' : '/user-dashboard');
              }
            } catch (err) {
              const message = err.response?.data?.message || 'Verification failed';
              setFieldError('email', message);
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ values, setFieldValue, isSubmitting, errors, touched }) => (
            <Form>
              <div className="d-flex mb-4 gap-3 bg-black bg-opacity-30 p-1 rounded-3">
                <button 
                  type="button" 
                  className={`role-btn border-0 w-100 ${values.role === 'user' ? 'bg-warning text-dark' : 'bg-transparent text-white opacity-50'}`} 
                  onClick={() => setFieldValue('role', 'user')}
                >
                  <User size={14} /> USER
                </button>
                <button 
                  type="button" 
                  className={`role-btn border-0 w-100 ${values.role === 'admin' ? 'bg-warning text-dark' : 'bg-transparent text-white opacity-50'}`} 
                  onClick={() => setFieldValue('role', 'admin')}
                >
                  <ShieldCheck size={14} /> ADMIN
                </button>
              </div>

              <div className="position-relative mb-3">
                <Mail className="input-icon" size={18} />
                <Field 
                  name="email" 
                  type="email" 
                  placeholder="Email Address" 
                  className={`form-control luxury-input ${errors.email && touched.email ? 'border-danger' : ''}`} 
                />
              </div>

              <div className="position-relative mb-4">
                <Lock className="input-icon" size={18} />
                <Field 
                  name="password" 
                  type="password" 
                  placeholder="Secure Password" 
                  className={`form-control luxury-input ${errors.password && touched.password ? 'border-danger' : ''}`} 
                />
              </div>

              {errors.email && touched.email && (
                <div className="text-danger small text-center mb-3" style={{ fontSize: '0.7rem' }}>
                  {errors.email}
                </div>
              )}

              <Button 
                type="submit" 
                disabled={isSubmitting} 
                className="w-100 mb-3 rounded-pill py-4 border-0"
                style={{ 
                  background: 'linear-gradient(to right, #fbbf24, #d97706)', 
                  color: '#000', 
                  fontWeight: 'bold', 
                  letterSpacing: '1px' 
                }}
              >
                {isSubmitting ? 'AUTHENTICATING...' : 'ACCESS ACCOUNT'}
              </Button>

              <p className="text-center small text-muted">
                New here? <span className="text-warning cursor-pointer" onClick={onClose}>Request Invite</span>
              </p>
            </Form>
          )}
        </Formik>
      </motion.div>
    </div>
  );
};

export default SignIn;