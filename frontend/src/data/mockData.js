// ── INDICES ────────────────────────────────────────────────────────────────
export const INDICES = [
  { name: 'NIFTY 50',   value: 23847.65,  change: 124.30,  pct: 0.52,  dir: 'up' },
  { name: 'SENSEX',     value: 78234.10,  change: 412.30,  pct: 0.53,  dir: 'up' },
  { name: 'NIFTY BANK', value: 51234.80,  change: 567.20,  pct: 1.12,  dir: 'up' },
  { name: 'NIFTY IT',   value: 38456.25,  change: -124.60, pct: -0.32, dir: 'down' },
  { name: 'NIFTY PHARMA',value: 21345.80, change: 287.40,  pct: 1.36,  dir: 'up' },
  { name: 'USD/INR',    value: 83.42,     change: -0.08,   pct: -0.10, dir: 'down' },
  { name: 'GOLD (MCX)', value: 72340,     change: 280,     pct: 0.39,  dir: 'up' },
  { name: 'CRUDE OIL',  value: 6487,      change: -43,     pct: -0.66, dir: 'down' },
]

// ── STOCKS ──────────────────────────────────────────────────────────────────
export const STOCKS = [
  { symbol: 'RELIANCE',   name: 'Reliance Industries',        sector: 'Energy',         price: 2847.35, change: 1.24,  vol: '4.2M', mcap: '19.2L Cr' },
  { symbol: 'TCS',        name: 'Tata Consultancy Services',  sector: 'IT',             price: 4123.80, change: -0.47, vol: '1.8M', mcap: '15.1L Cr' },
  { symbol: 'HDFCBANK',   name: 'HDFC Bank',                  sector: 'Banking',        price: 1724.55, change: 0.83,  vol: '6.1M', mcap: '13.1L Cr' },
  { symbol: 'INFY',       name: 'Infosys',                    sector: 'IT',             price: 1876.20, change: 2.14,  vol: '3.4M', mcap: '7.8L Cr' },
  { symbol: 'ICICIBANK',  name: 'ICICI Bank',                 sector: 'Banking',        price: 1245.70, change: 1.67,  vol: '5.9M', mcap: '8.8L Cr' },
  { symbol: 'BHARTIARTL', name: 'Bharti Airtel',              sector: 'Telecom',        price: 1634.40, change: -0.21, vol: '2.1M', mcap: '9.7L Cr' },
  { symbol: 'ITC',        name: 'ITC Limited',                sector: 'FMCG',           price: 487.25,  change: 0.56,  vol: '8.3M', mcap: '6.1L Cr' },
  { symbol: 'SBIN',       name: 'State Bank of India',        sector: 'Banking',        price: 824.60,  change: 3.12,  vol: '12.4M', mcap: '7.4L Cr' },
  { symbol: 'WIPRO',      name: 'Wipro',                      sector: 'IT',             price: 562.15,  change: -1.08, vol: '4.7M', mcap: '2.9L Cr' },
  { symbol: 'AXISBANK',   name: 'Axis Bank',                  sector: 'Banking',        price: 1189.30, change: 0.94,  vol: '3.8M', mcap: '3.7L Cr' },
  { symbol: 'LT',         name: 'Larsen & Toubro',            sector: 'Infrastructure', price: 3674.85, change: 1.45,  vol: '1.2M', mcap: '5.2L Cr' },
  { symbol: 'SUNPHARMA',  name: 'Sun Pharmaceutical',         sector: 'Pharma',         price: 1856.40, change: 2.67,  vol: '2.3M', mcap: '4.5L Cr' },
  { symbol: 'MARUTI',     name: 'Maruti Suzuki',              sector: 'Auto',           price: 12456.75,change: 0.87,  vol: '0.4M', mcap: '3.8L Cr' },
  { symbol: 'BAJFINANCE', name: 'Bajaj Finance',              sector: 'NBFC',           price: 7234.50, change: -1.23, vol: '0.8M', mcap: '4.4L Cr' },
  { symbol: 'NESTLEIND',  name: 'Nestlé India',               sector: 'FMCG',           price: 2456.80, change: 0.34,  vol: '0.3M', mcap: '2.4L Cr' },
]

