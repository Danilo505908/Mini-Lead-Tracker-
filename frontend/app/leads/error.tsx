'use client';

export default function LeadsRouteError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="rounded-2xl border border-red-200 bg-red-50 p-6">
      <h1 className="text-xl font-semibold text-red-900">Не вдалося завантажити сторінку лідів</h1>
      <p className="mt-2 text-sm text-red-700">{error.message || 'Сталася неочікувана помилка.'}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-800"
      >
        Спробувати ще раз
      </button>
    </main>
  );
}
