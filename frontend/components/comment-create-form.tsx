'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { createComment, formatApiError } from '@/lib/api';

interface CommentCreateFormProps {
  leadId: string;
}

export function CommentCreateForm({ leadId }: CommentCreateFormProps) {
  const router = useRouter();
  const [text, setText] = useState('');
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = text.trim();
    if (!payload) {
      setErrorMessage('Коментар не може бути порожнім');
      return;
    }

    if (payload.length > 500) {
      setErrorMessage('Максимальна довжина - 500 символів');
      return;
    }

    startTransition(async () => {
      setErrorMessage(null);
      try {
        await createComment(leadId, { text: payload });
        setText('');
        router.refresh();
      } catch (error) {
        const apiError = formatApiError(error);
        setErrorMessage(`Помилка ${apiError.status || ''}: ${apiError.message}`.trim());
      }
    });
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="bg-surface-container-lowest border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-sm transition-all px-4 py-3 rounded-t-lg resize-none"
          placeholder="Напишіть внутрішню нотатку..."
          rows={3}
        />
        <div className="flex justify-between items-center px-1">
          <span className="text-[10px] text-on-surface-variant tracking-widest uppercase">
            {text.length}..500 симв
          </span>
          {errorMessage ? <span className="text-[10px] text-error tracking-widest uppercase">{errorMessage}</span> : null}
        </div>
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-on-surface text-surface-container-lowest py-2.5 rounded-lg text-xs font-bold tracking-widest uppercase transition-all scale-95 active:scale-90 hover:bg-on-surface/90"
      >
        {isPending ? 'Публікація...' : 'Опублікувати коментар'}
      </button>
    </form>
  );
}
