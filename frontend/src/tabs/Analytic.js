import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  LineChart,
  Line,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Dot,
} from 'recharts'

const formatCompact = value => {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`
  return value.toString()
}

/* ---------- Custom tooltip ---------- */
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  const value = payload[0].value
  return (
    <div className="rounded-lg border border-cyan-500/30 bg-slate-950/95 px-3 py-2 font-mono shadow-[0_0_20px_-4px_rgba(34,211,238,0.5)] backdrop-blur">
      <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className="mt-0.5 text-sm font-bold text-cyan-300">
        {value.toLocaleString(undefined, { maximumFractionDigits: 2 })}
      </p>
    </div>
  )
}

/* ---------- Glowing active dot ---------- */
const GlowDot = ({ cx, cy }) => {
  if (cx == null || cy == null) return null
  return (
    <g>
      <circle cx={cx} cy={cy} r={8} fill="#22d3ee" opacity={0.25} />
      <circle cx={cx} cy={cy} r={4} fill="#0f172a" stroke="#22d3ee" strokeWidth={2} />
    </g>
  )
}

/* ---------- Chart ---------- */
function Analytic() {
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/total_sales')
        const sales_data = response.data.sales_data
        const data = Object.entries(sales_data).map(([product, sales]) => ({
          product,
          sales: Number(sales),
        }))
        setChartData(data)
      } catch (err) {
        console.error('Failed to load chart data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const total = chartData.reduce((sum, d) => sum + d.sales, 0)
  const topItem = chartData.reduce((max, d) => (d.sales > (max?.sales ?? -Infinity) ? d : max), null)

  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-950 p-6 text-slate-200 shadow-lg ring-1 ring-cyan-500/20">
      {/* Background grid + glow */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.04)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />

      {/* Header */}
      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-500">
            Analytics
          </p>
          <h2 className="mt-1 text-xl font-bold text-slate-100">Monthly Revenue</h2>
        </div>

        <div className="flex gap-4 font-mono">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Total</p>
            <p className="text-sm font-bold text-cyan-300">
              {loading ? '—' : total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Top</p>
            <p className="max-w-[10rem] truncate text-sm font-bold text-violet-300">
              {loading || !topItem ? '—' : topItem.product}
            </p>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="relative mt-6 h-80">
        {loading ? (
          <div className="flex h-full items-end gap-3 px-4 pb-6">
            {[60, 85, 45, 70, 95, 55].map((h, i) => (
              <div
                key={i}
                className="flex-1 animate-pulse rounded-t-md bg-slate-800"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        ) : chartData.length === 0 ? (
          <div className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-widest text-slate-500">
            No data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="line-area-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
                <filter id="line-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <CartesianGrid strokeDasharray="3 6" stroke="#1e293b" vertical={false} />

              <XAxis
                dataKey="product"
                tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'monospace' }}
                axisLine={{ stroke: '#334155' }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={formatCompact}
                tick={{ fill: '#64748b', fontSize: 11, fontFamily: 'monospace' }}
                axisLine={false}
                tickLine={false}
                width={50}
              />

              <Tooltip
                content={<ChartTooltip />}
                cursor={{ stroke: 'rgba(34,211,238,0.4)', strokeDasharray: '4 4' }}
              />

              <Area
                type="monotone"
                dataKey="sales"
                stroke="none"
                fill="url(#line-area-grad)"
                animationDuration={900}
              />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#22d3ee"
                strokeWidth={3}
                filter="url(#line-glow)"
                dot={{ r: 4, fill: '#0f172a', stroke: '#22d3ee', strokeWidth: 2 }}
                activeDot={<GlowDot />}
                animationDuration={900}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
  
}

export default Analytic