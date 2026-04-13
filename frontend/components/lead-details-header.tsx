import { formatCurrency, formatDate } from '@/lib/format';
import { type Lead } from '@/lib/types';

interface LeadDetailsHeaderProps {
  lead: Lead;
}

export function LeadDetailsHeader({ lead }: LeadDetailsHeaderProps) {
  return (
    <section className="bg-surface-container-lowest p-10 rounded-xl editorial-shadow">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <span className="text-xs tracking-widest uppercase font-bold text-on-surface-variant mb-2 block">
            {lead.status === 'NEW' ? 'Новий лід' : lead.status === 'WON' ? 'Успішно закрито' : lead.status === 'LOST' ? 'Програно' : 'Активний лід'}
          </span>
          <h1 className="text-[2.25rem] font-black tracking-tighter text-on-surface leading-none">{lead.name}</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-primary-container text-on-primary-container">
            {lead.status}
          </span>
          <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-surface-container-high text-on-surface-variant">
            {formatCurrency(lead.value)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-low p-6 rounded-lg">
          <p className="text-xs tracking-widest uppercase font-bold text-on-surface-variant mb-1">Компанія</p>
          <p className="text-body-md font-semibold text-on-surface">{lead.company || 'Не вказано'}</p>
        </div>
        <div className="bg-surface-container-low p-6 rounded-lg">
          <p className="text-xs tracking-widest uppercase font-bold text-on-surface-variant mb-1">Електронна пошта</p>
          <p className="text-body-md font-semibold text-on-surface">{lead.email || '—'}</p>
        </div>
        <div className="bg-surface-container-low p-6 rounded-lg">
          <p className="text-xs tracking-widest uppercase font-bold text-on-surface-variant mb-1">Остання взаємодія</p>
          <p className="text-body-md font-semibold text-on-surface">{formatDate(lead.updatedAt)}</p>
        </div>
      </div>
    </section>
  );
}
