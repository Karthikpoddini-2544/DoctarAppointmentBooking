import { SearchX, Inbox } from 'lucide-react';

export default function EmptyState({ title, message, icon, action, onRetry }) {
  const Icon = icon || SearchX;
  return (
    <div className="empty-state" role="status">
      <div className="empty-icon">
        <Icon aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{message}</p>
      <div className="cta-actions" style={{ justifyContent: 'center' }}>
        {action}
        {onRetry ? (
          <button className="btn btn-outline btn-sm" onClick={onRetry}>
            <Inbox size={16} aria-hidden="true" />
            Retry
          </button>
        ) : null}
      </div>
    </div>
  );
}
