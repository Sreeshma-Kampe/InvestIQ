import { Router } from 'express'
import { signalAgent, patternAgent, portfolioAgent, chatAgent, pipelineAgent } from '../agents/aiAgents.js'

const router = Router()

router.get('/health', (_, res) => res.json({
  status: 'ok',
  mode: process.env.ANTHROPIC_API_KEY && process.env.ANTHROPIC_API_KEY !== 'your_api_key_here' ? 'live' : 'mock',
  agents: 4,
}))

router.post('/signal', async (req, res) => {
  try {
    const { symbol, type } = req.body
    if (!symbol) return res.status(400).json({ error: 'symbol required' })
    res.json(await signalAgent(symbol, type || 'General'))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.post('/pattern', async (req, res) => {
  try {
    const { symbol, pattern } = req.body
    if (!symbol) return res.status(400).json({ error: 'symbol required' })
    res.json(await patternAgent(symbol, pattern || 'Unknown'))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.post('/portfolio', async (req, res) => {
  try {
    const { holdings } = req.body
    if (!Array.isArray(holdings)) return res.status(400).json({ error: 'holdings array required' })
    res.json(await portfolioAgent(holdings))
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.post('/chat', async (req, res) => {
  try {
    const { messages } = req.body
    if (!Array.isArray(messages)) return res.status(400).json({ error: 'messages required' })
    const result = await chatAgent(messages)
    // null means offline — throw so frontend mock kicks in
    if (!result) return res.status(503).json({ error: 'offline' })
    res.json(result)
  } catch (e) { res.status(500).json({ error: e.message }) }
})

router.post('/pipeline', async (req, res) => {
  try { res.json(await pipelineAgent()) }
  catch (e) { res.status(500).json({ error: e.message }) }
})

export default router
