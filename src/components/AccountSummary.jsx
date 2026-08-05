import Panel from './Panel';
import StatCard from './StatCard';
import { formatCurrency } from '../utils/calculations';

export default function AccountSummary({ account, metrics }) {
  const pnlTone = metrics.totalPnL >= 0 ? 'buy' : 'sell';

  return (
    <Panel eyebrow="Account" title="Overview">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard
          label="Starting Balance"
          value={formatCurrency(account.startingBalance)}
        />
        <StatCard
          label="Current Balance"
          value={formatCurrency(metrics.currentBalance)}
          sublabel={`${formatCurrency(metrics.totalPnL, { alwaysSign: true })} today`}
          tone={pnlTone}
        />
        <StatCard
          label="Max Drawdown Limit"
          value={formatCurrency(account.maxDrawdownLimit)}
        />
        <StatCard
          label="Daily Loss Limit"
          value={formatCurrency(account.dailyLossLimit)}
        />
      </div>
    </Panel>
  );
}
