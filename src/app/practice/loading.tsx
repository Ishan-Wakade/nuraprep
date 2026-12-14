export default function PracticeHubLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading topic practice hub"
      className="min-w-0"
    >
      <span className="sr-only">Loading topic practice hub</span>
      <div
        aria-hidden="true"
        className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_300px]"
      >
        <section className="min-w-0">
          {/* Header block */}
          <div className="h-3.5 w-28 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          <div className="mt-4 h-10 w-full max-w-xl rounded-xl bg-[#e6ece7] animate-pulse motion-reduce:animate-none sm:h-12" />
          <div className="mt-2.5 h-10 w-3/4 max-w-md rounded-xl bg-[#e6ece7] animate-pulse motion-reduce:animate-none sm:h-12" />
          <div className="mt-4 space-y-2">
            <div className="h-4 w-full max-w-2xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-5/6 max-w-xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          </div>

          {/* Section tabs bar */}
          <div className="my-5 flex flex-wrap gap-2">
            <div className="h-9 w-16 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
            <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
            <div className="h-9 w-20 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
            <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
            <div className="h-9 w-28 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="min-w-0 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-3.5 shadow-sm">
              <div className="h-3 w-24 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
              <div className="mt-2 h-7 w-14 rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="min-w-0 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-3.5 shadow-sm">
              <div className="h-3 w-24 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
              <div className="mt-2 h-7 w-12 rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="col-span-2 min-w-0 rounded-xl border border-[#d6ddd7] bg-[#fffdf8] p-3.5 shadow-sm sm:col-span-1">
              <div className="h-3 w-24 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
              <div className="mt-2 h-7 w-12 rounded-lg bg-[#116b65]/20 animate-pulse motion-reduce:animate-none" />
            </div>
          </div>

          {/* 2x2 mode launcher cards */}
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#edf3ef] p-5 shadow-sm sm:p-6">
              <div className="h-3 w-24 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
              <div className="mt-3 h-7 w-44 max-w-full rounded-lg bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
              <div className="mt-3 space-y-2">
                <div className="h-3.5 w-full rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
                <div className="h-3.5 w-4/5 rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
              </div>
              <div className="mt-4 h-4 w-28 rounded-full bg-[#116b65]/30 animate-pulse motion-reduce:animate-none" />
            </div>

            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-6"
              >
                <div className="h-3 w-28 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                <div className="mt-3 h-7 w-48 max-w-full rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                <div className="mt-3 space-y-2">
                  <div className="h-3.5 w-full rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                  <div className="h-3.5 w-5/6 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                </div>
                <div className="mt-4 h-4 w-28 rounded-full bg-[#116b65]/20 animate-pulse motion-reduce:animate-none" />
              </div>
            ))}
          </div>

          {/* Setup builder card */}
          <div className="mt-8 min-w-0 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:p-7">
            <div className="h-7 w-52 max-w-full rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
            <div className="mt-2 h-4 w-72 max-w-full rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="min-w-0 space-y-2">
                <div className="h-3.5 w-20 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                <div className="h-11 w-full rounded-xl border border-[#d6ddd7] bg-[#f4f1e9] animate-pulse motion-reduce:animate-none" />
              </div>
              <div className="min-w-0 space-y-2">
                <div className="h-3.5 w-24 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                <div className="h-11 w-full rounded-xl border border-[#d6ddd7] bg-[#f4f1e9] animate-pulse motion-reduce:animate-none" />
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <div className="h-10 w-28 rounded-xl bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
              <div className="h-10 w-28 rounded-xl bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
              <div className="h-10 w-36 rounded-xl bg-[#116b65]/30 animate-pulse motion-reduce:animate-none" />
            </div>
          </div>
        </section>

        {/* Right sidebar */}
        <aside className="min-w-0 space-y-5">
          <div className="rounded-2xl border border-[#d6ddd7] bg-[#edf3ef] p-5">
            <div className="h-6 w-44 max-w-full rounded-lg bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
            <div className="mt-3 h-4 w-full rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
            <div className="mt-4 space-y-2">
              <div className="h-3.5 w-5/6 rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
              <div className="h-3.5 w-3/4 rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="mt-5 h-10 w-full rounded-xl bg-[#116b65]/30 animate-pulse motion-reduce:animate-none" />
          </div>

          <div className="rounded-2xl bg-[#15383a] p-5 shadow-sm">
            <div className="h-3 w-28 rounded-full bg-[#edf3ef]/25 animate-pulse motion-reduce:animate-none" />
            <div className="mt-3 h-7 w-40 max-w-full rounded-lg bg-[#edf3ef]/20 animate-pulse motion-reduce:animate-none" />
            <div className="mt-3 space-y-2">
              <div className="h-3 w-full rounded-full bg-[#edf3ef]/15 animate-pulse motion-reduce:animate-none" />
              <div className="h-3 w-4/5 rounded-full bg-[#edf3ef]/15 animate-pulse motion-reduce:animate-none" />
            </div>
          </div>

          <div className="rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm">
            <div className="h-4 w-28 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="mt-4 space-y-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-[#d6ddd7] bg-[#f4f1e9]/60 p-3"
                >
                  <div className="h-3.5 w-24 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
                  <div className="mt-2 h-3 w-40 max-w-full rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
