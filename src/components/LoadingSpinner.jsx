export default function LoadingSpinner({ dark = false, label }) {
  return (
    <div role="status" aria-live="polite" style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <span className={`spinner ${dark ? 'dark' : ''}`} aria-hidden="true" />
      {label ? <span style={{ fontSize: 14, color: 'var(--muted)' }}>{label}</span> : null}
    </div>
  );
}

export function PageLoader() {
  return (
    <div className="loader-page" aria-label="Loading">
      <LoadingSpinner dark />
    </div>
  );
}

export function CardLoader({ label = 'Loading...' }) {
  return (
    <div className="loader-card">
      <LoadingSpinner dark />
      <span>{label}</span>
    </div>
  );
}
