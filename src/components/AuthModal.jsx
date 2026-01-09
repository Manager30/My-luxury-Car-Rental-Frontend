import React from 'react';
import { Formik, Form, Field } from 'formik';
import { LogIn, Mail, Lock, User, X } from 'lucide-react';
import { loginSchema } from '../lib/validation'; 

const AuthModal = ({ show, onHide, mode, setMode, onAuthSuccess }) => {
  if (!show) return null;

  const isSignIn = mode === 'signin';

  return (
    <div className="fixed-top w-100 h-100 d-flex align-items-center justify-content-center px-3" 
         style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)', zIndex: 1050 }}>
      
      <div className="card w-100 shadow-lg border-0 rounded-4 overflow-hidden" style={{ maxWidth: '450px' }}>
        <button 
          onClick={onHide}
          className="btn position-absolute top-0 end-0 m-2 text-muted hover-dark"
          style={{ zIndex: 10 }}
        >
          <X size={24} />
        </button>

        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <h2 className="fw-bold display-6 mb-2">
              {isSignIn ? 'Welcome ' : 'Join '}
              <span className="text-warning">{isSignIn ? 'Back' : 'Luxe'}</span>
            </h2>
            <p className="text-muted">
              {isSignIn ? 'Enter your credentials to access your fleet.' : 'Create an account to start your journey.'}
            </p>
          </div>

          <Formik
            initialValues={{ 
              email: '', 
              password: '', 
              name: '' 
            }}
            validationSchema={loginSchema}
            onSubmit={(values) => {
              console.log('Auth Success:', values);
              onAuthSuccess({ 
                name: values.name || values.email.split('@')[0], 
                email: values.email 
              });
            }}
          >
            {({ errors, touched, isSubmitting }) => (
              <Form>
                {!isSignIn && (
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-uppercase text-muted ms-1">Full Name</label>
                    <div className="position-relative">
                      <User className="position-absolute start-0 top-50 translate-middle-y text-muted ms-3" size={18} />
                      <Field
                        name="name"
                        type="text"
                        placeholder="John Doe"
                        className={`form-control bg-light border-0 rounded-3 py-2 ps-5 ${errors.name && touched.name ? 'is-invalid' : ''}`}
                        style={{ height: '50px' }}
                      />
                    </div>
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label small fw-bold text-uppercase text-muted ms-1">Email Address</label>
                  <div className="position-relative">
                    <Mail className="position-absolute start-0 top-50 translate-middle-y text-muted ms-3" size={18} />
                    <Field
                      name="email"
                      type="email"
                      placeholder="name@example.com"
                      className={`form-control bg-light border-0 rounded-3 py-2 ps-5 ${errors.email && touched.email ? 'is-invalid' : ''}`}
                      style={{ height: '50px' }}
                    />
                  </div>
                  {errors.email && touched.email && <div className="invalid-feedback ms-1">{errors.email}</div>}
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-bold text-uppercase text-muted ms-1">Password</label>
                  <div className="position-relative">
                    <Lock className="position-absolute start-0 top-50 translate-middle-y text-muted ms-3" size={18} />
                    <Field
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      className={`form-control bg-light border-0 rounded-3 py-2 ps-5 ${errors.password && touched.password ? 'is-invalid' : ''}`}
                      style={{ height: '50px' }}
                    />
                  </div>
                  {errors.password && touched.password && <div className="invalid-feedback ms-1">{errors.password}</div>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn btn-warning w-100 rounded-3 fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                  style={{ height: '50px', background: 'linear-gradient(45deg, #f59e0b, #ffd700)', border: 'none' }}
                >
                  {isSignIn ? <LogIn size={18} /> : null}
                  {isSignIn ? 'Sign In' : 'Create Account'}
                </button>
              </Form>
            )}
          </Formik>

          <div className="text-center mt-4">
            <p className="small text-muted mb-0">
              {isSignIn ? "New to DriveLuxe?" : "Already have an account?"}
              <button 
                onClick={() => setMode(isSignIn ? 'signup' : 'signin')}
                className="btn btn-link p-0 ms-2 text-primary fw-bold text-decoration-none small"
              >
                {isSignIn ? 'Create account' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