// ── SIGNALS ─────────────────────────────────────────────────────────────────
export const SIGNALS = [
  {
    id: 1, symbol: 'SBIN', name: 'State Bank of India',
    type: 'Insider Buy', emoji: '🔔',
    headline: 'Executives bought ₹47 Cr of shares',
    why: '3 senior executives purchased shares in the last 48 hours. Historically, cluster insider buying in PSU banks has preceded a 15%+ rally within 60 days in 78% of cases.',
    upside: '+12–18%', timeframe: '45–60 days', confidence: 91, priority: 'HIGH',
    entry: '₹820–835', target: '₹970', stopLoss: '₹785', rr: '4.4:1',
    tags: ['Insider Buy', 'Volume Surge', 'Breakout Setup'],
    catalysts: ['Q3 NPA at 8-year low', 'RBI rate cut cycle', 'PSU infra lending'],
    timestamp: '2 hrs ago',
  },
  {
    id: 2, symbol: 'SUNPHARMA', name: 'Sun Pharmaceutical',
    type: 'Regulatory', emoji: '💊',
    headline: 'FDA approval expected in 18 days',
    why: 'PDUFA date for specialty dermatology drug is 18 days away. Drug class approval probability is 84%. Similar approvals for Sun Pharma triggered an average 23% gain in the past.',
    upside: '+20–28%', timeframe: '15–25 days', confidence: 84, priority: 'HIGH',
    entry: '₹1,840–1,870', target: '₹2,280', stopLoss: '₹1,760', rr: '5.3:1',
    tags: ['FDA Catalyst', 'Binary Event', 'Pharma'],
    catalysts: ['PDUFA date: 18 days', 'US market entry', '+₹1,200 Cr revenue'],
    timestamp: '5 hrs ago',
  },
  {
    id: 3, symbol: 'ITC', name: 'ITC Limited',
    type: 'Demerger', emoji: '🏢',
    headline: 'Hotels demerger creates 35% value gap',
    why: 'Post hotels demerger, ITC FMCG trades at 18x vs sector average of 32x. Sum-of-parts valuation shows a 35% discount to fair value — a classic unlock opportunity.',
    upside: '+18–25%', timeframe: '90–120 days', confidence: 88, priority: 'HIGH',
    entry: '₹475–490', target: '₹595', stopLoss: '₹448', rr: '3.9:1',
    tags: ['Value Unlock', 'Demerger', 'Dividend 3.8%'],
    catalysts: ['Hotels demerger record date', 'FMCG re-rating', 'ESG inflows'],
    timestamp: '12 hrs ago',
  },
  {
    id: 4, symbol: 'LT', name: 'Larsen & Toubro',
    type: 'Order Flow', emoji: '📋',
    headline: 'Order book set to cross ₹5L Cr milestone',
    why: 'AI analysis of 6 management concalls detected 67% increase in "order inquiry" language. Order backlog coverage is 2.8x — historically a strong earnings growth predictor.',
    upside: '+8–14%', timeframe: '30–45 days', confidence: 77, priority: 'MEDIUM',
    entry: '₹3,650–3,690', target: '₹4,180', stopLoss: '₹3,510', rr: '3.2:1',
    tags: ['Order Book', 'Infrastructure', 'Concall Signal'],
    catalysts: ['₹11L Cr infra budget', 'Middle East pipeline', 'Data centre orders'],
    timestamp: '1 day ago',
  },
  {
    id: 5, symbol: 'BHARTIARTL', name: 'Bharti Airtel',
    type: 'Regulatory', emoji: '📡',
    headline: 'Spectrum cost to drop 40% — Airtel biggest winner',
    why: 'TRAI consultation paper proposes 5G mmWave cost reduction of 40%. Airtel\'s enterprise 5G position makes it the primary beneficiary. FII ownership at 5-year low creates re-rating fuel.',
    upside: '+15–22%', timeframe: '60–90 days', confidence: 82, priority: 'HIGH',
    entry: '₹1,620–1,650', target: '₹1,960', stopLoss: '₹1,555', rr: '4.1:1',
    tags: ['Spectrum Policy', 'ARPU Growth', '5G Enterprise'],
    catalysts: ['TRAI spectrum reform', 'ARPU +14% YoY', 'Africa IPO optionality'],
    timestamp: '6 hrs ago',
  },
  {
    id: 6, symbol: 'INFY', name: 'Infosys',
    type: 'Deal Win', emoji: '🤝',
    headline: 'Three mega-deals in final stages — $1B+ TCV',
    why: 'Tracking 3 large BFSI and manufacturing deals in final negotiation. Total contract value potential exceeds $1B. Historical win rate in final-stage deals for Infosys is 42% — above IT sector average.',
    upside: '+6–10%', timeframe: '7–21 days', confidence: 68, priority: 'MEDIUM',
    entry: '₹1,860–1,885', target: '₹2,060', stopLoss: '₹1,800', rr: '3.0:1',
    tags: ['Large Deal', 'BFSI', 'AI Services'],
    catalysts: ['US BFSI deal closures', 'Gen AI adoption wave', 'Headcount expansion'],
    timestamp: '3 hrs ago',
  },
]

