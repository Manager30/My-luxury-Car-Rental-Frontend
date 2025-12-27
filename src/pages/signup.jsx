import React, { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';

const SignUp = ({ onClose }) => {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5076';
  const [serverError, setServerError] = useState('');

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{ background: '#0d1129', padding: '40px', borderRadius: '20px', width: '400px', color: 'white', border: '1px solid #fbbf24' }}>
        <h2 className="text-center mb-4">Sign Up</h2>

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
                const { token, user } = res.data;

                localStorage.setItem('token', token);
                localStorage.setItem('luxe_user', JSON.stringify(user));
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
                setUser(user);

                onClose?.();
                navigate(user.role === 'admin' ? '/admin-dashboard' : '/user-dashboard');
              }
            } catch (err) {
              setServerError(err.response?.data?.message || 'Sign up failed.');
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ isSubmitting, setFieldValue, values }) => (
            <Form>
              <div className="d-flex mb-3 gap-2">
                <button type="button" className={`btn btn-sm w-100 ${values.role === 'user' ? 'btn-warning' : 'btn-outline-warning'}`} onClick={() => setFieldValue('role', 'user')}>Member</button>
                <button type="button" className={`btn btn-sm w-100 ${values.role === 'admin' ? 'btn-warning' : 'btn-outline-warning'}`} onClick={() => setFieldValue('role', 'admin')}>Admin</button>
              </div>

              <Field name="firstname" placeholder="First Name" className="form-control mb-3 bg-dark text-white" required />
              <Field name="lastname" placeholder="Last Name" className="form-control mb-3 bg-dark text-white" required />
              <Field name="email" type="email" placeholder="Email" className="form-control mb-3 bg-dark text-white" required />
              <Field name="password" type="password" placeholder="Password" className="form-control mb-3 bg-dark text-white" required />

              {serverError && <div className="text-danger mb-3">{serverError}</div>}

              <Button type="submit" disabled={isSubmitting} className="w-100 mb-2">
                {isSubmitting ? 'Creating Account...' : 'Join the Club'}
              </Button>

              <Button type="button" variant="link" onClick={onClose} className="w-100 text-muted">
                Close
              </Button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default SignUp;

