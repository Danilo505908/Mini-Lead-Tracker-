export default function LeadDetailsLoading() {
  return (
    <main className="space-y-5">
      <div className="h-48 animate-pulse rounded-2xl bg-slate-200" />
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="h-[500px] animate-pulse rounded-2xl bg-slate-200" />
        <div className="space-y-4">
          <div className="h-44 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-44 animate-pulse rounded-2xl bg-slate-200" />
        </div>
      </div>
    </main>
  );
}
