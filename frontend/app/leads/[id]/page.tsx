import { CommentCreateForm } from '@/components/comment-create-form';
import { CommentsList } from '@/components/comments-list';
import { LeadDetailsHeader } from '@/components/lead-details-header';
import { LeadEditForm } from '@/components/lead-edit-form';
import { StateBox } from '@/components/ui-state';
import { formatApiError, getComments, getLead } from '@/lib/api';
import { formatDate } from '@/lib/format';
import { type Comment, type Lead } from '@/lib/types';

interface LeadDetailsPageProps {
  params: {
    id: string;
  };
}

export default async function LeadDetailsPage({ params }: LeadDetailsPageProps) {
  const leadId = params.id;

  let lead: Lead | null = null;
  let leadError: { status: number; message: string } | null = null;

  try {
    lead = await getLead(leadId);
  } catch (error) {
    leadError = formatApiError(error);
  }

  if (leadError && leadError.status === 404) {
    return (
      <div className="mt-8">
        <StateBox
          title="Лід не знайдений"
          description="Здається, цього ліда було видалено або посилання недійсне."
          action={
            <a href="/leads" className="text-sm font-medium text-primary hover:underline">
              Повернутися до списку лідів
            </a>
          }
        />
      </div>
    );
  }

  if (leadError || !lead) {
    return (
      <div className="mt-8">
        <StateBox
          tone="error"
          title="Не вдалося завантажити деталі ліда"
          description={`API повернув ${leadError?.status || 'помилку'}: ${leadError?.message || 'Невідома помилка'}`}
        />
      </div>
    );
  }

  let comments: Comment[] = [];
  let commentsError: { status: number; message: string } | null = null;

  try {
    comments = await getComments(leadId);
  } catch (error) {
    commentsError = formatApiError(error);
  }

  return (
    <>
      <nav className="mb-8">
        <a className="inline-flex items-center gap-2 group text-primary font-medium" href="/leads">
          <span className="material-symbols-outlined transition-transform group-hover:-translate-x-1">arrow_back</span>
          <span className="text-label tracking-widest uppercase text-xs font-bold">Назад до лідів</span>
        </a>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          <LeadDetailsHeader lead={lead} />
          <LeadEditForm lead={lead} />
        </div>

        <div className="lg:col-span-4 space-y-8">
          <section className="bg-surface-container-low p-8 rounded-xl space-y-8 relative">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-on-surface">Історія комунікацій</h2>
              <p className="text-xs text-on-surface-variant">Внутрішні нотатки та історія взаємодії.</p>
            </div>

            {commentsError ? (
              <StateBox
                tone="error"
                title="Не вдалося завантажити коментарі"
                description={`API повернув ${commentsError.status || 'помилку'}: ${commentsError.message}`}
              />
            ) : (
              <CommentsList comments={comments} />
            )}

            <div className="pt-8 border-t border-outline-variant/10">
              <CommentCreateForm leadId={lead._id} />
            </div>
          </section>

          <div className="p-8 border-l-2 border-primary/10">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] tracking-widest uppercase font-bold text-on-surface-variant">Створено</p>
                <p className="text-xs font-medium">{formatDate(lead.createdAt)}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-widest uppercase font-bold text-on-surface-variant">Остання зміна</p>
                <p className="text-xs font-medium">{formatDate(lead.updatedAt)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
