import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CheckCircle2,
  CalendarCheck,
  Copy,
  Home,
  Stethoscope,
  User,
  Clock,
  IndianRupee,
  ShieldCheck,
} from 'lucide-react';
import { formatDate } from '../utils/date.js';
import { useToast } from '../components/Toast.jsx';
import { getDoctorById } from '../data/doctors.js';

export default function Success() {
  const location = useLocation();
  const toast = useToast();
  const appointment = location.state?.appointment;
  const demo = Boolean(location.state?.demo);
  const doctor = appointment ? getDoctorById(appointment.doctorId) : null;

  useEffect(() => {
    document.title = 'Appointment Confirmed | Book a Doctor';
  }, []);

  if (!appointment) {
    return (
      <div className="success-page container" style={{ minHeight: '60vh' }}>
        <div className="success-check">
          <CalendarCheck size={46} aria-hidden="true" />
        </div>
        <h1 style={{ fontSize: '1.8rem', marginBottom: 8 }}>No appointment to show</h1>
        <p style={{ color: 'var(--muted)', marginBottom: 26 }}>
          You haven&rsquo;t completed a booking yet.
        </p>
        <Link to="/booking" className="btn btn-primary btn-lg">
          Book an Appointment
        </Link>
      </div>
    );
  }

  const copyId = () => {
    navigator.clipboard?.writeText(appointment.appointmentId).then(() => {
      toast.success('Appointment ID copied');
    });
  };

  return (
    <div className="success-page container">
      <div className="success-check">
        <CheckCircle2 aria-hidden="true" />
      </div>
      <h1 style={{ fontSize: '2rem', marginBottom: 8 }}>Appointment Request Submitted!</h1>
      <p style={{ color: 'var(--muted)', maxWidth: 460 }}>
        Your appointment has been recorded successfully. Please keep your appointment ID for
        future reference.
      </p>
      {demo && (
        <div className="alert alert-warning" style={{ marginTop: 18, maxWidth: 560 }}>
          <ShieldCheck aria-hidden="true" />
          <span>
            Demo Mode — appointment stored locally in your browser. Configure a Google Form to
            enable live storage in Google Sheets.
          </span>
        </div>
      )}

      <div className="success-card">
        <div className="success-id">
          <CalendarCheck aria-hidden="true" />
          Appointment ID: {appointment.appointmentId}
          <button className="btn btn-outline btn-sm" onClick={copyId} aria-label="Copy appointment ID">
            <Copy size={14} aria-hidden="true" />
            Copy
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="sum-row">
            <span>
              <Stethoscope size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
              Doctor
            </span>
            <strong>{appointment.doctor}</strong>
          </div>
          <div className="sum-row">
            <span>Specialization</span>
            <strong>{appointment.specialization}</strong>
          </div>
          <div className="sum-row">
            <span>
              <Clock size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
              Date &amp; Time
            </span>
            <strong>
              {formatDate(appointment.appointmentDate)} · {appointment.appointmentTime}
            </strong>
          </div>
          <div className="sum-row">
            <span>
              <User size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} aria-hidden="true" />
              Patient
            </span>
            <strong>{appointment.patientName}</strong>
          </div>
          <div className="sum-row">
            <span>Status</span>
            <strong>
              <span className="status-badge status-pending">Pending</span>
            </strong>
          </div>
          <div className="sum-sep" />
          <div className="sum-total">
            <span>Consultation fee</span>
            <strong>
              <IndianRupee size={15} style={{ verticalAlign: 'middle' }} aria-hidden="true" />
              {appointment.fee || doctor?.fee || '—'}
            </strong>
          </div>
        </div>
      </div>

      <div className="cta-actions" style={{ marginTop: 30 }}>
        <Link to="/" className="btn btn-outline btn-lg">
          <Home size={17} aria-hidden="true" />
          Back to Home
        </Link>
        <Link to="/doctors" className="btn btn-primary btn-lg">
          <Stethoscope size={17} aria-hidden="true" />
          View Doctors
        </Link>
      </div>
    </div>
  );
}
