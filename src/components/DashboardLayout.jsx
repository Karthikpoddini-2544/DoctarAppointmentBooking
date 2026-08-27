import { NavLink, useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { getInitials } from './DoctorAvatar.jsx';

export default function DashboardLayout({ navItems, title, subtitle, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const roleLabel =
    user?.role === 'admin' ? 'Administrator' : user?.role === 'doctor' ? 'Doctor' : 'Patient';

  return (
    <div className="page container">
      <div className="dash">
        <aside className="dash-sidebar">
          <div className="dash-user">
            <span className="dash-user-avatar" aria-hidden="true">
              {getInitials(user?.fullName || '?')}
            </span>
            <div style={{ minWidth: 0 }}>
              <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {user?.fullName}
              </strong>
              <span>{roleLabel}</span>
            </div>
          </div>
          <nav className="dash-nav" aria-label="Dashboard navigation">
            {navItems.map((item) =>
              item.button ? (
                <button
                  key={item.label}
                  className={`dash-nav-item ${item.active ? 'active' : ''} ${item.danger ? 'danger' : ''}`}
                  onClick={item.action}
                  aria-current={item.active ? 'page' : undefined}
                >
                  <item.icon aria-hidden="true" />
                  {item.label}
                </button>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `dash-nav-item ${isActive ? 'active' : ''}`}
                >
                  <item.icon aria-hidden="true" />
                  {item.label}
                </NavLink>
              ),
            )}
            <button className="dash-nav-item danger" onClick={handleLogout}>
              <LogOut aria-hidden="true" />
              Logout
            </button>
          </nav>
        </aside>

        <div className="dash-content">
          <div className="dash-header">
            <div>
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
