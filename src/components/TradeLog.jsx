import Panel from './Panel';
import { formatCurrency } from '../utils/calculations';

export default function TradeLog({ trades, equityCurve }) {
  if (!trades.length) {
    return (
      <Panel eyebrow="Trade Log" title="Trades">
        <p className="text-sm text-ink-500 py-6 text-center">
          No trades recorded yet today.
        </p>
      </Panel>
    );
  }

  return (
    <Panel eyebrow="Trade Log" title="Trades">
      <div className="overflow-x-auto -mx-4 md:-mx-5 px-4 md:px-5">
        <table className="w-full text-sm min-w-[420px]">
          <thead>
            <tr className="text-left text-[11px] uppercase tracking-wider text-ink-500 border-b border-line">
              <th className="pb-2 font-medium">#</th>
              <th className="pb-2 font-medium">Trade</th>
              <th className="pb-2 font-medium text-right">P&L</th>
              <th className="pb-2 font-medium text-right hidden sm:table-cell">
                Balance
              </th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade, i) => {
              const isWin = trade.pnl > 0;
              const runningBalance = equityCurve[i + 1]?.balance;
              return (
                <tr
                  key={trade.id}
                  className="border-b border-line/60 last:border-0"
                >
                  <td className="py-2.5 text-ink-600 font-mono-tabular">
                    {String(i + 1).padStart(2, '0')}
                  </td>
                  <td className="py-2.5">
                    <span className="font-medium text-ink-100">
                      {trade.label}
                    </span>
                  </td>
                  <td
                    className={`py-2.5 text-right font-mono-tabular font-semibold ${
                      isWin ? 'text-signal-buy' : 'text-signal-sell'
                    }`}
                  >
                    {formatCurrency(trade.pnl, { alwaysSign: true })}
                  </td>
                  <td className="py-2.5 text-right font-mono-tabular text-ink-500 hidden sm:table-cell">
                    {formatCurrency(runningBalance)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
