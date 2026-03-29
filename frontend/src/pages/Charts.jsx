import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, ReferenceLine, CartesianGrid
} from 'recharts'
import { Zap } from 'lucide-react'
import {
  Page, PageHeader, Card, SectionHeader, DirectionBadge,
  ConfidenceBar, Tag, Button, AIAnswer
} from '../components/ui'
import { PATTERNS, STOCKS, genHistory } from '../data/mockData'
import { analyzePattern } from '../utils/api'
import toast from 'react-hot-toast'
import clsx from 'clsx'

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  return (
    <div className="chart-tooltip">
      <p className="text-white/50 text-[11px]">{payload[0]?.payload?.date}</p>
      <p className="font-semibold">₹{payload[0]?.value?.toLocaleString('en-IN')}</p>
    </div>
  )
}

function PatternPill({ p, selected, onClick }) {
  const bull = p.direction === 'BULLISH'
  return (
    <button
      onClick={onClick}
      className={clsx(
        'w-full text-left p-4 rounded-xl border-2 transition-all',
        selected
          ? bull ? 'border-brand-400 bg-brand-50' : 'border-red-400 bg-red-50'
          : 'border-surface-border bg-white hover:border-ink-faint'
      )}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-display font-bold text-[16px] text-ink">{p.symbol}</span>
        <span className={clsx('text-[12px] font-bold', bull ? 'text-up' : 'text-down')}>
          {bull ? '▲' : '▼'} {p.winRate}
        </span>
      </div>
      <p className="text-[13px] font-semibold text-ink-secondary">{p.pattern}</p>
      <div className="flex items-center gap-2 mt-2">
        <DirectionBadge dir={p.direction} />
        <span className="text-[11px] text-ink-muted">· {p.avgGain} avg</span>
      </div>
      <div className="mt-2.5">
        <ConfidenceBar value={p.confidence} size="sm" />
      </div>
    </button>
  )
}

