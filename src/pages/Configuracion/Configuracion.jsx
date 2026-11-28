import { useState } from 'react'
import { Bell, ShieldCheck, UserRound } from 'lucide-react'
import './Configuracion.css'

export default function Configuracion() {
  const [notifications, setNotifications] = useState(true)
  return <div className="page-layout settings-page"><div><h2 className="page-title">Configuración</h2><p className="page-subtitle">Ajusta tu experiencia en Fincrew.</p></div><section className="surface page-card settings-page__card"><div className="settings-page__row"><span className="settings-page__icon"><UserRound size={22} /></span><div><strong>Perfil</strong><small>Sofía R. · Cuenta personal</small></div></div><div className="settings-page__row"><span className="settings-page__icon"><Bell size={22} /></span><div><strong>Notificaciones</strong><small>Avisos sobre tu actividad y aprobaciones</small></div><button type="button" role="switch" aria-checked={notifications} aria-label="Notificaciones" className={`settings-page__switch${notifications ? ' settings-page__switch--on' : ''}`} onClick={() => setNotifications(!notifications)}><span /></button></div><div className="settings-page__row"><span className="settings-page__icon"><ShieldCheck size={22} /></span><div><strong>Seguridad</strong><small>Tu información financiera está protegida</small></div></div></section></div>
}
