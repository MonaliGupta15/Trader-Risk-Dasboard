import Panel from './Panel';
import StatCard from './StatCard';
import { formatCurrency, formatPct } from '../utils/calculations';

export default function PerformanceStats({ metrics, tradeCount }) {
  const pnlTone = metrics.totalPnL >= 0 ? 'buy' : 'sell';

  return (
    <Panel eyebrow="Trading Performance" title={`${tradeCount} trades`}>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <StatCard
          label="Total P&L"
          value={formatCurrency(metrics.totalPnL, { alwaysSign: true })}
          tone={pnlTone}
          size="lg"
        />
        <StatCard
          label="Win Rate"
          value={formatPct(metrics.winRate, 0)}
          sublabel={`${metrics.winningTrades.length}W / ${metrics.losingTrades.length}L`}
          size="lg"
        />
        <StatCard
          label="Largest Win"
          value={formatCurrency(metrics.largestWin, { alwaysSign: true })}
          tone="buy"
        />
        <StatCard
          label="Largest Loss"
          value={formatCurrency(metrics.largestLoss, { alwaysSign: true })}
          tone="sell"
        />
        <StatCard
          label="Winning Trades"
          value={metrics.winningTrades.length}
          tone="buy"
        />
        <StatCard
          label="Losing Trades"
          value={metrics.losingTrades.length}
          tone="sell"
        />
      </div>
    </Panel>
  );
}
