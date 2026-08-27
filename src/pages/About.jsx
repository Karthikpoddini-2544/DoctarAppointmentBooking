import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, ShieldCheck, Users, Lightbulb, Target, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionReveal from '../components/SectionReveal.jsx';
import { doctors } from '../data/doctors.js';

const VALUES = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'To make booking a doctor appointment as simple as ordering a meal — accessible, transparent and stress-free for every patient.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust First',
    desc: 'We only feature verified doctors with transparent qualifications, fees and availability so you can decide with confidence.',
  },
  {
    icon: Users,
    title: 'Patient First',
    desc: 'Every feature — from smart search to instant confirmation — is designed around making your healthcare journey smoother.',
  },
];

export default function About() {
  useEffect(() => {
    document.title = 'About Us | Book a Doctor';
  }, []);

  return (
    <>
      <PageHeader
        title="About Book a Doctor"
        subtitle="A modern, friendly platform that makes finding and booking a doctor effortless."
        crumb="About"
      />

      <div className="container" style={{ paddingBottom: 80 }}>
        <div className="dash-grid-2" style={{ marginBottom: 48 }}>
          <SectionReveal>
            <div className="dash-panel">
              <span className="section-eyebrow" style={{ marginBottom: 12 }}>
                <HeartPulse size={14} aria-hidden="true" />
                Who We Are
              </span>
              <h2 style={{ fontSize: '1.6rem', marginBottom: 14 }}>
                Healthcare should be easy to access.
              </h2>
              <p style={{ color: 'var(--ink-3)', lineHeight: 1.8, fontSize: 14.5 }}>
                Book a Doctor was built as a college project to solve a very real problem: finding
                the right doctor and booking an appointment is often complicated and time-consuming.
                Our platform brings trusted doctors from every major specialization together in one
                place, lets you check availability instantly, and books your appointment in minutes.
              </p>
              <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: 14.5, marginTop: 12 }}>
                The project demonstrates a complete booking flow — search, filters, profiles,
                multi-step booking, dashboards for patients, doctors and admins, feedback, and an
                optional AI-powered specialty finder — all on a modern React frontend with Google
                Sheets as the data store.
              </p>
            </div>
          </SectionReveal>

          <SectionReveal delay={80}>
            <div className="dash-panel">
              <span className="section-eyebrow" style={{ marginBottom: 12 }}>
                <Sparkles size={14} aria-hidden="true" />
                Why Us
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', gap: 14 }}>
                  <span className="spec-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent-strong)', width: 46, height: 46, borderRadius: 13, flexShrink: 0 }}>
                    <Lightbulb size={22} aria-hidden="true" />
                  </span>
                  <p style={{ fontSize: 14.5, color: 'var(--ink-3)' }}>
                    <strong>Smart Doctor Finder</strong> — describe your symptoms and we recommend
                    the right specialization to consult (informational only, never a diagnosis).
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 14 }}>
                  <span className="spec-icon" style={{ background: 'var(--blue-soft)', color: 'var(--blue)', width: 46, height: 46, borderRadius: 13, flexShrink: 0 }}>
                    <ShieldCheck size={22} aria-hidden="true" />
                  </span>
                  <p style={{ fontSize: 14.5, color: 'var(--ink-3)' }}>
                    <strong>Transparent details</strong> — qualifications, experience, rating, fee
                    and availability are shown before you book.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 14 }}>
                  <span className="spec-icon" style={{ background: 'var(--teal-soft)', color: 'var(--teal)', width: 46, height: 46, borderRadius: 13, flexShrink: 0 }}>
                    <Users size={22} aria-hidden="true" />
                  </span>
                  <p style={{ fontSize: 14.5, color: 'var(--ink-3)' }}>
                    <strong>For everyone</strong> — separate dashboards for patients, doctors and
                    admins keep everyone in sync.
                  </p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>

        <div className="stat-grid" style={{ marginBottom: 48 }}>
          <div className="stat-card">
            <span className="stat-icon" style={{ background: 'var(--blue-soft)', color: 'var(--blue)' }} aria-hidden="true">
              <Users />
            </span>
            <div>
              <div className="stat-value">{doctors.length}+</div>
              <div className="stat-label">Verified Doctors</div>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon" style={{ background: 'var(--teal-soft)', color: 'var(--teal)' }} aria-hidden="true">
              <HeartPulse />
            </span>
            <div>
              <div className="stat-value">8</div>
              <div className="stat-label">Specializations</div>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent-strong)' }} aria-hidden="true">
              <Sparkles />
            </span>
            <div>
              <div className="stat-value">4.7★</div>
              <div className="stat-label">Average Rating</div>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon" style={{ background: 'var(--warning-soft)', color: 'var(--warning)' }} aria-hidden="true">
              <ShieldCheck />
            </span>
            <div>
              <div className="stat-value">100%</div>
              <div className="stat-label">Simple Booking</div>
            </div>
          </div>
        </div>

        <div className="steps">
          {VALUES.map((v, i) => (
            <SectionReveal key={v.title} delay={i * 70}>
              <div className="step-card">
                <span className="spec-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent-strong)' }} aria-hidden="true">
                  <v.icon />
                </span>
                <h3 style={{ marginTop: 14 }}>{v.title}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>{v.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link to="/doctors" className="btn btn-primary btn-lg">
            Explore Our Doctors
          </Link>
        </div>
      </div>
    </>
  );
}
