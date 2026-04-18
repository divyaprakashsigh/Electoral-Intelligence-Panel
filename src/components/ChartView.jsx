import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const PALETTE = ['#60a5fa', '#a78bfa', '#34d399', '#fbbf24']

function formatPow(v) {
  const n = Number(v) || 0
  return `${n.toFixed(1)}%`
}

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const p = payload[0]?.payload
  if (!p) return null
  return (
    <div className="pea-tooltip">
      <div className="pea-tooltip__title">{p.name}</div>
      <div className="pea-tooltip__row">
        <span>Party</span>
        <span>{p.party}</span>
      </div>
      <div className="pea-tooltip__row">
        <span>PoW</span>
        <span className="pea-tooltip__pow">{formatPow(p.pow)}</span>
      </div>
    </div>
  )
}

export default function ChartView({ candidates, winnerId }) {
  const data = candidates.map((c, idx) => ({
    id: c.id,
    name: c.name,
    party: c.party,
    pow: Number(c.pow) || 0,
    fill: PALETTE[idx % PALETTE.length],
  }))

  return (
    <div className="pea-chart">
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 8 }}>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fill: 'rgba(229,231,235,0.9)', fontSize: 12 }}
            axisLine={{ stroke: 'rgba(255,255,255,0.12)' }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: 'rgba(229,231,235,0.65)', fontSize: 12 }}
            axisLine={{ stroke: 'rgba(255,255,255,0.12)' }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Bar dataKey="pow" radius={[10, 10, 6, 6]} isAnimationActive animationDuration={650}>
            {data.map((entry) => {
              const isWinner = entry.id === winnerId
              return (
                <Cell
                  key={entry.id}
                  fill={entry.fill}
                  stroke={isWinner ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.18)'}
                  strokeWidth={isWinner ? 2.2 : 1}
                  fillOpacity={isWinner ? 1 : 0.82}
                />
              )
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="pea-chartLegend">
        {data.map((d) => (
          <div key={d.id} className={`pea-legendItem ${d.id === winnerId ? 'pea-legendItem--winner' : ''}`}>
            <span className="pea-dot" style={{ background: d.fill }} />
            <span className="pea-legendName">{d.name}</span>
            <span className="pea-legendPow">{formatPow(d.pow)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

