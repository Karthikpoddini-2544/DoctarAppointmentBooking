import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
  CalendarCheck,
  HeartPulse,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { validateEmail, validatePassword } from '../utils/validation.js';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
    };
    setErrors(next);
    setServerError(null);
    if (Object.values(next).some(Boolean)) return;

    setLoading(true);
    try {
      const user = await login(form);
      toast.success('Welcome back!', `Logged in as ${user.fullName}.`);
      const dest =
        location.state?.from ||
        (user.role === 'patient'
          ? '/dashboard/patient'
          : user.role === 'doctor'
            ? '/dashboard/doctor'
            : '/dashboard/admin');
      navigate(dest, { replace: true });
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (email, password) => {
    setForm({ email, password });
    setErrors({});
    setServerError(null);
  };

  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <h2>Your health, one click away.</h2>
        <p>
          Log in to manage your appointments, track statuses and connect with trusted doctors.
        </p>
        <div className="auth-points">
          <div className="auth-point">
            <span className="ap-icon"><HeartPulse aria-hidden="true" /></span>
            Browse verified specialists
          </div>
          <div className="auth-point">
            <span className="ap-icon"><CalendarCheck aria-hidden="true" /></span>
            Book and track appointments
          </div>
          <div className="auth-point">
            <span className="ap-icon"><ShieldCheck aria-hidden="true" /></span>
            Your data stays private
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="form-card">
          <h1 className="form-title">Welcome Back</h1>
          <p className="form-sub">Log in to your Book a Doctor account.</p>

          {serverError && (
            <div className="alert alert-danger" role="alert">
              <Mail aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={onSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail
                  size={17}
                  style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  className={`field ${errors.email ? 'error' : ''}`}
                  style={{ paddingLeft: 42 }}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  autoComplete="email"
                />
              </div>
              {errors.email && (
                <span className="field-error" role="alert">
                  <Mail aria-hidden="true" />
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={17}
                  style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className={`field ${errors.password ? 'error' : ''}`}
                  style={{ paddingLeft: 42, paddingRight: 44 }}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setField('password', e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
              {errors.password && (
                <span className="field-error" role="alert">
                  <Lock aria-hidden="true" />
                  {errors.password}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Logging in...
                </>
              ) : (
                <>
                  <LogIn aria-hidden="true" />
                  Login
                </>
              )}
            </button>
          </form>

          <p style={{ marginTop: 18, fontSize: 14, color: 'var(--muted)', textAlign: 'center' }}>
            Don&rsquo;t have an account?{' '}
            <Link to="/register" style={{ color: 'var(--accent-strong)', fontWeight: 600 }}>
              Register here
            </Link>
          </p>

          <div className="demo-creds">
            <strong>Demo Accounts</strong>
            <code>Patient: demo@bookadoctor.com / demo123</code>
            <code>Doctor: doctor@bookadoctor.com / doctor123</code>
            <code>Admin: admin@bookadoctor.com / admin123</code>
            <div className="demo-creds-btns">
              <button type="button" onClick={() => fillDemo('demo@bookadoctor.com', 'demo123')}>
                Fill Patient Login
              </button>
              <button type="button" onClick={() => fillDemo('doctor@bookadoctor.com', 'doctor123')}>
                Fill Doctor Login
              </button>
              <button type="button" onClick={() => fillDemo('admin@bookadoctor.com', 'admin123')}>
                Fill Admin Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
