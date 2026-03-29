import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import agentRoutes from './routes/agents.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }))
app.use(express.json({ limit: '2mb' }))
app.use((req, _, next) => { console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`); next() })

app.use('/api/agents', agentRoutes)
app.use((_, res) => res.status(404).json({ error: 'Not found' }))
app.use((err, _, res, __) => { console.error(err); res.status(500).json({ error: 'Server error' }) })

app.listen(PORT, () => {
  const hasKey = process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_api_key_here'
  console.log(`\n🚀  InvestIQ Backend  →  http://localhost:${PORT}`)
  console.log(`🤖  AI Mode: ${hasKey ? '✅ Live (Claude API)' : '⚡ Mock (offline)'}`)
  console.log(`📡  Routes: /api/agents/{health|signal|pattern|portfolio|chat|pipeline}\n`)
})
