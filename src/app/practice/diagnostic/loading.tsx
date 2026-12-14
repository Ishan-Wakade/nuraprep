export default function DiagnosticSetupLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading diagnostic setup"
      className="mx-auto max-w-4xl min-w-0"
    >
      <span className="sr-only">Loading diagnostic setup</span>
      <div aria-hidden="true">
        {/* Back link & header */}
        <div className="h-4 w-28 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
        <div className="mt-7 h-3.5 w-32 rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
        <div className="mt-3 h-10 w-full max-w-xl rounded-xl bg-[#e6ece7] animate-pulse motion-reduce:animate-none sm:h-12" />
        <div className="mt-4 space-y-2">
          <div className="h-4 w-full max-w-2xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
          <div className="h-4 w-4/5 max-w-xl rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Section tabs */}
        <div className="my-5 flex flex-wrap gap-2">
          <div className="h-9 w-16 rounded-full bg-[#116b65]/25 animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-20 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-24 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
          <div className="h-9 w-28 rounded-full border border-[#d6ddd7] bg-[#fffdf8] animate-pulse motion-reduce:animate-none" />
        </div>

        {/* Coverage card + launch button */}
        <section className="mt-8 grid gap-5 rounded-2xl border border-[#d6ddd7] bg-[#fffdf8] p-5 shadow-sm sm:grid-cols-2 sm:items-center sm:p-7">
          <div className="min-w-0">
            <div className="h-7 w-44 max-w-full rounded-lg bg-[#edf3ef] animate-pulse motion-reduce:animate-none" />
            <div className="mt-2 h-4 w-56 max-w-full rounded-full bg-[#e6ece7] animate-pulse motion-reduce:animate-none" />
            <div className="mt-4 flex flex-wrap gap-2">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="h-7 w-28 rounded-full bg-[#edf3ef] animate-pulse motion-reduce:animate-none"
                />
              ))}
            </div>
          </div>
          <div className="min-w-0 sm:justify-self-end">
            <div className="h-12 w-full rounded-xl bg-[#116b65]/30 animate-pulse motion-reduce:animate-none sm:w-48" />
          </div>
        </section>

        {/* Interpretation notes */}
        <section className="mt-6 rounded-2xl border border-[#d6ddd7] bg-[#edf3ef] p-5 sm:p-7">
          <div className="h-7 w-48 max-w-full rounded-lg bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
          <div className="mt-4 space-y-3">
            <div className="h-4 w-full max-w-lg rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-11/12 max-w-md rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
            <div className="h-4 w-4/5 max-w-lg rounded-full bg-[#d6ddd7] animate-pulse motion-reduce:animate-none" />
          </div>
        </section>
      </div>
    </div>
  );
}
