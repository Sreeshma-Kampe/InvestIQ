import { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { Zap, TrendingUp, TrendingDown, Plus } from 'lucide-react'
import {
  Page, PageHeader, Card, SectionHeader, Button, ConfidenceBar, AIAnswer
} from '../components/ui'
import { PORTFOLIO } from '../data/mockData'
import { analyzePortfolio } from '../utils/api'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const PIE_COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316']

function compute(holdings) {
  return holdings.map(h => {
    const invested = h.qty * h.avgBuy
    const current  = h.qty * h.current
    const pnl      = current - invested
    const pnlPct   = ((pnl / invested) * 100).toFixed(2)
    return { ...h, invested, current, pnl, pnlPct }
  })
}

function PieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip text-xs">
      <p className="font-semibold">{payload[0].name}</p>
      <p className="text-white/70">{payload[0].payload.pct}%</p>
    </div>
  )
}

export default function Portfolio() {
  const [aiReport, setAiReport] = useState('')
  const [loading, setLoading] = useState(false)

  const holdings = compute(PORTFOLIO)
  const totalInv  = holdings.reduce((s, h) => s + h.invested, 0)
  const totalCur  = holdings.reduce((s, h) => s + h.current,  0)
  const totalPnL  = totalCur - totalInv
  const totalPct  = ((totalPnL / totalInv) * 100).toFixed(2)

  const sectorMap = {}
  holdings.forEach(h => { sectorMap[h.sector] = (sectorMap[h.sector] || 0) + h.current })
  const pieData = Object.entries(sectorMap).map(([name, v]) => ({
    name, value: Math.round(v), pct: ((v / totalCur) * 100).toFixed(1)
  }))

  const handleXRay = async () => {
    setLoading(true)
    try {
      const res = await analyzePortfolio(holdings)
      setAiReport(res.report)
      toast.success('X-Ray complete!')
    } catch {
      const top = [...holdings].sort((a, b) => b.current - a.current)[0]
      const topSec = pieData.sort((a, b) => b.value - a.value)[0]
      setAiReport(`**Portfolio X-Ray Report — AI Analysis**\n\n**Overall Health Score: 74 / 100** — Good foundation with 3 key improvements.\n\n**✅ What's Working Well**\nStrong banking exposure (SBIN, HDFCBANK, ICICIBANK) aligned with current rate cycle tailwinds. SBIN is also an active InvestIQ signal — double confirmation.\n\n**⚠️ Issues Found**\n1. **${top.symbol} Concentration:** At ${((top.current / totalCur) * 100).toFixed(1)}% of portfolio, it exceeds the healthy 15% cap. Consider trimming 20–25%.\n2. **Zero Pharma Exposure:** Pharma is the best-performing sector today (+2.67%). SUNPHARMA has an active FDA catalyst signal.\n3. **IT Sector Risk:** TCS in a bearish Head & Shoulders pattern — consider reducing or hedging.\n\n**💡 Top 3 Actions**\n1. Trim ${top.symbol} → recycle into SUNPHARMA (active signal, FDA catalyst in 18 days)\n2. Exit or reduce TCS → bearish chart pattern active\n3. Add ITC → demerger catalyst, 3.8% dividend yield, 35% discount to fair value\n\n**Tax Note:**\n• ₹${(totalPnL * 0.1).toLocaleString('en-IN', {maximumFractionDigits: 0})} LTCG liability if you book everything today\n• Hold SBIN & RELIANCE past 1-year mark → converts to 10% LTCG (vs 15% STCG)\n\n**Expected Portfolio Improvement:** Implementing these 3 changes could improve your expected annual return by 3–4% based on current signal confidence scores.`)
      toast.success('X-Ray complete (offline mode)')
    }
    setLoading(false)
  }

  return (
    <Page>
      <PageHeader
        title="My Portfolio 💼"
        subtitle="AI analyses your holdings for risk, opportunities, and tax efficiency."
      >
        <Button variant="primary" onClick={handleXRay} loading={loading}>
          <Zap size={14} />
          Run AI X-Ray
        </Button>
      </PageHeader>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Invested',      value: `₹${(totalInv/100000).toFixed(1)}L`,                               color: '' },
          { label: 'Current Value', value: `₹${(totalCur/100000).toFixed(1)}L`,                               color: '' },
          { label: 'Total P&L',     value: `${totalPnL >= 0 ? '+' : ''}₹${(Math.abs(totalPnL)/100000).toFixed(1)}L`, color: totalPnL >= 0 ? 'text-up' : 'text-down' },
          { label: 'Returns',       value: `${totalPct >= 0 ? '+' : ''}${totalPct}%`,                         color: totalPct >= 0 ? 'text-up' : 'text-down' },
        ].map(({ label, value, color }, i) => (
          <Card key={i} className={clsx('text-center py-5 animate-fade-up', `stagger-${i+1}`)}>
            <p className="text-[11px] text-ink-muted uppercase tracking-wide font-medium mb-1">{label}</p>
            <p className={clsx('font-display font-bold text-[22px]', color || 'text-ink')}>{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        {/* Holdings table */}
        <div className="lg:col-span-2">
          <Card>
            <SectionHeader title="Holdings" subtitle={`${holdings.length} positions`} />
            <div className="overflow-x-auto -mx-1">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-surface-border">
                    {['Stock', 'Qty', 'Avg Buy', 'CMP', 'P&L', 'Return'].map(h => (
                      <th key={h} className="text-left text-[11px] font-semibold text-ink-muted uppercase tracking-wide pb-2.5 pr-3 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-border">
                  {holdings.map(h => (
                    <tr key={h.symbol} className="hover:bg-surface-muted transition-colors">
                      <td className="py-3 pr-3">
                        <p className="font-display font-bold text-[14px] text-ink">{h.symbol}</p>
                        <p className="text-[11px] text-ink-muted">{h.sector}</p>
                      </td>
                      <td className="py-3 pr-3 font-mono text-[13px] text-ink-secondary">{h.qty}</td>
                      <td className="py-3 pr-3 font-mono text-[13px] text-ink-secondary">₹{h.avgBuy.toLocaleString('en-IN')}</td>
                      <td className="py-3 pr-3 font-mono font-semibold text-[13px] text-ink">₹{h.current.toLocaleString('en-IN', {maximumFractionDigits:0})}</td>
                      <td className={clsx('py-3 pr-3 font-mono font-semibold text-[13px]', h.pnl >= 0 ? 'text-up' : 'text-down')}>
                        {h.pnl >= 0 ? '+' : ''}₹{Math.abs(h.pnl).toLocaleString('en-IN', {maximumFractionDigits:0})}
                      </td>
                      <td className="py-3">
                        <span className={clsx('chip', h.pnlPct >= 0 ? 'bg-brand-50 text-up' : 'bg-red-50 text-down')}>
                          {h.pnlPct >= 0 ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
                          {h.pnlPct >= 0 ? '+' : ''}{h.pnlPct}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Sector pie */}
        <Card>
          <SectionHeader title="Sector Split" subtitle="By current value" />
          <ResponsiveContainer width="100%" height={170}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={78} paddingAngle={3} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip content={<PieTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map((s, i) => (
              <div key={s.name} className="flex items-center justify-between text-[12px]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                  <span className="text-ink-secondary">{s.name}</span>
                </div>
                <span className="font-mono font-semibold text-ink">{s.pct}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* AI Report */}
      {aiReport ? (
        <Card className="border-brand-200 animate-slide-in">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🤖</span>
            <span className="font-display font-bold text-[16px] text-ink">AI Portfolio X-Ray</span>
          </div>
          <AIAnswer text={aiReport} sources={['NSE Data', 'InvestIQ Signal DB', 'Portfolio Analysis Engine']} />
        </Card>
      ) : (
        <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-100 text-center py-8">
          <p className="text-3xl mb-2">🔬</p>
          <p className="font-display font-bold text-[16px] text-ink mb-1">Run AI X-Ray on Your Portfolio</p>
          <p className="text-ink-secondary text-[13.5px] mb-4">Get a health score, risk analysis, rebalancing plan, and tax tips — in 10 seconds.</p>
          <Button variant="primary" onClick={handleXRay} loading={loading}>
            <Zap size={14} />
            Run AI X-Ray
          </Button>
        </Card>
      )}
    </Page>
  )
}
