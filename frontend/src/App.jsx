import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './components/Layout'
import Dashboard   from './pages/Dashboard'
import Radar       from './pages/Radar'
import Charts      from './pages/Charts'
import Portfolio   from './pages/Portfolio'
import Chat        from './pages/Chat'
import Agents      from './pages/Agents'

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '13.5px',
            borderRadius: '12px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
          },
          success: { style: { background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0' } },
          error:   { style: { background: '#fef2f2', color: '#b91c1c', border: '1px solid #fecaca' } },
          loading: { style: { background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe' } },
        }}
      />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index         element={<Dashboard />} />
          <Route path="radar"  element={<Radar />} />
          <Route path="charts" element={<Charts />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="chat"   element={<Chat />} />
          <Route path="agents" element={<Agents />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
