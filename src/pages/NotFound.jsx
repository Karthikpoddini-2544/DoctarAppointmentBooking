import { Link } from 'react-router-dom';
import { Home, Stethoscope } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="notfound">
      <div className="notfound-code" aria-hidden="true">404</div>
      <h1 style={{ fontSize: '1.8rem', marginBottom: 10 }}>Page Not Found</h1>
      <p style={{ color: 'var(--muted)', maxWidth: 420, marginBottom: 30 }}>
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have been moved. Let&rsquo;s
        get you back on track.
      </p>
      <div className="cta-actions">
        <Link to="/" className="btn btn-primary">
          <Home size={17} aria-hidden="true" />
          Back to Home
        </Link>
        <Link to="/doctors" className="btn btn-outline">
          <Stethoscope size={17} aria-hidden="true" />
          Find a Doctor
        </Link>
      </div>
    </div>
  );
}
