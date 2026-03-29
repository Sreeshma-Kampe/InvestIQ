import clsx from 'clsx'
import { TrendingUp, TrendingDown } from 'lucide-react'

// ── CARD ─────────────────────────────────────────────────────────────────────
export function Card({ children, className, hover = false, onClick }) {
  return (
    <div
      className={clsx('card p-5', hover && 'card-hover cursor-pointer', className)}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

// ── PAGE WRAPPER ──────────────────────────────────────────────────────────────
export function Page({ children }) {
  return <div className="p-5 md:p-6 max-w-screen-xl mx-auto animate-fade-up">{children}</div>
}

// ── PAGE HEADER ───────────────────────────────────────────────────────────────
export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
      <div>
        <h1 className="font-display font-bold text-[22px] md:text-[26px] text-ink leading-tight">{title}</h1>
        {subtitle && <p className="text-ink-secondary text-[13.5px] mt-1">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  )
}

// ── SECTION HEADER ─────────────────────────────────────────────────────────────
export function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h2 className="font-display font-semibold text-[15px] text-ink">{title}</h2>
        {subtitle && <p className="text-ink-muted text-xs mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

// ── STAT CARD ─────────────────────────────────────────────────────────────────
export function StatCard({ label, value, sub, change, icon: Icon, accent = 'green', className, delay = 0 }) {
  const colors = {
    green:  { icon: 'bg-brand-100 text-brand-600',   text: '' },
    blue:   { icon: 'bg-blue-50 text-blue-600',       text: '' },
    amber:  { icon: 'bg-amber-50 text-amber-600',     text: '' },
    red:    { icon: 'bg-red-50 text-red-600',         text: '' },
  }
  const c = colors[accent] || colors.green
  return (
    <Card className={clsx('animate-fade-up', className)} style={{ animationDelay: `${delay}ms` }}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-ink-muted text-[12px] font-medium uppercase tracking-wide mb-1">{label}</p>
          <p className="font-display font-bold text-[22px] text-ink leading-none">{value}</p>
          {change !== undefined && (
            <span className={clsx('flex items-center gap-1 text-[12px] font-semibold mt-1.5', parseFloat(change) >= 0 ? 'text-up' : 'text-down')}>
              {parseFloat(change) >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {parseFloat(change) >= 0 ? '+' : ''}{change}%
            </span>
          )}
          {sub && <p className="text-ink-muted text-[12px] mt-1">{sub}</p>}
        </div>
        {Icon && (
          <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', c.icon)}>
            <Icon size={18} />
          </div>
        )}
      </div>
    </Card>
  )
}

// ── CHANGE BADGE ──────────────────────────────────────────────────────────────
export function ChangeBadge({ value, suffix = '%' }) {
  const n = parseFloat(value)
  const pos = n >= 0
  return (
    <span className={clsx('chip', pos ? 'bg-brand-50 text-up' : 'bg-red-50 text-down')}>
      {pos ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
      {pos ? '+' : ''}{value}{suffix}
    </span>
  )
}

// ── PRIORITY BADGE ────────────────────────────────────────────────────────────
export function PriorityBadge({ priority }) {
  return (
    <span className={clsx('chip', priority === 'HIGH'
      ? 'bg-red-50 text-red-700 border border-red-100'
      : 'bg-amber-50 text-amber-700 border border-amber-100'
    )}>
      {priority}
    </span>
  )
}

// ── DIRECTION BADGE ────────────────────────────────────────────────────────────
export function DirectionBadge({ dir }) {
  return (
    <span className={clsx('chip', dir === 'BULLISH'
      ? 'bg-brand-50 text-brand-700 border border-brand-100'
      : 'bg-red-50 text-red-700 border border-red-100'
    )}>
      {dir === 'BULLISH' ? '▲ BULLISH' : '▼ BEARISH'}
    </span>
  )
}

// ── CONFIDENCE BAR ─────────────────────────────────────────────────────────────
export function ConfidenceBar({ value, label = 'AI Confidence', size = 'md' }) {
  const color = value >= 85 ? 'bg-brand-500' : value >= 70 ? 'bg-amber-400' : 'bg-red-400'
  const textColor = value >= 85 ? 'text-brand-700' : value >= 70 ? 'text-amber-700' : 'text-red-700'
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-[11px] text-ink-muted font-medium">{label}</span>
        <span className={clsx('text-[12px] font-bold font-mono', textColor)}>{value}%</span>
      </div>
      <div className="progress-bar" style={{ height: size === 'sm' ? 4 : 6 }}>
        <div className={clsx('progress-fill', color)} style={{ width: `${value}%` }} />
      </div>
    </div>
  )
}

// ── BUTTON ────────────────────────────────────────────────────────────────────
export function Button({ children, variant = 'primary', size = 'md', onClick, disabled, loading, className }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx('btn', variant === 'primary' ? 'btn-primary' : 'btn-ghost', size === 'sm' && 'btn-sm', className)}
    >
      {loading && <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
      {children}
    </button>
  )
}

// ── TAG ───────────────────────────────────────────────────────────────────────
export function Tag({ children }) {
  return (
    <span className="text-[11px] bg-surface-muted text-ink-secondary px-2.5 py-1 rounded-lg font-medium border border-surface-border">
      {children}
    </span>
  )
}

// ── SKELETON ──────────────────────────────────────────────────────────────────
export function Skeleton({ className }) {
  return <div className={clsx('shimmer rounded-xl', className)} />
}

// ── AI ANSWER BLOCK ───────────────────────────────────────────────────────────
export function AIAnswer({ text, sources = [] }) {
  if (!text) return null
  return (
    <div className="mt-4 border-t border-surface-border pt-4 animate-fade-up">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-6 h-6 rounded-lg bg-brand-100 flex items-center justify-center">
          <span className="text-sm">🤖</span>
        </div>
        <span className="text-[12px] font-semibold text-brand-700 uppercase tracking-wide">AI Analysis</span>
      </div>
      <div className="bg-surface-subtle rounded-xl p-4 text-[13.5px] text-ink-secondary leading-relaxed border border-surface-border">
        {text.split('**').map((part, i) =>
          i % 2 === 1
            ? <strong key={i} className="text-ink font-semibold">{part}</strong>
            : <span key={i}>{part}</span>
        )}
      </div>
      {sources.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {sources.map((s, i) => (
            <span key={i} className="text-[11px] text-ink-muted bg-surface-muted px-2 py-0.5 rounded-md font-mono">{s}</span>
          ))}
        </div>
      )}
    </div>
  )
}
