const TONE_STYLES = {
  neutral: 'text-ink-100',
  buy: 'text-signal-buy',
  sell: 'text-signal-sell',
  warn: 'text-signal-warn',
  info: 'text-signal-info',
};

export default function StatCard({ label, value, sublabel, tone = 'neutral', size = 'md' }) {
  const valueSize = size === 'lg' ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl';

  return (
    <div className="rounded-lg border border-line bg-base-900/60 px-4 py-3.5 flex flex-col gap-1.5 min-w-0">
      <span className="text-[11px] uppercase tracking-wider text-ink-500 font-medium truncate">
        {label}
      </span>
      <span className={`font-mono-tabular font-semibold ${valueSize} ${TONE_STYLES[tone]} truncate`}>
        {value}
      </span>
      {sublabel && (
        <span className="text-xs text-ink-600 truncate">{sublabel}</span>
      )}
    </div>
  );
}
