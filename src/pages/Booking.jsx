import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Check,
  CalendarCheck,
  UserRound,
  Info,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import DoctorAvatar from '../components/DoctorAvatar.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { doctors, getDoctorById } from '../data/doctors.js';
import { getNextDays } from '../utils/date.js';
import { generateAppointmentId } from '../utils/date.js';
import { submitAppointment } from '../services/googleForms.js';
import { isDemoMode } from '../config/config.js';
import { DEMO_MODE_LABEL } from '../services/googleForms.js';
import {
  validateName,
  validateEmail,
  validatePhone,
  validateAge,
  validateDateNotPast,
  validateTimeSlot,
  validateDoctorSelection,
} from '../utils/validation.js';
import { useToast } from '../components/Toast.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const STEPS = ['Choose Doctor', 'Choose Date', 'Choose Time Slot', 'Patient Details', 'Review'];
const GENDERS = ['Male', 'Female', 'Other'];

const initialDetails = {
  patientName: '',
  age: '',
  gender: '',
  phone: '',
  email: '',
  reason: '',
  message: '',
};

export default function Booking() {
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { user } = useAuth();

  const [step, setStep] = useState(0);
  const [doctorId, setDoctorId] = useState(location.state?.doctorId || '');
  const [selectedDate, setSelectedDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [details, setDetails] = useState({
    ...initialDetails,
    patientName: user?.fullName || '',
    phone: user?.phone || '',
    email: user?.email || '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const doctor = getDoctorById(doctorId);
  const days = useMemo(() => getNextDays(14), []);
  const demo = isDemoMode();

  useEffect(() => {
    document.title = 'Book Appointment | Book a Doctor';
  }, []);

  useEffect(() => {
    setTimeSlot('');
  }, [selectedDate, doctorId]);

  const setField = (field, value) => {
    setDetails((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validateStep = (s) => {
    const next = {};
    if (s === 0) next.doctorId = validateDoctorSelection(doctorId);
    if (s === 1) next.date = validateDateNotPast(selectedDate);
    if (s === 2) next.time = validateTimeSlot(timeSlot);
    if (s === 3) {
      next.patientName = validateName(details.patientName);
      next.age = validateAge(details.age);
      if (!details.gender) next.gender = 'Please select a gender.';
      next.phone = validatePhone(details.phone);
      next.email = validateEmail(details.email);
      next.reason = details.reason.trim() ? null : 'Reason for visit is required.';
    }
    setErrors(next);
    return Object.values(next).every((v) => !v);
  };

  const nextStep = () => {
    if (!validateStep(step)) {
      toast.error('Please fix the highlighted fields.');
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const prevStep = () => {
    setStep((s) => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) {
      setStep(3);
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    const appointment = {
      appointmentId: generateAppointmentId(),
      ...details,
      doctor: doctor.name,
      doctorId: doctor.id,
      specialization: doctor.specialization,
      appointmentDate: selectedDate,
      appointmentTime: timeSlot,
      fee: doctor.fee,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    try {
      const result = await submitAppointment(appointment);
      if (result.demo) {
        toast.success('Appointment saved (Demo Mode)', 'Configure a Google Form to enable live submissions.');
      } else {
        toast.success('Appointment submitted!', `Your appointment ID is ${appointment.appointmentId}.`);
      }
      navigate('/success', { state: { appointment, demo: result.demo } });
    } catch (e) {
      setSubmitError(e.message || 'Unable to submit your appointment. Please try again.');
      toast.error('Submission failed', e.message || 'Unable to submit your appointment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        title="Book an Appointment"
        subtitle="Complete the steps below to book your appointment in just a few minutes."
        crumb="Booking"
      />

      <div className="container" style={{ paddingBottom: 90 }}>
        {demo && (
          <div className="alert alert-warning" role="status">
            <Info aria-hidden="true" />
            <span>{DEMO_MODE_LABEL}</span>
          </div>
        )}

        {/* Stepper */}
        <div className="stepper" aria-label="Booking progress">
          {STEPS.map((label, i) => (
            <div key={label} className="step-item-wrap" style={{ display: 'flex', alignItems: 'center' }}>
              <div className={`step-item ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                <span className="step-dot">
                  {i < step ? <Check aria-hidden="true" /> : i + 1}
                </span>
                <span className="step-label">{label}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
            </div>
          ))}
        </div>

        <div className="booking-layout">
          <div>
            <div className="steps-slider-container">
              <div className="steps-slider" style={{ transform: `translateX(-${step * 20}%)` }}>
                {/* STEP 1 — Choose doctor */}
                <div className="step-slide" style={{ opacity: step === 0 ? 1 : 0, pointerEvents: step === 0 ? 'auto' : 'none' }}>
                  <div className="form-card wide">
                    <h2 className="form-title">Choose a Doctor</h2>
                    <p className="form-sub">Select the doctor you would like to visit.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 12, maxHeight: 420, overflowY: 'auto', paddingRight: 4 }}>
                      {doctors.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          className={`radio-pill ${doctorId === d.id ? 'selected' : ''}`}
                          style={{ flexDirection: 'column', padding: '16px 12px', textAlign: 'center', borderRadius: 14 }}
                          onClick={() => setDoctorId(d.id)}
                        >
                          <DoctorAvatar name={d.name} size={56} />
                          <span style={{ fontSize: 13.5 }}>{d.name}</span>
                          <span style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 500 }}>{d.specialization}</span>
                        </button>
                      ))}
                    </div>
                    {errors.doctorId && (
                      <p className="field-error" role="alert" style={{ marginTop: 12 }}>
                        <Info aria-hidden="true" />
                        {errors.doctorId}
                      </p>
                    )}
                  </div>
                </div>

                {/* STEP 2 — Choose date */}
                <div className="step-slide" style={{ opacity: step === 1 ? 1 : 0, pointerEvents: step === 1 ? 'auto' : 'none' }}>
                  <div className="form-card wide">
                    <h2 className="form-title">Choose a Date</h2>
                    <p className="form-sub">Pick a convenient day for your visit.</p>
                    <div className="date-grid">
                      {days.map((d) => (
                        <button
                          key={d.iso}
                          type="button"
                          className={`date-cell ${selectedDate === d.iso ? 'selected' : ''}`}
                          onClick={() => setSelectedDate(d.iso)}
                        >
                          <strong>{d.day}</strong>
                          <span>{d.weekday}</span>
                          <span>{d.month}</span>
                        </button>
                      ))}
                    </div>
                    {errors.date && (
                      <p className="field-error" role="alert" style={{ marginTop: 12 }}>
                        <Info aria-hidden="true" />
                        {errors.date}
                      </p>
                    )}
                  </div>
                </div>

                {/* STEP 3 — Choose time slot */}
                <div className="step-slide" style={{ opacity: step === 2 ? 1 : 0, pointerEvents: step === 2 ? 'auto' : 'none' }}>
                  <div className="form-card wide">
                    <h2 className="form-title">Choose a Time Slot</h2>
                    <p className="form-sub">
                      Available slots for <strong>{doctor?.name || 'selected doctor'}</strong>.
                    </p>
                    <div className="time-grid">
                      {doctor?.availableSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className={`time-slot ${timeSlot === slot ? 'selected' : ''}`}
                          onClick={() => setTimeSlot(slot)}
                        >
                          <Clock size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} aria-hidden="true" />
                          {slot}
                        </button>
                      ))}
                    </div>
                    {errors.time && (
                      <p className="field-error" role="alert" style={{ marginTop: 12 }}>
                        <Info aria-hidden="true" />
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                {/* STEP 4 — Patient details */}
                <div className="step-slide" style={{ opacity: step === 3 ? 1 : 0, pointerEvents: step === 3 ? 'auto' : 'none' }}>
                  <div className="form-card wide">
                    <h2 className="form-title">Patient Details</h2>
                    <p className="form-sub">Fill in the details of the patient who will visit.</p>
                    <div className="form-grid">
                      <div className="form-group full">
                        <label htmlFor="patientName">
                          Full Name <span className="req">*</span>
                        </label>
                        <input
                          id="patientName"
                          className={`field ${errors.patientName ? 'error' : ''}`}
                          placeholder="e.g. Rahul Kumar"
                          value={details.patientName}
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
                        <label htmlFor="age">
                          Age <span className="req">*</span>
                        </label>
                        <input
                          id="age"
                          type="number"
                          min="1"
                          max="120"
                          className={`field ${errors.age ? 'error' : ''}`}
                          placeholder="e.g. 28"
                          value={details.age}
                          onChange={(e) => setField('age', e.target.value)}
                        />
                        {errors.age && (
                          <span className="field-error" role="alert">
                            <Info aria-hidden="true" />
                            {errors.age}
                          </span>
                        )}
                      </div>

                      <div className="form-group">
                        <label id="gender-label">
                          Gender <span className="req">*</span>
                        </label>
                        <div className="radio-group" role="radiogroup" aria-labelledby="gender-label">
                          {GENDERS.map((g) => (
                            <label
                              key={g}
                              className={`radio-pill ${details.gender === g ? 'selected' : ''}`}
                            >
                              <input
                                type="radio"
                                name="gender"
                                value={g}
                                checked={details.gender === g}
                                onChange={() => setField('gender', g)}
                              />
                              {g}
                            </label>
                          ))}
                        </div>
                        {errors.gender && (
                          <span className="field-error" role="alert">
                            <Info aria-hidden="true" />
                            {errors.gender}
                          </span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="phone">
                          Phone Number <span className="req">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          className={`field ${errors.phone ? 'error' : ''}`}
                          placeholder="e.g. 9876543210"
                          value={details.phone}
                          onChange={(e) => setField('phone', e.target.value)}
                        />
                        {errors.phone && (
                          <span className="field-error" role="alert">
                            <Info aria-hidden="true" />
                            {errors.phone}
                          </span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="email">
                          Email Address <span className="req">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          className={`field ${errors.email ? 'error' : ''}`}
                          placeholder="e.g. rahul@gmail.com"
                          value={details.email}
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
                        <label htmlFor="reason">
                          Reason for Visit <span className="req">*</span>
                        </label>
                        <input
                          id="reason"
                          className={`field ${errors.reason ? 'error' : ''}`}
                          placeholder="e.g. Fever and cough for 3 days"
                          value={details.reason}
                          onChange={(e) => setField('reason', e.target.value)}
                        />
                        {errors.reason && (
                          <span className="field-error" role="alert">
                            <Info aria-hidden="true" />
                            {errors.reason}
                          </span>
                        )}
                      </div>

                      <div className="form-group full">
                        <label htmlFor="message">Optional Message</label>
                        <textarea
                          id="message"
                          className="field"
                          placeholder="Anything the doctor should know in advance..."
                          value={details.message}
                          onChange={(e) => setField('message', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* STEP 5 — Review */}
                <div className="step-slide" style={{ opacity: step === 4 ? 1 : 0, pointerEvents: step === 4 ? 'auto' : 'none' }}>
                  {doctor ? (
                    <div className="form-card wide">
                      <h2 className="form-title">Review Your Appointment</h2>
                      <p className="form-sub">Please confirm the details below before submitting.</p>

                      <div className="booking-summary" style={{ position: 'static', marginBottom: 24 }}>
                        <div className="booking-summary-head">
                          <CalendarCheck aria-hidden="true" />
                          Appointment Summary
                        </div>
                        <div className="booking-summary-body">
                          <div className="sum-row">
                            <span>Doctor</span>
                            <strong>{doctor.name}</strong>
                          </div>
                          <div className="sum-row">
                            <span>Specialization</span>
                            <strong>{doctor.specialization}</strong>
                          </div>
                          <div className="sum-row">
                            <span>Date</span>
                            <strong>{selectedDate ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '—'}</strong>
                          </div>
                          <div className="sum-row">
                            <span>Time</span>
                            <strong>{timeSlot || '—'}</strong>
                          </div>
                          <div className="sum-sep" />
                          <div className="sum-row">
                            <span>Patient</span>
                            <strong>{details.patientName}</strong>
                          </div>
                          <div className="sum-row">
                            <span>Age / Gender</span>
                            <strong>{details.age} · {details.gender}</strong>
                          </div>
                          <div className="sum-row">
                            <span>Contact</span>
                            <strong>{details.phone}</strong>
                          </div>
                          <div className="sum-row">
                            <span>Email</span>
                            <strong>{details.email}</strong>
                          </div>
                          <div className="sum-row">
                            <span>Reason</span>
                            <strong>{details.reason}</strong>
                          </div>
                          <div className="sum-sep" />
                          <div className="sum-total">
                            <span>Consultation fee</span>
                            <strong>₹{doctor.fee}</strong>
                          </div>
                        </div>
                      </div>

                      {submitError && (
                        <div className="alert alert-danger" role="alert">
                          <Info aria-hidden="true" />
                          <span>
                            {submitError}
                            <button className="btn btn-danger btn-sm" style={{ marginLeft: 12 }} onClick={handleSubmit}>
                              Retry
                            </button>
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="form-card wide" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 300, textAlign: 'center' }}>
                      <p style={{ color: 'var(--muted)', fontSize: 15 }}>Please select a doctor and appointment details first.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Nav buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, gap: 12, flexWrap: 'wrap' }}>
              <button className="btn btn-outline" onClick={prevStep} disabled={step === 0}>
                <ChevronLeft size={17} aria-hidden="true" />
                Back
              </button>
              {step < STEPS.length - 1 ? (
                <button className="btn btn-primary" onClick={nextStep}>
                  Continue
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              ) : (
                <button className="btn btn-primary" onClick={handleSubmit} disabled={submitting}>
                  {submitting ? (
                    <>
                      <span className="spinner" aria-hidden="true" />
                      Submitting appointment...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={18} aria-hidden="true" />
                      Confirm Appointment
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Live summary sidebar */}
          <aside className="booking-summary" aria-label="Booking summary">
            <div className="booking-summary-head">
              <CalendarCheck aria-hidden="true" />
              Booking Summary
            </div>
            <div className="booking-summary-body">
              {doctor ? (
                <>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <DoctorAvatar name={doctor.name} size={52} />
                    <div>
                      <strong style={{ fontSize: 14 }}>{doctor.name}</strong>
                      <p style={{ fontSize: 12.5, color: 'var(--muted)' }}>{doctor.specialization}</p>
                    </div>
                  </div>
                  <div className="sum-sep" />
                  <div className="sum-row">
                    <span>Date</span>
                    <strong>{selectedDate ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : '—'}</strong>
                  </div>
                  <div className="sum-row">
                    <span>Time</span>
                    <strong>{timeSlot || '—'}</strong>
                  </div>
                  <div className="sum-row">
                    <span>Patient</span>
                    <strong>{details.patientName || '—'}</strong>
                  </div>
                  <div className="sum-sep" />
                  <div className="sum-total">
                    <span>Consultation fee</span>
                    <strong>₹{doctor.fee}</strong>
                  </div>
                </>
              ) : (
                <EmptyState
                  title="No doctor selected"
                  message="Choose a doctor to see your booking summary here."
                  icon={UserRound}
                />
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
