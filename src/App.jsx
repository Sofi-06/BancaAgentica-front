import { useCallback } from 'react'
import { api, useApi } from './api.js'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Topbar from './components/Topbar/Topbar.jsx'
import Home from './pages/Home/Home.jsx'
import Agentes from './pages/Agentes/Agentes.jsx'
import Aprobaciones from './pages/Aprobaciones/Aprobaciones.jsx'
import Presupuesto from './pages/Presupuesto/Presupuesto.jsx'
import Actividad from './pages/Actividad/Actividad.jsx'
import Configuracion from './pages/Configuracion/Configuracion.jsx'
import ChatAgente from './pages/ChatAgente/ChatAgente.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'

export default function App() {
  const approvals = useApi('/approvals')
  const pendingCount = approvals.data ? approvals.data.pending.length : 0
  const decide = useCallback(async (id, decision) => {
    await api(`/approvals/${id}/${decision === 'approved' ? 'approve' : 'reject'}`, { method: 'POST' })
    const fresh = await api('/approvals')
    approvals.setData(fresh)
  }, [approvals.setData])

  return (
    <div className="app-shell">
      <Navbar pendingCount={pendingCount} />
      <div className="app-main">
        <Topbar pendingCount={pendingCount} />
        <main className="main-content" id="contenido">
          <Routes>
            <Route path="/" element={<Home approvals={approvals} onDecide={decide} />} />
            <Route path="/agentes" element={<Agentes />} />
            <Route path="/agentes/savings/chat" element={<ChatAgente />} />
            <Route path="/aprobaciones" element={<Aprobaciones approvals={approvals} onDecide={decide} />} />
            <Route path="/presupuesto" element={<Presupuesto />} />
            <Route path="/actividad" element={<Actividad />} />
            <Route path="/configuracion" element={<Configuracion />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
