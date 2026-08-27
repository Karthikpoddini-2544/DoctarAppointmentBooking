import { useEffect, useMemo, useState } from 'react';
import {
  Star,
  Send,
  Info,
  CheckCircle2,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import { doctors } from '../data/doctors.js';
import { submitFeedback } from '../services/googleForms.js';
import { validateName } from '../utils/validation.js';
import { useToast } from '../components/Toast.jsx';
import StarRating from '../components/StarRating.jsx';

export default function Feedback() {
  const toast = useToast();
  const [form, setForm] = useState({
    patientName: '',
    doctor: '',
    rating: 0,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.title = 'Give Feedback | Book a Doctor';
  }, []);

  const doctorOptions = useMemo(() => doctors, []);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = {
      patientName: validateName(form.patientName),
      doctor: form.doctor ? null : 'Please select a doctor.',
      rating: form.rating > 0 ? null : 'Please select a rating.',
      message: form.message.trim().length >= 10 ? null : 'Feedback must be at least 10 characters.',
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      toast.error('Please complete the form');
      return;
    }

    setSubmitting(true);
    try {
      await submitFeedback(form);
      setDone(true);
      toast.success('Thank you for your feedback!');
    } catch (err) {
      toast.error('Submission failed', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="success-page container" style={{ minHeight: '65vh' }}>
        <div className="success-check">
          <CheckCircle2 aria-hidden="true" />
        </div>
        <h1 style={{ fontSize: '1.9rem', marginBottom: 8 }}>Feedback Submitted!</h1>
        <p style={{ color: 'var(--muted)', maxWidth: 440 }}>
          Thank you for helping us improve. Your feedback is stored securely.
        </p>
        <button className="btn btn-primary btn-lg" style={{ marginTop: 26 }} onClick={() => { setDone(false); setForm({ patientName: '', doctor: '', rating: 0, message: '' }); }}>
          Submit Another Feedback
        </button>
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Share Your Feedback"
        subtitle="Let us know how your experience was so we can keep improving."
        crumb="Feedback"
      />
      <div className="container" style={{ paddingBottom: 80 }}>
        <form className="form-card" onSubmit={onSubmit} noValidate>
          <h2 className="form-title">Rate Your Experience</h2>
          <p className="form-sub">Your feedback helps patients choose and clinics improve.</p>

          <div className="form-group">
            <label htmlFor="fb-name">Patient Name</label>
            <input
              id="fb-name"
              className={`field ${errors.patientName ? 'error' : ''}`}
              placeholder="Your full name"
              value={form.patientName}
              onChange={(e) => setField('patientName', e.target.value)}
            />
            {errors.patientName && (
              <span className="field-error" role="alert">
                <Info aria-hidden="true" />
                {errors.patientName}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="fb-doctor">Doctor Visited</label>
            <select
              id="fb-doctor"
              className={`field ${errors.doctor ? 'error' : ''}`}
              value={form.doctor}
              onChange={(e) => setField('doctor', e.target.value)}
            >
              <option value="">Select a doctor...</option>
              {doctorOptions.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name} — {d.specialization}
                </option>
              ))}
            </select>
            {errors.doctor && (
              <span className="field-error" role="alert">
                <Info aria-hidden="true" />
                {errors.doctor}
              </span>
            )}
          </div>

          <div className="form-group">
            <label>Your Rating</label>
            <StarRating rating={form.rating} onSelect={(n) => setField('rating', n)} />
            {errors.rating && (
              <span className="field-error" role="alert">
                <Info aria-hidden="true" />
                {errors.rating}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="fb-message">Your Feedback</label>
            <textarea
              id="fb-message"
              className={`field ${errors.message ? 'error' : ''}`}
              placeholder="Tell us about your visit..."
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

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              <>
                <Send aria-hidden="true" />
                Submit Feedback
              </>
            )}
          </button>
        </form>
      </div>
    </>
  );
}
