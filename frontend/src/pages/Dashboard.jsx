import { Link } from 'react-router-dom'
import {
  Radar, BarChart2, Briefcase, MessageCircle,
  TrendingUp, TrendingDown, ArrowRight, Zap, Users, Activity
} from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, Cell, CartesianGrid
} from 'recharts'
import { Page, PageHeader, Card, SectionHeader, StatCard, ChangeBadge } from '../components/ui'
import { INDICES, STOCKS, SIGNALS, SECTORS, FII_DII, BREADTH, genHistory } from '../data/mockData'
import clsx from 'clsx'

const niftyHistory = genHistory(23847, 30, 0.002)

function NiftyTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip">
      <p className="text-white/60 text-xs">{payload[0]?.payload?.date}</p>
      <p className="font-semibold">₹{payload[0]?.value?.toLocaleString('en-IN')}</p>
    </div>
  )
}

function FiiTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip">
      <p className="text-white/60 text-xs mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.fill }} className="text-xs">
          {p.name}: {p.value > 0 ? '+' : ''}₹{p.value} Cr
        </p>
      ))}
    </div>
  )
}

const QUICK_LINKS = [
  { to: '/radar',     label: 'Signal Radar',    sub: '6 live alerts',      icon: Radar,         color: 'bg-green-50 text-green-700',  ring: 'hover:ring-green-200'   },
  { to: '/charts',    label: 'Chart Patterns',  sub: '4 setups detected',  icon: BarChart2,     color: 'bg-blue-50 text-blue-700',    ring: 'hover:ring-blue-200'    },
  { to: '/portfolio', label: 'My Portfolio',    sub: '₹18.4L invested',    icon: Briefcase,     color: 'bg-amber-50 text-amber-700',  ring: 'hover:ring-amber-200'   },
  { to: '/chat',      label: 'Ask InvestIQ',    sub: 'AI market expert',   icon: MessageCircle, color: 'bg-purple-50 text-purple-700',ring: 'hover:ring-purple-200'  },
]

