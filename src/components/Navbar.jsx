import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  HeartPulse,
  Menu,
  X,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { getInitials } from './DoctorAvatar.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/doctors', label: 'Doctors' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const dashboardPath = user
    ? user.role === 'patient'
      ? '/dashboard/patient'
      : user.role === 'doctor'
        ? '/dashboard/doctor'
        : '/dashboard/admin'
    : null;

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="nav-brand" onClick={() => setMobileOpen(false)}>
          <span className="nav-brand-icon icon-pulse">
            <HeartPulse aria-hidden="true" />
          </span>
          <span>Book a Doctor</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-cta">
          {user ? (
            <div className="nav-user" ref={dropdownRef}>
              <button
                className="nav-user-btn"
                onClick={() => setDropdownOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={dropdownOpen}
              >
                <span className="nav-avatar" aria-hidden="true">
                  {getInitials(user.fullName)}
                </span>
                <span style={{ maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.fullName}
                </span>
                <ChevronDown size={15} aria-hidden="true" />
              </button>
              {dropdownOpen && (
                <div className="nav-dropdown" role="menu">
                  {dashboardPath && (
                    <>
                      <Link
                        to={dashboardPath}
                        className="nav-dropdown-item"
                        onClick={() => setDropdownOpen(false)}
                        role="menuitem"
                      >
                        <LayoutDashboard aria-hidden="true" />
                        Dashboard
                      </Link>
                      <Link
                        to="/dashboard/profile"
                        className="nav-dropdown-item"
                        onClick={() => setDropdownOpen(false)}
                        role="menuitem"
                      >
                        <UserIcon aria-hidden="true" />
                        Profile
                      </Link>
                      <div className="nav-dropdown-sep" />
                    </>
                  )}
                  <button className="nav-dropdown-item" onClick={handleLogout} role="menuitem">
                    <LogOut aria-hidden="true" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm desktop-only">
                Login
              </Link>
              <Link to="/register" className="btn btn-outline btn-sm desktop-only">
                Register
              </Link>
            </>
          )}
          <Link to="/booking" className="btn btn-primary btn-sm desktop-only">
            <CalendarCheck aria-hidden="true" />
            Book Appointment
          </Link>

          <button
            className="nav-burger"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="nav-mobile">
          <nav aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="nav-cta">
              {user ? (
                <>
                  <Link
                    to={dashboardPath}
                    className="btn btn-outline btn-sm"
                    onClick={() => setMobileOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-outline btn-sm" onClick={() => setMobileOpen(false)}>
                    Login
                  </Link>
                  <Link to="/register" className="btn btn-outline btn-sm" onClick={() => setMobileOpen(false)}>
                    Register
                  </Link>
                </>
              )}
              <Link
                to="/booking"
                className="btn btn-primary"
                onClick={() => setMobileOpen(false)}
              >
                <CalendarCheck aria-hidden="true" />
                Book Appointment
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