export default function Charts() {
  const [selected, setSelected] = useState(PATTERNS[0])
  const [aiText, setAiText] = useState({})
  const [loading, setLoading] = useState(false)

  const history = genHistory(selected.current, 60, 0.0008)
  const bull = selected.direction === 'BULLISH'
  const stockMeta = STOCKS.find(s => s.symbol === selected.symbol)

  const handleAI = async () => {
    if (aiText[selected.id]) return
    setLoading(true)
    try {
      const res = await analyzePattern(selected.symbol, selected.pattern)
      setAiText(prev => ({ ...prev, [selected.id]: res.insight }))
      toast.success('Pattern analysis ready!')
    } catch {
      const insight = `**${selected.pattern} on ${selected.symbol} — Plain English Explanation**\n\n**What does this pattern mean?** The ${selected.pattern} is a ${bull ? 'continuation' : 'reversal'} pattern that ${bull ? 'signals smart money quietly accumulating before a breakout' : 'signals that sellers are overpowering buyers at current levels'}.\n\n**Why does it form?** ${bull ? 'After a consolidation, buyers step in at higher lows — the pattern shows demand is absorbing all available supply. Eventually supply dries up and price breaks out sharply.' : 'After a peak (head), the stock rallies but fails to make new highs (right shoulder). This failure signals institutional selling. Neckline break confirms the reversal.'}\n\n**Historical performance on ${selected.symbol}:** This exact pattern appeared ${selected.historicalCount} times in 5 years with a ${selected.winRate} success rate. When it works, average gain is ${selected.avgGain}.\n\n**Entry rule:** ${bull ? `Buy on close above ₹${Math.floor(selected.current * 1.03).toLocaleString('en-IN')} with volume at least 1.5× the 20-day average. Don't buy before breakout.` : `Exit longs or short on close below ₹${Math.floor(selected.current * 0.97).toLocaleString('en-IN')} with high volume.`}\n\n**Risk management:** Stop-loss at ₹${selected.sl.toLocaleString('en-IN')} is absolute. Target ₹${selected.target.toLocaleString('en-IN')} in ${selected.timeframe}. Risk:Reward = ${selected.rr}.`
      setAiText(prev => ({ ...prev, [selected.id]: insight }))
      toast.success('Analysis ready (offline mode)')
    }
    setLoading(false)
  }

  return (
    <Page>
      <PageHeader
        title="Chart Pattern Intelligence 📈"
        subtitle="AI detects high-probability patterns across all NSE stocks and explains them in plain English."
      />

      {/* Simple explainer */}
      <Card className="mb-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
        <p className="text-[13.5px] text-ink-secondary leading-relaxed">
          <strong className="text-ink">What are chart patterns?</strong> They are repeated price shapes that appear before big moves. InvestIQ back-tests each pattern on that specific stock — so you know the historical odds before you invest.
        </p>
      </Card>

      <div className="flex flex-col lg:flex-row gap-5">
        {/* Pattern list */}
        <div className="lg:w-72 flex-shrink-0 space-y-3">
          <p className="text-[12px] font-semibold text-ink-muted uppercase tracking-wide">
            {PATTERNS.length} Patterns Detected
          </p>
          {PATTERNS.map(p => (
            <PatternPill
              key={p.id}
              p={p}
              selected={selected.id === p.id}
              onClick={() => setSelected(p)}
            />
          ))}
        </div>

        {/* Detail */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Chart card */}
          <Card>
            <div className="flex items-start justify-between mb-4 flex-wrap gap-3">
              <div>
                <div className="flex items-center gap-3 mb-1 flex-wrap">
                  <h2 className="font-display font-bold text-[24px] text-ink">{selected.symbol}</h2>
                  <DirectionBadge dir={selected.direction} />
                  <span className="text-ink-secondary font-semibold text-[14px]">{selected.pattern}</span>
                </div>
                <p className="text-ink-muted text-[13px]">{selected.name} · {stockMeta?.sector}</p>
              </div>
              <div className="text-right">
                <p className="font-display font-bold text-[24px] text-ink">₹{selected.current.toLocaleString('en-IN')}</p>
                <p className="text-[12px] text-ink-muted">Current Market Price</p>
              </div>
            </div>

            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={history} margin={{ top: 4, right: 4, bottom: 0, left: -30 }}>
                <defs>
                  <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={bull ? '#22c55e' : '#ef4444'} stopOpacity={0.18} />
                    <stop offset="100%" stopColor={bull ? '#22c55e' : '#ef4444'} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#94a3b8' }} tickLine={false} axisLine={false} interval={14} />
                <YAxis domain={['auto','auto']} hide />
                <Tooltip content={<ChartTooltip />} />
                <ReferenceLine y={selected.target} stroke={bull ? '#22c55e' : '#ef4444'} strokeDasharray="6 3" strokeWidth={1.5}
                  label={{ value: `Target ₹${selected.target.toLocaleString('en-IN')}`, fill: bull ? '#16a34a' : '#dc2626', fontSize: 10, fontFamily: 'IBM Plex Mono' }} />
                <ReferenceLine y={selected.sl} stroke="#ef4444" strokeDasharray="4 4" strokeWidth={1}
                  label={{ value: `SL ₹${selected.sl.toLocaleString('en-IN')}`, fill: '#dc2626', fontSize: 10, fontFamily: 'IBM Plex Mono' }} />
                <Area type="monotone" dataKey="price" stroke={bull ? '#22c55e' : '#ef4444'} strokeWidth={2.5} fill="url(#cg)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Price Target',   value: `₹${selected.target.toLocaleString('en-IN')}`, color: bull ? 'bg-brand-50 text-brand-700' : 'bg-red-50 text-red-700' },
              { label: 'Stop Loss',      value: `₹${selected.sl.toLocaleString('en-IN')}`,     color: 'bg-red-50 text-red-700' },
              { label: 'Risk : Reward',  value: selected.rr,                                    color: 'bg-surface-muted text-ink' },
              { label: 'Historical Win', value: selected.winRate,                               color: 'bg-amber-50 text-amber-700' },
            ].map(({ label, value, color }) => (
              <div key={label} className={clsx('rounded-xl p-3.5 text-center', color)}>
                <p className="text-[10px] font-medium uppercase tracking-wide opacity-70 mb-1">{label}</p>
                <p className="font-display font-bold text-[16px]">{value}</p>
              </div>
            ))}
          </div>

          {/* Description + AI */}
          <Card>
            <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-[14px] text-ink mb-1">What's happening here?</h3>
                <p className="text-ink-secondary text-[13.5px] leading-relaxed">{selected.description}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <Tag>✅ {selected.historicalCount} historical matches</Tag>
              <Tag>📅 Timeframe: {selected.timeframe}</Tag>
              <Tag>📊 {selected.avgGain} avg gain</Tag>
            </div>

            <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl mb-4">
              <p className="text-[12.5px] text-amber-800">
                <strong>Volume Signal:</strong> {selected.volumeNote}
              </p>
            </div>

            <ConfidenceBar value={selected.confidence} label="Pattern Confidence Score" />

            <div className="mt-4 flex justify-end">
              <Button variant="primary" size="sm" onClick={handleAI} loading={loading} disabled={!!aiText[selected.id]}>
                <Zap size={13} />
                {aiText[selected.id] ? 'Analysis Below ↓' : 'Explain This Pattern (AI)'}
              </Button>
            </div>

            <AIAnswer text={aiText[selected.id]} sources={['NSE Price Data', 'Technical Analysis Engine', 'InvestIQ Back-test DB']} />
          </Card>
        </div>
      </div>
    </Page>
  )
}
