export default function PracticeTestSetupLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading timed practice test setup"
      className="mx-auto max-w-5xl min-w-0"
    >
      <span className="sr-only">Loading timed practice test setup</span>
      <div aria-hidden="true">
        {/* Back link & header */}
        <div className="h-4 w-28 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
        <div className="mt-7 h-3.5 w-40 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
        <div className="mt-3 h-10 w-full max-w-xl rounded-xl bg-[#e6ece7] animate-pulse motion-reduce:animate-none sm:h-12" />
        <div className="mt-4 space-y-2">
          <div className="h-4 w-full max-w-2xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          <div className="h-4 w-3/4 max-w-xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Section tabs */}
        <div className="my-5 flex flex-wrap gap-2">
          <div className="h-9 w-24 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-20 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-28 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Readiness banner + launch button */}
        <section className="mt-8 rounded-2xl bg-[#15383a] p-6 shadow-sm sm:p-8">
          <div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-end">
            <div className="min-w-0">
              <div className="h-3.5 w-36 rounded-full bg-[#edf3ef]/25 animate-pulse motion-reduce:animate-none" />
              <div className="mt-3 h-8 w-64 max-w-full rounded-lg bg-[#edf3ef]/20 animate-pulse motion-reduce:animate-none" />
              <div className="mt-3 space-y-2">
                <div className="h-4 w-full max-w-xl rounded-full bg-[#edf3ef]/15 animate-pulse motion-reduce:animate-none" />
                <div className="h-4 w-4/5 max-w-md rounded-full bg-[#edf3ef]/15 animate-pulse motion-reduce:animate-none" />
              </div>
            </div>
            <div className="h-12 w-full rounded-xl bg-[#116b65] animate-pulse motion-reduce:animate-none md:w-48" />
          </div>
        </section>

        {/* Blueprint domain cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <section
              key={index}
              className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="h-7 w-44 max-w-full rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                <div className="h-7 w-20 rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
              </div>
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between border-b border-[#d6ddd7] pb-2">
                  <div className="h-4 w-28 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                  <div className="h-4 w-10 rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="h-4 w-32 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                  <div className="h-4 w-10 rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Full 4-section mock card */}
        <section className="mt-6 rounded-2xl bg-[#15383a] p-6 shadow-sm sm:p-8">
          <div className="h-8 w-64 max-w-full rounded-lg bg-[#edf3ef]/20 animate-pulse motion-reduce:animate-none" />
          <div className="mt-3 space-y-2">
            <div className="h-4 w-full max-w-2xl rounded-full bg-[#edf3ef]/15 animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-3/4 max-w-xl rounded-full bg-[#edf3ef]/15 animate-pulse motion-reduce:animate-none" />
          </div>
          <div className="mt-6 h-12 w-full max-w-xs rounded-xl bg-[#116b65] animate-pulse motion-reduce:animate-none" />
        </section>
      </div>
    </div>
  );
}
