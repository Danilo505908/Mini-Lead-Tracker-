import { type LeadStatus } from '@/lib/types';
import { formatStatus } from '@/lib/format';

interface LeadStatusBadgeProps {
  status: LeadStatus;
}

const statusClasses: Record<LeadStatus, string> = {
  NEW: 'bg-secondary-container text-on-secondary-container',
  CONTACTED: 'bg-primary-container text-on-primary-container',
  IN_PROGRESS: 'bg-surface-container-highest text-on-surface',
  WON: 'bg-green-100 text-green-700',
  LOST: 'bg-error-container text-on-error-container'
};

export function LeadStatusBadge({ status }: LeadStatusBadgeProps) {
  return (
    <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${statusClasses[status]}`}>
      {formatStatus(status)}
    </span>
  );
}
