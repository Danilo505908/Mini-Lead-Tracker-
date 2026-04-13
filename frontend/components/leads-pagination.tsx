import Link from 'next/link';
import { type LeadStatus } from '@/lib/types';

interface LeadsPaginationProps {
  page: number;
  limit: number;
  total: number;
  q?: string;
  status?: LeadStatus;
}

function buildUrl(page: number, limit: number, q?: string, status?: LeadStatus) {
  const params = new URLSearchParams();
  params.set('page', String(page));
  params.set('limit', String(limit));

  if (q) {
    params.set('q', q);
  }

  if (status) {
    params.set('status', status);
  }

  return `/leads?${params.toString()}`;
}

export function LeadsPagination({ page, limit, total, q, status }: LeadsPaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / limit));

  if (totalPages <= 1) {
    return null;
  }

  const prevPage = Math.max(1, page - 1);
  const nextPage = Math.min(totalPages, page + 1);

  // Helper to generate a simple range of pages (e.g., [1, 2, 3, 4, 5])
  // To keep it simple, we'll just show up to 5 visible pages around the current page
  const getPageNumbers = () => {
    let start = Math.max(1, page - 2);
    let end = Math.min(totalPages, start + 4);

    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }

    const pages = [];
    for (let i = start; i <= end; i++) {
        pages.push(i);
    }
    return pages;
  };

  return (
    <div className="flex gap-2 items-center">
      <Link
        href={buildUrl(prevPage, limit, q, status)}
        aria-disabled={page <= 1}
        className={`p-2 rounded transition-colors text-on-surface-variant flex items-center justify-center ${
          page <= 1
            ? 'pointer-events-none opacity-50'
            : 'hover:bg-surface-container-high'
        }`}
      >
        <span className="material-symbols-outlined text-sm">chevron_left</span>
      </Link>

      {getPageNumbers().map(p => (
          <Link
            key={p}
            href={buildUrl(p, limit, q, status)}
            className={`px-3 py-1 rounded transition-colors text-xs font-bold ${
              p === page
                ? 'bg-primary text-on-primary'
                : 'hover:bg-surface-container-high'
            }`}
          >
            {p}
          </Link>
      ))}

      <Link
        href={buildUrl(nextPage, limit, q, status)}
        aria-disabled={page >= totalPages}
        className={`p-2 rounded transition-colors text-on-surface-variant flex items-center justify-center ${
          page >= totalPages
            ? 'pointer-events-none opacity-50'
            : 'hover:bg-surface-container-high'
        }`}
      >
        <span className="material-symbols-outlined text-sm">chevron_right</span>
      </Link>
    </div>
  );
}
