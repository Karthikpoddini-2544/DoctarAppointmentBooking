import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  ShieldCheck,
  Search as SearchIcon,
  Stethoscope,
  UserCheck,
  HeartPulse,
  ArrowRight,
  Award,
  Clock,
  ShieldCheck as ShieldIcon,
} from 'lucide-react';
import HeroIllustration from '../components/HeroIllustration.jsx';
import DoctorSearch from '../components/DoctorSearch.jsx';
import DoctorCard from '../components/DoctorCard.jsx';
import SectionReveal from '../components/SectionReveal.jsx';
import SmartDoctorFinder from '../components/SmartDoctorFinder.jsx';
import { doctors } from '../data/doctors.js';
import { specializations } from '../data/specializations.js';
import { countBySpecialization } from '../data/doctors.js';
import { testimonials } from '../data/testimonials.js';
import { Star } from 'lucide-react';

const SPEC_ICONS = {
  'General Physician': Stethoscope,
  Cardiologist: HeartPulse,
  Dermatologist: ShieldCheck,
  Pediatrician: UserCheck,
  Dentist: Award,
  Orthopedic: ShieldCheck,
  Neurologist: HeartPulse,
  Gynecologist: UserCheck,
};

const STEPS = [
  {
    icon: SearchIcon,
    title: 'Search & Filter',
    desc: 'Find the right doctor by specialty, rating, experience or availability.',
  },
  {
    icon: CalendarCheck,
    title: 'Pick a Slot',
    desc: 'Choose a convenient date and time from the doctor\u2019s live availability.',
  },
  {
    icon: UserCheck,
    title: 'Enter Details',
    desc: 'Fill in patient details and review your appointment in seconds.',
  },
  {
    icon: ShieldCheck,
    title: 'Get Confirmed',
    desc: 'Receive an appointment ID instantly and track the status anytime.',
  },
];

