import { LeadCreateForm } from '@/components/lead-create-form';
import { LeadsFilters } from '@/components/leads-filters';
import { LeadsPagination } from '@/components/leads-pagination';
import { LeadsTable } from '@/components/leads-table';
import { StateBox } from '@/components/ui-state';
import { formatApiError, getLeads } from '@/lib/api';
import { LEAD_STATUSES, type LeadListResponse, type LeadStatus } from '@/lib/types';

interface LeadsPageProps {
  searchParams?: Record<string, string | string[] | undefined>;
}

function takeFirst(value: string | string[] | undefined) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

function toPositiveInt(value: string | undefined, fallback: number) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return fallback;
  }
  return Math.floor(parsed);
}

function toLeadStatus(value: string | undefined): LeadStatus | undefined {
  if (!value) {
    return undefined;
  }

  return LEAD_STATUSES.includes(value as LeadStatus) ? (value as LeadStatus) : undefined;
}

export default async function LeadsPage({ searchParams = {} }: LeadsPageProps) {
  const q = takeFirst(searchParams.q)?.trim() || '';
  const status = toLeadStatus(takeFirst(searchParams.status));
  const page = toPositiveInt(takeFirst(searchParams.page), 1);
  const limit = toPositiveInt(takeFirst(searchParams.limit), 10);

  let response: LeadListResponse | null = null;
  let listError: { status: number; message: string } | null = null;

  try {
    response = await getLeads({
      page,
      limit,
      q: q || undefined,
      status
    });
  } catch (error) {
    listError = formatApiError(error);
  }

  return (
    <>
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 font-headline">Ліди</h1>
        <p className="text-on-surface-variant text-base italic">Керуйте та відстежуйте свої можливості продажів.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          <LeadsFilters initialQ={q} initialStatus={status || ''} initialLimit={limit} />

          {listError ? (
            <StateBox
              tone="error"
              title="Не вдалося завантажити список"
              description={`API повернув ${listError.status || 'error'}: ${listError.message}`}
            />
          ) : null}

          {response && response.data.length === 0 ? (
            <StateBox
              title="Порожньо"
              description={
                q || status
                  ? 'За поточними фільтрами лідів не знайдено. Змініть пошук або статус.'
                  : 'Лідів ще немає. Створіть перший лід через форму зліва.'
              }
            />
          ) : null}

          {response && response.data.length > 0 ? (
            <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_20px_40px_-10px_rgba(42,52,57,0.06)]">
              <LeadsTable leads={response.data} />
              <div className="flex items-center justify-between px-6 py-4 bg-surface-container-low/30 border-t border-outline-variant/10">
                <span className="text-xs text-on-surface-variant label-md tracking-widest uppercase">
                  Показано {response.data.length} з {response.total} лідів
                </span>
                <LeadsPagination page={response.page} limit={response.limit} total={response.total} q={q || undefined} status={status} />
              </div>
            </div>
          ) : null}
        </div>

        <aside className="lg:col-span-4 sticky top-24">
          <LeadCreateForm />
        </aside>
      </div>
    </>
  );
}
