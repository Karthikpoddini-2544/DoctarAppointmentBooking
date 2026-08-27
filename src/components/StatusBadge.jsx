import { Clock, CalendarCheck, CheckCircle2, XCircle } from 'lucide-react';

const STATUS_META = {
  pending: { label: 'Pending', icon: Clock, className: 'status-pending' },
  confirmed: { label: 'Confirmed', icon: CalendarCheck, className: 'status-confirmed' },
  completed: { label: 'Completed', icon: CheckCircle2, className: 'status-completed' },
  cancelled: { label: 'Cancelled', icon: XCircle, className: 'status-cancelled' },
};

export default function StatusBadge({ status }) {
  const meta = STATUS_META[String(status || '').toLowerCase()] || STATUS_META.pending;
  const Icon = meta.icon;
  return (
    <span className={`status-badge ${meta.className}`}>
      <Icon aria-hidden="true" />
      {meta.label}
    </span>
  );
}
