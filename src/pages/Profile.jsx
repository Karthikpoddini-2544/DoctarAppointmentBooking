import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import { getInitials } from '../components/DoctorAvatar.jsx';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    document.title = 'My Profile | Book a Doctor';
    setForm({ fullName: user?.fullName || '', phone: user?.phone || '' });
  }, [user]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      toast.error('Name required');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      updateUser({ fullName: form.fullName.trim(), phone: form.phone.trim() });
      setSaving(false);
      toast.success('Profile updated', 'Your details have been saved locally.');
    }, 500);
  };

  return (
    <div className="page">
      <div className="container">
        <div className="dash-header">
          <div>
            <h1>My Profile</h1>
            <p>Manage your account details.</p>
          </div>
        </div>

        <div className="form-card wide" style={{ maxWidth: 560, margin: 0 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24 }}>
            <span
              className="dash-user-avatar"
              style={{ width: 64, height: 64, fontSize: 22 }}
              aria-hidden="true"
            >
              {getInitials(user?.fullName || '?')}
            </span>
            <div>
              <strong style={{ fontSize: 17 }}>{user?.fullName}</strong>
              <p style={{ color: 'var(--muted)', fontSize: 13.5 }}>
                {user?.email} · {user?.role}
              </p>
            </div>
          </div>

          <div className="alert alert-info" role="status">
            <span>
              This is a <strong>demo profile</strong> stored in your browser&rsquo;s localStorage.
              Real authentication (Firebase / Supabase) can be plugged into
              <code style={{ background: 'var(--bg-soft)', padding: '2px 6px', borderRadius: 6, margin: '0 3px' }}>
                src/services/authService.js
              </code>
              later without changing the UI.
            </span>
          </div>

          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="p-fullname">Full Name</label>
              <input
                id="p-fullname"
                className="field"
                value={form.fullName}
                onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label htmlFor="p-phone">Phone Number</label>
              <input
                id="p-phone"
                className="field"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input className="field" value={user?.email || ''} disabled />
              <span className="field-hint">Email cannot be changed in demo mode.</span>
            </div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? (
                <>
                  <span className="spinner" aria-hidden="true" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
