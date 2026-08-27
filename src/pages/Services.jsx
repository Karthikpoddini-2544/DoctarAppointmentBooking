import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  CalendarCheck,
  ShieldCheck,
  Clock,
  HeartPulse,
  Smartphone,
} from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import SectionReveal from '../components/SectionReveal.jsx';

const SERVICES = [
  {
    icon: Search,
    title: 'Smart Doctor Search',
    desc: 'Search and filter verified doctors by name, specialization, experience, rating and availability in real time.',
  },
  {
    icon: CalendarCheck,
    title: 'Online Appointment Booking',
    desc: 'A guided 5-step booking flow — pick your doctor, date, time slot, enter details and confirm in minutes.',
  },
  {
    icon: HeartPulse,
    title: 'AI Specialty Recommendation',
    desc: 'Describe what you need help with and our Smart Doctor Finder recommends the right specialization to consult.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Doctor Profiles',
    desc: 'Complete profiles with qualifications, experience, fees, languages and real patient ratings.',
  },
  {
    icon: Clock,
    title: 'Appointment Tracking',
    desc: 'Patients, doctors and admins each get a dashboard to track appointment status — pending, confirmed, completed or cancelled.',
  },
  {
    icon: Smartphone,
    title: 'Fully Responsive Design',
    desc: 'A polished experience on desktop, tablet and mobile with a clean, medical-grade design system.',
  },
];

export default function Services() {
  useEffect(() => {
    document.title = 'Our Services | Book a Doctor';
  }, []);

  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Everything you need to find the right doctor and book your appointment — all in one place."
        crumb="Services"
      />

      <div className="container" style={{ paddingBottom: 80 }}>
        <div className="docs-grid cols-3">
          {SERVICES.map((s, i) => (
            <SectionReveal key={s.title} delay={i * 50}>
              <div className="doctor-card" style={{ padding: '28px 24px', gap: 14 }}>
                <span className="spec-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent-strong)' }} aria-hidden="true">
                  <s.icon />
                </span>
                <h3 style={{ fontSize: '1.12rem' }}>{s.title}</h3>
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>{s.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal>
          <div className="cta-banner" style={{ marginTop: 56 }}>
            <h2>Ready to book your first appointment?</h2>
            <p>Join thousands of happy patients using Book a Doctor for their healthcare needs.</p>
            <div className="cta-actions">
              <Link to="/booking" className="btn btn-primary btn-lg">
                <CalendarCheck aria-hidden="true" />
                Book Appointment
              </Link>
              <Link to="/register" className="btn btn-light btn-lg">
                Create Free Account
              </Link>
            </div>
          </div>
        </SectionReveal>
      </div>
    </>
  );
}
