import { formatCurrency, formatPct } from '../utils/calculations';

const FILL_TONE = {
  SAFE: 'bg-signal-buy',
  APPROACHING: 'bg-signal-warn',
  AT_RISK: 'bg-signal-sell',
};

function toneForPct(pct) {
  if (pct >= 90) return 'AT_RISK';
  if (pct >= 60) return 'APPROACHING';
  return 'SAFE';
}

export default function RiskGauge({ label, usedAmount, limitAmount, remainingAmount, usedPct }) {
  const tone = toneForPct(usedPct);
  const clampedPct = Math.min(100, Math.max(0, usedPct));

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-xs uppercase tracking-wider text-ink-500 font-medium">
          {label}
        </span>
        <span className="font-mono-tabular text-xs text-ink-500">
          {formatCurrency(usedAmount)} <span className="text-ink-600">/</span>{' '}
          {formatCurrency(limitAmount)}
        </span>
      </div>

      <div className="relative h-2.5 w-full rounded-full bg-base-700 overflow-hidden">
        {/* warning threshold ticks at 60% and 90% */}
        <div className="absolute inset-y-0 left-[60%] w-px bg-base-950/60" />
        <div className="absolute inset-y-0 left-[90%] w-px bg-base-950/60" />
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${FILL_TONE[tone]}`}
          style={{ width: `${clampedPct}%` }}
        />
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono-tabular text-sm font-semibold text-ink-100">
          {formatPct(usedPct, 1)} used
        </span>
        <span className="text-xs text-ink-500">
          {formatCurrency(remainingAmount)} remaining
        </span>
      </div>
    </div>
  );
}
