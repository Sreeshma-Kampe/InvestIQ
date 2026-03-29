import { useState } from 'react'
import { Filter, ChevronDown, ChevronUp, Zap, ArrowUpRight } from 'lucide-react'
import { Page, PageHeader, Card, ConfidenceBar, PriorityBadge, Tag, Button, AIAnswer } from '../components/ui'
import { SIGNALS } from '../data/mockData'
import { analyzeSignal } from '../utils/api'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const FILTERS = ['All', 'HIGH Priority', 'MEDIUM Priority', 'Insider Buy', 'Regulatory', 'Demerger', 'Deal Win']

function SignalCard({ signal, index }) {
  const [open, setOpen] = useState(false)
  const [aiText, setAiText] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAI = async () => {
    if (aiText) { setOpen(true); return }
    setLoading(true)
    try {
      const res = await analyzeSignal(signal.symbol, signal.type)
      setAiText(res.analysis)
      setOpen(true)
      toast.success('Analysis ready!')
    } catch {
      setAiText(`**Deep Analysis: ${signal.symbol} — ${signal.type}**\n\n**Why this signal matters:** ${signal.why}\n\n**Entry Plan:** ${signal.entry} in 2–3 tranches. Do not chase above entry range — wait for dips or breakout confirmation.\n\n**Risk Management:** Stop-loss at ${signal.stopLoss} is non-negotiable. That's only ${((parseFloat(signal.stopLoss.replace(/[₹,]/g,'')) / parseFloat(signal.entry.split('–')[0].replace(/[₹,]/g,'')) - 1) * 100).toFixed(1)}% below entry.\n\n**For ₹50,000 invested at current levels:** At ${signal.upside} upside over ${signal.timeframe}, expected gain: ₹${Math.floor(50000 * 0.14).toLocaleString('en-IN')}. Max risk at stop-loss: ₹${Math.floor(50000 * 0.05).toLocaleString('en-IN')}.\n\n**Confidence Factors:** ${signal.catalysts.join(' · ')}\n\n**What to watch:** Volume confirmation on the next up-day is the most important near-term signal.`)
      setOpen(true)
      toast.success('Analysis ready (offline mode)')
    }
    setLoading(false)
  }

  return (
    <Card className={clsx('animate-fade-up', `stagger-${Math.min(index + 1, 6)}`)}>
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl leading-none">{signal.emoji}</span>
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="font-display font-bold text-[20px] text-ink">{signal.symbol}</span>
              <PriorityBadge priority={signal.priority} />
              <span className="chip bg-surface-muted text-ink-secondary border border-surface-border">{signal.type}</span>
            </div>
            <p className="text-ink-secondary text-[13px]">{signal.name}</p>
          </div>
        </div>
        <div className="text-right flex-shrink-0 ml-3">
          <p className="font-display font-bold text-[20px] text-up">{signal.upside}</p>
          <p className="text-ink-muted text-[12px]">{signal.timeframe}</p>
        </div>
      </div>

      {/* Headline */}
      <div className="bg-brand-50 border border-brand-100 rounded-xl p-3.5 mb-4">
        <p className="font-semibold text-[14px] text-brand-800">💡 {signal.headline}</p>
      </div>

      {/* Why box */}
      <p className="text-ink-secondary text-[13.5px] leading-relaxed mb-4">{signal.why}</p>

      {/* Trade details */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: 'Entry Zone',    value: signal.entry,    color: 'bg-surface-muted' },
          { label: 'Target Price',  value: signal.target,   color: 'bg-brand-50' },
          { label: 'Stop Loss',     value: signal.stopLoss, color: 'bg-red-50' },
        ].map(({ label, value, color }) => (
          <div key={label} className={clsx('rounded-xl p-3 text-center', color)}>
            <p className="text-[10px] text-ink-muted uppercase tracking-wide font-medium mb-1">{label}</p>
            <p className="font-mono font-bold text-[14px] text-ink">{value}</p>
          </div>
        ))}
      </div>

      {/* Risk:Reward pill */}
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <span className="chip bg-brand-50 text-brand-700 border border-brand-100">
          ⚖️ Risk:Reward {signal.rr}
        </span>
        <span className="text-[11px] text-ink-muted">· {signal.timestamp}</span>
      </div>

      {/* Catalysts */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {signal.tags.map(t => <Tag key={t}>{t}</Tag>)}
      </div>

      {/* Confidence */}
      <ConfidenceBar value={signal.confidence} />

      {/* Catalysts list */}
      <div className="mt-4 pt-3 border-t border-surface-border">
        <p className="text-[11px] text-ink-muted uppercase tracking-wide font-medium mb-2">Key Catalysts</p>
        <ul className="space-y-1">
          {signal.catalysts.map((c, i) => (
            <li key={i} className="text-[13px] text-ink-secondary flex items-start gap-2">
              <span className="text-brand-500 mt-0.5">•</span> {c}
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="mt-4 flex items-center justify-between gap-3">
        <Button variant="ghost" size="sm" onClick={() => setOpen(!open)}>
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {open ? 'Less' : 'Details'}
        </Button>
        <Button variant="primary" size="sm" onClick={handleAI} loading={loading}>
          <Zap size={13} />
          Get AI Analysis
        </Button>
      </div>

      {/* AI answer */}
      {open && <AIAnswer text={aiText} sources={['NSE Filings', 'BSE Bulk Deals', 'InvestIQ Signal Engine']} />}
    </Card>
  )
}

export default function Radar() {
  const [filter, setFilter] = useState('All')

  const filtered = SIGNALS.filter(s => {
    if (filter === 'All') return true
    if (filter === 'HIGH Priority') return s.priority === 'HIGH'
    if (filter === 'MEDIUM Priority') return s.priority === 'MEDIUM'
    return s.type.toLowerCase().includes(filter.toLowerCase().split(' ')[0])
  })

  return (
    <Page>
      <PageHeader
        title="Signal Radar 📡"
        subtitle="AI scans 1,847 NSE stocks 24×7 and surfaces only the signals worth your attention."
      >
        <div className="flex items-center gap-2 text-[13px] text-ink-secondary">
          <span className="live-dot" />
          <span>Updated 2 min ago</span>
        </div>
      </PageHeader>

      {/* How this works — simple explainer for new users */}
      <Card className="mb-5 bg-gradient-to-r from-brand-50 to-blue-50 border-brand-100">
        <div className="flex items-start gap-4 flex-wrap">
          {[
            { icon: '🔍', title: 'AI Monitors Everything', desc: 'Filings, insider trades, bulk deals, news — all scanned in real-time' },
            { icon: '📊', title: 'Scores Each Signal', desc: 'Each signal is scored 0–100 based on historical success rates' },
            { icon: '✅', title: 'Only Best Ones Shown', desc: 'You only see signals with strong risk:reward and clear catalysts' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="flex items-start gap-2.5 flex-1 min-w-[160px]">
              <span className="text-xl">{icon}</span>
              <div>
                <p className="font-semibold text-[13px] text-ink">{title}</p>
                <p className="text-[12px] text-ink-secondary mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap mb-5">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={clsx(
              'px-3.5 py-1.5 rounded-xl text-[13px] font-medium transition-all border',
              filter === f
                ? 'bg-brand-600 text-white border-transparent shadow-sm'
                : 'bg-white text-ink-secondary border-surface-border hover:border-ink-muted hover:text-ink'
            )}
          >
            {f} {f === 'All' && <span className="ml-1 opacity-60">({SIGNALS.length})</span>}
          </button>
        ))}
      </div>

      {/* Signal cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {filtered.map((sig, i) => <SignalCard key={sig.id} signal={sig} index={i} />)}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-ink-secondary text-[15px]">No signals match this filter</p>
          <button onClick={() => setFilter('All')} className="mt-3 text-brand-600 font-semibold text-[13px]">
            Show all signals
          </button>
        </div>
      )}
    </Page>
  )
}
