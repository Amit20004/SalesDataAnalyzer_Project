import React, { useState } from 'react'
import SalesLogo from '../assets/sales_logo.png'
import Dashboard from '../tabs/Dashboard'
import Project from '../tabs/Analytic'
import Report from '../tabs/Report'
import { NavLink, Outlet } from 'react-router-dom'

/* ---------- Icons (inline SVG, no extra dependency) ---------- */
const Icon = ({ children, className = 'h-5 w-5' }) => (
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

const GridIcon = props => (
  <Icon {...props}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </Icon>
)

const ChartIcon = props => (
  <Icon {...props}>
    <path d="M3 3v18h18" />
    <path d="M7 15l4-4 3 3 5-6" />
  </Icon>
)

const ReportIcon = props => (
  <Icon {...props}>
    <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
    <path d="M14 3v6h6M8 13h8M8 17h5" />
  </Icon>
)

const MenuIcon = props => (
  <Icon {...props}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </Icon>
)

const CloseIcon = props => (
  <Icon {...props}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Icon>
)

const ChevronLeftIcon = props => (
  <Icon {...props}>
    <path d="M15 18l-6-6 6-6" />
  </Icon>
)

const ChevronRightIcon = props => (
  <Icon {...props}>
    <path d="M9 18l6-6-6-6" />
  </Icon>
)

/* ---------- Nav config ---------- */
const NAV_ITEMS = [
  { to: '/dashboard', key: 'dashboard', label: 'Dashboard', code: '01', icon: GridIcon },
  { to: '/analytics', key: 'analytics', label: 'Analytics', code: '02', icon: ChartIcon },
  { to: '/reports', key: 'report', label: 'Report', code: '03', icon: ReportIcon },
]

function SideBar() {
  const [activeTab, setActiveTab] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  const handleNavClick = key => {
    setActiveTab(key)
    setMobileOpen(false)
  }

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      {/* ---------- Mobile top bar ---------- */}
      <header className="md:hidden fixed top-0 inset-x-0 z-30 h-14 flex items-center justify-between px-4 bg-slate-950/90 backdrop-blur border-b border-cyan-500/20">
        <div className="flex items-center gap-2">
          <img src={SalesLogo} alt="" width={28} height={28} className="rounded" />
          <span className="font-mono text-sm font-semibold tracking-wider text-cyan-300">
            SALES<span className="text-slate-400">.ANALYZER</span>
          </span>
        </div>
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="p-2 rounded-lg text-cyan-300 hover:bg-cyan-500/10 active:scale-95 transition"
        >
          <MenuIcon />
        </button>
      </header>

      {/* ---------- Mobile overlay ---------- */}
      <div
        onClick={() => setMobileOpen(false)}
        className={`md:hidden fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* ---------- Sidebar ---------- */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 flex flex-col w-64 bg-slate-950 text-slate-200 border-r border-cyan-500/20 shadow-2xl md:shadow-none transition-all duration-300 ease-in-out ${
          collapsed ? 'md:w-20' : 'md:w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        {/* Background grid + glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.05)_1px,transparent_1px)] bg-[size:24px_24px]" />
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        </div>

        {/* Header */}
        <div className="relative flex items-center justify-between gap-2 h-16 px-4 border-b border-slate-800">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              <img src={SalesLogo} alt="" width={36} height={36} className="rounded-lg" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
            </div>
            <h2
              className={`font-mono text-base font-bold tracking-widest text-cyan-300 whitespace-nowrap overflow-hidden transition-all duration-300 ${
                collapsed ? 'md:w-0 md:opacity-0' : 'opacity-100'
              }`}
            >
              SALES<span className="text-slate-500">.ANALYZER</span>
            </h2>
          </div>

          {/* Mobile close */}
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="md:hidden p-1.5 rounded-md text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Section label */}
        <div
          className={`relative px-5 pt-6 pb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 whitespace-nowrap overflow-hidden transition-all duration-300 ${
            collapsed ? 'md:opacity-0' : 'opacity-100'
          }`}
        >
          Navigation
        </div>

        {/* Nav */}
        <nav className="relative flex flex-col gap-1.5 px-3">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.key}
              to={item.to}
              title={item.label}
              onClick={() => handleNavClick(item.key)}
              className="group relative block"
            >
              {({ isActive }) => {
                const active = isActive || activeTab === item.key
                const Ico = item.icon
                return (
                  <>
                    <div
                      className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 font-mono text-sm transition-all duration-200 ${
                        active
                          ? 'bg-cyan-500/10 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.35),0_0_20px_-6px_rgba(34,211,238,0.6)]'
                          : 'text-slate-400 hover:bg-slate-800/70 hover:text-cyan-200'
                      } ${collapsed ? 'md:justify-center md:px-0' : ''}`}
                    >
                      {/* Active indicator */}
                      <span
                        className={`absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300 ${
                          active ? 'opacity-100' : 'opacity-0'
                        }`}
                      />

                      <Ico
                        className={`h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                          active ? 'drop-shadow-[0_0_6px_rgba(34,211,238,0.8)]' : ''
                        }`}
                      />

                      <span
                        className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                          collapsed ? 'md:w-0 md:opacity-0' : 'opacity-100'
                        }`}
                      >
                        {item.label}
                      </span>

                      <span
                        className={`ml-auto text-[10px] text-slate-600 transition-all duration-300 ${
                          collapsed ? 'md:hidden' : ''
                        } ${active ? 'text-cyan-500/70' : ''}`}
                      >
                        {item.code}
                      </span>
                    </div>

                    {/* Tooltip shown only when collapsed on desktop */}
                    {collapsed && (
                      <span className="hidden md:block pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3 z-50 whitespace-nowrap rounded-md border border-cyan-500/30 bg-slate-900 px-2.5 py-1 font-mono text-xs text-cyan-200 opacity-0 translate-x-[-4px] group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                        {item.label}
                      </span>
                    )}
                  </>
                )
              }}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="relative mt-auto p-3 space-y-3">
          {/* Status card */}
          <div
            className={`rounded-lg border border-slate-800 bg-slate-900/60 p-3 transition-all duration-300 ${
              collapsed ? 'md:p-2 md:flex md:justify-center' : ''
            }`}
          >
            <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span
                className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                  collapsed ? 'md:hidden' : ''
                }`}
              >
                SYSTEM ONLINE
              </span>
            </div>
          </div>

          {/* Collapse toggle (desktop only) */}
          <button
            onClick={() => setCollapsed(c => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden md:flex w-full items-center justify-center gap-2 rounded-lg border border-slate-800 py-2 font-mono text-xs text-slate-400 hover:border-cyan-500/40 hover:text-cyan-300 hover:bg-slate-800/60 active:scale-[0.98] transition-all duration-200"
          >
            {collapsed ? <ChevronRightIcon className="h-4 w-4" /> : <ChevronLeftIcon className="h-4 w-4" />}
            <span
              className={`whitespace-nowrap overflow-hidden transition-all duration-300 ${
                collapsed ? 'md:w-0 md:opacity-0' : 'opacity-100'
              }`}
            >
              Collapse
            </span>
          </button>
        </div>
      </aside>

      {/* ---------- Main content ---------- */}
      <main className="flex-1 min-w-0 overflow-y-auto p-4 pt-20 md:pt-6 md:p-6 transition-all duration-300">
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 p-4 md:p-6 min-h-full animate-[fadeIn_0.4s_ease-out]">
          {/* {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'analytics' && <Project />}
          {activeTab === 'report' && <Report />} */}
          <Outlet/>
        </div>
      </main>
    </div>
  )
}

export default SideBar