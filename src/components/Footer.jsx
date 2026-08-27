import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from 'lucide-react';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

const PATIENT_LINKS = [
  { to: '/booking', label: 'Book Appointment' },
  { to: '/doctors', label: 'Find a Doctor' },
  { to: '/feedback', label: 'Give Feedback' },
  { to: '/login', label: 'Patient Login' },
  { to: '/register', label: 'Create Account' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <span className="nav-brand-icon" style={{ width: 38, height: 38 }}>
                <HeartPulse aria-hidden="true" />
              </span>
              Book a Doctor
            </div>
            <p style={{ maxWidth: 300 }}>
              A college demonstration project for easy online doctor appointment booking.
              Browse verified doctors, check availability and book in minutes.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {QUICK_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>For Patients</h4>
            <ul className="footer-links">
              {PATIENT_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="footer-contact">
              <li>
                <MapPin aria-hidden="true" />
                <span>123 Health Street, Andheri West, Mumbai, India</span>
              </li>
              <li>
                <Phone aria-hidden="true" />
                <span>+91 98765 43210</span>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <span>support@bookadoctor.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {year} Book A Doctor. Built for educational purposes. This is not a medical
            service.
          </p>
          <div className="footer-social">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
              <Twitter aria-hidden="true" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <Facebook aria-hidden="true" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <Instagram aria-hidden="true" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
