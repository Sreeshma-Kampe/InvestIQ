import { useState, useRef, useEffect } from 'react'
import { Send, Trash2, Bot, User, Sparkles } from 'lucide-react'
import { Page, PageHeader, Button } from '../components/ui'
import { sendChat } from '../utils/api'
import { useStore } from '../store/useStore'
import { CHAT_SUGGESTIONS } from '../data/mockData'
import toast from 'react-hot-toast'
import clsx from 'clsx'

// ── Mock responses keyed by topic ────────────────────────────────────────────
const getMockReply = (text) => {
  const q = text.toLowerCase()

  if (q.includes('sbin') || q.includes('state bank')) return `**Why is SBIN going up?**

SBIN is one of the strongest stories in the market right now. Here's what's driving it:

**1. Executives are buying their own stock 🔔**
Three senior executives bought ₹47 crore worth of SBIN shares in just 48 hours. When insiders buy, it's usually because they know something good is coming. This is InvestIQ's #1 signal right now.

**2. NPA (bad loans) at 8-year low**
SBIN's bad loan ratio dropped to 2.1% — the lowest in 8 years. A bank with fewer bad loans earns more profit. Simple.

**3. RBI may cut interest rates**
When RBI cuts rates, banks like SBIN borrow cheaper and lend at the same rate = more profit. The market is pricing this in early.

**What should you do?**
Entry zone: ₹820–835 | Target: ₹970 (18% upside) | Stop-loss: ₹785
Risk:Reward is 4.4:1 — meaning for every ₹1 of risk, the potential gain is ₹4.4.

*Source: NSE Filings · InvestIQ Signal Engine*`

  if (q.includes('pharma') || q.includes('sunpharma') || q.includes('pharmaceutical')) return `**Is Pharma a good sector right now? 💊**

Yes — Pharma is one of the best-performing sectors today (+2.67%) and has strong tailwinds:

**Why Pharma looks good now:**
• **US FDA approvals picking up** — Indian pharma companies earn 40–60% revenue from the US. More approvals = more revenue.
• **SUNPHARMA specifically:** Has an FDA decision in 18 days for a specialty drug. Approval probability: 84%. Similar past approvals triggered a 23% average gain.
• **Rupee weakening** helps pharma exports — earns in USD, costs in INR.

**What InvestIQ recommends:**
SUNPHARMA is a HIGH priority signal right now. Entry: ₹1,840–1,870 | Target: ₹2,280 | Upside: 20–28%

**Important:** This is a binary event — stock can go up OR down sharply on the FDA decision. Size your position accordingly (not more than 5% of portfolio).

*Source: InvestIQ Pharma Signal · FDA Calendar Data*`

  if (q.includes('infy') || q.includes('infosys') || q.includes('tcs') || q.includes('compare')) return `**INFY vs TCS — Which one for long term? 🤔**

Great question. Let me break it down simply:

**TCS Right Now:**
• Bigger, more stable company
• But has a bearish Head & Shoulders chart pattern (target: ₹3,650 — that's 11% down from here)
• Large deal wins have been slow in this cycle
• ⚠️ InvestIQ caution flag: Consider waiting for pattern to resolve

**INFY Right Now:**
• Has a Bull Flag pattern — historically bullish
• 3 mega-deals worth $1B+ in final stages (42% win rate in finals)
• More aggressive on Gen AI services
• Lower valuation than TCS
• ✅ InvestIQ signal: MEDIUM priority buy

**Verdict for long-term (2–3 years):**
Both are great companies. Right now, INFY has better risk:reward (3.0:1) vs TCS which has a near-term chart risk. If buying today, INFY is the better entry.

**What to watch:** INFY deal announcement in next 7–21 days could be the catalyst for a quick 6–10% move.

*Source: Technical Analysis Engine · Deal Tracking Module*`

  if (q.includes('fii') || q.includes('foreign')) return `**What does FII buying mean? 🏦**

FII stands for **Foreign Institutional Investors** — think big global funds like BlackRock, Fidelity, Goldman Sachs managing billions of dollars.

**When FIIs buy Indian stocks:**
• They bring in large amounts of foreign money
• This pushes stock prices up (more buyers than sellers)
• It signals global confidence in India's economy
• Rupee often strengthens too

**What's happening now:**
FIIs bought a net ₹3,120 crore today — the 5th consecutive session of buying. This kind of sustained buying is called "accumulation" and often precedes a bigger market rally.

**Simple analogy:**
Imagine a big restaurant chain decides to open 10 new outlets in your city. Property prices around there go up because of increased demand. FII buying works similarly — it increases demand for Indian stocks.

**Sectors getting most FII money today:**
🟢 Banking (+₹2,340 Cr) · Pharma (+₹1,120 Cr) · Energy (+₹1,780 Cr)

*Source: NSE FII/DII Data · ET Markets Feed*`

  if (q.includes('insider') || q.includes('insider buy')) return `**What does Insider Buying mean? 🔍**

**Insider buying** = when a company's own executives or directors buy shares using their personal money.

**Why is this significant?**
Think about it: the CEO of a company knows everything — upcoming contracts, quarterly results, product launches. When they spend their own money to buy shares, they're betting that the price will go higher.

**The research says:**
Studies show that cluster insider buying (3+ insiders buying together) precedes a 15%+ rally within 60 days in 78% of cases on NSE.

**Current Example — SBIN:**
3 SBIN executives bought ₹47 crore of shares in 48 hours. This is what InvestIQ flagged as a HIGH priority signal. The confidence score is 91/100.

**What NOT to do:**
Don't confuse insider buying with insider trading (which is illegal). Disclosed purchases filed with NSE/SEBI are legal and actually provide valuable public information.

**Red flag opposite:** When insiders SELL a lot, it can signal trouble ahead.

*Source: NSE Bulk Deal Filings · SEBI Insider Trade Disclosures*`

  if (q.includes('it sector') || q.includes('tech sector') || q.includes('worried')) return `**Should you be worried about IT sector? 💻**

It's a fair concern. Here's the honest picture:

**Short-term headwinds (next 3–6 months):**
• US tech spending has been cautious — India IT earns 60–70% from US clients
• Deal ramp-ups are slower than expected
• TCS has a bearish chart pattern right now
• FIIs selling IT (−₹890 Cr today)

**But longer-term, IT is fine:**
• Gen AI is creating a NEW wave of IT spending (Infosys, Wipro benefit)
• Rupee depreciation helps earnings (costs in INR, revenue in USD)
• INFY has potential $1B+ deal wins pending

**InvestIQ's current view:**
• 🔴 TCS: Caution — bearish chart pattern (Head & Shoulders)
• 🟡 INFY: Neutral-to-positive — Bull Flag + pending deal wins
• 🔴 WIPRO: Underperforming — no near-term catalyst

**What to do if you hold IT stocks:**
Hold INFY, consider reducing TCS exposure until the pattern resolves (below ₹4,050 is the break point to watch).

*Source: InvestIQ Chart Engine · FII Flow Data*`

  // Default
  return `**Here's what the market data says about your question:**

Looking at current InvestIQ signal data and live market conditions:

**Market Context Right Now:**
• NIFTY at 23,847 (+0.52%) — overall positive momentum
• FII buying ₹3,120 Cr today — institutional confidence is high
• 6 active HIGH/MEDIUM priority signals detected
• Best sectors: Banking (+1.84%), Pharma (+2.67%), Infra (+1.45%)

**Regarding your question:** "${text.slice(0, 100)}${text.length > 100 ? '...' : ''}"

The current market structure favors a selective stock-picking approach over broad index investments. The AI's top recommendations remain SBIN (insider buy signal), SUNPHARMA (FDA catalyst), and ITC (demerger value unlock) — all with strong risk:reward ratios above 3.5:1.

**Quick tip:** You can ask me specific questions like:
• "Why is [stock] going up?"
• "Is [sector] a good investment?"
• "Explain [concept] in simple terms"
• "Should I buy [stock A] or [stock B]?"

I'll give you a plain-English answer every time. 😊

*Powered by InvestIQ Multi-Agent System · NSE · BSE · ET Markets*`
}

