import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Star,
  GraduationCap,
  Briefcase,
  IndianRupee,
  MapPin,
  Languages,
  CalendarDays,
  Clock,
  Stethoscope,
  CalendarCheck,
  ArrowLeft,
  Building2,
  Users,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import DoctorAvatar from '../components/DoctorAvatar.jsx';
import EmptyState from '../components/EmptyState.jsx';
import StarRating from '../components/StarRating.jsx';
import { getDoctorById, getDoctorsBySpecialization } from '../data/doctors.js';

export default function DoctorProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = getDoctorById(id);

  useEffect(() => {
    if (doctor) {
      document.title = `${doctor.name} — ${doctor.specialization} | Book a Doctor`;
    } else {
      document.title = 'Doctor Not Found | Book a Doctor';
    }
  }, [doctor]);

  if (!doctor) {
    return (
      <div className="page">
        <div className="container">
          <EmptyState
            title="Doctor not found"
            message="The doctor you are looking for does not exist or may have been removed."
            action={
              <Link to="/doctors" className="btn btn-primary btn-sm">
                Browse Doctors
              </Link>
            }
          />
        </div>
      </div>
    );
  }

  const similar = getDoctorsBySpecialization(doctor.specialization)
    .filter((d) => d.id !== doctor.id)
    .slice(0, 3);

  return (
    <>
      <PageHeader
        title="Doctor Profile"
        crumb="Doctors"
        subtitle={`${doctor.specialization} · ${doctor.hospital}`}
      />

      <div className="container" style={{ paddingBottom: 80 }}>
        <Link
          to="/doctors"
          className="btn btn-ghost btn-sm"
          style={{ marginBottom: 18 }}
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Doctors
        </Link>

        {/* Profile hero */}
        <div className="profile-hero">
          <div className="profile-avatar">
            <DoctorAvatar name={doctor.name} size={150} />
          </div>
          <div className="profile-meta" style={{ flex: 1 }}>
            <h1>{doctor.name}</h1>
            <p className="spec">{doctor.specialization}</p>
            <div className="dc-facts" style={{ gridTemplateColumns: '1fr', gap: 8, marginBottom: 8 }}>
              <span className="dc-fact" style={{ fontSize: 13.5 }}>
                <GraduationCap aria-hidden="true" />
                {doctor.qualification}
              </span>
              <span className="dc-fact" style={{ fontSize: 13.5 }}>
                <Briefcase aria-hidden="true" />
                {doctor.experience} Years Experience
              </span>
              <span className="dc-fact" style={{ fontSize: 13.5 }}>
                <Building2 aria-hidden="true" />
                {doctor.hospital}
              </span>
              <span className="dc-fact" style={{ fontSize: 13.5 }}>
                <MapPin aria-hidden="true" />
                {doctor.location}
              </span>
            </div>
            <div className="profile-chips">
              <span className="pill">
                <Star size={14} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                {doctor.rating} · {doctor.reviews} reviews
              </span>
              <span className="pill">
                <Users size={14} style={{ color: 'var(--teal)' }} aria-hidden="true" />
                {doctor.availableDays.length} days / week
              </span>
              <span className="pill">
                <Languages size={14} style={{ color: 'var(--blue)' }} aria-hidden="true" />
                {doctor.languages.join(', ')}
              </span>
            </div>
            <div style={{ marginTop: 20, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/booking" state={{ doctorId: doctor.id }} className="btn btn-primary btn-lg">
                <CalendarCheck aria-hidden="true" />
                Book Appointment
              </Link>
              <span className="pill" style={{ fontSize: 14, padding: '12px 18px' }}>
                <IndianRupee size={15} style={{ color: 'var(--accent-strong)' }} aria-hidden="true" />
                {doctor.fee} Consultation fee
              </span>
            </div>
          </div>
        </div>

        {/* Info cards */}
        <div className="info-grid">
          <div className="info-card">
            <span className="info-icon" style={{ background: 'var(--accent-grad)' }} aria-hidden="true">
              <IndianRupee />
            </span>
            <div>
              <span>Consultation Fee</span>
              <strong>₹{doctor.fee}</strong>
              <p>Payable at the clinic</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon" style={{ background: 'var(--blue)' }} aria-hidden="true">
              <Briefcase />
            </span>
            <div>
              <span>Experience</span>
              <strong>{doctor.experience} Years</strong>
              <p>{doctor.qualification}</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon" style={{ background: 'var(--teal)' }} aria-hidden="true">
              <CalendarDays />
            </span>
            <div>
              <span>Available Days</span>
              <strong>{doctor.availableDays.join(', ')}</strong>
              <p>Weekly schedule</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon" style={{ background: '#8b5cf6' }} aria-hidden="true">
              <Languages />
            </span>
            <div>
              <span>Languages</span>
              <strong>{doctor.languages.join(', ')}</strong>
              <p>Spoken at clinic</p>
            </div>
          </div>
        </div>

        <div className="detail-grid">
          {/* About + schedule */}
          <div className="dash-panel">
            <h2>About the Doctor</h2>
            <p style={{ color: 'var(--ink-3)', fontSize: 14.5, lineHeight: 1.8 }}>{doctor.about}</p>

            <h2 style={{ marginTop: 28 }}>Available Time Slots</h2>
            <div className="time-grid">
              {doctor.availableSlots.map((slot) => (
                <span key={slot} className="time-slot" style={{ cursor: 'default' }}>
                  <Clock size={13} style={{ verticalAlign: 'middle', marginRight: 5 }} aria-hidden="true" />
                  {slot}
                </span>
              ))}
            </div>

            <h2 style={{ marginTop: 28 }}>Patient Rating</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '2.6rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>
                  {doctor.rating}
                </span>
                <StarRating rating={doctor.rating} />
              </div>
              <p style={{ color: 'var(--muted)', fontSize: 14, maxWidth: 300 }}>
                Based on {doctor.reviews} verified patient reviews collected through our feedback
                system.
              </p>
            </div>
          </div>

          {/* Quick book */}
          <div className="booking-summary">
            <div className="booking-summary-head">
              <Stethoscope aria-hidden="true" />
              Quick Book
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
                <span>Consultation fee</span>
                <strong>₹{doctor.fee}</strong>
              </div>
              <div className="sum-row">
                <span>Experience</span>
                <strong>{doctor.experience} years</strong>
              </div>
              <div className="sum-sep" />
              <div className="sum-total">
                <span>Total</span>
                <strong>₹{doctor.fee}</strong>
              </div>
              <Link to="/booking" state={{ doctorId: doctor.id }} className="btn btn-primary btn-block">
                <CalendarCheck aria-hidden="true" />
                Book Appointment
              </Link>
            </div>
          </div>
        </div>

        {/* Similar doctors */}
        {similar.length > 0 && (
          <>
            <h2 style={{ fontSize: '1.3rem', margin: '44px 0 20px' }}>
              More {doctor.specialization}s
            </h2>
            <div className="docs-grid cols-3">
              {similar.map((d) => (
                <Link
                  key={d.id}
                  to={`/doctors/${d.id}`}
                  className="doctor-card"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="dc-head" style={{ paddingBottom: 14 }}>
                    <DoctorAvatar name={d.name} size={70} />
                    <h3 className="dc-name" style={{ fontSize: '1rem' }}>{d.name}</h3>
                    <p className="dc-spec">{d.specialization}</p>
                  </div>
                  <div className="dc-body" style={{ paddingTop: 10 }}>
                    <div className="dc-fact">
                      <Star size={14} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                      {d.rating} · {d.experience} yrs · ₹{d.fee}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
