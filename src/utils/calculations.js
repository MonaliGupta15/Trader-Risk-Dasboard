// All dashboard numbers are derived here from raw trade data + account rules.
// Nothing in the UI layer should hardcode a number that can be computed.

/**
 * Builds the running equity curve and, from it, every "am I ok?" figure a
 * prop-firm style account cares about: peak equity, drawdown from peak,
 * and today's realized loss.
 */
export function buildEquityCurve(account, trades) {
  let balance = account.startingBalance;
  let peak = account.startingBalance;

  const points = [
    { step: 0, label: 'Start', pnl: 0, balance, peak, drawdown: 0 },
  ];

  trades.forEach((trade, i) => {
    balance += trade.pnl;
    peak = Math.max(peak, balance);
    const drawdown = Math.max(0, peak - balance);

    points.push({
      step: i + 1,
      label: trade.label,
      pnl: trade.pnl,
      balance,
      peak,
      drawdown,
    });
  });

  return points;
}

export function calculateMetrics(account, trades) {
  const hasTrades = trades.length > 0;

  const totalPnL = trades.reduce((sum, t) => sum + t.pnl, 0);
  const currentBalance = account.startingBalance + totalPnL;

  const winningTrades = trades.filter((t) => t.pnl > 0);
  const losingTrades = trades.filter((t) => t.pnl < 0);
  const breakEvenTrades = trades.filter((t) => t.pnl === 0);

  const winRate = hasTrades ? (winningTrades.length / trades.length) * 100 : 0;

  const largestWin = winningTrades.length
    ? Math.max(...winningTrades.map((t) => t.pnl))
    : 0;
  const largestLoss = losingTrades.length
    ? Math.min(...losingTrades.map((t) => t.pnl))
    : 0;

  const avgWin = winningTrades.length
    ? winningTrades.reduce((s, t) => s + t.pnl, 0) / winningTrades.length
    : 0;
  const avgLoss = losingTrades.length
    ? losingTrades.reduce((s, t) => s + t.pnl, 0) / losingTrades.length
    : 0;

  // Equity curve powers both the drawdown numbers and the chart.
  const equityCurve = buildEquityCurve(account, trades);
  const peakEquity = equityCurve[equityCurve.length - 1].peak;
  const currentDrawdown = Math.max(0, peakEquity - currentBalance);
  const maxObservedIntradayDrawdown = Math.max(
    ...equityCurve.map((p) => p.drawdown)
  );

  // Today's realized loss = sum of losing trades only (winning trades don't
  // offset a daily-loss-limit check on most funded-account rule sets; the
  // limit exists to cap how much you can give back in a single day).
  const dailyLoss = Math.abs(
    losingTrades.reduce((sum, t) => sum + t.pnl, 0)
  );

  const remainingDrawdown = Math.max(
    0,
    account.maxDrawdownLimit - currentDrawdown
  );
  const remainingDailyLoss = Math.max(0, account.dailyLossLimit - dailyLoss);

  const drawdownUsedPct = account.maxDrawdownLimit
    ? Math.min(100, (currentDrawdown / account.maxDrawdownLimit) * 100)
    : 0;
  const dailyLossUsedPct = account.dailyLossLimit
    ? Math.min(100, (dailyLoss / account.dailyLossLimit) * 100)
    : 0;

  const riskLevel = getRiskLevel(Math.max(drawdownUsedPct, dailyLossUsedPct));

  return {
    currentBalance,
    totalPnL,
    winningTrades,
    losingTrades,
    breakEvenTrades,
    winRate,
    largestWin,
    largestLoss,
    avgWin,
    avgLoss,
    equityCurve,
    peakEquity,
    currentDrawdown,
    maxObservedIntradayDrawdown,
    dailyLoss,
    remainingDrawdown,
    remainingDailyLoss,
    drawdownUsedPct,
    dailyLossUsedPct,
    riskLevel,
  };
}

// Thresholds are a product decision, called out in the README: under 60% of
// either limit is Safe, 60-89% is Approaching Limit, 90%+ is At Risk.
function getRiskLevel(worstUsagePct) {
  if (worstUsagePct >= 90) return 'AT_RISK';
  if (worstUsagePct >= 60) return 'APPROACHING';
  return 'SAFE';
}

export const RISK_META = {
  SAFE: {
    label: 'Safe',
    description: "You're well within your account limits.",
    tone: 'buy',
  },
  APPROACHING: {
    label: 'Approaching Limit',
    description: 'Getting close to a rule limit — trade carefully.',
    tone: 'warn',
  },
  AT_RISK: {
    label: 'At Risk',
    description: 'Very close to (or past) an account limit.',
    tone: 'sell',
  },
};

export function formatCurrency(value, { alwaysSign = false } = {}) {
  const sign = value > 0 && alwaysSign ? '+' : value < 0 ? '-' : '';
  const abs = Math.abs(value);
  return `${sign}$${abs.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function formatPct(value, digits = 0) {
  return `${value.toFixed(digits)}%`;
}
