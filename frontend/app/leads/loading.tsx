export default function LeadsLoading() {
  return (
    <main className="space-y-5">
      <div className="h-10 w-56 animate-pulse rounded-lg bg-slate-200" />
      <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
        <div className="h-[520px] animate-pulse rounded-2xl bg-slate-200" />
        <div className="space-y-4">
          <div className="h-24 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-80 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      </div>
    </main>
  );
}
