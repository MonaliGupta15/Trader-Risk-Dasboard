// Mock data for the Trader Risk Dashboard.
// In a real product this would come from the account service / trade blotter API.

export const account = {
  startingBalance: 100000,
  maxDrawdownLimit: 10000, // account is breached if drawdown from peak equity exceeds this
  dailyLossLimit: 5000, // account is breached if a single day's realized loss exceeds this
};

// Trades are assumed to be in chronological order and to have all occurred
// within the current trading day (there's no trade-level timestamp in the
// brief, so "today's trades" = all supplied trades).
export const trades = [
  { id: 1, symbol: 'BTC', side: 'Long', label: 'BTC Long', pnl: 1200 },
  { id: 2, symbol: 'ETH', side: 'Short', label: 'ETH Short', pnl: -450 },
  { id: 3, symbol: 'BTC', side: 'Short', label: 'BTC Short', pnl: 800 },
  { id: 4, symbol: 'SOL', side: 'Long', label: 'SOL Long', pnl: -300 },
  { id: 5, symbol: 'ETH', side: 'Long', label: 'ETH Long', pnl: 2000 },
];
