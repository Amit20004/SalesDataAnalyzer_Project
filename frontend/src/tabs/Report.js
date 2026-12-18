import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector } from 'recharts'

const PALETTE = ['#22d3ee', '#a78bfa', '#34d399', '#fbbf24', '#f472b6', '#60a5fa']

const fmt = value =>
  Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 })

/* ---------- Pie tooltip ---------- */
const ChartTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value, percent, color } = payload[0].payload
  return (
    <div className="rounded-lg border border-cyan-500/30 bg-slate-950/95 px-3 py-2 font-mono shadow-[0_0_20px_-4px_rgba(34,211,238,0.5)] backdrop-blur">
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
        <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{name}</p>
      </div>
      <p className="mt-0.5 text-sm font-bold text-cyan-300">
        {fmt(value)}
        <span className="ml-2 text-xs text-slate-400">({(percent * 100).toFixed(1)}%)</span>
      </p>
    </div>
  )
}

/* ---------- Chart ---------- */
function Report() {
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0) // default: highest record

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/total_sales')
        const sales_data = response.data.sales_data
        const data = Object.entries(sales_data).map(([product, sales]) => ({
          name: product,
          value: Number(sales),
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

  const total = chartData.reduce((sum, d) => sum + d.value, 0)

  // Largest first, so index 0 is always the highest record
  const pieData = [...chartData]
    .sort((a, b) => b.value - a.value)
    .map((d, i) => ({
      ...d,
      color: PALETTE[i % PALETTE.length],
      percent: total ? d.value / total : 0,
    }))

  const average = pieData.length ? total / pieData.length : 0
  const active = pieData[activeIndex] ?? pieData[0]

  return (
    <div className="relative overflow-hidden rounded-2xl bg-slate-950 p-6 text-slate-200 shadow-lg ring-1 ring-cyan-500/20">
      {/* Background grid + glow */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.04)_1px,transparent_1px)] bg-[size:24px_24px]" />
      <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />

      {/* Header */}
      <div className="relative">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-500">Analytics</p>
        <h2 className="mt-1 text-xl font-bold text-slate-100">Sales Share</h2>
      </div>

      {/* Two columns: pie left, detail box right */}
      <div className="relative mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* LEFT: Pie chart */}
        <div className="relative h-80">
          {loading ? (
            <div className="flex h-full items-center justify-center">
              <div className="h-56 w-56 animate-pulse rounded-full border-[18px] border-slate-800" />
            </div>
          ) : pieData.length === 0 ? (
            <div className="flex h-full items-center justify-center font-mono text-xs uppercase tracking-widest text-slate-500">
              No data available
            </div>
          ) : (
            <>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart onMouseLeave={() => setActiveIndex(0)}>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="60%"
                    outerRadius="88%"
                    paddingAngle={2}
                    stroke="#020617"
                    strokeWidth={2}
                    startAngle={90}
                    endAngle={-270}
                    animationDuration={900}
                    activeIndex={activeIndex}
                    activeShape={props => (
                      <g style={{ filter: `drop-shadow(0 0 12px ${props.fill})` }}>
                        <Sector {...props} outerRadius={props.outerRadius + 8} />
                      </g>
                    )}
                    onMouseEnter={(_, i) => setActiveIndex(i)}
                  >
                    {pieData.map((d, i) => (
                      <Cell
                        key={d.name}
                        fill={d.color}
                        fillOpacity={i === activeIndex ? 1 : 0.35}
                        style={{ transition: 'fill-opacity 0.3s ease', cursor: 'pointer' }}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>

              {/* Center label */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center font-mono">
                <p className="max-w-[9rem] truncate text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  {active.name}
                </p>
                <p className="text-xl font-bold" style={{ color: active.color }}>
                  {fmt(active.value)}
                </p>
                <p className="text-xs text-slate-400">{(active.percent * 100).toFixed(1)}% of total</p>
              </div>
            </>
          )}
        </div>

        {/* RIGHT: Single detail box, updates on hover */}
        <div className="relative h-80">
          {loading ? (
            <div className="h-full w-full animate-pulse rounded-2xl bg-slate-800/70" />
          ) : pieData.length === 0 ? (
            <div className="flex h-full w-full items-center justify-center rounded-2xl border border-dashed border-slate-700 font-mono text-xs uppercase tracking-widest text-slate-500">
              No data
            </div>
          ) : (
            <div
              className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border bg-slate-900/80 p-6 font-mono shadow-[0_0_30px_-10px_rgba(34,211,238,0.5)] transition-colors duration-300"
              style={{ borderColor: `${active.color}66` }}
            >
              {/* Accent bar */}
              <div
                className="absolute inset-x-0 top-0 h-1 transition-colors duration-300"
                style={{ backgroundColor: active.color, boxShadow: `0 0 12px ${active.color}` }}
              />

              {/* Name + rank */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
                    Record {activeIndex + 1} of {pieData.length}
                  </p>
                  <p className="mt-1 truncate text-2xl font-bold text-slate-100">{active.name}</p>
                </div>
                <span
                  className="shrink-0 rounded-md border px-2 py-1 text-xs font-bold"
                  style={{ color: active.color, borderColor: `${active.color}66` }}
                >
                  #{activeIndex + 1}
                </span>
              </div>

              {/* Value */}
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">Sales Value</p>
                <p className="mt-1 text-4xl font-bold" style={{ color: active.color }}>
                  {fmt(active.value)}
                </p>
              </div>

              {/* Share bar */}
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase tracking-[0.2em] text-slate-500">Share of total</span>
                  <span className="font-bold text-slate-200">{(active.percent * 100).toFixed(1)}%</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${active.percent * 100}%`,
                      backgroundColor: active.color,
                      boxShadow: `0 0 8px ${active.color}`,
                    }}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="grid grid-cols-2 gap-3 border-t border-slate-800 pt-4 text-xs">
                <div>
                  <p className="uppercase tracking-[0.2em] text-slate-500">vs Average</p>
                  <p className={`mt-1 font-bold ${active.value >= average ? 'text-emerald-300' : 'text-rose-300'}`}>
                    {active.value >= average ? '▲' : '▼'} {fmt(Math.abs(active.value - average))}
                  </p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.2em] text-slate-500">Rank</p>
                  <p className="mt-1 font-bold text-slate-200">
                    {activeIndex + 1} / {pieData.length}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Report