// ── CHART PATTERNS ──────────────────────────────────────────────────────────
export const PATTERNS = [
  {
    id: 1, symbol: 'RELIANCE', name: 'Reliance Industries',
    pattern: 'Cup & Handle', direction: 'BULLISH',
    confidence: 89, winRate: '73%', avgGain: '+14.2%',
    current: 2847, target: 3240, sl: 2720,
    rr: '3.1:1', timeframe: '4–8 weeks', historicalCount: 14,
    volumeNote: 'Declining in handle — bullish accumulation signal',
    description: 'Classic 18-week cup forming after a 26% correction. Handle consolidating near 52-week high with low volume — classic accumulation. Breakout trigger: close above ₹2,920 on volume >1.5× average.',
  },
  {
    id: 2, symbol: 'SBIN', name: 'State Bank of India',
    pattern: 'Ascending Triangle', direction: 'BULLISH',
    confidence: 85, winRate: '69%', avgGain: '+18.7%',
    current: 824, target: 980, sl: 790,
    rr: '4.4:1', timeframe: '3–6 weeks', historicalCount: 22,
    volumeNote: 'Rising on up-days — institutional accumulation',
    description: 'Flat resistance at ₹855 tested 4 times with each pullback making a higher low. RSI positive divergence. FII bought 3 consecutive sessions. The coiled spring is ready.',
  },
  {
    id: 3, symbol: 'TCS', name: 'Tata Consultancy Services',
    pattern: 'Head & Shoulders', direction: 'BEARISH',
    confidence: 78, winRate: '65%', avgGain: '−11.4%',
    current: 4123, target: 3650, sl: 4280,
    rr: '2.8:1', timeframe: '4–6 weeks', historicalCount: 11,
    volumeNote: 'High volume on right shoulder — distribution',
    description: 'Neckline at ₹4,050 broken on above-average volume. Right shoulder formed lower than the left — bearish confirmation. Pattern target is ₹3,650 based on pattern-height projection.',
  },
  {
    id: 4, symbol: 'INFY', name: 'Infosys',
    pattern: 'Bull Flag', direction: 'BULLISH',
    confidence: 83, winRate: '71%', avgGain: '+16.1%',
    current: 1876, target: 2180, sl: 1800,
    rr: '3.7:1', timeframe: '2–4 weeks', historicalCount: 18,
    volumeNote: 'Volume drying up in flag — classic consolidation',
    description: 'Strong 24% rally (the "pole") followed by a tight 2-week sideways consolidation. Volume contracting sharply in the flag signals low-conviction selling. Breakout above ₹1,920 with volume is the trigger.',
  },
]

