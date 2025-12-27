import React from 'react';
import { Formik, Form, Field } from 'formik';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import * as Yup from 'yup';
import { LogIn, Mail, Lock, User, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/button';

const loginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email required'),
  password: Yup.string().required('Password required'),
});

const SignIn = ({ onClose }) => {
  const navigate = useNavigate();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5076';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(0,0,0,0.85)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div
        style={{
          background: '#0d1129',
          padding: '40px',
          borderRadius: '20px',
          border: '1px solid #fbbf24',
          width: '400px',
          color: 'white'
        }}
      >
        <h2 className="text-center mb-4">SIGN IN</h2>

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
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('user', JSON.stringify(res.data.user));

                alert(`Welcome back, ${res.data.user.fullName}!`);
                navigate(res.data.user.role === 'admin' ? '/admin-dashboard' : '/user-dashboard');
                onClose?.();
              }
            } catch (err) {
              const message = err.response?.data?.message || 'Login failed';
              alert(message);
              setFieldError('email', ' ');
              setFieldError('password', ' ');
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form>
              {/* Role toggle */}
              <div className="d-flex mb-3 gap-2">
                <button type="button" className={`btn w-100 ${values.role === 'user' ? 'btn-warning' : 'btn-outline-warning'}`} onClick={() => setFieldValue('role', 'user')}><User size={16} /> User</button>
                <button type="button" className={`btn w-100 ${values.role === 'admin' ? 'btn-warning' : 'btn-outline-warning'}`} onClick={() => setFieldValue('role', 'admin')}><ShieldCheck size={16} /> Admin</button>
              </div>

              <Field name="email" type="email" placeholder="Email" autoComplete="email" className="form-control mb-3 bg-dark text-white" />
              <Field name="password" type="password" placeholder="Password" autoComplete="current-password" className="form-control mb-4 bg-dark text-white" />

              <Button type="submit" disabled={isSubmitting} className="btn btn-warning w-100 fw-bold">
                {isSubmitting ? 'Signing In...' : 'Sign In'}
              </Button>
              <Button type="button" onClick={onClose} className="btn btn-link w-100 text-muted mt-2">Close</Button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default SignIn;
