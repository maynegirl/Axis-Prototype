import express from 'express'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ status: 'ok', ts: new Date() }))

app.get('/api/manager/stats', (_req, res) => res.json({
  callsToday: { done: 18, total: 24 },
  conversions: 7,
  collectionsLakhs: 4.2,
  alerts: 2,
}))

app.get('/api/supervisor/stats', (_req, res) => res.json({
  totalCalls: 142,
  portfolioAtRiskLakhs: 18.4,
  digitalPct: 64,
  rollForward: 12,
}))

app.get('/api/org/stats', (_req, res) => res.json({
  activeRMs: 158,
  callsToday: 1247,
  collectionsCr: 2.3,
  conversionPct: 34,
}))

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, 'dist')))
  app.get('*', (_req, res) => res.sendFile(join(__dirname, 'dist', 'index.html')))
}

app.listen(PORT, () => console.log(`API server → http://localhost:${PORT}`))
