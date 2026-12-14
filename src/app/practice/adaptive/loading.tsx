export default function AdaptiveSetupLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading adaptive practice setup"
      className="mx-auto max-w-5xl min-w-0"
    >
      <span className="sr-only">Loading adaptive practice setup</span>
      <div aria-hidden="true">
        {/* Back link & header */}
        <div className="h-4 w-28 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
        <div className="mt-7 h-3.5 w-40 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
        <div className="mt-3 h-10 w-full max-w-xl rounded-xl bg-[#e6ece7] animate-pulse motion-reduce:animate-none sm:h-12" />
        <div className="mt-4 space-y-2">
          <div className="h-4 w-full max-w-3xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          <div className="h-4 w-4/5 max-w-2xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Section tabs */}
        <div className="my-5 flex flex-wrap gap-2">
          <div className="h-9 w-16 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-20 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-28 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Length form card */}
        <section className="mt-8 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="h-7 w-52 max-w-full rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
              <div className="mt-2 h-4 w-72 max-w-full rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="h-11 w-28 rounded-xl border border-[#d6ddd7] bg-[#f4f1e9] animate-pulse motion-reduce:animate-none" />
              <div className="h-11 w-40 rounded-xl bg-[#116b65]/30 animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
        </section>

        {/* Skill priority list */}
        <section className="mt-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <div className="h-3 w-36 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
              <div className="mt-3 h-8 w-56 max-w-full rounded-lg bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="h-3.5 w-24 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="h-3 w-20 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
                    <div className="mt-2 h-7 w-48 max-w-full rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                  </div>
                  <div className="h-7 w-24 shrink-0 rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#edf3ef] p-3">
                    <div className="h-3 w-20 rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
                    <div className="mt-2 h-5 w-14 rounded-md bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
                  </div>
                  <div className="rounded-xl bg-[#edf3ef] p-3">
                    <div className="h-3 w-20 rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
                    <div className="mt-2 h-5 w-14 rounded-md bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