function Message({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <div className={clsx('flex gap-3 animate-fade-up', isUser ? 'flex-row-reverse' : 'flex-row')}>
      <div className={clsx(
        'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 text-sm',
        isUser ? 'bg-brand-100 text-brand-700' : 'bg-brand-600 text-white'
      )}>
        {isUser ? <User size={14} /> : <Bot size={14} />}
      </div>

      <div className={clsx(
        'max-w-[80%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed shadow-card',
        isUser
          ? 'bg-brand-600 text-white rounded-tr-sm'
          : 'bg-white text-ink border border-surface-border rounded-tl-sm'
      )}>
        {isUser ? (
          <p>{msg.content}</p>
        ) : (
          <div>
            {msg.content.split('**').map((part, i) =>
              i % 2 === 1
                ? <strong key={i} className="font-semibold">{part}</strong>
                : <span key={i}>{part}</span>
            )}
            {msg.sources?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3 pt-2.5 border-t border-surface-border">
                {msg.sources.map((s, i) => (
                  <span key={i} className="text-[10px] text-ink-muted bg-surface-muted px-2 py-0.5 rounded-md font-mono">{s}</span>
                ))}
              </div>
            )}
          </div>
        )}
        <p className={clsx('text-[10px] mt-1.5', isUser ? 'text-white/60' : 'text-ink-muted')}>{msg.time}</p>
      </div>
    </div>
  )
}

