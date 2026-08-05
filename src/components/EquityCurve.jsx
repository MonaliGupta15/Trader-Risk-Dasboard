import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import Panel from './Panel';
import { formatCurrency } from '../utils/calculations';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;

  return (
    <div className="rounded-md border border-line bg-base-800 px-3 py-2 shadow-lg">
      <p className="text-xs text-ink-500 mb-1">{label}</p>
      <p className="font-mono-tabular text-sm font-semibold text-ink-100">
        {formatCurrency(point.balance)}
      </p>
      {point.step !== 0 && (
        <p
          className={`font-mono-tabular text-xs ${
            point.pnl >= 0 ? 'text-signal-buy' : 'text-signal-sell'
          }`}
        >
          {formatCurrency(point.pnl, { alwaysSign: true })}
        </p>
      )}
    </div>
  );
}

export default function EquityCurve({ account, metrics }) {
  const data = metrics.equityCurve;
  const drawdownFloor = metrics.peakEquity - account.maxDrawdownLimit;

  const values = data.map((d) => d.balance).concat(drawdownFloor);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = Math.max(200, (max - min) * 0.15);

  return (
    <Panel
      eyebrow="Product Addition"
      title="Equity Curve"
      action={
        <span className="text-xs text-ink-500">
          Balance across today&rsquo;s trade sequence
        </span>
      }
    >
      <div className="h-56 md:h-64 -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 12, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4C8DFF" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#4C8DFF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#2A3040" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: '#7C8494', fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: '#2A3040' }}
              interval={0}
              angle={-20}
              textAnchor="end"
              height={50}
            />
            <YAxis
              domain={[min - pad, max + pad]}
              tick={{ fill: '#7C8494', fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
              width={48}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#2C3446' }} />
            <ReferenceLine
              y={account.startingBalance}
              stroke="#5B6273"
              strokeDasharray="4 4"
              label={{
                value: 'Start',
                position: 'insideTopLeft',
                fill: '#7C8494',
                fontSize: 10,
              }}
            />
            <ReferenceLine
              y={drawdownFloor}
              stroke="#F0554B"
              strokeDasharray="4 4"
              label={{
                value: 'Drawdown floor',
                position: 'insideBottomLeft',
                fill: '#F0554B',
                fontSize: 10,
              }}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#4C8DFF"
              strokeWidth={2}
              fill="url(#equityFill)"
              dot={{ r: 3, fill: '#4C8DFF', strokeWidth: 0 }}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-ink-500 mt-2">
        The red line is your account&rsquo;s current drawdown floor — peak
        equity ({formatCurrency(metrics.peakEquity)}) minus your{' '}
        {formatCurrency(account.maxDrawdownLimit)} drawdown limit. Balance
        can&rsquo;t drop below it without breaching the rule.
      </p>
    </Panel>
  );
}
