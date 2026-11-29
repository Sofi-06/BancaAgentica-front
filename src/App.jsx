import { useEffect, useState } from 'react'
import { api } from './api.js'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar/Navbar.jsx'
import Topbar from './components/Topbar/Topbar.jsx'
import Home from './pages/Home/Home.jsx'
import Agentes from './pages/Agentes/Agentes.jsx'
import Aprobaciones from './pages/Aprobaciones/Aprobaciones.jsx'
import Presupuesto from './pages/Presupuesto/Presupuesto.jsx'
import Actividad from './pages/Actividad/Actividad.jsx'
import Categorizar from './pages/Categorizar/Categorizar.jsx'
import Configuracion from './pages/Configuracion/Configuracion.jsx'
import ChatAgente from './pages/ChatAgente/ChatAgente.jsx'
import NotFound from './pages/NotFound/NotFound.jsx'

export default function App() {
  const [pendingCount, setPendingCount] = useState(0)

  useEffect(() => {
    api('/api/front/home').then((data) => setPendingCount(data.pendingApprovals || 0)).catch(() => setPendingCount(0))
  }, [])

  return (
    <div className="app-shell">
      <Navbar pendingCount={pendingCount} />
      <div className="app-main">
        <Topbar pendingCount={pendingCount} />
        <main className="main-content" id="contenido">
          <Routes>
            <Route path="/" element={<Home onPending={setPendingCount} />} />
            <Route path="/agentes" element={<Agentes />} />
            <Route path="/agentes/savings/chat" element={<ChatAgente />} />
            <Route path="/aprobaciones" element={<Aprobaciones onPending={setPendingCount} />} />
            <Route path="/presupuesto" element={<Presupuesto />} />
            <Route path="/categorizar" element={<Categorizar />} />
            <Route path="/actividad" element={<Actividad />} />
            <Route path="/configuracion" element={<Configuracion />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
