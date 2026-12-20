export default function Loading() {
  return (
    <div className="mx-auto max-w-[1380px] space-y-6 px-4 py-16 sm:px-6 lg:px-8 animate-pulse">
      <div className="h-8 w-48 rounded-lg bg-border/60" />
      <div className="h-12 w-full max-w-2xl rounded-xl bg-border/60" />
      <div className="grid gap-6 pt-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-48 rounded-2xl bg-border/50" />
        ))}
      </div>
    </div>
  );
}
