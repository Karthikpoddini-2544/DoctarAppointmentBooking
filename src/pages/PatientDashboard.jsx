import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarCheck,
  Stethoscope,
  User as UserIcon,
  MessageSquareHeart,
  CalendarClock,
  CheckCircle2,
  Clock3,
  XCircle,
  Search,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useAppointments } from '../context/AppointmentsContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { formatDate, isToday, isUpcoming } from '../utils/date.js';
import { CardLoader } from '../components/LoadingSpinner.jsx';
import { updateStatus } from '../services/googleSheets.js';

export default function PatientDashboard() {
  const { user, updateUser } = useAuth();
  const { appointments, loading, source } = useAppointments();
  const toast = useToast();
  const [view, setView] = useState('overview');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [profile, setProfile] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.title = 'Patient Dashboard | Book a Doctor';
  }, []);

  const mine = useMemo(() => {
    if (!user) return [];
    const email = user.email.toLowerCase();
    return appointments.filter((a) => String(a.email || '').toLowerCase() === email);
  }, [appointments, user]);

  const upcoming = mine.filter((a) => a.status !== 'completed' && a.status !== 'cancelled');
  const completed = mine.filter((a) => a.status === 'completed');
  const pending = mine.filter((a) => a.status === 'pending');

  const filtered = useMemo(() => {
    let list = [...mine];
    if (statusFilter !== 'all') list = list.filter((a) => a.status === statusFilter);
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) =>
          a.doctor?.toLowerCase().includes(q) ||
          a.specialization?.toLowerCase().includes(q) ||
          a.appointmentId?.toLowerCase().includes(q),
      );
    }
    return list.sort((a, b) => String(b.appointmentDate || '').localeCompare(String(a.appointmentDate || '')));
  }, [mine, statusFilter, search]);

  const cancelAppointment = async (appointmentId) => {
    try {
      await updateStatus(appointmentId, 'cancelled');
      toast.success('Appointment cancelled', `Appointment ${appointmentId} has been cancelled.`);
    } catch (e) {
      toast.error('Action failed', e.message);
    }
  };

  const saveProfile = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      updateUser({ fullName: profile.fullName, phone: profile.phone });
      setSaving(false);
      toast.success('Profile updated');
    }, 500);
  };

  const navItems = [
    { button: true, label: 'Overview', icon: LayoutDashboard, action: () => setView('overview'), active: view === 'overview' },
    { button: true, label: 'My Appointments', icon: CalendarCheck, action: () => setView('appointments'), active: view === 'appointments' },
    { to: '/doctors', label: 'Doctors', icon: Stethoscope },
    { button: true, label: 'Profile', icon: UserIcon, action: () => setView('profile'), active: view === 'profile' },
    { to: '/feedback', label: 'Feedback', icon: MessageSquareHeart },
  ];

  const statCards = [
    { label: 'Upcoming Appointments', value: upcoming.length, icon: CalendarClock, color: 'var(--blue)', bg: 'var(--blue-soft)' },
    { label: 'Completed Appointments', value: completed.length, icon: CheckCircle2, color: 'var(--success)', bg: 'var(--success-soft)' },
    { label: 'Pending Requests', value: pending.length, icon: Clock3, color: 'var(--warning)', bg: 'var(--warning-soft)' },
    { label: 'Cancelled', value: mine.filter((a) => a.status === 'cancelled').length, icon: XCircle, color: 'var(--danger)', bg: 'var(--danger-soft)' },
  ];

  return (
    <DashboardLayout
      navItems={navItems}
      title={view === 'overview' ? 'Overview' : view === 'appointments' ? 'My Appointments' : 'My Profile'}
      subtitle={
        source === 'live'
          ? 'Data synced live from Google Sheets.'
          : 'Demo data stored locally in your browser.'
      }
    >
      {view === 'overview' && (
        <div className="page-enter">
          <div className="stat-grid" style={{ marginBottom: 26 }}>
            {statCards.map((s) => (
              <div key={s.label} className="stat-card">
                <span className="stat-icon" style={{ background: s.bg, color: s.color }} aria-hidden="true">
                  <s.icon />
                </span>
                <div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="dash-panel">
            <h2>
              Recent Appointments
              <span className="count">{mine.length} total</span>
            </h2>
            {loading ? (
              <CardLoader label="Loading appointments..." />
            ) : filtered.slice(0, 5).length === 0 ? (
              <EmptyState
                title="No appointments yet"
                message="Book your first appointment to see it here."
                action={
                  <Link to="/booking" className="btn btn-primary btn-sm">
                    Book Appointment
                  </Link>
                }
              />
            ) : (
              <div className="table-wrap">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Doctor</th>
                      <th>Specialization</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.slice(0, 5).map((a) => (
                      <tr key={a.appointmentId}>
                        <td className="cell-strong">{a.doctor}</td>
                        <td>{a.specialization}</td>
                        <td>{formatDate(a.appointmentDate)}</td>
                        <td>{a.appointmentTime}</td>
                        <td><StatusBadge status={a.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {view === 'appointments' && (
        <div className="page-enter">
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 18, alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="chip" style={{ cursor: 'default' }}>Status Filter</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((s) => (
                <button
                  key={s}
                  className={`chip ${statusFilter === s ? 'active' : ''}`}
                  onClick={() => setStatusFilter(s)}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
            <div className="filter-field" style={{ minWidth: 220 }}>
              <label className="sr-only" htmlFor="pat-search">Search appointments</label>
              <div style={{ position: 'relative' }}>
                <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} aria-hidden="true" />
                <input
                  id="pat-search"
                  type="search"
                  placeholder="Search by doctor or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  style={{ paddingLeft: 36 }}
                />
              </div>
            </div>
          </div>

          {loading ? (
            <CardLoader label="Loading appointments..." />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No appointments found"
              message="No appointments match your current filter."
              action={
                statusFilter !== 'all' ? (
                  <button className="btn btn-outline btn-sm" onClick={() => setStatusFilter('all')}>
                    Show all
                  </button>
                ) : (
                  <Link to="/booking" className="btn btn-primary btn-sm">
                    Book Appointment
                  </Link>
                )
              }
            />
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Appointment ID</th>
                    <th>Doctor</th>
                    <th>Specialization</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((a) => (
                    <tr key={a.appointmentId}>
                      <td className="cell-strong" style={{ fontFamily: 'var(--font-display)', fontSize: 12.5 }}>{a.appointmentId}</td>
                      <td>
                        <div className="cell-doctor">
                          <span className="cell-strong">{a.doctor}</span>
                        </div>
                      </td>
                      <td>{a.specialization}</td>
                      <td>{formatDate(a.appointmentDate)}</td>
                      <td>{a.appointmentTime}</td>
                      <td><StatusBadge status={a.status} /></td>
                      <td>
                        <div className="table-actions">
                          {(a.status === 'pending' || a.status === 'confirmed') && (
                            <button className="btn btn-danger btn-sm" onClick={() => cancelAppointment(a.appointmentId)}>
                              Cancel
                            </button>
                          )}
                          {a.status === 'pending' && (
                            <button
                              className="btn btn-outline btn-sm"
                              onClick={() => toast.info('Status info', 'Your appointment is pending confirmation from the clinic.')}
                            >
                              <Clock3 size={14} aria-hidden="true" />
                              Info
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {view === 'profile' && (
        <div className="page-enter">
          <div className="form-card wide" style={{ maxWidth: 560, margin: 0 }}>
            <h2 className="form-title">My Profile</h2>
            <p className="form-sub">
              <span className="status-badge status-completed" style={{ textTransform: 'none' }}>
                Demo profile
              </span>{' '}
              Updates are stored locally in this demo version.
            </p>
            <form onSubmit={saveProfile}>
              <div className="form-group">
                <label htmlFor="prof-name">Full Name</label>
                <input
                  id="prof-name"
                  className="field"
                  value={profile.fullName}
                  onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label htmlFor="prof-phone">Phone Number</label>
                <input
                  id="prof-phone"
                  className="field"
                  value={profile.phone}
                  onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input className="field" value={user?.email || ''} disabled />
                <span className="field-hint">Email cannot be changed in demo mode.</span>
              </div>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? <><span className="spinner" aria-hidden="true" /> Saving...</> : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
