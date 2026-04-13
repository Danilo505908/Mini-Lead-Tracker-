'use client';

import { useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createLead, formatApiError } from '@/lib/api';
import { LEAD_STATUSES, type LeadStatus } from '@/lib/types';
import { formatStatus } from '@/lib/format';

interface LeadCreateFormState {
  name: string;
  email: string;
  company: string;
  status: LeadStatus;
  value: string;
  notes: string;
}

const initialState: LeadCreateFormState = {
  name: '',
  email: '',
  company: '',
  status: 'NEW',
  value: '',
  notes: ''
};

function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function LeadCreateForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [form, setForm] = useState<LeadCreateFormState>(initialState);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const fieldError = useMemo(() => {
    if (!form.name.trim()) {
      return "Поле 'Ім'я' є обов'язковим";
    }

    if (form.email.trim() && !isEmailValid(form.email.trim())) {
      return 'Введіть коректний email';
    }

    if (form.value.trim() && Number.isNaN(Number(form.value.trim()))) {
      return 'Сума має бути числом';
    }

    return null;
  }, [form]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage(null);

    if (fieldError) {
      setErrorMessage(fieldError);
      return;
    }

    startTransition(async () => {
      setErrorMessage(null);

      try {
        await createLead({
          name: form.name.trim(),
          email: form.email.trim() || undefined,
          company: form.company.trim() || undefined,
          status: form.status,
          value: form.value.trim() ? Number(form.value.trim()) : undefined,
          notes: form.notes.trim() || undefined
        });

        setForm(initialState);
        setSuccessMessage('Лід успішно створений');
        router.refresh();
      } catch (error) {
        const apiError = formatApiError(error);
        setErrorMessage(`Помилка ${apiError.status || ''}: ${apiError.message}`.trim());
      }
    });
  };

  return (
    <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_20px_40px_-10px_rgba(42,52,57,0.06)] border border-outline-variant/5">
      <h2 className="title-lg font-bold text-on-surface mb-1">Створити ліда</h2>
      <p className="text-xs text-on-surface-variant label-md tracking-widest uppercase mb-8">Додати нову можливість</p>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <label className="label-md tracking-widest uppercase text-on-surface-variant ml-1" htmlFor="lead-name">
            Повне ім'я *
          </label>
          <input
            id="lead-name"
            type="text"
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
            className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-body-md py-3 px-4 rounded-t-lg transition-all"
            placeholder="напр., Іван Франко"
          />
        </div>

        <div className="space-y-1">
          <label className="label-md tracking-widest uppercase text-on-surface-variant ml-1" htmlFor="lead-email">
            Електронна пошта
          </label>
          <input
            id="lead-email"
            type="email"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-body-md py-3 px-4 rounded-t-lg transition-all"
            placeholder="ivan@company.com"
          />
        </div>

        <div className="space-y-1">
          <label className="label-md tracking-widest uppercase text-on-surface-variant ml-1" htmlFor="lead-company">
            Компанія
          </label>
          <input
            id="lead-company"
            type="text"
            value={form.company}
            onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))}
            className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-body-md py-3 px-4 rounded-t-lg transition-all"
            placeholder="Acme Inc."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="label-md tracking-widest uppercase text-on-surface-variant ml-1" htmlFor="lead-status">
              Статус
            </label>
            <select
              id="lead-status"
              value={form.status}
              onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value as LeadStatus }))}
              className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-body-md py-3 px-4 rounded-t-lg"
            >
              {LEAD_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {formatStatus(status)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="label-md tracking-widest uppercase text-on-surface-variant ml-1" htmlFor="lead-value">
              Сума (USD)
            </label>
            <input
              id="lead-value"
              type="text"
              inputMode="numeric"
              value={form.value}
              onChange={(event) => setForm((prev) => ({ ...prev, value: event.target.value }))}
              className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-body-md py-3 px-4 rounded-t-lg transition-all"
              placeholder="0.00"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="label-md tracking-widest uppercase text-on-surface-variant ml-1" htmlFor="lead-notes">
            Нотатки
          </label>
          <textarea
            id="lead-notes"
            value={form.notes}
            onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
            className="w-full bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-body-md py-3 px-4 rounded-t-lg resize-none min-h-[100px]"
            placeholder="Короткий опис..."
            rows={3}
          />
        </div>

        {errorMessage ? <p className="text-[10px] text-error font-bold uppercase tracking-wider mt-1 ml-1">{errorMessage}</p> : null}
        {successMessage ? <p className="text-[10px] text-green-700 font-bold uppercase tracking-wider mt-1 ml-1">{successMessage}</p> : null}

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-gradient-to-br from-primary to-primary-dim text-on-primary py-4 rounded-lg font-bold text-sm shadow-xl shadow-primary/10 hover:shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span className="material-symbols-outlined text-sm">add_circle</span>
          {isPending ? 'СТВОРЕННЯ...' : 'СТВОРИТИ ЛІДА'}
        </button>
      </form>
    </section>
  );
}
