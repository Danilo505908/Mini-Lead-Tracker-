'use client';

import Link from 'next/link';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deleteLead, formatApiError, updateLead } from '@/lib/api';
import { formatStatus } from '@/lib/format';
import { LEAD_STATUSES, type Lead, type LeadStatus } from '@/lib/types';

interface LeadEditFormProps {
  lead: Lead;
}

function isEmailValid(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function LeadEditForm({ lead }: LeadEditFormProps) {
  const router = useRouter();

  const [form, setForm] = useState({
    name: lead.name,
    email: lead.email ?? '',
    company: lead.company ?? '',
    status: lead.status,
    value: lead.value !== undefined ? String(lead.value) : '',
    notes: lead.notes ?? ''
  });

  const [isSaving, startSaving] = useTransition();
  const [isDeleting, startDeleting] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSave = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccessMessage(null);

    if (!form.name.trim()) {
      setErrorMessage("Повне ім'я є обов'язковим");
      return;
    }

    if (form.email.trim() && !isEmailValid(form.email.trim())) {
      setErrorMessage('Введіть коректний email');
      return;
    }

    if (form.value.trim() && Number.isNaN(Number(form.value.trim()))) {
      setErrorMessage('Сума має бути числом');
      return;
    }

    startSaving(async () => {
      setErrorMessage(null);
      try {
        await updateLead(lead._id, {
          name: form.name.trim(),
          email: form.email.trim() || undefined,
          company: form.company.trim() || undefined,
          status: form.status,
          value: form.value.trim() ? Number(form.value.trim()) : undefined,
          notes: form.notes.trim() || undefined
        });

        setSuccessMessage('Зміни збережено');
        router.refresh();
      } catch (error) {
        const apiError = formatApiError(error);
        setErrorMessage(`Помилка ${apiError.status || ''}: ${apiError.message}`.trim());
      }
    });
  };

  const handleDelete = () => {
    const confirmed = window.confirm('Видалити цього ліда? Цю дію неможливо скасувати.');
    if (!confirmed) {
      return;
    }

    startDeleting(async () => {
      setErrorMessage(null);
      try {
        await deleteLead(lead._id);
        router.push('/leads');
        router.refresh();
      } catch (error) {
        const apiError = formatApiError(error);
        setErrorMessage(`Помилка ${apiError.status || ''}: ${apiError.message}`.trim());
      }
    });
  };

  return (
    <section className="bg-surface-container-lowest p-10 rounded-xl editorial-shadow">
      <div className="mb-8">
        <h2 className="text-xl font-bold tracking-tight text-on-surface">Деталі Ліда</h2>
        <p className="text-sm text-on-surface-variant">Оновіть основні дані профілю та нотатки.</p>
      </div>

      <form className="space-y-6" onSubmit={handleSave}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-xs tracking-widest uppercase font-bold text-on-surface-variant" htmlFor="edit-name">Повне ім'я</label>
            <input
              id="edit-name"
              type="text"
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              className="bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-sm transition-all px-4 py-3 rounded-t-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs tracking-widest uppercase font-bold text-on-surface-variant" htmlFor="edit-email">Електронна пошта</label>
            <input
              id="edit-email"
              type="email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              className="bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-sm transition-all px-4 py-3 rounded-t-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs tracking-widest uppercase font-bold text-on-surface-variant" htmlFor="edit-company">Компанія</label>
            <input
              id="edit-company"
              type="text"
              value={form.company}
              onChange={(event) => setForm((prev) => ({ ...prev, company: event.target.value }))}
              className="bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-sm transition-all px-4 py-3 rounded-t-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs tracking-widest uppercase font-bold text-on-surface-variant" htmlFor="edit-status">Статус ліда</label>
            <select
              id="edit-status"
              value={form.status}
              onChange={(event) => setForm((prev) => ({ ...prev, status: event.target.value as LeadStatus }))}
              className="bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-sm transition-all px-4 py-3 rounded-t-lg"
            >
              {LEAD_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {formatStatus(status)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2 md:col-span-2">
            <label className="text-xs tracking-widest uppercase font-bold text-on-surface-variant" htmlFor="edit-value">Потенційна сума (USD)</label>
            <input
              id="edit-value"
              type="number"
              inputMode="numeric"
              value={form.value}
              onChange={(event) => setForm((prev) => ({ ...prev, value: event.target.value }))}
              className="bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-sm transition-all px-4 py-3 rounded-t-lg"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-xs tracking-widest uppercase font-bold text-on-surface-variant" htmlFor="edit-notes">Нотатки</label>
          <textarea
            id="edit-notes"
            value={form.notes}
            onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
            className="bg-surface-container-highest border-0 border-b-2 border-outline-variant/10 focus:border-primary focus:ring-0 text-sm transition-all px-4 py-3 rounded-t-lg"
            rows={4}
          />
        </div>

        {errorMessage ? <p className="text-sm text-error">{errorMessage}</p> : null}
        {successMessage ? <p className="text-sm text-primary">{successMessage}</p> : null}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="w-full sm:w-auto text-error font-semibold hover:bg-error-container/10 px-6 py-2.5 rounded-lg transition-all scale-95 active:scale-90 flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
            {isDeleting ? 'Видалення...' : 'Видалити ліда'}
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto bg-gradient-to-br from-primary to-primary-dim text-on-primary px-8 py-3 rounded-lg font-bold editorial-shadow transition-all scale-95 active:scale-90"
          >
            {isSaving ? 'Збереження...' : 'Зберегти зміни'}
          </button>
        </div>
      </form>
    </section>
  );
}
