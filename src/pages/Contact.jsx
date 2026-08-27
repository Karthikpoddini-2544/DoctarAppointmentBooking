import { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Send, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { useToast } from '../components/Toast.jsx';
import { validateName, validateEmail, validatePhone } from '../utils/validation.js';

export default function Contact() {
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us | Book a Doctor';
  }, []);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const next = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      phone: validatePhone(form.phone),
      message: form.message.trim().length >= 10 ? null : 'Message must be at least 10 characters.',
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: '', email: '', phone: '', message: '' });
      toast.success('Message sent!', 'We will get back to you within 24 hours.');
    }, 800);
  };

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Have a question or need help? Reach out and our team will respond quickly."
        crumb="Contact"
      />

      <div className="container" style={{ paddingBottom: 80 }}>
        <div className="dash-grid-2" style={{ alignItems: 'start' }}>
          <div className="dash-panel">
            <h2>Get in Touch</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', gap: 14 }}>
                <span className="spec-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent-strong)', width: 46, height: 46, borderRadius: 13 }}>
                  <Mail size={22} aria-hidden="true" />
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: 14.5 }}>Email</strong>
                  <p style={{ color: 'var(--muted)', fontSize: 14 }}>support@bookadoctor.com</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 14 }}>
                <span className="spec-icon" style={{ background: 'var(--blue-soft)', color: 'var(--blue)', width: 46, height: 46, borderRadius: 13 }}>
                  <Phone size={22} aria-hidden="true" />
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: 14.5 }}>Phone</strong>
                  <p style={{ color: 'var(--muted)', fontSize: 14 }}>+91 98765 43210 (Mon–Sat, 9 AM – 7 PM)</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 14 }}>
                <span className="spec-icon" style={{ background: 'var(--teal-soft)', color: 'var(--teal)', width: 46, height: 46, borderRadius: 13 }}>
                  <MapPin size={22} aria-hidden="true" />
                </span>
                <div>
                  <strong style={{ display: 'block', fontSize: 14.5 }}>Address</strong>
                  <p style={{ color: 'var(--muted)', fontSize: 14 }}>
                    123 Health Street, Andheri West, Mumbai, Maharashtra 400053
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form className="dash-panel" onSubmit={onSubmit} noValidate>
            <h2>Send Us a Message</h2>
            <div className="form-group">
              <label htmlFor="c-name">Your Name</label>
              <input
                id="c-name"
                className={`field ${errors.name ? 'error' : ''}`}
                placeholder="Full name"
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
              />
              {errors.name && (
                <span className="field-error" role="alert">
                  <Info aria-hidden="true" />
                  {errors.name}
                </span>
              )}
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="c-email">Email</label>
                <input
                  id="c-email"
                  type="email"
                  className={`field ${errors.email ? 'error' : ''}`}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                />
                {errors.email && (
                  <span className="field-error" role="alert">
                    <Info aria-hidden="true" />
                    {errors.email}
                  </span>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="c-phone">Phone</label>
                <input
                  id="c-phone"
                  type="tel"
                  className={`field ${errors.phone ? 'error' : ''}`}
                  placeholder="9876543210"
                  value={form.phone}
                  onChange={(e) => setField('phone', e.target.value)}
                />
                {errors.phone && (
                  <span className="field-error" role="alert">
                    <Info aria-hidden="true" />
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="c-message">Message</label>
              <textarea
                id="c-message"
                className={`field ${errors.message ? 'error' : ''}`}
                placeholder="How can we help?"
                value={form.message}
                onChange={(e) => setField('message', e.target.value)}
              />
              {errors.message && (
                <span className="field-error" role="alert">
                  <Info aria-hidden="true" />
                  {errors.message}
                </span>
              )}
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
              {sending ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Sending...
                </>
              ) : (
                <>
                  <Send aria-hidden="true" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
