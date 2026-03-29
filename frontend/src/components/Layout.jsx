import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import {
  LayoutDashboard, Radar, BarChart2, Briefcase,
  MessageCircle, Activity, TrendingUp, Bell, Menu, X, ChevronRight
} from 'lucide-react'
import { INDICES } from '../data/mockData'
import clsx from 'clsx'

const NAV = [
  { to: '/',        label: 'Home',              icon: LayoutDashboard, desc: 'Market overview'   },
  { to: '/radar',   label: 'Signal Radar',       icon: Radar,           desc: '6 live signals', badge: 6 },
  { to: '/charts',  label: 'Chart Patterns',     icon: BarChart2,       desc: 'Technical setups' },
  { to: '/portfolio',label: 'My Portfolio',      icon: Briefcase,       desc: 'X-Ray analysis'   },
  { to: '/chat',    label: 'Ask InvestIQ',        icon: MessageCircle,   desc: 'AI market expert' },
  { to: '/agents',  label: 'AI Agents',           icon: Activity,        desc: 'System monitor'   },
]

function Ticker() {
  const items = [...INDICES, ...INDICES]
  return (
    <div className="bg-white border-b border-surface-border h-9 flex items-center overflow-hidden select-none">
      <div className="flex-shrink-0 flex items-center gap-2 px-4 h-full bg-brand-600 text-white">
        <span className="live-dot bg-white" style={{ width: 6, height: 6 }} />
        <span className="text-xs font-semibold tracking-wide">LIVE</span>
      </div>
      <div className="flex-1 overflow-hidden relative">
        <div className="ticker-inner">
          {items.map((idx, i) => (
            <span key={i} className="flex items-center gap-2 px-5 text-[13px]">
              <span className="font-medium text-ink-secondary">{idx.name}</span>
              <span className="font-mono font-semibold text-ink">{typeof idx.value === 'number' && idx.value > 1000 ? idx.value.toLocaleString('en-IN') : idx.value}</span>
              <span className={clsx('font-mono font-semibold text-xs', idx.dir === 'up' ? 'text-up' : 'text-down')}>
                {idx.dir === 'up' ? '▲' : '▼'} {Math.abs(idx.pct).toFixed(2)}%
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  // Close mobile on route change
  useEffect(() => setMobileOpen(false), [location])

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-surface-subtle">
      <Ticker />

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop sidebar */}
        <aside className={clsx(
          'hidden md:flex flex-col bg-white border-r border-surface-border transition-all duration-300 flex-shrink-0',
          collapsed ? 'w-[60px]' : 'w-[220px]'
        )}>
          {/* Logo */}
          <div className="h-14 flex items-center px-4 border-b border-surface-border gap-3">
            <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center flex-shrink-0">
              <TrendingUp size={15} className="text-white" />
            </div>
            {!collapsed && (
              <div className="overflow-hidden">
                <p className="font-display font-bold text-[15px] text-ink leading-none">InvestIQ</p>
                <p className="text-[10px] text-ink-muted font-medium mt-0.5">Smart · Simple · Profitable</p>
              </div>
            )}
          </div>

          {/* Nav */}
          <nav className="flex-1 p-2.5 space-y-0.5 overflow-y-auto">
            {NAV.map(({ to, label, icon: Icon, badge }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => clsx('nav-item', isActive && 'active')}
              >
                <Icon size={17} className="flex-shrink-0" />
                {!collapsed && (
                  <span className="flex-1 text-[13.5px]">{label}</span>
                )}
                {!collapsed && badge && (
                  <span className="text-[10px] bg-brand-600 text-white font-bold px-1.5 py-0.5 rounded-full leading-none">
                    {badge}
                  </span>
                )}
                {collapsed && badge && (
                  <span className="absolute top-1.5 right-1 w-2 h-2 bg-brand-600 rounded-full" />
                )}
              </NavLink>
            ))}
          </nav>

          {/* Footer: collapse btn */}
          <div className="p-2.5 border-t border-surface-border">
            {!collapsed && (
              <div className="bg-brand-50 rounded-xl p-3 mb-2">
                <p className="text-[11px] font-semibold text-brand-700 mb-0.5">🎯 3 signals match your portfolio</p>
                <p className="text-[11px] text-brand-600">SBIN, SUNPHARMA, ITC</p>
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="nav-item w-full justify-center"
            >
              <ChevronRight size={15} className={clsx('transition-transform', collapsed ? '' : 'rotate-180')} />
              {!collapsed && <span className="text-[12px]">Collapse</span>}
            </button>
          </div>
        </aside>

        {/* Mobile sidebar overlay */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/30" onClick={() => setMobileOpen(false)} />
            <aside className="absolute left-0 top-0 bottom-0 w-[260px] bg-white shadow-card-lg flex flex-col">
              <div className="h-14 flex items-center px-4 border-b border-surface-border justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center">
                    <TrendingUp size={15} className="text-white" />
                  </div>
                  <p className="font-display font-bold text-[15px]">InvestIQ</p>
                </div>
                <button onClick={() => setMobileOpen(false)} className="text-ink-muted">
                  <X size={18} />
                </button>
              </div>
              <nav className="flex-1 p-2.5 space-y-0.5">
                {NAV.map(({ to, label, icon: Icon, desc, badge }) => (
                  <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => clsx('nav-item', isActive && 'active')}>
                    <Icon size={17} />
                    <div className="flex-1">
                      <p className="text-[13.5px]">{label}</p>
                      <p className="text-[11px] text-ink-muted">{desc}</p>
                    </div>
                    {badge && <span className="text-[10px] bg-brand-600 text-white font-bold px-1.5 py-0.5 rounded-full">{badge}</span>}
                  </NavLink>
                ))}
              </nav>
            </aside>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 overflow-y-auto">
          {/* Mobile topbar */}
          <div className="md:hidden h-12 bg-white border-b border-surface-border flex items-center px-4 gap-3">
            <button onClick={() => setMobileOpen(true)} className="text-ink-secondary">
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-brand-600 flex items-center justify-center">
                <TrendingUp size={12} className="text-white" />
              </div>
              <p className="font-display font-bold text-[14px]">InvestIQ</p>
            </div>
          </div>

          <Outlet />
        </main>
      </div>
    </div>
  )
}
