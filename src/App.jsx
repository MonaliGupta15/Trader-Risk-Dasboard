import { useMemo } from 'react';
import { account, trades } from './data/trades';
import { calculateMetrics } from './utils/calculations';

import Header from './components/Header';
import AccountSummary from './components/AccountSummary';
import RiskPanel from './components/RiskPanel';
import PerformanceStats from './components/PerformanceStats';
import EquityCurve from './components/EquityCurve';
import TradeLog from './components/TradeLog';

export default function App() {
  // Derived once from the raw data — nothing below is hardcoded.
  const metrics = useMemo(() => calculateMetrics(account, trades), []);

  return (
    <div className="min-h-full px-4 py-6 md:px-8 md:py-10">
      <div className="max-w-5xl mx-auto">
        <Header />

        <div className="flex flex-col gap-4 md:gap-5">
          <RiskPanel metrics={metrics} account={account} />
          <AccountSummary account={account} metrics={metrics} />
          <PerformanceStats metrics={metrics} tradeCount={trades.length} />
          <EquityCurve account={account} metrics={metrics} />
          <TradeLog trades={trades} equityCurve={metrics.equityCurve} />
        </div>

        <footer className="mt-8 text-center text-xs text-ink-600">
          Built for the Tradescape Full Stack Developer assignment.
        </footer>
      </div>
    </div>
  );
}
