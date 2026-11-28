import { useState } from 'react'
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
  const [approval, setApproval] = useState('pending')

  return (
    <div className="app-shell">
      <Navbar pendingCount={approval === 'pending' ? 1 : 0} />
      <div className="app-main">
        <Topbar pendingCount={approval === 'pending' ? 1 : 0} />
        <main className="main-content" id="contenido">
          <Routes>
            <Route path="/" element={<Home approval={approval} onApprovalChange={setApproval} />} />
            <Route path="/agentes" element={<Agentes />} />
            <Route path="/agentes/savings/chat" element={<ChatAgente />} />
            <Route path="/aprobaciones" element={<Aprobaciones approval={approval} onApprovalChange={setApproval} />} />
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
