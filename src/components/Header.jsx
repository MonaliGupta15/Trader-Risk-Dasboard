export default function Header() {
  return (
    <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 md:mb-8">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <div className="h-6 w-6 rounded-sm bg-signal-info/15 border border-signal-info/40 flex items-center justify-center">
            <div className="h-2 w-2 rounded-[1px] bg-signal-info" />
          </div>
          <span className="font-mono-tabular text-xs tracking-widest text-ink-500 uppercase">
            Tradescape
          </span>
        </div>
        <h1 className="text-xl md:text-2xl font-bold text-ink-100">
          Trader Risk Dashboard
        </h1>
      </div>
      <div className="flex items-center gap-2 text-xs text-ink-500">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full rounded-full bg-signal-buy opacity-60 animate-ping" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-signal-buy" />
        </span>
        Live account &middot; Evaluation phase
      </div>
    </header>
  );
}
