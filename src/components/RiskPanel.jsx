import Panel from './Panel';
import RiskGauge from './RiskGauge';
import { RISK_META } from '../utils/calculations';

const STATUS_STYLES = {
  SAFE: {
    ring: 'ring-signal-buy/30',
    dot: 'bg-signal-buy',
    text: 'text-signal-buy',
    bg: 'bg-signal-buy/10',
  },
  APPROACHING: {
    ring: 'ring-signal-warn/30',
    dot: 'bg-signal-warn',
    text: 'text-signal-warn',
    bg: 'bg-signal-warn/10',
  },
  AT_RISK: {
    ring: 'ring-signal-sell/30',
    dot: 'bg-signal-sell',
    text: 'text-signal-sell',
    bg: 'bg-signal-sell/10',
  },
};

export default function RiskPanel({ metrics, account }) {
  const meta = RISK_META[metrics.riskLevel];
  const styles = STATUS_STYLES[metrics.riskLevel];

  return (
    <Panel
      eyebrow="Rule Compliance"
      title="Account Risk Status"
      className={`ring-1 ${styles.ring}`}
    >
      <div
        className={`flex items-center gap-3 rounded-lg ${styles.bg} px-4 py-3 mb-5`}
      >
        <span className={`relative flex h-2.5 w-2.5`}>
          <span
            className={`absolute inline-flex h-full w-full rounded-full ${styles.dot} opacity-60 animate-ping`}
          />
          <span
            className={`relative inline-flex h-2.5 w-2.5 rounded-full ${styles.dot}`}
          />
        </span>
        <div>
          <p className={`font-semibold text-sm ${styles.text}`}>{meta.label}</p>
          <p className="text-xs text-ink-500">{meta.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RiskGauge
          label="Drawdown from peak equity"
          usedAmount={metrics.currentDrawdown}
          limitAmount={account.maxDrawdownLimit}
          remainingAmount={metrics.remainingDrawdown}
          usedPct={metrics.drawdownUsedPct}
        />
        <RiskGauge
          label="Today's realized loss"
          usedAmount={metrics.dailyLoss}
          limitAmount={account.dailyLossLimit}
          remainingAmount={metrics.remainingDailyLoss}
          usedPct={metrics.dailyLossUsedPct}
        />
      </div>
    </Panel>
  );
}
