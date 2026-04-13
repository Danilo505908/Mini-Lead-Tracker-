import Link from 'next/link';
import { LeadStatusBadge } from '@/components/lead-status-badge';
import { formatCurrency, formatDate } from '@/lib/format';
import { type Lead } from '@/lib/types';

interface LeadsTableProps {
  leads: Lead[];
}

export function LeadsTable({ leads }: LeadsTableProps) {
  return (
    <div className="overflow-x-auto w-full">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-surface-container-low border-b border-outline-variant/10">
            <th className="text-left px-6 py-4 label-md tracking-widest uppercase text-on-surface-variant font-medium">Деталі ліда</th>
            <th className="text-left px-6 py-4 label-md tracking-widest uppercase text-on-surface-variant font-medium">Компанія</th>
            <th className="text-left px-6 py-4 label-md tracking-widest uppercase text-on-surface-variant font-medium">Статус</th>
            <th className="text-left px-6 py-4 label-md tracking-widest uppercase text-on-surface-variant font-medium">Сума</th>
            <th className="text-left px-6 py-4 label-md tracking-widest uppercase text-on-surface-variant font-medium">Оновлено</th>
            <th className="px-6 py-4"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant/10">
          {leads.map((lead) => (
            <tr key={lead._id} className="hover:bg-surface-container-low/50 transition-colors group">
              <td className="px-6 py-6">
                <div className="flex flex-col">
                  <span className="text-lg font-semibold text-on-surface">{lead.name}</span>
                  <span className="text-sm text-on-surface-variant">{lead.email || '—'}</span>
                </div>
              </td>
              <td className="px-6 py-6">
                <span className="text-base text-on-surface">{lead.company || '—'}</span>
              </td>
              <td className="px-6 py-6">
                <LeadStatusBadge status={lead.status} />
              </td>
              <td className="px-6 py-6">
                <span className="text-base font-medium text-on-surface">{formatCurrency(lead.value)}</span>
              </td>
              <td className="px-6 py-6">
                <span className="text-xs text-on-surface-variant uppercase tracking-wider">{formatDate(lead.updatedAt)}</span>
              </td>
              <td className="px-6 py-6 text-right">
                <Link href={`/leads/${lead._id}`} className="text-primary font-semibold text-sm hover:underline opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Відкрити
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
