import { type LeadStatus } from '@/lib/types';

export function formatDate(value: string) {
  const date = new Date(value);

  return new Intl.DateTimeFormat('uk-UA', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

const statusMap: Record<LeadStatus, string> = {
  NEW: 'Новий',
  CONTACTED: 'Контакт встановлено',
  IN_PROGRESS: 'В роботі',
  WON: 'Успішно',
  LOST: 'Втрачено'
};

export function formatStatus(status: LeadStatus) {
  return statusMap[status] ?? status;
}

export function formatCurrency(value?: number) {
  if (value === undefined || Number.isNaN(value)) {
    return '—';
  }

  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}
