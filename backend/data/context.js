export const MARKET_CONTEXT = {
  nifty: { value: 23847.65, change: 0.52 },
  fii: { net: 3120, direction: 'buying', sessions: 5 },
  breadth: { advances: 1284, declines: 892 },
  vix: 13.4,
  topSignals: ['SBIN (91% confidence)', 'SUNPHARMA (84%)', 'ITC (88%)', 'BHARTIARTL (82%)'],
}

export const SIGNAL_CONTEXT = {
  SBIN: { type: 'Insider Buy', confidence: 91, upside: '12–18%', entry: '₹820–835', target: '₹970', sl: '₹785', rr: '4.4:1', timeframe: '45–60 days', catalysts: ['₹47.2 Cr cluster insider buy', 'NPA at 8-year low (2.1%)', 'RBI rate cut cycle', 'PSU infra lending boom'] },
  SUNPHARMA: { type: 'FDA Catalyst', confidence: 84, upside: '20–28%', entry: '₹1,840–1,870', target: '₹2,280', sl: '₹1,760', rr: '5.3:1', timeframe: '15–25 days', catalysts: ['FDA PDUFA date in 18 days', '84% approval probability', 'US dermatology market entry', '+₹1,200 Cr incremental revenue'] },
  ITC: { type: 'Demerger Unlock', confidence: 88, upside: '18–25%', entry: '₹475–490', target: '₹595', sl: '₹448', rr: '3.9:1', timeframe: '90–120 days', catalysts: ['Hotels demerger record date', 'FMCG at 18x vs sector 32x', '35% SoTP discount', '3.8% dividend yield'] },
  LT: { type: 'Order Flow', confidence: 77, upside: '8–14%', entry: '₹3,650–3,690', target: '₹4,180', sl: '₹3,510', rr: '3.2:1', timeframe: '30–45 days', catalysts: ['₹11L Cr infra budget', 'Concall order inquiry language +67%', 'Backlog 2.8x coverage', 'Middle East pipeline'] },
  BHARTIARTL: { type: 'Regulatory', confidence: 82, upside: '15–22%', entry: '₹1,620–1,650', target: '₹1,960', sl: '₹1,555', rr: '4.1:1', timeframe: '60–90 days', catalysts: ['TRAI spectrum cost −40%', 'FII at 5-year low (re-rating fuel)', 'ARPU +14% YoY', 'Enterprise 5G monetisation'] },
  INFY: { type: 'Deal Win', confidence: 68, upside: '6–10%', entry: '₹1,860–1,885', target: '₹2,060', sl: '₹1,800', rr: '3.0:1', timeframe: '7–21 days', catalysts: ['3 mega-deals $1B+ TCV', 'BFSI sector Gen AI adoption', '42% final-stage win rate', 'Bull Flag chart pattern'] },
}

export const PATTERN_CONTEXT = {
  RELIANCE: { pattern: 'Cup & Handle', direction: 'BULLISH', winRate: '73%', avgGain: '+14.2%', instances: 14 },
  SBIN:     { pattern: 'Ascending Triangle', direction: 'BULLISH', winRate: '69%', avgGain: '+18.7%', instances: 22 },
  TCS:      { pattern: 'Head & Shoulders', direction: 'BEARISH', winRate: '65%', avgGain: '−11.4%', instances: 11 },
  INFY:     { pattern: 'Bull Flag', direction: 'BULLISH', winRate: '71%', avgGain: '+16.1%', instances: 18 },
}
