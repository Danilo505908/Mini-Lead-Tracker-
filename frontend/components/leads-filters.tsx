'use client';

import { useMemo, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { LEAD_STATUSES, type LeadStatus } from '@/lib/types';
import { formatStatus } from '@/lib/format';

interface LeadsFiltersProps {
  initialQ: string;
  initialStatus: LeadStatus | '';
  initialLimit: number;
}

export function LeadsFilters({ initialQ, initialStatus, initialLimit }: LeadsFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [q, setQ] = useState(initialQ);
  const [status, setStatus] = useState<LeadStatus | ''>(initialStatus);
  const [limit, setLimit] = useState(String(initialLimit));

  const hasFilters = useMemo(() => Boolean(initialQ || initialStatus), [initialQ, initialStatus]);

  const applyFilters = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams(searchParams.toString());

    if (q.trim()) {
      params.set('q', q.trim());
    } else {
      params.delete('q');
    }

    if (status) {
      params.set('status', status);
    } else {
      params.delete('status');
    }

    params.set('limit', limit);
    params.set('page', '1');

    router.push(`${pathname}?${params.toString()}`);
  };

  const clearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('q');
    params.delete('status');
    params.set('page', '1');
    router.push(`${pathname}?${params.toString()}`);
    setQ('');
    setStatus('');
  };

  return (
    <form className="bg-surface-container-low rounded-xl p-6" onSubmit={applyFilters}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="space-y-1">
          <label className="label-md tracking-widest uppercase text-on-surface-variant ml-1" htmlFor="search-q">
            Пошук лідів
          </label>
          <input
            id="search-q"
            value={q}
            onChange={(event) => setQ(event.target.value)}
            className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-body-md py-3 px-4 rounded-t-lg transition-all"
            placeholder="Ім'я, email або компанія..."
          />
        </div>

        <div className="space-y-1">
          <label className="label-md tracking-widest uppercase text-on-surface-variant ml-1" htmlFor="search-status">
            Статус
          </label>
          <select
            id="search-status"
            value={status}
            onChange={(event) => setStatus(event.target.value as LeadStatus | '')}
            className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-body-md py-3 px-4 rounded-t-lg"
          >
            <option value="">Усі статуси</option>
            {LEAD_STATUSES.map((item) => (
              <option key={item} value={item}>
                {formatStatus(item)}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="label-md tracking-widest uppercase text-on-surface-variant ml-1" htmlFor="search-limit">
            На сторінці
          </label>
          <div className="flex gap-2">
            <select
              id="search-limit"
              value={limit}
              onChange={(event) => setLimit(event.target.value)}
              className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-body-md py-3 px-4 rounded-t-lg"
            >
              {[5, 10, 20].map((size) => (
                <option key={size} value={size}>
                  {size} елементів
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="p-3 bg-surface-container-highest rounded-t-lg hover:bg-surface-container-high transition-colors flex items-center justify-center border-b-2 border-outline-variant/10 focus:border-primary text-primary"
            >
              <span className="material-symbols-outlined font-bold">search</span>
            </button>
          </div>
        </div>
      </div>

      {hasFilters ? (
        <button
          type="button"
          onClick={clearFilters}
          className="text-sm font-medium text-on-surface-variant transition hover:text-on-surface"
        >
          Очистити фільтри
        </button>
      ) : null}
    </form>
  );
}
