export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="h-10 w-64 rounded-md bg-slate-200" />
        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="h-28 rounded-lg bg-white ring-1 ring-slate-200" />
          ))}
        </div>
      </div>
    </div>
  );
}
