import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  UserPlus,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { validateName, validateEmail, validatePhone, validatePassword, validateConfirmPassword } from '../utils/validation.js';

const ROLES = [
  { value: 'patient', label: 'Patient', desc: 'Book appointments & track visits' },
  { value: 'doctor', label: 'Doctor', desc: 'Manage your schedule' },
];

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'patient',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState(null);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = {
      fullName: validateName(form.fullName),
      email: validateEmail(form.email),
      phone: validatePhone(form.phone),
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(form.password, form.confirmPassword),
    };
    setErrors(next);
    setServerError(null);
    if (Object.values(next).some(Boolean)) return;

    setLoading(true);
    try {
      const user = await register(form);
      toast.success('Account created!', `Welcome, ${user.fullName}.`);
      navigate(
        user.role === 'doctor' ? '/dashboard/doctor' : '/dashboard/patient',
        { replace: true },
      );
    } catch (err) {
      setServerError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <h2>Join Book a Doctor today.</h2>
        <p>
          Create a free account to book appointments, track your health and manage your schedule.
        </p>
        <div className="auth-points">
          <div className="auth-point">
            <span className="ap-icon"><HeartPulse aria-hidden="true" /></span>
            Patient? Book appointments in minutes
          </div>
          <div className="auth-point">
            <span className="ap-icon"><Stethoscope aria-hidden="true" /></span>
            Doctor? Manage your patient requests
          </div>
          <div className="auth-point">
            <span className="ap-icon"><ShieldCheck aria-hidden="true" /></span>
            Simple, transparent and secure
          </div>
        </div>
      </div>

      <div className="auth-form-side">
        <div className="form-card">
          <h1 className="form-title">Create Your Account</h1>
          <p className="form-sub">Join the Book a Doctor platform in a few seconds.</p>

          {serverError && (
            <div className="alert alert-danger" role="alert">
              <User aria-hidden="true" />
              <span>{serverError}</span>
            </div>
          )}

          <form onSubmit={onSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="reg-name">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} aria-hidden="true" />
                <input
                  id="reg-name"
                  className={`field ${errors.fullName ? 'error' : ''}`}
                  style={{ paddingLeft: 42 }}
                  placeholder="e.g. Rahul Kumar"
                  value={form.fullName}
                  onChange={(e) => setField('fullName', e.target.value)}
                  autoComplete="name"
                />
              </div>
              {errors.fullName && (
                <span className="field-error" role="alert">
                  <User aria-hidden="true" />
                  {errors.fullName}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="reg-email">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} aria-hidden="true" />
                <input
                  id="reg-email"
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
              <label htmlFor="reg-phone">Phone Number</label>
              <div style={{ position: 'relative' }}>
                <Phone size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} aria-hidden="true" />
                <input
                  id="reg-phone"
                  type="tel"
                  className={`field ${errors.phone ? 'error' : ''}`}
                  style={{ paddingLeft: 42 }}
                  placeholder="e.g. 9876543210"
                  value={form.phone}
                  onChange={(e) => setField('phone', e.target.value)}
                  autoComplete="tel"
                />
              </div>
              {errors.phone && (
                <span className="field-error" role="alert">
                  <Phone aria-hidden="true" />
                  {errors.phone}
                </span>
              )}
            </div>

            <div className="form-group">
              <label>I am a</label>
              <div className="radio-group">
                {ROLES.map((r) => (
                  <label
                    key={r.value}
                    className={`radio-pill ${form.role === r.value ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={r.value}
                      checked={form.role === r.value}
                      onChange={() => setField('role', r.value)}
                    />
                    <span>
                      <strong style={{ fontSize: 14 }}>{r.label}</strong>
                      <span style={{ display: 'block', fontSize: 11.5, color: 'var(--muted)', fontWeight: 400 }}>
                        {r.desc}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="reg-password">Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} aria-hidden="true" />
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    className={`field ${errors.password ? 'error' : ''}`}
                    style={{ paddingLeft: 42, paddingRight: 44 }}
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={(e) => setField('password', e.target.value)}
                    autoComplete="new-password"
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

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="reg-confirm">Confirm Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} aria-hidden="true" />
                  <input
                    id="reg-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    className={`field ${errors.confirmPassword ? 'error' : ''}`}
                    style={{ paddingLeft: 42, paddingRight: 44 }}
                    placeholder="Re-enter password"
                    value={form.confirmPassword}
                    onChange={(e) => setField('confirmPassword', e.target.value)}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }}
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                  >
                    {showConfirm ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <span className="field-error" role="alert">
                    <Lock aria-hidden="true" />
                    {errors.confirmPassword}
                  </span>
                )}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading} style={{ marginTop: 22 }}>
              {loading ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Creating account...
                </>
              ) : (
                <>
                  <UserPlus aria-hidden="true" />
                  Create Account
                </>
              )}
            </button>
          </form>

          <p style={{ marginTop: 18, fontSize: 14, color: 'var(--muted)', textAlign: 'center' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: 'var(--accent-strong)', fontWeight: 600 }}>
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
