import { useCallback, useEffect, useState } from 'react'
import { api, clearAuthToken, getAuthToken, saveAuthToken, useApi } from './api.js'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import AuthPage from './pages/Auth/AuthPage.jsx'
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
  const [session, setSession] = useState({ loading: true, user: null })
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    const expired = () => { clearAuthToken(); setSession({ loading: false, user: null }) }
    window.addEventListener('fincrew:session-expired', expired)
    if (!getAuthToken()) setSession({ loading: false, user: null })
    else api('/auth/me').then(({ user }) => setSession({ loading: false, user }), expired)
    return () => window.removeEventListener('fincrew:session-expired', expired)
  }, [])

  const enter = ({ token, user }, remember) => {
    saveAuthToken(token, remember)
    setSession({ loading: false, user })
    navigate('/')
  }
  const leave = async () => {
    try { await api('/auth/logout', { method: 'POST' }) } catch { /* cerrar la sesión local aunque el servidor no responda */ } finally {
      clearAuthToken()
      setSession({ loading: false, user: null })
      navigate('/login')
    }
  }
  const saveProfile = async (avatarUrl) => {
    const { user } = await api('/auth/profile', { method: 'PATCH', body: { avatarUrl } })
    setSession({ loading: false, user })
  }

  if (session.loading) return <div className="auth-loading">Cargando fincrew…</div>
  if (!session.user || pathname === '/restablecer-contrasena') return <AuthPage onSuccess={enter} />
  return <Dashboard user={session.user} onLogout={leave} onSaveProfile={saveProfile} />
}

function Dashboard({ user, onLogout, onSaveProfile }) {
  const approvals = useApi('/approvals')
  const pendingCount = approvals.data ? approvals.data.pending.length : 0
  const decide = useCallback(async (id, decision) => {
    await api(`/approvals/${id}/${decision === 'approved' ? 'approve' : 'reject'}`, { method: 'POST' })
    const fresh = await api('/approvals')
    approvals.setData(fresh)
  }, [approvals.setData])

  return (
    <div className="app-shell">
      <Navbar pendingCount={pendingCount} user={user} onLogout={onLogout} />
      <div className="app-main">
        <Topbar pendingCount={pendingCount} user={user} />
        <main className="main-content" id="contenido">
          <Routes>
            <Route path="/" element={<Home approvals={approvals} onDecide={decide} />} />
            <Route path="/agentes" element={<Agentes />} />
            <Route path="/agentes/savings/chat" element={<ChatAgente />} />
            <Route path="/aprobaciones" element={<Aprobaciones approvals={approvals} onDecide={decide} />} />
            <Route path="/presupuesto" element={<Presupuesto />} />
            <Route path="/actividad" element={<Actividad />} />
            <Route path="/configuracion" element={<Configuracion user={user} onLogout={onLogout} onSaveProfile={onSaveProfile} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
