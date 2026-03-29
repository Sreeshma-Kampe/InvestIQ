import axios from 'axios'

const api = axios.create({ baseURL: '/api', timeout: 30000 })
api.interceptors.response.use(r => r.data, e => { throw e })

export const analyzeSignal    = (symbol, type)    => api.post('/agents/signal',    { symbol, type })
export const analyzePattern   = (symbol, pattern) => api.post('/agents/pattern',   { symbol, pattern })
export const analyzePortfolio = (holdings)        => api.post('/agents/portfolio',  { holdings })
export const sendChat         = (messages)        => api.post('/agents/chat',       { messages })
export const runPipeline      = ()                => api.post('/agents/pipeline',   {})

export default api
