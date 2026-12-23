export function TextbookLoadingSkeleton({
  cards = 6,
  title = "Loading textbook content...",
}: {
  cards?: number;
  title?: string;
}) {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="studio-bento rounded-3xl p-6 sm:p-8">
        <div className="studio-shimmer h-5 w-44 rounded-full" />
        <div className="studio-shimmer mt-4 h-9 w-80 max-w-full rounded-xl" />
        <div className="studio-shimmer mt-3 h-4 w-64 max-w-full rounded-lg" />
        <p className="mt-4 font-mono text-[11px] text-ink-muted">{title}</p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: cards }).map((_, i) => (
          <div
            key={i}
            className="studio-bento flex h-56 flex-col justify-between rounded-2xl p-5"
          >
            <div>
              <div className="studio-shimmer h-5 w-20 rounded-md" />
              <div className="studio-shimmer mt-3.5 h-6 w-3/4 rounded-lg" />
              <div className="studio-shimmer mt-2.5 h-4 w-full rounded-md" />
              <div className="studio-shimmer mt-1.5 h-4 w-2/3 rounded-md" />
            </div>
            <div className="flex items-center justify-between border-t border-line pt-3">
              <div className="studio-shimmer h-4 w-24 rounded-md" />
              <div className="studio-shimmer h-7 w-7 rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
