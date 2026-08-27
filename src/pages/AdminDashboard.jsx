import { useEffect, useMemo, useState } from 'react';
import {
  Users,
  CalendarCheck,
  Clock3,
  Stethoscope,
  CalendarX2,
  LayoutDashboard,
  MessageSquareHeart,
  User as UserIcon,
  Search,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { useAppointments } from '../context/AppointmentsContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { formatDate } from '../utils/date.js';
import { CardLoader } from '../components/LoadingSpinner.jsx';
import { doctors } from '../data/doctors.js';

const STATUS_COLORS = {
  pending: 'var(--warning)',
  confirmed: 'var(--blue)',
  completed: 'var(--success)',
  cancelled: 'var(--danger)',
};

const BAR_COLORS = {
  pending: 'chart-fill',
  confirmed: 'chart-fill blue',
  completed: 'chart-fill green',
  cancelled: 'chart-fill red',
};

export default function AdminDashboard() {
  const { appointments, loading, changeStatus, source } = useAppointments();
  const toast = useToast();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    document.title = 'Admin Dashboard | Book a Doctor';
  }, []);

  const totalPatients = useMemo(
    () => new Set(appointments.map((a) => String(a.email || '').toLowerCase()).filter(Boolean)).size,
    [appointments],
  );

  const pending = appointments.filter((a) => a.status === 'pending');

  const filtered = useMemo(() => {
    let list = [...appointments];
    if (filter !== 'all') list = list.filter((a) => a.status === filter);
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) =>
          a.patientName?.toLowerCase().includes(q) ||
          a.doctor?.toLowerCase().includes(q) ||
          a.appointmentId?.toLowerCase().includes(q) ||
          a.email?.toLowerCase().includes(q),
      );
    }
    return list.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  }, [appointments, filter, search]);

  const act = async (appointmentId, status) => {
    try {
      await changeStatus(appointmentId, status);
      toast.success(`Appointment ${status}`, `Appointment ${appointmentId} marked as ${status}.`);
    } catch (e) {
      toast.error('Action failed', e.message);
    }
  };

  /* ---------- Charts data ---------- */
  const byStatus = useMemo(() => {
    const counts = { pending: 0, confirmed: 0, completed: 0, cancelled: 0 };
    appointments.forEach((a) => {
      counts[a.status] = (counts[a.status] || 0) + 1;
    });
    return Object.entries(counts);
  }, [appointments]);

  const bySpecialization = useMemo(() => {
    const counts = {};
    appointments.forEach((a) => {
      counts[a.specialization] = (counts[a.specialization] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [appointments]);

  const byDate = useMemo(() => {
    const counts = {};
    appointments.forEach((a) => {
      counts[a.appointmentDate] = (counts[a.appointmentDate] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => String(a[0]).localeCompare(String(b[0]))).slice(-7);
  }, [appointments]);

  const maxStatus = Math.max(1, ...byStatus.map(([, v]) => v));
  const maxSpec = Math.max(1, ...bySpecialization.map(([, v]) => v));
  const maxDate = Math.max(1, ...byDate.map(([, v]) => v));

  const statCards = [
    { label: 'Total Doctors', value: doctors.length, icon: Stethoscope, color: 'var(--blue)', bg: 'var(--blue-soft)' },
    { label: 'Total Patients', value: totalPatients, icon: Users, color: 'var(--teal)', bg: 'var(--teal-soft)' },
    { label: 'Total Appointments', value: appointments.length, icon: CalendarCheck, color: 'var(--accent-strong)', bg: 'var(--accent-soft)' },
    { label: 'Pending Appointments', value: pending.length, icon: Clock3, color: 'var(--warning)', bg: 'var(--warning-soft)' },
  ];

  const navItems = [
    { to: '/dashboard/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/doctors', label: 'Doctors', icon: Stethoscope },
    { to: '/feedback', label: 'Feedback', icon: MessageSquareHeart },
    { to: '/dashboard/profile', label: 'Profile', icon: UserIcon },
  ];

  return (
    <DashboardLayout
      navItems={navItems}
      title="Admin Dashboard"
      subtitle={
        source === 'live'
          ? 'Live analytics from Google Sheets.'
          : 'Demo mode — statistics reflect locally stored appointments.'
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

      {/* Charts */}
      <div className="dash-grid-2" style={{ marginBottom: 26 }}>
        <div className="dash-panel">
          <h2>Appointments by Status</h2>
          <div className="chart-list">
            {byStatus.map(([status, count]) => (
              <div key={status} className="chart-row">
                <span className="cl">
                  <span
                    className="legend-dot"
                    style={{ background: STATUS_COLORS[status] || 'var(--line)', display: 'inline-block', marginRight: 7 }}
                    aria-hidden="true"
                  />
                  {status}
                </span>
                <div className="chart-track">
                  <div
                    className={BAR_COLORS[status]}
                    style={{ width: `${(count / maxStatus) * 100}%` }}
                  />
                </div>
                <span className="cv">{count}</span>
              </div>
            ))}
            {byStatus.every(([, v]) => v === 0) && (
              <p style={{ color: 'var(--muted)', fontSize: 13.5 }}>No appointment data yet.</p>
            )}
          </div>
        </div>

        <div className="dash-panel">
          <h2>Appointments by Specialization</h2>
          <div className="chart-list">
            {bySpecialization.map(([spec, count]) => (
              <div key={spec} className="chart-row">
                <span className="cl">{spec}</span>
                <div className="chart-track">
                  <div className="chart-fill blue" style={{ width: `${(count / maxSpec) * 100}%` }} />
                </div>
                <span className="cv">{count}</span>
              </div>
            ))}
            {bySpecialization.length === 0 && (
              <p style={{ color: 'var(--muted)', fontSize: 13.5 }}>No appointment data yet.</p>
            )}
          </div>
        </div>

        <div className="dash-panel" style={{ gridColumn: '1 / -1' }}>
          <h2>Appointments by Date</h2>
          <div className="chart-list">
            {byDate.map(([date, count]) => (
              <div key={date} className="chart-row">
                <span className="cl">{formatDate(date)}</span>
                <div className="chart-track">
                  <div className="chart-fill teal" style={{ width: `${(count / maxDate) * 100}%` }} />
                </div>
                <span className="cv">{count}</span>
              </div>
            ))}
            {byDate.length === 0 && (
              <p style={{ color: 'var(--muted)', fontSize: 13.5 }}>No appointment data yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Appointments table */}
      <div className="dash-panel">
        <h2>
          Appointments
          <span className="count">{appointments.length} total</span>
        </h2>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 18, alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((s) => (
              <button key={s} className={`chip ${filter === s ? 'active' : ''}`} onClick={() => setFilter(s)}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
          <div className="filter-field" style={{ minWidth: 220 }}>
            <label className="sr-only" htmlFor="admin-search">Search appointments</label>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} aria-hidden="true" />
              <input
                id="admin-search"
                type="search"
                placeholder="Search patient, doctor, ID..."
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
            message={
              filter !== 'all'
                ? 'No appointments match this status.'
                : 'Book an appointment as a patient to see it appear here.'
            }
            icon={CalendarX2}
            action={
              filter !== 'all' ? (
                <button className="btn btn-outline btn-sm" onClick={() => setFilter('all')}>
                  Show all
                </button>
              ) : (
                <button className="btn btn-primary btn-sm" onClick={() => toast.info('Demo data', 'Appointments appear here after patients book in Demo Mode.')}>
                  How it works
                </button>
              )
            }
          />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Appointment ID</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a.appointmentId}>
                    <td className="cell-strong" style={{ fontFamily: 'var(--font-display)', fontSize: 12.5 }}>{a.appointmentId}</td>
                    <td>
                      <div className="cell-strong">{a.patientName}</div>
                      <div className="cell-muted">{a.email}</div>
                    </td>
                    <td className="cell-strong">{a.doctor}</td>
                    <td>{a.specialization}</td>
                    <td>{formatDate(a.appointmentDate)}</td>
                    <td>{a.appointmentTime}</td>
                    <td><StatusBadge status={a.status} /></td>
                    <td>
                      <div className="table-actions">
                        {a.status === 'pending' && (
                          <>
                            <button className="btn btn-success btn-sm" onClick={() => act(a.appointmentId, 'confirmed')}>
                              <CheckCircle2 size={13} aria-hidden="true" />
                              Confirm
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => act(a.appointmentId, 'cancelled')}>
                              <XCircle size={13} aria-hidden="true" />
                              Cancel
                            </button>
                          </>
                        )}
                        {a.status === 'confirmed' && (
                          <button className="btn btn-success btn-sm" onClick={() => act(a.appointmentId, 'completed')}>
                            Complete
                          </button>
                        )}
                        {a.status === 'pending' && (
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() => act(a.appointmentId, 'completed')}
                          >
                            Mark Completed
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