export default function Home() {
  useEffect(() => {
    document.title = 'Book a Doctor | Easy Online Doctor Appointment Booking';
  }, []);

  const specCounts = countBySpecialization();
  const featured = doctors.slice(0, 8);

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero-blob b1" aria-hidden="true" />
        <div className="hero-blob b2" aria-hidden="true" />
        <div className="hero-blob b3" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <span className="hero-badge">
              <span className="dot" aria-hidden="true" />
              Trusted Healthcare Appointment Platform
            </span>
            <h1>
              Find the Right Doctor.
              <br />
              <span className="accent">Book Your Appointment</span> Easily.
            </h1>
            <p className="lead">
              Discover trusted doctors, check availability, and schedule appointments in just a
              few simple steps.
            </p>
            <div className="hero-actions">
              <Link to="/doctors" className="btn btn-primary btn-lg">
                <SearchIcon aria-hidden="true" />
                Find a Doctor
              </Link>
              <Link to="/booking" className="btn btn-secondary btn-lg">
                <CalendarCheck aria-hidden="true" />
                Book Appointment
              </Link>
            </div>
            <div className="hero-trust">
              <span className="trust-chip">
                <ShieldCheck aria-hidden="true" />
                Verified Doctors
              </span>
              <span className="trust-chip">
                <CalendarCheck aria-hidden="true" />
                Easy Booking
              </span>
              <span className="trust-chip">
                <ShieldIcon aria-hidden="true" />
                Secure Information
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-inner">
              <HeroIllustration />
              <div className="float-card fc-1">
                <span className="fc-icon" aria-hidden="true">
                  <CalendarCheck />
                </span>
                <span>
                  <strong>Appointment Booked</strong>
                  <span>Dr. Priya Sharma · 10:00 AM</span>
                </span>
              </div>
              <div className="float-card fc-2">
                <span className="fc-icon" aria-hidden="true">
                  <UserCheck />
                </span>
                <span>
                  <strong>2,500+ Doctors</strong>
                  <span>Verified specialists</span>
                </span>
              </div>
              <div className="float-card fc-3">
                <span className="fc-icon" aria-hidden="true">
                  <Clock />
                </span>
                <span>
                  <strong>4.8 Average Rating</strong>
                  <span>From real patients</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GLOBAL SEARCH ================= */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <SectionReveal>
            <div className="search-hero">
              <h2>Looking for a specific doctor?</h2>
              <p>Search by doctor name, specialization or clinic — results update instantly.</p>
              <DoctorSearch placeholder="Search doctors, specialties..." />
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ================= SPECIALIZATIONS ================= */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <div className="section-head">
              <span className="section-eyebrow">Specializations</span>
              <h2 className="section-title">Find Doctors by Specialization</h2>
              <p className="section-sub">
                Browse expert doctors across every major medical specialty.
              </p>
            </div>
          </SectionReveal>
          <div className="spec-grid">
            {specializations.map((spec, i) => {
              const Icon = SPEC_ICONS[spec.name] || Stethoscope;
              return (
                <SectionReveal key={spec.id} delay={i * 50}>
                  <Link to={`/doctors?specialization=${encodeURIComponent(spec.name)}`} className="spec-card">
                    <span className="card-shine" />
                    <span className="spec-icon icon-rotate" aria-hidden="true">
                      <Icon />
                    </span>
                    <h3>{spec.name}</h3>
                    <p>{spec.description}</p>
                    <span className="spec-count">
                      {specCounts[spec.name] || 0} Doctors
                      <span className="icon-spring" style={{ display: 'inline-flex', marginLeft: 4 }}>
                        <ArrowRight aria-hidden="true" size={14} />
                      </span>
                    </span>
                  </Link>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="section" style={{ background: 'var(--bg-soft)' }}>
        <div className="container">
          <SectionReveal>
            <div className="section-head">
              <span className="section-eyebrow">How It Works</span>
              <h2 className="section-title">Book in Four Easy Steps</h2>
              <p className="section-sub">From finding a doctor to getting confirmed — it takes minutes.</p>
            </div>
          </SectionReveal>
          <div className="steps">
            {STEPS.map((step, i) => (
              <SectionReveal key={step.title} delay={i * 70}>
                <div className="step-card">
                  <span className="step-num">{i + 1}</span>
                  <step.icon size={26} style={{ color: 'var(--accent-strong)', marginBottom: 12 }} aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURED DOCTORS ================= */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <div className="section-head">
              <span className="section-eyebrow">Featured Doctors</span>
              <h2 className="section-title">Meet Our Top Specialists</h2>
              <p className="section-sub">
                Highly rated doctors ready to help you — check their profile and book instantly.
              </p>
            </div>
          </SectionReveal>
          <div className="docs-grid">
            {featured.map((doctor, i) => (
              <SectionReveal key={doctor.id} delay={i * 45}>
                <DoctorCard doctor={doctor} />
              </SectionReveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 36 }}>
            <Link to="/doctors" className="btn btn-outline btn-lg">
              View All Doctors
              <span className="icon-spring" style={{ display: 'inline-flex', marginLeft: 6 }}>
                <ArrowRight aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SMART DOCTOR FINDER ================= */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionReveal>
            <SmartDoctorFinder />
          </SectionReveal>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="section" style={{ background: 'var(--bg-soft)' }}>
        <div className="container">
          <SectionReveal>
            <div className="section-head">
              <span className="section-eyebrow">Patient Stories</span>
              <h2 className="section-title">What Our Patients Say</h2>
              <p className="section-sub">Real feedback from people who booked through our platform.</p>
            </div>
          </SectionReveal>
          <div className="testi-grid">
            {testimonials.map((t, i) => (
              <SectionReveal key={t.id} delay={i * 70}>
                <div className="testi-card">
                  <div className="testi-stars">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        aria-hidden="true"
                        style={{
                          width: 17,
                          height: 17,
                          color: s < t.rating ? 'var(--accent)' : 'var(--line)',
                          fill: s < t.rating ? 'var(--accent)' : 'transparent',
                        }}
                      />
                    ))}
                  </div>
                  <p className="testi-text">&ldquo;{t.text}&rdquo;</p>
                  <div className="testi-person">
                    <span className="testi-avatar" style={{ background: t.color }} aria-hidden="true">
                      {t.initials}
                    </span>
                    <span>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </span>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <div className="cta-banner">
              <h2>Ready to see a doctor?</h2>
              <p>
                Don&rsquo;t wait in clinic queues. Find a specialist, check availability and book
                your appointment online in minutes.
              </p>
              <div className="cta-actions">
                <Link to="/booking" className="btn btn-primary btn-lg">
                  <CalendarCheck aria-hidden="true" />
                  Book Appointment Now
                </Link>
                <Link to="/doctors" className="btn btn-light btn-lg">
                  Browse Doctors
                </Link>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