function TypingBubble() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-xl bg-brand-600 flex items-center justify-center flex-shrink-0">
        <Bot size={14} className="text-white" />
      </div>
      <div className="bg-white border border-surface-border rounded-2xl rounded-tl-sm px-4 py-3 shadow-card flex items-center gap-1.5">
        {[0,1,2].map(i => (
          <span key={i} className="w-2 h-2 bg-brand-400 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    </div>
  )
}

export default function Chat() {
  const { chatMessages, addChat, clearChat } = useStore()
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages, loading])

  const send = async (text) => {
    if (!text.trim() || loading) return
    const userMsg = {
      role: 'user',
      content: text.trim(),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    }
    addChat(userMsg)
    setInput('')
    if (textareaRef.current) { textareaRef.current.style.height = 'auto' }
    setLoading(true)

    try {
      const history = [...chatMessages, userMsg].map(m => ({ role: m.role, content: m.content }))
      const res = await sendChat(history)
      addChat({
        role: 'assistant',
        content: res.reply,
        sources: res.sources || [],
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      })
    } catch {
      // Slight delay for realism
      await new Promise(r => setTimeout(r, 800))
      addChat({
        role: 'assistant',
        content: getMockReply(text),
        sources: ['NSE Data', 'InvestIQ Signal Engine', 'ET Markets'],
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
      })
    }
    setLoading(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input) }
  }

  return (
    <div className="flex flex-col h-full" style={{ height: 'calc(100vh - 72px)' }}>
      {/* Header */}
      <div className="bg-white border-b border-surface-border px-5 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <div>
            <p className="font-display font-bold text-[15px] text-ink">Ask InvestIQ</p>
            <p className="text-[11px] text-ink-muted flex items-center gap-1.5">
              <span className="live-dot" style={{ width: 6, height: 6 }} />
              AI market expert · answers in plain English
            </p>
          </div>
        </div>
        {chatMessages.length > 0 && (
          <button
            onClick={() => { clearChat(); toast.success('Chat cleared') }}
            className="flex items-center gap-1.5 text-[12px] text-ink-muted hover:text-ink transition-colors"
          >
            <Trash2 size={13} />
            Clear
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 bg-surface-subtle">
        {chatMessages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center py-8 animate-fade-up">
            <div className="w-16 h-16 rounded-2xl bg-brand-100 flex items-center justify-center mb-4">
              <Sparkles size={28} className="text-brand-600" />
            </div>
            <h3 className="font-display font-bold text-[18px] text-ink mb-1">Your AI Market Expert</h3>
            <p className="text-ink-secondary text-[13.5px] max-w-sm mb-8">
              Ask me anything about stocks, market concepts, or your investments. I'll explain it like you're talking to a smart friend.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
              {CHAT_SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => send(s)}
                  className="text-left px-4 py-3 bg-white rounded-xl border border-surface-border text-[13px] text-ink-secondary hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700 transition-all leading-snug shadow-card"
                >
                  💬 {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {chatMessages.map((msg, i) => <Message key={i} msg={msg} />)}
        {loading && <TypingBubble />}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-surface-border p-4 flex-shrink-0">
        <div className="flex items-end gap-3">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => {
              setInput(e.target.value)
              e.target.style.height = 'auto'
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
            }}
            onKeyDown={handleKey}
            placeholder="Ask about any stock, concept, or market event..."
            rows={1}
            className="input-base flex-1 resize-none"
            style={{ minHeight: 44, maxHeight: 120 }}
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            className={clsx(
              'w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all',
              input.trim() && !loading
                ? 'bg-brand-600 text-white hover:bg-brand-700 shadow-sm'
                : 'bg-surface-muted text-ink-muted cursor-not-allowed'
            )}
          >
            <Send size={16} />
          </button>
        </div>
        <p className="text-[11px] text-ink-muted text-center mt-2">
          Powered by InvestIQ AI · NSE · BSE · ET Markets Data
        </p>
      </div>
    </div>
  )
}