// ── PORTFOLIO ───────────────────────────────────────────────────────────────
export const PORTFOLIO = [
  { symbol: 'RELIANCE', qty: 50,  avgBuy: 2540,  sector: 'Energy',         current: 2847.35 },
  { symbol: 'TCS',      qty: 20,  avgBuy: 3890,  sector: 'IT',             current: 4123.80 },
  { symbol: 'HDFCBANK', qty: 100, avgBuy: 1580,  sector: 'Banking',        current: 1724.55 },
  { symbol: 'INFY',     qty: 75,  avgBuy: 1620,  sector: 'IT',             current: 1876.20 },
  { symbol: 'SBIN',     qty: 200, avgBuy: 680,   sector: 'Banking',        current: 824.60  },
  { symbol: 'LT',       qty: 30,  avgBuy: 3200,  sector: 'Infrastructure', current: 3674.85 },
  { symbol: 'ITC',      qty: 500, avgBuy: 420,   sector: 'FMCG',           current: 487.25  },
]

// ── FII/DII ─────────────────────────────────────────────────────────────────
export const FII_DII = [
  { date: 'Mar 18', fii:  2340, dii:  -890 },
  { date: 'Mar 19', fii: -1240, dii:  1340 },
  { date: 'Mar 20', fii:  3450, dii:  -560 },
  { date: 'Mar 21', fii:  1890, dii:   234 },
  { date: 'Mar 24', fii:  -890, dii:  1120 },
  { date: 'Mar 25', fii:  4230, dii: -1230 },
  { date: 'Mar 26', fii:  2780, dii:   890 },
  { date: 'Mar 27', fii:  1560, dii:   340 },
  { date: 'Mar 28', fii:  3120, dii:  -450 },
]

// ── SECTORS ─────────────────────────────────────────────────────────────────
export const SECTORS = [
  { name: 'Banking',        pct:  1.84, fii: '+₹2,340 Cr' },
  { name: 'Pharma',         pct:  2.67, fii: '+₹1,120 Cr' },
  { name: 'Infrastructure', pct:  1.45, fii:  '+₹980 Cr'  },
  { name: 'Energy',         pct:  1.24, fii: '+₹1,780 Cr' },
  { name: 'FMCG',           pct:  0.31, fii:  '+₹230 Cr'  },
  { name: 'Auto',           pct:  0.93, fii:  '+₹560 Cr'  },
  { name: 'IT',             pct: -0.42, fii:  '-₹890 Cr'  },
  { name: 'Metals',         pct: -1.23, fii:  '-₹340 Cr'  },
]

// ── PRICE HISTORY GENERATOR ─────────────────────────────────────────────────
export function genHistory(base, days = 90, drift = 0.001) {
  let p = base * 0.85
  return Array.from({ length: days + 1 }, (_, i) => {
    p = p * (1 + drift + (Math.random() - 0.47) * 0.022)
    const d = new Date(); d.setDate(d.getDate() - (days - i))
    return {
      date: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      price: parseFloat(p.toFixed(2)),
    }
  })
}

// ── MARKET BREADTH ──────────────────────────────────────────────────────────
export const BREADTH = { advances: 1284, declines: 892, unchanged: 124, newHighs: 67, newLows: 23 }

// ── CHAT SUGGESTIONS ────────────────────────────────────────────────────────
export const CHAT_SUGGESTIONS = [
  "Why is SBIN going up today?",
  "Is this a good time to invest in Pharma?",
  "Compare INFY and TCS for long term",
  "What does insider buying mean for a stock?",
  "Explain what FII buying means for markets",
  "Should I be worried about IT sector?",
]
