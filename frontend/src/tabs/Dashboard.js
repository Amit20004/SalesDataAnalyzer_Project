import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AnalyticalChart from '../components/AnalyticalChart'

/* ---------- Icons (inline SVG) ---------- */
const Icon = ({ children, className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {children}
  </svg>
)

const MoneyIcon = props => (
  <Icon {...props}>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M6 10v4M18 10v4" />
  </Icon>
)

const CartIcon = props => (
  <Icon {...props}>
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="18" cy="20" r="1.5" />
    <path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 7H6" />
  </Icon>
)

const TagIcon = props => (
  <Icon {...props}>
    <path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z" />
    <circle cx="7" cy="7" r="1.5" />
  </Icon>
)

const StarIcon = props => (
  <Icon {...props}>
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
  </Icon>
)

const PulseIcon = props => (
  <Icon {...props}>
    <path d="M3 12h4l2-6 4 12 2-6h6" />
  </Icon>
)

/* Literal class names so Tailwind can detect them */
const ACCENTS = {
  cyan: {
    text: 'text-cyan-300',
    bg: 'bg-cyan-500/10',
    ring: 'ring-cyan-500/25',
    glow: 'bg-cyan-500/20',
    bar: 'bg-cyan-400',
  },
  violet: {
    text: 'text-violet-300',
    bg: 'bg-violet-500/10',
    ring: 'ring-violet-500/25',
    glow: 'bg-violet-500/20',
    bar: 'bg-violet-400',
  },
  emerald: {
    text: 'text-emerald-300',
    bg: 'bg-emerald-500/10',
    ring: 'ring-emerald-500/25',
    glow: 'bg-emerald-500/20',
    bar: 'bg-emerald-400',
  },
  amber: {
    text: 'text-amber-300',
    bg: 'bg-amber-500/10',
    ring: 'ring-amber-500/25',
    glow: 'bg-amber-500/20',
    bar: 'bg-amber-400',
  },
}

const formatValue = value => {
  if (value === undefined || value === null || value === '') return '—'
  if (typeof value === 'number') {
    return value.toLocaleString(undefined, { maximumFractionDigits: 2 })
  }
  return String(value)
}

/* ---------- Stat card ---------- */
const StatCard = ({ label, value, icon: Ico, accent, loading, index }) => {
  const a = ACCENTS[accent]

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-slate-950 p-5 text-slate-200 shadow-lg ring-1 ${a.ring} transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(34,211,238,0.35)] animate-fadeIn`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Grid texture */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.04)_1px,transparent_1px)] bg-[size:20px_20px]" />
      {/* Corner glow */}
      <div
        className={`pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full ${a.glow} blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative flex items-start justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
          {label}
        </p>
        <div
          className={`rounded-lg p-2 ${a.bg} ${a.text} transition-transform duration-300 group-hover:scale-110`}
        >
          <Ico className="h-4 w-4" />
        </div>
      </div>

      <div className="relative mt-4 min-h-[2.25rem]">
        {loading ? (
          <div className="h-8 w-3/4 animate-pulse rounded bg-slate-800" />
        ) : (
          <p className={`truncate font-mono text-2xl font-bold ${a.text}`}>{value}</p>
        )}
      </div>

      <div className="relative mt-5 h-1 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full w-2/3 rounded-full ${a.bar} shadow-[0_0_8px_currentColor] transition-all duration-700 group-hover:w-full`}
        />
      </div>
    </div>
  )
}

/* ---------- Dashboard ---------- */
function Dashboard() {
  const [salesData, setSalesData] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRecords = async () => {
      try {
        const data = await axios.get('http://127.0.0.1:8000/total_sales')
        setSalesData(data.data)
      } catch (err) {
        console.error('Failed to load sales data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchRecords()
  }, [])
  const stats = [
    {
      label: 'Total Sales',
      value: formatValue(salesData.total_sales),
      icon: MoneyIcon,
      accent: 'cyan',
    },
    {
      label: 'Total Orders',
      value: formatValue(salesData.total_sales),
      icon: CartIcon,
      accent: 'violet',
    },
    {
      label: 'Avg Order Value',
      value: formatValue(salesData.avg_sales),
      icon: TagIcon,
      accent: 'emerald',
    },
    {
      label: 'Top Product',
      value: formatValue(salesData.top_product),
      icon: StarIcon,
      accent: 'amber',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-cyan-500">
            Overview
          </p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900 md:text-4xl">
            Sales Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 md:text-base">
            Track your sales performance and get insights
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 self-start rounded-full border px-3 py-1.5 font-mono text-xs transition-colors duration-300 ${
            loading
              ? 'border-amber-500/30 bg-amber-500/10 text-amber-600'
              : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600'
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
                loading ? 'bg-amber-400' : 'bg-emerald-400'
              }`}
            />
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${
                loading ? 'bg-amber-500' : 'bg-emerald-500'
              }`}
            />
          </span>
          {loading ? 'SYNCING' : 'LIVE'}
        </div>
      </header>

      {/* Stat cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, i) => (
          <StatCard
            key={stat.label}
            index={i}
            loading={loading}
            {...stat}
          />
        ))}
      </section>

      <section>
        <AnalyticalChart/>
      </section>

      {/* Footer strip */}
      <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 font-mono text-xs text-slate-500 shadow-sm">
        <PulseIcon className="h-4 w-4 text-cyan-500" />
        <span>Source: 127.0.0.1:8000/total_sales</span>
      </div>
    </div>
  )
}

export default Dashboard