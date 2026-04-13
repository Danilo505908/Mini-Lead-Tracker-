import type { ReactNode } from 'react';

interface StateBoxProps {
  title: string;
  description?: string;
  action?: ReactNode;
  tone?: 'neutral' | 'error';
}

export function StateBox({ title, description, action, tone = 'neutral' }: StateBoxProps) {
  const toneClasses =
    tone === 'error'
      ? 'border-red-200 bg-red-50 text-red-900'
      : 'border-slate-200 bg-white text-slate-900';

  return (
    <div className={`rounded-xl border p-5 ${toneClasses}`}>
      <h2 className="text-base font-semibold">{title}</h2>
      {description ? <p className="mt-1 text-sm text-slate-600">{description}</p> : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  );
}