export default function Dashboard() {
  const topMovers = [...STOCKS].sort((a, b) => Math.abs(b.change) - Math.abs(a.change)).slice(0, 6)
  const highSignals = SIGNALS.filter(s => s.priority === 'HIGH').slice(0, 3)

  return (
    <Page>
      {/* Greeting header */}
      <PageHeader
        title="Good afternoon! 👋"
        subtitle="Here's what the AI found for you today — 6 new signals, markets are positive."
      />

      {/* Index row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {INDICES.slice(0, 6).map((idx, i) => (
          <Card key={i} className={clsx('p-4 animate-fade-up', `stagger-${Math.min(i+1,6)}`)}>
            <p className="text-[11px] text-ink-muted font-medium mb-1 truncate">{idx.name}</p>
            <p className="font-display font-bold text-[15px] text-ink leading-none">
              {typeof idx.value === 'number' && idx.value > 1000
                ? idx.value.toLocaleString('en-IN', { maximumFractionDigits: 0 })
                : idx.value}
            </p>
            <span className={clsx('text-[11px] font-semibold font-mono flex items-center gap-0.5 mt-1.5', idx.dir === 'up' ? 'text-up' : 'text-down')}>
              {idx.dir === 'up' ? '▲' : '▼'} {Math.abs(idx.pct).toFixed(2)}%
            </span>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        {/* NIFTY chart */}
        <Card className="lg:col-span-2">
          <SectionHeader
            title="NIFTY 50 — 30 Day Trend"
            subtitle="India's benchmark index"
            action={<ChangeBadge value="+0.52" />}
          />
          <div className="flex items-center gap-4 mb-4">
            <p className="font-display font-bold text-[28px] text-ink">23,847</p>
            <div>
              <p className="text-up font-semibold text-[13px]">▲ 124.30 today</p>
              <p className="text-ink-muted text-[12px]">BSE Advances: 1,284 · Declines: 892</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={niftyHistory} margin={{ top: 0, right: 0, bottom: 0, left: -30 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity={0.2} />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval={9} />
              <YAxis domain={['auto','auto']} hide />
              <Tooltip content={<NiftyTooltip />} />
              <Area type="monotone" dataKey="price" stroke="#22c55e" strokeWidth={2} fill="url(#g1)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* FII/DII */}
        <Card>
          <SectionHeader title="FII / DII Flow" subtitle="Net buy/sell (₹ Crore)" />
          <div className="flex gap-4 mb-3 text-[12px]">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-brand-500 inline-block" />FII</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-blue-400 inline-block" />DII</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={FII_DII} barSize={8} margin={{ top: 0, right: 0, bottom: 0, left: -30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#94a3b8' }} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip content={<FiiTooltip />} />
              <Bar dataKey="fii" name="FII" radius={[3,3,0,0]}>
                {FII_DII.map((e,i) => <Cell key={i} fill={e.fii >= 0 ? '#22c55e' : '#ef4444'} fillOpacity={0.85} />)}
              </Bar>
              <Bar dataKey="dii" name="DII" radius={[3,3,0,0]}>
                {FII_DII.map((e,i) => <Cell key={i} fill={e.dii >= 0 ? '#60a5fa' : '#f87171'} fillOpacity={0.7} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 p-3 bg-brand-50 rounded-xl border border-brand-100">
            <p className="text-[12px] font-semibold text-brand-700">🟢 FII net buying ₹3,120 Cr today</p>
            <p className="text-[11px] text-brand-600 mt-0.5">5th consecutive session — institutional confidence building</p>
          </div>
        </Card>
      </div>

      {/* 3-column lower section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        {/* Top signals */}
        <Card>
          <SectionHeader
            title="🔔 Top Signals Today"
            subtitle="AI-detected opportunities"
            action={
              <Link to="/radar" className="flex items-center gap-1 text-brand-600 text-[12px] font-semibold hover:underline">
                See all <ArrowRight size={12} />
              </Link>
            }
          />
          <div className="space-y-3">
            {highSignals.map(sig => (
              <Link key={sig.id} to="/radar">
                <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-surface-muted transition-colors cursor-pointer">
                  <span className="text-xl leading-none mt-0.5">{sig.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-display font-bold text-[14px] text-ink">{sig.symbol}</span>
                      <span className="text-[10px] bg-red-50 text-red-600 font-bold px-1.5 py-0.5 rounded-full">{sig.priority}</span>
                    </div>
                    <p className="text-[12px] text-ink-secondary truncate">{sig.headline}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[11px] font-semibold text-up">{sig.upside}</span>
                      <span className="text-[11px] text-ink-muted">· {sig.timeframe}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        {/* Top movers */}
        <Card>
          <SectionHeader title="📊 Today's Movers" subtitle="Biggest % changes" />
          <div className="space-y-3">
            {topMovers.map(s => (
              <div key={s.symbol} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[13.5px] text-ink">{s.symbol}</p>
                  <p className="text-[11px] text-ink-muted">{s.sector}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-semibold text-[13px] text-ink">₹{s.price.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                  <ChangeBadge value={s.change.toFixed(2)} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Sector heatmap */}
        <Card>
          <SectionHeader title="🌡 Sector View" subtitle="Today's sector performance" />
          <div className="space-y-2.5">
            {SECTORS.map(sec => (
              <div key={sec.name} className="flex items-center gap-3">
                <span className="text-[12px] text-ink-secondary w-24 flex-shrink-0 font-medium">{sec.name}</span>
                <div className="flex-1 relative h-7 bg-surface-muted rounded-lg overflow-hidden">
                  <div
                    className={clsx('absolute top-0 bottom-0 rounded-lg flex items-center px-2 min-w-[2rem]', sec.pct >= 0 ? 'bg-brand-100 left-0' : 'bg-red-100 right-0')}
                    style={{ width: `${Math.min(Math.abs(sec.pct) * 20, 100)}%` }}
                  />
                  <span className={clsx('absolute inset-0 flex items-center px-2 text-[11px] font-mono font-bold', sec.pct >= 0 ? 'text-up' : 'text-down')}>
                    {sec.pct >= 0 ? '+' : ''}{sec.pct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick access cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {QUICK_LINKS.map(({ to, label, sub, icon: Icon, color, ring }) => (
          <Link key={to} to={to}>
            <Card hover className={clsx('text-center py-6 transition-all hover:ring-2', ring)}>
              <div className={clsx('w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3', color)}>
                <Icon size={22} />
              </div>
              <p className="font-display font-semibold text-[14px] text-ink">{label}</p>
              <p className="text-ink-muted text-[12px] mt-0.5">{sub}</p>
            </Card>
          </Link>
        ))}
      </div>
    </Page>
  )
}
