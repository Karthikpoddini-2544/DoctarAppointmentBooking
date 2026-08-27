import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  CalendarClock,
  CheckCircle2,
  Clock3,
  CalendarX2,
  Stethoscope,
  MessageSquareHeart,
  User as UserIcon,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useAppointments } from '../context/AppointmentsContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { formatDate, isToday } from '../utils/date.js';
import { CardLoader } from '../components/LoadingSpinner.jsx';

export default function DoctorDashboard() {
  const { user } = useAuth();
  const { appointments, loading, changeStatus, source } = useAppointments();
  const toast = useToast();
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    document.title = 'Doctor Dashboard | Book a Doctor';
  }, []);

  const mine = useMemo(() => {
    if (!user) return [];
    if (user.doctorId) {
      return appointments.filter((a) => a.doctorId === user.doctorId);
    }
    return appointments.filter((a) =>
      String(a.doctor || '').toLowerCase().includes(user.fullName.toLowerCase()),
    );
  }, [appointments, user]);

  const todayAppts = mine.filter((a) => isToday(a.appointmentDate) && a.status !== 'cancelled');
  const upcoming = mine.filter(
    (a) => a.status === 'confirmed' && !isToday(a.appointmentDate),
  );
  const completed = mine.filter((a) => a.status === 'completed');
  const pendingReq = mine.filter((a) => a.status === 'pending');

  const filtered = useMemo(() => {
    if (filter === 'all') return mine;
    return mine.filter((a) => a.status === filter);
  }, [mine, filter]);

  const act = async (appointmentId, status) => {
    try {
      await changeStatus(appointmentId, status);
      toast.success(`Appointment ${status}`, `Appointment ${appointmentId} marked as ${status}.`);
    } catch (e) {
      toast.error('Action failed', e.message);
    }
  };

  const statCards = [
    { label: "Today's Appointments", value: todayAppts.length, icon: CalendarCheck, color: 'var(--blue)', bg: 'var(--blue-soft)' },
    { label: 'Upcoming', value: upcoming.length, icon: CalendarClock, color: 'var(--teal)', bg: 'var(--teal-soft)' },
    { label: 'Completed', value: completed.length, icon: CheckCircle2, color: 'var(--success)', bg: 'var(--success-soft)' },
    { label: 'Pending Requests', value: pendingReq.length, icon: Clock3, color: 'var(--warning)', bg: 'var(--warning-soft)' },
  ];

  const navItems = [
    { to: '/dashboard/doctor', label: 'Overview', icon: CalendarCheck, end: true },
    { to: '/doctors', label: 'My Doctors', icon: Stethoscope },
    { to: '/feedback', label: 'Feedback', icon: MessageSquareHeart },
    { to: '/dashboard/profile', label: 'Profile', icon: UserIcon },
  ];

  return (
    <DashboardLayout
      navItems={navItems}
      title="Doctor Dashboard"
      subtitle={
        source === 'live'
          ? 'Live appointment requests synced from Google Sheets.'
          : 'Demo data — appointments appear here after patients book in Demo Mode.'
      }
    >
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
          Appointment Requests
          <span className="count">{mine.length} total</span>
        </h2>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((s) => (
            <button key={s} className={`chip ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <CardLoader label="Loading appointment requests..." />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="No appointments here yet"
            message={
              source === 'live'
                ? 'New patient bookings will appear here automatically.'
                : 'Book a test appointment as a patient, then log in as a doctor to see it.'
            }
            icon={CalendarX2}
            action={
              <Link to="/booking" className="btn btn-primary btn-sm">
                Book a Test Appointment
              </Link>
            }
          />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Appointment ID</th>
                  <th>Patient</th>
                  <th>Contact</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a.appointmentId}>
                    <td className="cell-strong" style={{ fontFamily: 'var(--font-display)', fontSize: 12.5 }}>{a.appointmentId}</td>
                    <td className="cell-strong">{a.patientName}</td>
                    <td>
                      <div className="cell-muted">{a.phone}</div>
                      <div className="cell-muted">{a.email}</div>
                    </td>
                    <td>{formatDate(a.appointmentDate)}</td>
                    <td>{a.appointmentTime}</td>
                    <td style={{ maxWidth: 180 }}>{a.reason}</td>
                    <td><StatusBadge status={a.status} /></td>
                    <td>
                      <div className="table-actions">
                        {a.status === 'pending' && (
                          <>
                            <button className="btn btn-success btn-sm" onClick={() => act(a.appointmentId, 'confirmed')}>
                              Confirm
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => act(a.appointmentId, 'cancelled')}>
                              Cancel
                            </button>
                          </>
                        )}
                        {a.status === 'confirmed' && (
                          <button className="btn btn-success btn-sm" onClick={() => act(a.appointmentId, 'completed')}>
                            Complete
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
    </DashboardLayout>
  );
}
